import type { APIRoute } from 'astro';
import { SEO_CONFIG } from '@/config/seo';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || SEO_CONFIG.siteUrl).replace(/\/$/, '');
  const body = `User-agent: *
Allow: /
Disallow: /clients/

Sitemap: ${baseUrl}/sitemap-index.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
};
