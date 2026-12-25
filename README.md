# Bhargava Sai Tavva — Personal Portfolio

A responsive, cyber-themed developer portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Deployed on **Vercel** with a serverless contact API powered by **Resend**.

## Key Features
- **Dark / Light Theme** with persistent preference (`localStorage`).
- **Categorized Certifications Showcase** — **72 verified credentials & badges** across **10 categories** with live counts, search, type filter (`All Types` / `Certificates` / `Badges`), rich metadata modal, and linked parent-child navigation (e.g., *BTJA Pathway Bundle* ↔ 6 component courses, *GfG Campus Mantri* ↔ ID / Appointment / LOR).
- **Direct Resume Viewer** — Opens `public/VIR_Resume.pdf` inside an accessible modal with Download and Open-in-new-tab actions (including mobile PDF fallback buttons).
- **Contact Form** — Serverless `POST /api/contact` route using Resend with HTML escaping, strict field validation & length limits, honeypot spam protection, and per-IP burst rate limiting.
- **Accessibility & SEO** — Keyboard focus traps, `aria-modal`, Escape-to-close, body scroll lock, reduced-motion support, `scroll-margin-top` for the fixed navbar, Open Graph / Twitter Card metadata, `robots.txt`, `sitemap.xml`, and JSON-LD `Person` schema.

## Project Structure
```text
├── api/
│   └── contact.js          # Vercel Serverless Function (Resend email dispatch)
├── public/
│   ├── certificates/       # 72 organized, URL-safe certificate PDFs & images
│   ├── VIR_Resume.pdf      # Public resume PDF
│   ├── favicon.svg         # Custom hexagonal BS monogram favicon
│   ├── og-image.png        # 1200×630 LinkedIn / Open Graph preview image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/         # BrandLogo, Navbar, ResumeModal, CertificateModal, ProjectModal, SocialIcons
│   ├── data/               # portfolioData.js (single source of truth)
│   ├── sections/           # Hero, About, Skills, Projects, Experience, Education, Achievements, Certifications, Research, Contact, Footer
│   └── utils/              # animations.js, useModalAccessibility.js
├── index.html
├── vercel.json             # Framework & HTTP security headers
└── vite.config.js          # Local dev middleware for /api/contact
```

## Environment Variables
Set these in `.env` (for local dev) and in **Vercel → Project Settings → Environment Variables** (for production):

```env
RESEND_API_KEY=re_...
OWNER_EMAIL=your-inbox@example.com
# Optional: verified custom sender address in Resend
# RESEND_FROM_EMAIL="Portfolio Contact <noreply@yourdomain.com>"
```

## Local Development
```bash
npm install
npm run dev      # Starts Vite dev server + local /api/contact middleware
npm run lint     # Runs oxlint
npm run build    # Produces production bundle in dist/
```

## Notes
- Source certificate archives (`Certificates_Organized/`, `Portfolio_Certificates_Organized.zip`, and `private_assets/`) are excluded via `.gitignore` and never deployed.
- Keep `X-Frame-Options: SAMEORIGIN` and `frame-ancestors 'self'` in `vercel.json` so same-origin PDF previews continue working inside modals.
