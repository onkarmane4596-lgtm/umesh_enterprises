import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const MEDIA_DIR = path.join(ROOT, 'public', 'media');
const GENERATED_DIR = path.join(MEDIA_DIR, 'generated');
const UPLOADS_DIR = path.join(ROOT, 'public', 'uploads');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'generated-assets.json');
const LOGO_SRC = path.join(ROOT, 'reference', 'original-logo', '152 x 62 px_UE Logo.png');
const FAVICON_DIR = path.join(ROOT, 'public', 'brand', 'favicon');

const RASTER_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const TARGET_WIDTHS = [480, 960, 1600];

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function ensureLogoAndFavicons() {
  if (!(await exists(LOGO_SRC))) return;
  await fs.mkdir(FAVICON_DIR, { recursive: true });
  await fs.mkdir(path.join(ROOT, 'public', 'brand', 'logo'), { recursive: true });

  // Lossless WebP copy of original logo preserving exact 152x62 px and colours
  const logoWebp = path.join(ROOT, 'public', 'brand', 'logo', 'ue-logo.webp');
  if (!(await exists(logoWebp))) {
    await sharp(LOGO_SRC).webp({ lossless: true }).toFile(logoWebp);
  }

  // Generate square favicon icons centred cleanly on neutral light/dark pad without stretching logo
  const fav32 = path.join(FAVICON_DIR, 'favicon-32x32.png');
  const fav192 = path.join(FAVICON_DIR, 'icon-192.png');
  const apple180 = path.join(FAVICON_DIR, 'apple-touch-icon.png');

  if (!(await exists(fav32))) {
    const resized = await sharp(LOGO_SRC).resize(28, 28, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } }).toBuffer();
    await sharp({ create: { width: 32, height: 32, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
      .composite([{ input: resized, gravity: 'center' }])
      .png()
      .toFile(fav32);
  }
  if (!(await exists(fav192))) {
    const resized = await sharp(LOGO_SRC).resize(152, 62, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } }).toBuffer();
    await sharp({ create: { width: 192, height: 192, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
      .composite([{ input: resized, gravity: 'center' }])
      .png()
      .toFile(fav192);
  }
  if (!(await exists(apple180))) {
    const resized = await sharp(LOGO_SRC).resize(148, 60, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } }).toBuffer();
    await sharp({ create: { width: 180, height: 180, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
      .composite([{ input: resized, gravity: 'center' }])
      .png()
      .toFile(apple180);
  }
}

async function walkFiles(dir) {
  if (!(await exists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (full.startsWith(GENERATED_DIR)) continue;
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(full)));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (RASTER_EXTS.has(ext)) {
        files.push(full);
      }
    }
  }
  return files;
}

async function optimizeImage(fileAbs, baseDir, prefix) {
  const rel = path.relative(baseDir, fileAbs);
  const parsed = path.parse(rel);
  const safeSubDir = path.join(GENERATED_DIR, prefix, parsed.dir);
  await fs.mkdir(safeSubDir, { recursive: true });

  const inputStat = await fs.stat(fileAbs);
  const meta = await sharp(fileAbs).metadata();
  const origWidth = meta.width || 1200;
  const derivatives = {};

  for (const w of TARGET_WIDTHS) {
    if (w > origWidth && w !== TARGET_WIDTHS[0]) continue;
    const width = Math.min(w, origWidth);
    const outWebp = path.join(safeSubDir, `${parsed.name}-${width}w.webp`);
    const outAvif = path.join(safeSubDir, `${parsed.name}-${width}w.avif`);

    const needsWebp = !(await exists(outWebp)) || (await fs.stat(outWebp)).mtimeMs < inputStat.mtimeMs;
    const needsAvif = !(await exists(outAvif)) || (await fs.stat(outAvif)).mtimeMs < inputStat.mtimeMs;

    if (needsWebp) {
      await sharp(fileAbs)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(outWebp);
    }

    if (needsAvif) {
      await sharp(fileAbs)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 62, effort: 3 })
        .toFile(outAvif);
    }

    const relWebp = '/' + path.relative(path.join(ROOT, 'public'), outWebp).split(path.sep).join('/');
    const relAvif = '/' + path.relative(path.join(ROOT, 'public'), outAvif).split(path.sep).join('/');
    derivatives[width] = { webp: relWebp, avif: relAvif };
  }

  return derivatives;
}

async function main() {
  await ensureLogoAndFavicons();
  await fs.mkdir(GENERATED_DIR, { recursive: true });

  const uploadFiles = await walkFiles(UPLOADS_DIR);
  const mediaFiles = await walkFiles(MEDIA_DIR);

  const derivativeMap = {};
  for (const file of uploadFiles) {
    const publicSrc =
      '/' +
      path
        .relative(path.join(ROOT, 'public'), file)
        .split(path.sep)
        .map((s) => encodeURIComponent(s))
        .join('/');
    derivativeMap[publicSrc] = await optimizeImage(file, UPLOADS_DIR, 'uploads');
  }

  for (const file of mediaFiles) {
    const publicSrc = '/' + path.relative(path.join(ROOT, 'public'), file).split(path.sep).join('/');
    derivativeMap[publicSrc] = await optimizeImage(file, MEDIA_DIR, 'media');
  }

  if (await exists(MANIFEST_PATH)) {
    const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
    manifest.optimizedAt = new Date().toISOString();
    manifest.derivatives = derivativeMap;
    await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  }

  console.log(
    `[assets:optimize] Processed ${uploadFiles.length} upload(s) and ${mediaFiles.length} media asset(s).`
  );
}

main().catch((err) => {
  console.error('[assets:optimize] Failed:', err);
  process.exit(1);
});
