# Orb Vite Boilerplate

Boilerplate template for client-side SaaS apps, real-time dashboards, and rapid prototyping.

## Quick Start

```bash
# 1. Clone the boilerplate
cp -r Projects/Tools/orb-vite-boilerplate Projects/Apps/my-new-app

# 2. Clean git and initialize
cd Projects/Apps/my-new-app
rm -rf .git
git init

# 3. Install dependencies
npm install

# 4. Configure environment
cp .env.local.example .env.local
# Edit .env.local with your Convex, Clerk, and Stripe credentials

# 5. Set up Convex
npx convex dev
# This initializes the Convex project and starts syncing functions

# 6. Update package.json
# Change "name" to your project name

# 7. Start development (in a separate terminal)
npm run dev
```

## Included Features

| Feature | Description | Config Required |
|---------|-------------|-----------------|
| CI/CD | GitHub Actions pipeline (lint, type-check, test, build) | Add secrets to GitHub repo |
| Testing | Vitest + Testing Library (`npm test`) | None |
| Rate Limiting | Upstash Redis sliding window (for Convex HTTP actions) | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` |
| Email | Resend with template helpers | `RESEND_API_KEY`, `EMAIL_FROM` |
| Error Tracking | Sentry (@sentry/react) | `VITE_SENTRY_DSN` |
| File Upload | Drag-and-drop file upload component | Custom upload endpoint |
| Cron Jobs | Convex built-in scheduler | None (configured in `convex/crons.ts`) |
| PDF Generation | @react-pdf/renderer with example template | None |
| Audit Logging | Convex audit_logs table | None (built-in) |
| PWA | Progressive Web App manifest | Add icon files to `public/icons/` |

## Configuration Checklist

- [ ] `package.json` — name updated
- [ ] `.env.local` — Convex, Clerk, and Stripe keys configured
- [ ] `CLAUDE.md` — project name and description updated
- [ ] Clerk application configured with Convex JWT template
- [ ] `public/manifest.json` — app name and theme color updated
- [ ] `public/icons/` — add icon-192x192.png and icon-512x512.png
- [ ] `index.html` — update title
- [ ] Optional: configure Sentry, Resend, Upstash env vars in `.env.local`

## Key Differences from Next.js Boilerplates

| Aspect | Next.js Boilerplate | Vite Boilerplate |
|--------|-------------------|------------------|
| Rendering | SSR + SSG | Client-side only |
| Backend | API routes + Supabase | Convex (database + backend) |
| Auth | WorkOS SSO | Clerk |
| Routing | App Router (file-based) | react-router-dom (code-based) |
| Env vars | `NEXT_PUBLIC_*` | `VITE_*` |
| Deployment | Vercel | Any static host + Convex |
| SEO | Built-in | Not applicable (SPA) |
| Cron | Vercel Cron | Convex built-in scheduler |

See `boilerplate-guide.md` in `Projects/Tools/` for full documentation.
