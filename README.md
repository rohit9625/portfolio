# Rohit Verma — Engineering Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React, Zod, and Nodemailer (Gmail SMTP).

## Routes

- `/` — Editorial homepage (hero + system scope diagram, credibility strip, featured projects, technical expertise, experience preview, closing CTA)
- `/projects` — Filterable projects archive (`All`, `Android`, `React Native`, `Backend`, `Open Source`)
- `/projects/[slug]` — Project case studies with overview, problem/context, implementation, architecture flow, challenges, solutions, stack, and gallery
- `/experience` — Freelance experience timeline, Wikimedia Commons Android highlight, and education
- `/open-source` — Live-synced GitHub contribution ledger (with 1-hour ISR caching and curated static fallback)
- `/about` — Engineering background, education, and open-source involvement
- `/contact` — Server-validated contact form (`POST /api/contact`) with Zod, honeypot spam guard, IP rate limiting, and Gmail SMTP delivery

## Gmail SMTP Setup

1. Enable **2-Step Verification** on your Google Account.
2. Create an **App Password** at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) (select Mail / Portfolio).
3. Copy `.env.example` to `.env.local` (or update your existing `.env`) and set:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-address@gmail.com
SMTP_PASS=your-16-char-app-password
# Optional: both default to SMTP_USER
CONTACT_TO_EMAIL=your-address@gmail.com
CONTACT_FROM_EMAIL=your-address@gmail.com

NEXT_PUBLIC_CONTACT_EMAIL=your-address@gmail.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
# Optional: raises GitHub API rate limit on /open-source
GITHUB_TOKEN=
```

- Spaces inside a Google App Password are stripped automatically when using `smtp.gmail.com`.
- Alternatively, you can use `SMTP_PORT=587` with `SMTP_SECURE=false` (STARTTLS is enforced automatically).
- If `SMTP_USER` or `SMTP_PASS` are unset, `/api/contact` returns HTTP `503` rather than faking delivery.
- If `NEXT_PUBLIC_CONTACT_EMAIL` is unset, the Contact page renders `[ADD PROFESSIONAL EMAIL]`.

## Replacing Project Screenshots

Pages check whether each referenced file exists in `public/images/projects/`. Until an asset is placed there, the site renders a clearly labeled architectural placeholder (never fake screenshots). Drop real images into the paths below and rebuild/reload—Next.js `<Image>` activates automatically:

- `public/images/projects/natively-cover.webp`
- `public/images/projects/natively-translation.webp`
- `public/images/projects/cross-chat-cover.webp`
- `public/images/projects/cross-chat-architecture.webp`
- `public/images/projects/tic-tac-pro-cover.webp`
- `public/images/projects/wikimedia-commons-cover.webp`
- `public/images/projects/expensify-cover.webp`

## Local Development & Verification

```bash
npm install
npm run dev
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

Deploy directly to Vercel and configure all required environment variables in the Vercel project settings.
