import { BUSINESS } from '@/config/business';
import { SEO_CONFIG } from '@/config/seo';
import type { ServiceItem } from '@/types/services';

export function buildOrganizationSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS.name,
    alternateName: BUSINESS.legacyName,
    url: siteUrl,
    logo: `${siteUrl}/brand/original/152%20x%2062%20px_UE%20Logo.png`,
    foundingDate: BUSINESS.establishedDate,
    email: BUSINESS.email,
    telephone: BUSINESS.phoneDisplay,
    sameAs: [BUSINESS.facebookUrl]
  };
}

export function buildLocalBusinessSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS.name,
    image: `${siteUrl}${SEO_CONFIG.defaultOgImage}`,
    url: siteUrl,
    telephone: BUSINESS.phoneDisplay,
    email: BUSINESS.email,
    foundingDate: BUSINESS.establishedDate,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.locality}`,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      ...(BUSINESS.address.postalCode ? { postalCode: BUSINESS.address.postalCode } : {}),
      addressCountry: 'IN'
    },
    ...(BUSINESS.coordinates
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: BUSINESS.coordinates.lat,
            longitude: BUSINESS.coordinates.lng
          }
        }
      : {}),
    hasMap: BUSINESS.mapsDirectionsUrl,
    areaServed: {
      '@type': 'City',
      name: 'Pune'
    },
    sameAs: [BUSINESS.facebookUrl]
  };
}

export function buildWebSiteSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BUSINESS.name,
    url: siteUrl
  };
}

export function buildBreadcrumbSchema(
  siteUrl: string,
  items: Array<{ name: string; href: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.href}`
    }))
  };
}

export function buildServiceSchema(siteUrl: string, service: ServiceItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDescription,
    serviceType: service.offerings,
    provider: {
      '@type': 'LocalBusiness',
      name: BUSINESS.name,
      url: siteUrl
    },
    areaServed: {
      '@type': 'City',
      name: 'Pune'
    },
    url: `${siteUrl}/services/${service.slug}/`
  };
}

export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}
