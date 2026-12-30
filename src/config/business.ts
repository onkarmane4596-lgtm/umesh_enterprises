import type { BusinessConfig } from '@/types/business';

export const BUSINESS: BusinessConfig = {
  name: 'Umesh Enterprises',
  legacyName: 'Lakshy Creation',
  establishedDate: '2011-01-01',
  establishedYear: 2011,
  establishedLabel: 'January 2011',
  tagline: 'From Imagination to Installation',
  overview:
    'Established in January 2011 in Pune (originally as Lakshy Creation), Umesh Enterprises specialises in indoor and outdoor corporate branding, graphic design, commercial digital and offset printing, custom signage, routing, laser cutting, and on-site installation.',
  phoneDisplay: '+91 90113 39821',
  phoneHref: 'tel:+919011339821',
  whatsappNumber: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '919011339821',
  whatsappUrl: `https://wa.me/${import.meta.env.PUBLIC_WHATSAPP_NUMBER || '919011339821'}`,
  email: 'info@umeshenterprisespune.com',
  emailHref: 'mailto:info@umeshenterprisespune.com',
  facebookUrl: 'https://www.facebook.com/umeshenterprisespune/',
  address: {
    street: 'Shop No. 1, Kachole House, Sr. No. 29/3, Plot No. 3, Old Mundhwa Rd',
    locality: 'Tukaram Nagar, Kharadi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411014',
    country: 'India',
    formatted:
      'Shop No. 1, Kachole House, Sr. No. 29/3, Plot No. 3, Old Mundhwa Rd, Tukaram Nagar, Kharadi, Pune, Maharashtra 411014, India',
    shortFormatted: 'Kachole House, Old Mundhwa Rd, Kharadi, Pune 411014'
  },
  coordinates: {
    lat: 18.5517817,
    lng: 73.9293289
  },
  mapsDirectionsUrl: 'https://maps.app.goo.gl/4cUXdjTXpX8Sz3GW6',
  mapsEmbedQuery:
    'Umesh Enterprises Pune, Shop No.1, Kachole House, Old Mundhwa Rd, Kharadi, Pune, Maharashtra 411014',
  credit: {
    prefix: 'Powered by',
    name: 'TECHSARTHI'
  }
};
