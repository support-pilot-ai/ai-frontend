# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
npm run test     # Run Vitest tests
```

Tests live in `lib/**/*.test.ts` and `app/**/*.test.ts` — run a single file with `npx vitest run lib/contact-schema.test.ts`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY` — Resend email service key
- `CONTACT_TO` — Recipient email(s) for form submissions
- `CONTACT_FROM` — Sender email (must match a verified Resend domain)

The API route returns 503 when these are not configured.

## Architecture

**Single-page landing site** for an AI consulting agency, built with Next.js 15 App Router + React 19 + TypeScript (strict).

### Content management

All site copy, CTAs, team info, projects, and service descriptions live in `lib/site-config.ts`. This is the single source of truth — components read from it rather than hardcoding strings. Update this file to reskin the site for a new client.

### Page structure

`app/page.tsx` composes 9 landing sections in order: `SiteNav → Hero → LocationsBar → ServicesSection → ProcessSection → ProjectsSection → TeamSection → CtaSection → SiteFooter`. All section components are in `components/landing/`.

### Contact form flow

1. `ContactForm.tsx` (client component) — honeypot + Zod validation on the client
2. `POST /api/contact` — re-validates with Zod (`lib/contact-schema.ts`), escapes HTML (`lib/html-escape.ts`), sends email via Resend

### Security

Security HTTP headers are set in `next.config.ts` (X-Frame-Options, CSP-adjacent headers, HSTS in production). The contact form uses a honeypot field for bot deterrence and HTML-escapes all user input before sending emails.

### SEO

Before deploying to production, update `site.seo.url` in `lib/site-config.ts` to the production HTTPS domain — it's used by `app/sitemap.ts` and OpenGraph metadata. The site language is Bosnian (`lang="bs"`).
