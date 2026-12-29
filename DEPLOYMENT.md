# Umesh Enterprises — Vercel Deployment Guide

## 1. Prerequisites
- Node.js `22.x` (matching local `v22.18.0`)
- Package manager: `pnpm` (`pnpm-lock.yaml` committed) or `npm`
- GitHub repository connected to Vercel

## 2. Environment Variables
Copy `.env.example` to `.env` for local or Vercel Project Settings. No optional variables are required for the static local launch:

| Variable | Required | Default / Example | Notes |
|---|---|---|---|
| `SITE_URL` | Recommended | `https://umeshenterprisespune.com` | Production canonical URL & sitemap host |
| `PUBLIC_SITE_NAME` | No | `Umesh Enterprises` | Public display name |
| `PUBLIC_WHATSAPP_NUMBER` | No | `919011339821` | Digits only with country code |
| `CONTENT_SOURCE` | No | `local` | `local` (default) or `supabase` |
| `PUBLIC_SUPABASE_URL` | Optional | — | Needed only when `CONTENT_SOURCE=supabase` |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Optional | — | Public anon/publishable key |
| `SUPABASE_SECRET_KEY` | Optional | — | Server-only key for API routes |

## 3. Build & Output Settings (Vercel)
- **Framework Preset**: Astro
- **Install Command**: `pnpm install --frozen-lockfile`
- **Build Command**: `pnpm run build` (runs `assets:sync`, `assets:optimize`, and `astro build`)
- **Output Directory**: `dist` (or handled automatically by `@astrojs/vercel`)
- **Security Headers & Caching**: Configured in `vercel.json` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`, and immutable caching for `/_astro/*` and `/fonts/*`).

## 4. Enabling Server API Routes / Supabase Later
The public site builds statically by default so it deploys with zero runtime overhead. When ready to persist quote and contact submissions to Supabase PostgreSQL:
1. Run the SQL migration in `supabase/migrations/001_initial_schema.sql`.
2. Add the Supabase environment variables in Vercel.
3. Enable the `@astrojs/vercel` server adapter inside `astro.config.mjs` (instructions commented cleanly in `astro.config.mjs`).
