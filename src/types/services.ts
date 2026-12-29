export type ServiceSlug =
  | 'corporate-branding'
  | 'signage-solutions'
  | 'printing-solutions'
  | 'graphic-design'
  | 'routing-laser-cutting'
  | 'installation';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: ServiceSlug;
  index: string;
  slug: ServiceSlug;
  name: string;
  shortName: string;
  headline: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  artDirectionTheme: 'architectural' | 'illumination' | 'printflow' | 'stationery' | 'precision' | 'execution';
  heroImage: string;
  heroImageAlt: string;
  previewCaption: string;
  isConceptVisual: boolean;
  offerings: string[];
  applications: string[];
  materials: string[];
  industries: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  relatedSlugs: ServiceSlug[];
  seoTitle: string;
  seoDescription: string;
}
