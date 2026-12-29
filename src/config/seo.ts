import { BUSINESS } from './business';

export const SEO_CONFIG = {
  siteName: import.meta.env.PUBLIC_SITE_NAME || BUSINESS.name,
  siteUrl: (import.meta.env.SITE_URL || 'https://umeshenterprisespune.com').replace(/\/$/, ''),
  defaultTitle: 'Umesh Enterprises | Corporate Branding, Printing & Signage in Pune',
  titleTemplate: '%s | Umesh Enterprises Pune',
  defaultDescription:
    'Established in Pune in 2011, Umesh Enterprises delivers end-to-end corporate branding, commercial digital & offset printing, 3D & LED signage, laser cutting, and on-site installation.',
  locale: 'en_IN',
  defaultOgImage: '/media/hero/hero-signage.webp',
  localKeywords: [
    'Corporate branding services in Pune',
    'Signage manufacturers in Pune',
    'Printing services in Pune',
    '3D signage in Pune',
    'LED signage in Pune',
    'Acrylic signage in Pune',
    'Laser cutting services in Pune',
    'Routing services in Pune',
    'UV printing in Pune',
    'Offset printing in Pune',
    'Vehicle branding in Pune',
    'Office branding in Pune',
    'Outdoor branding in Pune',
    'Industrial safety signage in Pune',
    'Graphic design services in Pune'
  ]
} as const;
