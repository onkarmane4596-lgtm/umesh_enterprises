# Umesh Enterprises — Design System

## 1. Brand Identity & Original Logo Rules
- **Authoritative File**: `reference/original-logo/152 x 62 px_UE Logo.png` → published at `/brand/original/152 x 62 px_UE Logo.png`.
- **Dimensions**: `152 × 62 px` RGBA PNG (transparent background).
- **Usage Constraints**:
  - Never stretch, recolor, add gradients, or recreate the wordmark in plain text.
  - Render at or below `152px` width (`w-[132px]` to `w-[152px]`) so the raster stays crisp without upscaling artifacts.
  - Place over neutral white/light surfaces or give an appropriate subtle backing when placed on dark headers so the red `U`, blue `E`, and `#2B2A29` wordmark bar maintain clear contrast.
  - Centrally configured in `src/config/brand.ts` so a future vector SVG drops in cleanly.

## 2. Colour Tokens (Extracted from Original Logo)
| Token | Hex | Role |
|---|---|---|
| `--brand-blue` | `#005AA5` | Primary brand trust, active indicators, CAD lines, primary actions |
| `--brand-blue-dark` | `#003D73` | Hover states, deep structural accents |
| `--brand-red` | `#E31E24` | Focal CTAs, live precision markers, fabrication highlights |
| `--brand-red-dark` | `#B81419` | Active/hover crimson states |
| `--brand-charcoal` | `#2B2A29` | Logo wordmark charcoal |
| `--bg-light` | `#F7F8FA` | Editorial paper stock & primary daylight surface |
| `--bg-white` | `#FFFFFF` | Elevated cards, specification tables, form fields |
| `--bg-dark` | `#090D13` | Hero canvas, 3D illumination stage, closing footer |
| `--bg-graphite` | `#121820` | Dark surface elevation & panel containers |
| `--text-primary` | `#101318` | Primary body & headings on light backgrounds |
| `--text-secondary` | `#4E5766` | Supporting editorial copy (WCAG AA compliant on `#F7F8FA`) |
| `--text-light` | `#F8FAFC` | Primary copy on dark surfaces |
| `--border-light` | `#DCE1E8` | Architectural hairline rules on light surfaces |
| `--border-dark` | `#26303D` | Technical grid & hairline rules on dark surfaces |
| `--metal-silver` | `#BEC7D1` | Brushed aluminum & stainless steel surface accents |

## 3. Typography System (Self-Hosted WOFF2)
- **Display**: `Barlow Condensed` (Weights 600, 700, 800) — tight tracking (`-0.02em`), architectural line-height (`0.92`–`1.02`).
- **Body**: `Manrope Variable` (Weights 400–700) — crisp humanist geometric readability (`16px`–`20px`, line-height `1.55`–`1.65`).
- **Technical Labels**: `IBM Plex Mono` (Weights 400, 500, 600) — index numbers, dimensions, material codes, coordinates (`12px`–`14px`, uppercase tracking `0.08em`).
- **Fluid Scale**:
  - Desktop Hero: `clamp(72px, 8.5vw, 156px)`
  - Mobile Hero: `clamp(44px, 12.5vw, 76px)`
  - Section Headings: `clamp(36px, 4.8vw, 88px)`
  - Subheadings: `clamp(24px, 2.6vw, 40px)`

## 4. Grid, Spacing & Motion Language
- **Container**: Max-width `1440px`, fluid horizontal gutters `clamp(1rem, 4vw, 3.5rem)`.
- **Hairline Architecture**: `1px` structural borders (`--border-light` / `--border-dark`), crisp `2px`–`4px` corner radii matching fabricated acrylic/metal corners (no generic pill spam).
- **Motion Curve**: Architectural deceleration `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Micro-interactions: `180ms–260ms`
  - Editorial reveals: `550ms–800ms`
  - Stage transitions: `900ms–1200ms`
- **Accessibility**: All spatial transforms honor `@media (prefers-reduced-motion: reduce)`; auto-playing hero sequences provide an explicit Pause/Play button.
