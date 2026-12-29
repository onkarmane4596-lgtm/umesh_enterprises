import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'generated-assets.json');
const LOGO_PATH = path.join(ROOT, 'public', 'brand', 'original', '152 x 62 px_UE Logo.png');

async function main() {
  const errors = [];
  try {
    await fs.access(LOGO_PATH);
  } catch {
    errors.push('Missing original logo at public/brand/original/152 x 62 px_UE Logo.png');
  }

  try {
    const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
    const manifest = JSON.parse(raw);
    if (!Array.isArray(manifest.projects)) errors.push('generated-assets.json: projects must be an array');
    if (!Array.isArray(manifest.standaloneImages)) {
      errors.push('generated-assets.json: standaloneImages must be an array');
    }
    if (!Array.isArray(manifest.clients)) errors.push('generated-assets.json: clients must be an array');
  } catch (err) {
    errors.push(`Cannot read or parse generated-assets.json: ${err.message}`);
  }

  if (errors.length > 0) {
    console.error('[content:validate] Validation errors:\n - ' + errors.join('\n - '));
    process.exit(1);
  }

  console.log('[content:validate] All core assets and manifests verified.');
}

main();
