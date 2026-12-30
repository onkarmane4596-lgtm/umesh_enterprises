export interface BusinessAddress {
  street: string;
  locality: string;
  city: string;
  state: string;
  postalCode?: string;
  country: string;
  formatted: string;
  shortFormatted: string;
}

export interface BusinessConfig {
  name: string;
  legacyName: string;
  establishedDate: string;
  establishedYear: number;
  establishedLabel: string;
  tagline: string;
  overview: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email: string;
  emailHref: string;
  facebookUrl: string;
  address: BusinessAddress;
  coordinates?: {
    lat: number;
    lng: number;
  };
  mapsDirectionsUrl: string;
  mapsEmbedQuery: string;
  credit: {
    prefix: string;
    name: string;
  };
}

export interface BusinessStatistic {
  id: string;
  label: string;
  value: string;
  verified: boolean;
  note?: string;
}

export interface MachineryItem {
  id: string;
  name: string;
  category: string;
  manufacturer?: string;
  model?: string;
  description: string;
  image?: string;
  specifications?: Record<string, string>;
  applications: string[];
  published: boolean;
}

export interface ClientItem {
  id: string;
  name: string;
  logo: string;
  website?: string;
  industry?: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  role?: string;
  company?: string;
  quote: string;
  service?: string;
  published: boolean;
}

export interface IndustrySector {
  id: string;
  slug: string;
  name: string;
  summary: string;
  applications: string[];
  recommendedServices: string[];
}
