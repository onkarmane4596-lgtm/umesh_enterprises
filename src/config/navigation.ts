import type { ServiceSlug } from '@/types/services';

export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface MegaMenuService {
  index: string;
  slug: ServiceSlug;
  label: string;
  summary: string;
  href: string;
  previewImage: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/', hasMegaMenu: true },
  { label: 'Our Work', href: '/projects/' },
  { label: 'Infrastructure', href: '/infrastructure/' },
  { label: 'Contact', href: '/contact/' }
];

export const PRIMARY_CTA = {
  label: 'Get a Quote',
  href: '/request-quote/'
} as const;

export const MEGA_MENU_SERVICES: MegaMenuService[] = [
  {
    index: '01',
    slug: 'corporate-branding',
    label: 'Corporate Branding',
    summary: 'Indoor, outdoor, retail, mall & vehicle environmental graphics.',
    href: '/services/corporate-branding/',
    previewImage: '/media/services/corporate-branding.webp'
  },
  {
    index: '02',
    slug: 'signage-solutions',
    label: 'Signage Solutions',
    summary: '2D, 3D, LED, acrylic, industrial safety & reflective signage.',
    href: '/services/signage-solutions/',
    previewImage: '/media/hero/hero-signage.webp'
  },
  {
    index: '03',
    slug: 'printing-solutions',
    label: 'Printing Solutions',
    summary: 'UV, latex, eco-solvent, offset, digital colour & short-run print.',
    href: '/services/printing-solutions/',
    previewImage: '/media/hero/hero-printing.webp'
  },
  {
    index: '04',
    slug: 'graphic-design',
    label: 'Graphic Design',
    summary: 'Logos, brochures, stationery & print-ready production artwork.',
    href: '/services/graphic-design/',
    previewImage: '/media/services/graphic-design.webp'
  },
  {
    index: '05',
    slug: 'routing-laser-cutting',
    label: 'Routing & Laser Cutting',
    summary: 'Precision CNC routing, laser cutting & custom dimensional cutouts.',
    href: '/services/routing-laser-cutting/',
    previewImage: '/media/hero/hero-laser.webp'
  },
  {
    index: '06',
    slug: 'installation',
    label: 'Installation Services',
    summary: 'Coordinated on-site signage, graphics & corporate rollouts.',
    href: '/services/installation/',
    previewImage: '/media/services/installation.webp'
  }
];

export const FOOTER_LINKS = {
  company: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Our Work', href: '/projects/' },
    { label: 'Industries', href: '/industries/' },
    { label: 'Infrastructure', href: '/infrastructure/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Request a Quote', href: '/request-quote/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' }
  ]
} as const;
