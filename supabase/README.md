# Optional Supabase Backend Setup

By default, the Umesh Enterprises website runs in `CONTENT_SOURCE=local` mode with zero external database dependencies.

When you are ready to persist quote requests or manage portfolio data through Supabase:
1. Create a Supabase project and run `supabase/migrations/001_initial_schema.sql` in the SQL Editor.
2. Add `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY` to your environment variables (never expose `SUPABASE_SECRET_KEY` to the browser).
3. Set `CONTENT_SOURCE=supabase`.
4. Enable the `@astrojs/vercel` server adapter in `astro.config.mjs` so server-side enquiry submission routes execute securely on Vercel.
