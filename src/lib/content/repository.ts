import type { ProjectCategory, ProjectItem, GalleryImage } from '@/types/project';
import type { ClientItem, MachineryItem, TestimonialItem } from '@/types/business';
import { MANUAL_CLIENTS } from '@/data/clients';
import { getPublishedMachinery } from '@/data/machinery';
import { getPublishedTestimonials } from '@/data/testimonials';
import { SERVICES } from '@/data/services';
import generatedAssets from '@/data/generated-assets.json';

interface GeneratedManifest {
  projects: ProjectItem[];
  standaloneImages: GalleryImage[];
  clients: ClientItem[];
  machineryImages: Array<{ id: string; fileName: string; src: string; width: number; height: number }>;
  infrastructureImages: Array<{ id: string; fileName: string; src: string; width: number; height: number }>;
  derivatives?: Record<string, Record<string, { webp: string; avif: string }>>;
}

const manifest = generatedAssets as unknown as GeneratedManifest;

export type ContentSource = 'local' | 'supabase';

export function getContentSource(): ContentSource {
  return import.meta.env.CONTENT_SOURCE === 'supabase' ? 'supabase' : 'local';
}

export function getDerivativesForSrc(src: string): {
  webp?: string;
  avif?: string;
  thumbWebp?: string;
  srcSetWebp?: string;
  srcSetAvif?: string;
} {
  const map = manifest.derivatives?.[src];
  if (!map) return {};
  const widths = Object.keys(map)
    .map(Number)
    .sort((a, b) => a - b);
  if (widths.length === 0) return {};

  const largest = map[String(widths[widths.length - 1])];
  const smallest = map[String(widths[0])];

  return {
    webp: largest?.webp,
    avif: largest?.avif,
    thumbWebp: smallest?.webp,
    srcSetWebp: widths.map((w) => `${map[String(w)]?.webp} ${w}w`).join(', '),
    srcSetAvif: widths.map((w) => `${map[String(w)]?.avif} ${w}w`).join(', ')
  };
}

export function getPublishedProjects(): ProjectItem[] {
  return (manifest.projects || []).filter((p) => p.published);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getStandaloneGalleryImages(): GalleryImage[] {
  return manifest.standaloneImages || [];
}

/**
 * Returns real client-uploaded gallery items if present, otherwise returns clearly
 * labelled studio concept showcase items derived from our 6 capabilities so
 * the portfolio remains visually meaningful without inventing fake client work.
 */
export function getPortfolioShowcase(): {
  isRealWorkAvailable: boolean;
  projects: ProjectItem[];
  images: GalleryImage[];
} {
  const realProjects = getPublishedProjects();
  const realImages = getStandaloneGalleryImages();

  if (realProjects.length > 0 || realImages.length > 0) {
    const projectImages = realProjects.flatMap((p) => p.gallery);
    return {
      isRealWorkAvailable: true,
      projects: realProjects,
      images: [...projectImages, ...realImages]
    };
  }

  const categoryMap: Record<string, ProjectCategory> = {
    'corporate-branding': 'branding',
    'signage-solutions': 'signage',
    'printing-solutions': 'printing',
    'graphic-design': 'designing',
    'routing-laser-cutting': 'laser-cutting',
    installation: 'installation'
  };

  const conceptImages: GalleryImage[] = SERVICES.map((srv, idx) => ({
    id: `concept-${srv.slug}`,
    src: srv.heroImage,
    alt: srv.heroImageAlt,
    caption: `${srv.previewCaption} — ${srv.name}`,
    width: idx < 2 ? 1600 : 1200,
    height: 900,
    orientation: 'landscape',
    category: categoryMap[srv.slug] || 'branding',
    isConceptVisual: true
  }));

  return {
    isRealWorkAvailable: false,
    projects: [],
    images: conceptImages
  };
}

export function getPublishedClients(): ClientItem[] {
  const synced = (manifest.clients || []).filter((c) => c.published);
  const manual = MANUAL_CLIENTS.filter((c) => c.published);
  const combined = [...synced, ...manual];
  return combined.sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getMachineryRegistry(): {
  items: MachineryItem[];
  uploadedImages: typeof manifest.machineryImages;
  infrastructureImages: typeof manifest.infrastructureImages;
} {
  return {
    items: getPublishedMachinery(),
    uploadedImages: manifest.machineryImages || [],
    infrastructureImages: manifest.infrastructureImages || []
  };
}

export function getTestimonialsRegistry(): TestimonialItem[] {
  return getPublishedTestimonials();
}
