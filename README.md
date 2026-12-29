# Umesh Enterprises — Official Website

**From Imagination to Installation** — Corporate Branding, Commercial Printing, Graphic Design, Signage, Routing, Laser Cutting, and On-Site Installation in Pune, India (Est. January 2011).

## Tech Stack
- **Framework**: Astro `6.3.x` + React `19` (Islands Architecture)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 + CSS Design Tokens
- **3D & Motion**: Three.js (WebGL 3D Signage Assembly), GSAP + ScrollTrigger, Lenis
- **Validation**: React Hook Form + Zod
- **Media Optimization**: Sharp build-time pipeline + Astro Assets
- **Deployment**: Vercel

## Quick Start
```bash
pnpm install
pnpm run dev
```

## Available Scripts
- `pnpm run dev` — Sync local assets and start Astro dev server
- `pnpm run build` — Sync/optimize assets and generate production build
- `pnpm run preview` — Preview production build locally
- `pnpm run check` — Run Astro & TypeScript diagnostics (`astro check && tsc --noEmit`)
- `pnpm run lint` — Run ESLint across Astro, TypeScript, and React files
- `pnpm run test` — Run unit tests (Vitest) for validation, WhatsApp builders, and content helpers
- `pnpm run assets:sync` — Scan `public/uploads/` and refresh `src/data/generated-assets.json`
- `pnpm run assets:optimize` — Generate responsive WebP/AVIF derivatives and thumbnails in `public/media/generated/`
- `pnpm run content:validate` — Validate asset manifests and service/project schemas

## Documentation
- [Implementation Plan](./IMPLEMENTATION_PLAN.md)
- [Design System](./DESIGN_SYSTEM.md)
- [Asset Guide](./ASSET_GUIDE.md)
- [Content Guide](./CONTENT_GUIDE.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Development Tasks](./TASKS.md)
