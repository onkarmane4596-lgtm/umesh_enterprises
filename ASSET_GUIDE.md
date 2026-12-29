# Umesh Enterprises — Asset Management Guide

This website includes an automated build-time asset pipeline so the business owner can add real project photographs, client logos, machinery photos, and videos without editing any code or React components.

## 1. Original Logo
- **Original file**: `reference/original-logo/152 x 62 px_UE Logo.png` (preserved untouched).
- **Public copy**: `public/brand/original/152 x 62 px_UE Logo.png`.
- **Upgrading to an SVG later**: Place your approved vector logo at `public/brand/logo/ue-logo.svg` and update `logo.primarySrc` inside `src/config/brand.ts`.

## 2. Folder Structure for Uploads
Drop images into the matching category folder under `public/uploads/`:

| Folder | Purpose |
|---|---|
| `public/uploads/gallery/branding/` | Corporate office, retail, mall, and vehicle branding photos |
| `public/uploads/gallery/signage/` | 2D, 3D, LED, acrylic, safety, and reflective signage photos |
| `public/uploads/gallery/printing/` | UV, latex, eco-solvent, offset, brochure, and banner print photos |
| `public/uploads/gallery/designing/` | Logo, stationery, brochure, and print-ready artwork photos |
| `public/uploads/gallery/laser-cutting/` | CNC routing, laser cutting, and custom cut-out component photos |
| `public/uploads/gallery/installation/` | On-site installation and project execution photos |
| `public/uploads/clients/` | Approved client logos (SVG, PNG, WebP, JPG) |
| `public/uploads/machinery/` | Workshop printing, laser, and routing machinery photos |
| `public/uploads/infrastructure/` | Facility and workshop interior photos |
| `public/uploads/videos/` | Showreel or project execution videos (MP4/WebM) |

Supported image formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.svg`.

## 3. Adding Simple Folder Photos (No JSON Needed)
1. Copy your photos into `public/uploads/gallery/<category>/` (for example `public/uploads/gallery/signage/led-sign-01.jpg`).
2. Run `npm run assets:sync` (also runs automatically during `npm run build`).
3. The photos appear automatically in the Portfolio gallery under that category without inventing client names or fake descriptions.

## 4. Creating a Full Project Case Study (`project.json`)
To group multiple photos into a dedicated project card and `/projects/<slug>/` detail page, create a subfolder inside a category folder:

```text
public/uploads/gallery/signage/pune-corporate-reception-signage/
  cover.jpg
  detail-01.jpg
  detail-02.jpg
  project.json
```

Example `project.json`:
```json
{
  "title": "Corporate Reception 3D Acrylic Signage",
  "category": "signage",
  "location": "Viman Nagar, Pune",
  "year": 2026,
  "shortDescription": "Illuminated brushed-metal and acrylic reception lettering.",
  "materials": ["Cast Acrylic", "Brushed Stainless Steel", "Warm LED Modules"],
  "services": ["Signage Solutions", "Installation Services"],
  "featured": true,
  "published": true,
  "sortOrder": 1
}
```
- **To feature a project**: Set `"featured": true`.
- **To hide a project**: Set `"published": false`.

## 5. Adding Client Logos
1. Add SVG, transparent PNG, or WebP logos to `public/uploads/clients/`.
2. Optionally create `public/uploads/clients/clients.json` to specify exact display names, industries, and order:
```json
[
  {
    "id": "client-1",
    "name": "Approved Client Name",
    "logo": "client-logo.svg",
    "industry": "IT & Corporate",
    "featured": true,
    "published": true,
    "sortOrder": 1
  }
]
```
3. When `public/uploads/clients/` has no published entries, the Clients section and `/clients/` route remain automatically hidden.

## 6. Optimizing, Syncing & Rebuilding
- Sync asset manifest only: `npm run assets:sync`
- Generate responsive WebP & AVIF thumbnails (strips EXIF metadata, preserves originals, skips already-generated files): `npm run assets:optimize`
- Validate content & manifests: `npm run content:validate`
- Full production build (syncs + optimizes + builds Astro site): `npm run build`
