# Rohit Verma — Engineering Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React, Zod, and Resend.

## Routes

- `/` — Editorial homepage (hero + system scope diagram, credibility strip, featured projects, technical expertise, experience preview, closing CTA)
- `/projects` — Filterable projects archive (`All`, `Android`, `React Native`, `Backend`, `Open Source`)
- `/projects/[slug]` — Project case studies with overview, problem/context, implementation, architecture flow, challenges, solutions, stack, and gallery
- `/experience` — Freelance experience timeline, Wikimedia Commons Android highlight, and education
- `/open-source` — Live-synced GitHub contribution ledger (with 1-hour ISR caching and curated static fallback)
- `/about` — Engineering background, education, and open-source involvement
- `/contact` — Server-validated contact form (`POST /api/contact`) with Zod, honeypot spam guard, IP rate limiting, and Resend delivery

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values as needed:

```bash
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=you@yourdomain.com
CONTACT_FROM_EMAIL="Portfolio Contact <contact@yourdomain.com>"
NEXT_PUBLIC_CONTACT_EMAIL=you@yourdomain.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
# Optional: raises GitHub API rate limit on /open-source
GITHUB_TOKEN=
```

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` are not configured, `/api/contact` returns HTTP `503` with a clear configuration message rather than faking delivery.

If `NEXT_PUBLIC_CONTACT_EMAIL` is unset, the Contact page renders `[ADD PROFESSIONAL EMAIL]`.

## Replacing Project Screenshots

Pages check whether each referenced file exists in `public/images/projects/`. Until an asset is placed there, the site renders a clearly labeled architectural placeholder (never fake screenshots). Drop real images into the paths below and rebuild/reload—Next.js `<Image>` activates automatically:

- `public/images/projects/natively-cover.webp`
- `public/images/projects/natively-translation.webp`
- `public/images/projects/cross-chat-cover.webp`
- `public/images/projects/cross-chat-architecture.webp`
- `public/images/projects/tic-tac-pro-cover.webp`
- `public/images/projects/wikimedia-commons-cover.webp`
- `public/images/projects/expensify-cover.webp`

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

Deploy directly to Vercel. Configure the environment variables from `.env.example` in the Vercel project settings.
