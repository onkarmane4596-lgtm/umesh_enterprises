# Umesh Enterprises — Content Management Guide

All business identity, contact details, service catalog, statistics, and navigation live in centrally typed configuration and data modules—avoiding hardcoded business facts inside UI components.

## 1. Central Configuration Files (`src/config/`)
- `src/config/business.ts`: Company name (`Umesh Enterprises`), established date (`2011-01-01`), legacy name (`Lakshy Creation`), Pune address, phone (`+91 90113 39821`), WhatsApp (`919011339821`), email (`info@umeshenterprisespune.com`), Facebook link, Google Maps query/link, and agency credit (`TECHSARTHI`).
- `src/config/brand.ts`: Original logo source, alt text, optical dimensions, and extracted brand colors (`#005AA5`, `#E31E24`, `#2B2A29`).
- `src/config/navigation.ts`: Header links, 6-service mega-menu items, mobile action bar, and footer navigation.
- `src/config/seo.ts`: Default site title template, Open Graph defaults, Pune local SEO keywords, and configurable canonical `siteUrl`.

## 2. Content & Data Modules (`src/data/` & `src/content/`)
- `src/data/services.ts`: Authoritative catalog of the 6 services (`corporate-branding`, `signage-solutions`, `printing-solutions`, `graphic-design`, `routing-laser-cutting`, `installation`), offerings, applications, verified materials, process steps, and FAQs.
- `src/data/statistics.ts`: Dynamic `getYearsOfExperience()` calculated from January 2011, plus legacy statistics (`150+`, `100+`, `10`) gated behind `verified: false` so unverified numbers never display publicly.
- `src/data/machinery.ts`: Strongly typed machinery registry; entries display only when `published: true` and verified.
- `src/data/testimonials.ts`: Strongly typed testimonial registry; remains hidden until real client-approved testimonials are added.
- `src/data/industries.ts`: 8 key Pune sectors served, explaining application workflows without inventing client claims.

## 3. Switching Between Local & Supabase Content Modes
- Set `CONTENT_SOURCE=local` (default) in `.env` for zero-dependency static builds using local files and `public/uploads/`.
- Set `CONTENT_SOURCE=supabase` alongside `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY` when activating the Supabase repository layer (`src/lib/content/`).
