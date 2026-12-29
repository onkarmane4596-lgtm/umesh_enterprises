import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = process.cwd();
const UPLOADS_DIR = path.join(ROOT, 'public', 'uploads');
const OUTPUT_MANIFEST = path.join(ROOT, 'src', 'data', 'generated-assets.json');

const GALLERY_CATEGORIES = [
  'branding',
  'signage',
  'printing',
  'designing',
  'laser-cutting',
  'installation'
];

const CATEGORY_LABELS = {
  branding: 'Corporate Branding',
  signage: 'Signage Solutions',
  printing: 'Printing Solutions',
  designing: 'Graphic Design',
  'laser-cutting': 'Routing & Laser Cutting',
  installation: 'Installation Services'
};

const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg']);
const VIDEO_EXTS = new Set(['.mp4', '.webm']);

async function exists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

function toPublicUrl(absPath) {
  const rel = path.relative(path.join(ROOT, 'public'), absPath).split(path.sep).join('/');
  return '/' + rel.split('/').map((seg) => encodeURIComponent(seg)).join('/');
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

async function getImageMeta(absPath) {
  const ext = path.extname(absPath).toLowerCase();
  const buf = await fs.readFile(absPath);
  const hash = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16);

  if (ext === '.svg') {
    return { width: 800, height: 600, orientation: 'landscape', hash };
  }

  try {
    const meta = await sharp(buf).metadata();
    const width = meta.width || 1200;
    const height = meta.height || 900;
    const orientation =
      Math.abs(width - height) <= Math.min(width, height) * 0.08
        ? 'square'
        : width > height
          ? 'landscape'
          : 'portrait';
    return { width, height, orientation, hash };
  } catch (err) {
    console.warn(`[assets:sync] Could not read metadata for ${absPath}:`, err.message);
    return { width: 1200, height: 900, orientation: 'landscape', hash };
  }
}

async function readJsonSafe(filePath) {
  if (!(await exists(filePath))) return null;
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[assets:sync] Invalid JSON in ${filePath}:`, err.message);
    return null;
  }
}

async function scanGallery() {
  const projects = [];
  const standaloneImages = [];
  const seenHashes = new Map();
  const duplicates = [];

  for (const category of GALLERY_CATEGORIES) {
    const catDir = path.join(UPLOADS_DIR, 'gallery', category);
    if (!(await exists(catDir))) continue;

    const entries = await fs.readdir(catDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = path.join(catDir, entry.name);

      if (entry.isDirectory()) {
        const subFiles = await fs.readdir(fullPath, { withFileTypes: true });
        const metaJson = await readJsonSafe(path.join(fullPath, 'project.json'));
        if (metaJson && metaJson.published === false) continue;

        const images = [];
        let videoUrl;
        for (const sub of subFiles) {
          if (!sub.isFile() || sub.name.startsWith('.')) continue;
          const ext = path.extname(sub.name).toLowerCase();
          const fileAbs = path.join(fullPath, sub.name);
          if (VIDEO_EXTS.has(ext) && !videoUrl) {
            videoUrl = toPublicUrl(fileAbs);
            continue;
          }
          if (!SUPPORTED_EXTS.has(ext)) continue;
          const info = await getImageMeta(fileAbs);
          if (seenHashes.has(info.hash)) {
            duplicates.push({ file: fileAbs, duplicateOf: seenHashes.get(info.hash) });
          } else {
            seenHashes.set(info.hash, fileAbs);
          }
          images.push({
            id: `${category}-${slugify(entry.name)}-${slugify(path.parse(sub.name).name)}-${info.hash.slice(0, 6)}`,
            src: toPublicUrl(fileAbs),
            alt: metaJson?.title
              ? `${metaJson.title} — ${CATEGORY_LABELS[category]} visual`
              : `${CATEGORY_LABELS[category]} work photograph`,
            width: info.width,
            height: info.height,
            orientation: info.orientation,
            category,
            isConceptVisual: false,
            _fileName: sub.name,
            _absPath: fileAbs,
            _hash: info.hash
          });
        }

        if (images.length === 0) continue;

        images.sort((a, b) => {
          const aCover = /^cover\./i.test(a._fileName) ? -1 : 0;
          const bCover = /^cover\./i.test(b._fileName) ? -1 : 0;
          if (aCover !== bCover) return aCover - bCover;
          return a._fileName.localeCompare(b._fileName);
        });

        const cleanImages = images.map(({ _fileName, _absPath, _hash, ...rest }) => rest);
        const slug = slugify(metaJson?.slug || entry.name);
        projects.push({
          id: `proj-${category}-${slug}`,
          slug,
          title: metaJson?.title || `${CATEGORY_LABELS[category]} Showcase`,
          clientName: metaJson?.clientName,
          category,
          categoryLabel: CATEGORY_LABELS[category],
          location: metaJson?.location,
          year: metaJson?.year,
          shortDescription: metaJson?.shortDescription,
          description: metaJson?.description,
          challenge: metaJson?.challenge,
          solution: metaJson?.solution,
          materials: metaJson?.materials,
          services: metaJson?.services,
          coverImage: cleanImages[0],
          gallery: cleanImages,
          video: videoUrl,
          featured: Boolean(metaJson?.featured),
          published: metaJson?.published !== false,
          sortOrder: typeof metaJson?.sortOrder === 'number' ? metaJson.sortOrder : 100,
          seoTitle: metaJson?.seoTitle,
          seoDescription: metaJson?.seoDescription,
          hasFullCaseStudy: Boolean(metaJson?.title && (metaJson?.description || metaJson?.shortDescription))
        });
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (!SUPPORTED_EXTS.has(ext)) continue;
        const info = await getImageMeta(fullPath);
        if (seenHashes.has(info.hash)) {
          duplicates.push({ file: fullPath, duplicateOf: seenHashes.get(info.hash) });
        } else {
          seenHashes.set(info.hash, fullPath);
        }
        standaloneImages.push({
          id: `${category}-${slugify(path.parse(entry.name).name)}-${info.hash.slice(0, 6)}`,
          src: toPublicUrl(fullPath),
          alt: `${CATEGORY_LABELS[category]} project photograph`,
          width: info.width,
          height: info.height,
          orientation: info.orientation,
          category,
          isConceptVisual: false
        });
      }
    }
  }

  projects.sort((a, b) => a.sortOrder - b.sortOrder);
  return { projects, standaloneImages, duplicates };
}

async function scanSimpleFolder(subFolder) {
  const dir = path.join(UPLOADS_DIR, subFolder);
  if (!(await exists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith('.')) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!SUPPORTED_EXTS.has(ext)) continue;
    const abs = path.join(dir, entry.name);
    const info = await getImageMeta(abs);
    results.push({
      id: `${subFolder}-${slugify(path.parse(entry.name).name)}-${info.hash.slice(0, 6)}`,
      fileName: entry.name,
      src: toPublicUrl(abs),
      width: info.width,
      height: info.height,
      orientation: info.orientation
    });
  }
  return results;
}

async function scanClients() {
  const clientsDir = path.join(UPLOADS_DIR, 'clients');
  if (!(await exists(clientsDir))) return [];
  const metaList = await readJsonSafe(path.join(clientsDir, 'clients.json'));
  if (Array.isArray(metaList)) {
    return metaList
      .filter((c) => c && c.published !== false && c.logo)
      .map((c, idx) => ({
        id: c.id || `client-${idx + 1}`,
        name: c.name || 'Client Partner',
        logo: c.logo.startsWith('/') ? c.logo : `/uploads/clients/${encodeURIComponent(c.logo)}`,
        website: c.website,
        industry: c.industry,
        featured: Boolean(c.featured),
        published: true,
        sortOrder: typeof c.sortOrder === 'number' ? c.sortOrder : idx + 1
      }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  // Only expose uploaded files with generic non-fabricated label if no clients.json
  const files = await scanSimpleFolder('clients');
  return files.map((file, idx) => ({
    id: file.id,
    name: `Partner ${idx + 1}`,
    logo: file.src,
    featured: true,
    published: true,
    sortOrder: idx + 1
  }));
}

async function main() {
  const { projects, standaloneImages, duplicates } = await scanGallery();
  const clients = await scanClients();
  const machineryImages = await scanSimpleFolder('machinery');
  const infrastructureImages = await scanSimpleFolder('infrastructure');

  const manifest = {
    generatedAt: new Date().toISOString(),
    projects,
    standaloneImages,
    clients,
    machineryImages,
    infrastructureImages,
    duplicates
  };

  await fs.mkdir(path.dirname(OUTPUT_MANIFEST), { recursive: true });
  await fs.writeFile(OUTPUT_MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  console.log(
    `[assets:sync] Synced ${projects.length} project(s), ${standaloneImages.length} standalone gallery image(s), ${clients.length} client logo(s), ${infrastructureImages.length} infrastructure image(s).`
  );
  if (duplicates.length > 0) {
    console.warn(`[assets:sync] Detected ${duplicates.length} duplicate image hash(es).`);
  }
}

main().catch((err) => {
  console.error('[assets:sync] Failed:', err);
  process.exit(1);
});
