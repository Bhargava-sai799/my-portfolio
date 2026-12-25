import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetcodeIcon, CodechefIcon } from '../components/SocialIcons';
import { fadeInUpVariants } from '../utils/animations';

const BLOCKED_DOMAINS = new Set([
  'hi.com', 'hello.com', 'test.com', 'example.com', 'fake.com',
  'temp.com', 'asdf.com', '123.com', 'xyz.com', 'abc.com',
  'foo.bar', 'domain.com', 'sample.com', 'mailinator.com', 'yopmail.com',
  'guerrillamail.com', 'tempmail.com', 'dispostable.com'
]);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '' // Honeypot field for bots
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState(null); // 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const isValidAuthenticEmail = (emailStr) => {
    if (!emailStr || typeof emailStr !== 'string') return false;
    const clean = emailStr.trim().toLowerCase();
    if (clean.length > 254) return false;
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(clean)) return false;
    const [, domain] = clean.split('@');
    if (!domain || BLOCKED_DOMAINS.has(domain)) return false;
    return true;
  };

  const validate = () => {
    const errs = {};
    const name = formData.name.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name) errs.name = 'Your Name is required.';
    else if (name.length > 100) errs.name = 'Name must be 100 characters or fewer.';

    if (!formData.email.trim()) {
      errs.email = 'Email Address is required.';
    } else if (!isValidAuthenticEmail(formData.email)) {
      errs.email = 'Please enter a valid email address (e.g. Gmail, Outlook, Corporate, or University email).';
    }

    if (!subject) errs.subject = 'Subject is required.';
    else if (subject.length > 150) errs.subject = 'Subject must be 150 characters or fewer.';

    if (!message) errs.message = 'Message content is required.';
    else if (message.length > 5000) errs.message = 'Message must be 5000 characters or fewer.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMessage('');
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, sentAt: new Date().toISOString() }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        setErrorMessage(errData.error || 'Unable to send message. Please try again.');
        setSubmittedStatus('error');
      } else {
        setSubmittedStatus('success');
      }
    } catch (err) {
      console.error('Backend API submission error:', err);
      setErrorMessage('Network or server error. Unable to deliver your message right now.');
      setSubmittedStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedStatus(null);
    setErrorMessage('');
    setFormData({ name: '', email: '', subject: '', message: '', website: '' });
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeInUpVariants}
          className="flex flex-col items-center mb-12 text-center"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-mono-tech text-cyan-700 dark:text-cyan-400 mb-3">
            <Mail className="w-4 h-4" />
            <span>COMMUNICATION & INQUIRIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono-tech tracking-tight text-slate-900 dark:text-white uppercase">
            GET IN TOUCH
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-3"></div>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Direct Info & Social Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeInUpVariants}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <div>
                <h3 className="text-xl font-bold font-mono-tech text-slate-900 dark:text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Feel free to reach out for internship opportunities, project collaborations, or technical networking.
                </p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4">
                {(() => {
                  const isEmailPending = !personalDetails.email || personalDetails.email.includes('PENDING');
                  return (
                    <a
                      href={isEmailPending ? '#' : `mailto:${personalDetails.email}`}
                      onClick={isEmailPending ? (e) => e.preventDefault() : undefined}
                      className={`p-4 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 flex items-center space-x-4 transition-colors group ${
                        isEmailPending ? 'cursor-default' : 'hover:border-cyan-400'
                      }`}
                    >
                      <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono-tech uppercase text-slate-500 dark:text-slate-400 block">Email Address</span>
                        <span className="text-xs sm:text-sm font-semibold font-mono-tech text-slate-800 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 break-all">
                          {isEmailPending ? 'Available via Form / Pending Update' : personalDetails.email}
                        </span>
                      </div>
                    </a>
                  );
                })()}

                {(() => {
                  const isPhonePending = !personalDetails.phone || personalDetails.phone.includes('PENDING');
                  return (
                    <a
                      href={isPhonePending ? '#' : `tel:${personalDetails.phone}`}
                      onClick={isPhonePending ? (e) => e.preventDefault() : undefined}
                      className={`p-4 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 flex items-center space-x-4 transition-colors group ${
                        isPhonePending ? 'cursor-default' : 'hover:border-cyan-400'
                      }`}
                    >
                      <div className="p-3 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono-tech uppercase text-slate-500 dark:text-slate-400 block">Phone Number</span>
                        <span className="text-xs sm:text-sm font-semibold font-mono-tech text-slate-800 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                          {isPhonePending ? 'Available Upon Authorized Request' : personalDetails.phone}
                        </span>
                      </div>
                    </a>
                  );
                })()}

                <div className="p-4 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-tech uppercase text-slate-500 dark:text-slate-400 block">Location</span>
                    <span className="text-xs sm:text-sm font-semibold font-mono-tech text-slate-800 dark:text-slate-200">
                      {personalDetails.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Cards Row */}
              <div className="pt-2">
                <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-3">
                  Technical & Social Profiles
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'GitHub', url: personalDetails.socials.github, icon: GithubIcon, color: 'text-cyan-600 dark:text-cyan-400' },
                    { label: 'LinkedIn', url: personalDetails.socials.linkedin, icon: LinkedinIcon, color: 'text-cyan-600 dark:text-cyan-400' },
                    { label: 'CodeChef', url: personalDetails.socials.codechef, icon: CodechefIcon, color: 'text-cyan-600 dark:text-cyan-400' },
                    { label: 'LeetCode', url: personalDetails.socials.leetcode, icon: LeetcodeIcon, color: 'text-cyan-600 dark:text-cyan-400' },
                  ].map((item) => {
                    const isPending = !item.url || item.url.includes('PENDING') || item.url === '#';
                    const IconComp = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={isPending ? '#' : item.url}
                        target={isPending ? '_self' : '_blank'}
                        rel={isPending ? undefined : 'noopener noreferrer'}
                        onClick={isPending ? (e) => e.preventDefault() : undefined}
                        title={isPending ? `${item.label} profile link pending update` : `${item.label} Profile`}
                        className={`p-3 rounded-xl glass-card border border-slate-200/80 dark:border-slate-800/80 flex items-center space-x-2 text-xs font-mono-tech font-semibold text-slate-800 dark:text-slate-200 transition-all group ${
                          isPending ? 'opacity-65 cursor-default' : 'hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400'
                        }`}
                      >
                        <IconComp className={`w-4 h-4 ${item.color} group-hover:scale-110 transition-transform`} />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeInUpVariants}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold font-mono-tech text-slate-900 dark:text-white mb-2">
                Send Message Directly
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
                Fill out the form below to initiate communication.
              </p>

              {submittedStatus !== 'success' ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot anti-bot field (hidden from real users & screen readers) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1 font-mono-tech">
                        Your Name <span className="text-cyan-600 dark:text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-500"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1 font-mono-tech">
                        Your Email <span className="text-cyan-600 dark:text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-500"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1 font-mono-tech">
                      Subject <span className="text-cyan-600 dark:text-cyan-400">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={150}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Internship / Cybersecurity Inquiry"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-500"
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1 font-mono-tech">
                      Message <span className="text-cyan-600 dark:text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      maxLength={5000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-500 resize-none"
                    ></textarea>
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {errorMessage && (
                    <div role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" aria-label="Sending message"></span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div role="status" aria-live="polite" className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold font-mono-tech text-slate-900 dark:text-white">
                      Message sent successfully.
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                      Thank you for reaching out! Your message has been delivered to Bhargava Sai Tavva&apos;s inbox.
                    </p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="px-5 py-2 rounded-xl glass-card text-xs font-mono-tech font-semibold text-cyan-700 dark:text-cyan-400 hover:border-cyan-400"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
