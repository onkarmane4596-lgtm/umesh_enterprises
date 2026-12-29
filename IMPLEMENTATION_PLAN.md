# Umesh Enterprises — Implementation Plan

## 1. Workspace & Brand Audit (Phase 1)
- **Existing Workspace Assets**:
  - `reference/original-logo/152 x 62 px_UE Logo.png` (`152×62` px RGBA PNG with transparent background).
  - Extracted Brand Colors from original logo pixels:
    - Primary Brand Blue: `#005AA5`
    - Primary Brand Red: `#E31E24`
    - Wordmark Charcoal: `#2B2A29`
    - Wordmark Crisp White: `#FEFEFE`
- **Legacy Content & Data Policy**:
  - Verified identity: **Umesh Enterprises** (established January 2011, formerly **Lakshy Creation**), located at Tulja Bhavani Nagar, Pune-Nagar Road, Pune, Maharashtra, India.
  - Contact: `+91 90113 39821` | `https://wa.me/919011339821` | `info@umeshenterprisespune.com` | `https://www.facebook.com/umeshenterprisespune/`.
  - Legacy statistics (`150+ Happy Customers`, `100+ Completed Projects`, `10 Ongoing Projects`) are stored in `src/data/statistics.ts` with `verified: false` and remain **hidden** until confirmed by the owner.
  - Years of experience are calculated dynamically from `2011-01-01`.
  - No client logos, client names, testimonials, machinery specifications, awards, or case studies are fabricated.

## 2. Creative Directions Evaluated (Phase 3)
### Direction A — Swiss Atelier & Kinetic Print Sheet
- Stark light-gray technical grid (`#F7F8FA`), high-contrast condensed grotesque headlines (`Barlow Condensed`), sliding CMYK/material swatch tabs.
- *Assessment*: Strong editorial typography and print clarity, but lacks the physical lighting drama of illuminated LED signage and fabrication metalwork.

### Direction B — Dark Industrial Foundry
- Full dark-mode industrial interface (`#090D13`), illuminated lettering, brushed steel surfaces across all sections.
- *Assessment*: High visual drama for signage, but conflicts with print/editorial breadth, hurts daytime readability for corporate buyers, and risks feeling monotonous across long scroll journeys.

### Direction C — Tactile Material Continuum *(Selected)*
- **Concept**: *"From Imagination to Installation"* — alternating crisp architectural light surfaces (`#F7F8FA` / `#FFFFFF`) and deep workshop graphite (`#090D13` / `#121820`), anchored by `#005AA5` Industrial Blue and `#E31E24` Signal Red.
- **Why Selected**: Mirrors physical fabrication workflows—starting with bright studio paper & vector blueprints, entering the dark illumination chamber for the Three.js 3D signage assembly experience, returning to tactile light surfaces for the interactive 6-service index and process, and closing on an architectural dark footer (`Let's build something visible.`). Maximizes mobile readability, WCAG 2.2 AA contrast, and LCP performance.

## 3. Technical Architecture (Phase 2)
- **Framework**: Astro `6.3.x` static-first build with React 19 interactive islands (`client:load` / `client:visible` / `client:idle`) and strict TypeScript.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties (`src/styles/tokens.css`, `typography.css`, `global.css`, `animations.css`).
- **Fonts**: Self-hosted WOFF2 via `@fontsource/barlow-condensed`, `@fontsource-variable/manrope`, and `@fontsource/ibm-plex-mono`.
- **3D Engine**: Vanilla Three.js inside a lazy-loaded, viewport-aware, demand-rendered React island (`SceneCanvas.tsx` + `SignageScene.ts`) with real `ExtrudeGeometry`, `EdgesGeometry`, PBR materials, Day/Night illumination toggle, static SVG/canvas fallback, and `prefers-reduced-motion` support.
- **Animations**: GSAP + ScrollTrigger (desktop timeline & section reveals) paired with native CSS Scroll-Driven Animations and Lenis smooth scroll (optional desktop, reduced-motion safe).
- **Asset Pipeline**: Automated build-time sync (`scripts/sync-assets.mjs` + `scripts/optimize-images.mjs`) scanning `public/uploads/**` with Sharp to generate WebP/AVIF responsive derivatives, detect orientation/dimensions, strip EXIF metadata, and emit `src/data/generated-assets.json`.
- **Forms & WhatsApp**: React Hook Form + Zod v4 validation with dynamic service-specific fields, India `+91` phone formatting, and formatted WhatsApp/Email enquiry builders.
- **Optional Backend**: `CONTENT_SOURCE=local` (default) or `supabase`, with complete SQL migrations (`supabase/migrations/`) and repository abstraction (`src/lib/content/`).

## 4. Planned Route Map
- `/` — Cinematic Homepage
- `/about/` — Company Story (Est. Jan 2011, Lakshy Creation origin, Pune workshop ethos)
- `/services/` — Complete Service Overview
- `/services/[slug]/` — 6 individually art-directed service pages (`corporate-branding`, `signage-solutions`, `printing-solutions`, `graphic-design`, `routing-laser-cutting`, `installation`)
- `/projects/` — Asset-driven Portfolio & Lightbox Gallery
- `/projects/[slug]/` — Dynamic Project Case Studies (built for published projects with full metadata)
- `/industries/` — Industries We Serve
- `/infrastructure/` — Production Capabilities & Configurable Machinery Registry
- `/contact/` — Contact, Google Maps & General Enquiry
- `/request-quote/` — Dynamic Service Quotation Builder
- `/privacy-policy/` — Privacy Policy
- `/404` & `/robots.txt` & `/sitemap-index.xml`
- Note: `/clients/` is omitted from public navigation and `noindex`-gated until real client logos are added to `public/uploads/clients/`.
