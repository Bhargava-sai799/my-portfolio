// Vercel Serverless Function: Handle Contact Form Email Dispatch via Resend
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 5000;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitBuckets = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitBuckets.get(ip);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitBuckets.set(ip, { windowStart: now, count: 1 });
    // Opportunistic cleanup to keep memory bounded
    if (rateLimitBuckets.size > 500) {
      for (const [key, val] of rateLimitBuckets.entries()) {
        if (now - val.windowStart > RATE_LIMIT_WINDOW_MS) {
          rateLimitBuckets.delete(key);
        }
      }
    }
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const { name, email, subject, message, website } = req.body || {};

  // Honeypot check: bots fill hidden fields; return silent success
  if (typeof website === 'string' && website.trim().length > 0) {
    return res.status(200).json({ success: true });
  }

  // Input presence validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields (Name, Email, Subject, Message) are required.' });
  }

  const cleanName = String(name).trim().replace(/[\r\n]+/g, ' ');
  const cleanEmail = String(email).trim().toLowerCase();
  const cleanSubject = String(subject).trim().replace(/[\r\n]+/g, ' ');
  const cleanMessage = String(message).trim();

  if (!cleanName || !cleanSubject || !cleanMessage) {
    return res.status(400).json({ error: 'All fields must contain valid text.' });
  }

  if (
    cleanName.length > MAX_NAME_LENGTH ||
    cleanEmail.length > MAX_EMAIL_LENGTH ||
    cleanSubject.length > MAX_SUBJECT_LENGTH ||
    cleanMessage.length > MAX_MESSAGE_LENGTH
  ) {
    return res.status(400).json({ error: 'One or more fields exceed the maximum allowed length.' });
  }

  // Strict RFC-style email pattern rejecting quotes, angle brackets, whitespace, slashes
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const rawKey = process.env.RESEND_API_KEY || process.env.EMAIL_API_KEY || '';
  const isResendKeyValid = rawKey && !rawKey.includes('your_actual_key') && rawKey.startsWith('re_');

  if (!isResendKeyValid) {
    console.error('Contact API Error: Email service API key is missing or invalid.');
    return res.status(503).json({ error: 'Contact service is temporarily unavailable.' });
  }

  const targetEmail = process.env.OWNER_EMAIL;
  if (!targetEmail || targetEmail.includes('placeholder') || targetEmail.includes('example.com') || targetEmail.includes('pending')) {
    console.error('Contact API Error: OWNER_EMAIL environment variable is not configured.');
    return res.status(503).json({ error: 'Contact service is temporarily unavailable.' });
  }

  const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br/>');

  const emailSubject = `Portfolio Contact: ${cleanSubject}`;
  const emailText = `NEW PORTFOLIO CONTACT INQUIRY\n=================================\nVisitor Name: ${cleanName}\nVisitor Email: ${cleanEmail}\nSubject: ${cleanSubject}\nSubmission Date: ${timestamp}\n\n=================================\nMessage:\n${cleanMessage}\n`;

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 20px; border: 1px solid #38bdf8; border-radius: 12px; background: #0f172a; color: #ffffff;">
      <h2 style="color: #00f0ff; margin-top: 0;">Portfolio Contact Inquiry — Bhargava Sai Tavva</h2>
      <p style="color: #cbd5e1;">You have received a new contact message from your portfolio website.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #e2e8f0;">
        <tr><td style="padding: 8px 0; font-weight: bold; width: 130px;">Visitor Name:</td><td>${safeName}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Visitor Email:</td><td><a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Subject:</td><td>${safeSubject}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Timestamp:</td><td>${escapeHtml(timestamp)}</td></tr>
      </table>

      <div style="margin-top: 20px; padding: 16px; background: #1e293b; border-radius: 8px; border-left: 4px solid #00f0ff; color: #f8fafc;">
        <strong>Message:</strong><br/><br/>${safeMessage}
      </div>

      <p style="color: #94a3b8; font-size: 12px; margin-top: 20px; text-align: center;">Clicking 'Reply' in your email client will reply directly to ${safeEmail}.</p>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${rawKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: [targetEmail],
        reply_to: cleanEmail,
        subject: emailSubject,
        html: emailHtml,
        text: emailText,
      })
    });

    const resData = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error('Resend contact email error:', response.status, resData);
      return res.status(502).json({
        error: 'Unable to send message right now. Please try again later.'
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Server error dispatching contact email:', error);
    return res.status(500).json({ error: 'Unable to process your request right now.' });
  }
}
