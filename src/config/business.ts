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
    street: 'Tulja Bhavani Nagar',
    locality: 'Pune-Nagar Road',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    formatted: 'Tulja Bhavani Nagar, Pune-Nagar Road, Pune, Maharashtra, India',
    shortFormatted: 'Tulja Bhavani Nagar, Pune-Nagar Road, Pune'
  },
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Umesh+Enterprises+Tulja+Bhavani+Nagar+Pune+Nagar+Road+Pune+Maharashtra',
  mapsEmbedQuery: 'Tulja Bhavani Nagar, Pune-Nagar Road, Pune, Maharashtra',
  credit: {
    prefix: 'Powered by',
    name: 'TECHSARTHI'
  }
};
