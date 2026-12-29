import type { ServiceSlug } from './services';

export type ProjectCategory =
  | 'branding'
  | 'signage'
  | 'printing'
  | 'designing'
  | 'laser-cutting'
  | 'installation';

export interface GalleryImage {
  id: string;
  src: string;
  webpSrc?: string;
  avifSrc?: string;
  thumbSrc?: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait' | 'square';
  category: ProjectCategory;
  isConceptVisual?: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  clientName?: string;
  category: ProjectCategory;
  categoryLabel: string;
  location?: string;
  year?: number;
  shortDescription?: string;
  description?: string;
  challenge?: string;
  solution?: string;
  materials?: string[];
  services?: ServiceSlug[];
  coverImage: GalleryImage;
  gallery: GalleryImage[];
  video?: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  seoTitle?: string;
  seoDescription?: string;
  hasFullCaseStudy: boolean;
}
