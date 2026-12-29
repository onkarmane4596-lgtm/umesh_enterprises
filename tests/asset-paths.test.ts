import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { BRAND } from '@/config/brand';
import { MEGA_MENU_SERVICES } from '@/config/navigation';
import { SEO_CONFIG } from '@/config/seo';
import { SERVICES } from '@/data/services';

describe('Public brand and service images', () => {
  const paths = new Set([
    BRAND.logo.primarySrc,
    BRAND.logo.fallbackSrc,
    SEO_CONFIG.defaultOgImage,
    ...SERVICES.map(({ heroImage }) => heroImage),
    ...MEGA_MENU_SERVICES.map(({ previewImage }) => previewImage)
  ]);

  it.each([...paths])('ships %s in public', (url) => {
    expect(existsSync(join('public', decodeURIComponent(url)))).toBe(true);
  });
});
