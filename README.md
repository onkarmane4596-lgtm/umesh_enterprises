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

## Working in Codex and Antigravity

Each editor has its own checkout. GitHub shares committed changes after a push and fetch.
Start each task on a separate branch and agree which files each editor will change.
For example, one branch can handle the homepage and navigation while another updates
the quote and contact forms in `src/components/forms/`.

To preview the homepage branch alongside your existing checkout, run these commands
once from the repository root. Keep your current editor open in the original folder.

```bash
git fetch origin
git worktree add --detach ../ue-review origin/work/ue-review
cd ../ue-review
pnpm install --frozen-lockfile
pnpm run assets:sync
pnpm exec astro dev --port 4322
```

Use Node 22.12+ on the 22.x line or Node 24, with the pnpm version in package.json.
This preview loads original images. For a full preview with freshly
generated images, run `pnpm run build` followed by `pnpm run preview` instead.

Use `git status --short --branch` before switching tasks. Leave existing edits in place.
To start independent edits in a new folder, run `git fetch origin` then
`git worktree add -b antigravity/forms ../ue-forms origin/main`. Open that folder
in Antigravity and install dependencies there. Substitute your task name as needed.

Before sharing a branch, run lint, check, tests, content validation and the build.
Review the diff, including any generated asset changes. Stage the intended files only
and leave timestamp-only updates out of commits. Push the task branch and compare
it with main before merging. Fetch again after the other branch lands.
