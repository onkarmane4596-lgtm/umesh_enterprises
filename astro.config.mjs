import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
// Optional Vercel SSR adapter when enabling live API routes + Supabase persistence:
// import vercel from '@astrojs/vercel';

const siteUrl = process.env.SITE_URL?.trim() || 'https://umeshenterprisespune.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  // adapter: vercel({ imageService: true }), // Enable when switching to dynamic SSR API routes
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/clients/') && !page.includes('/404')
    })
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      chunkSizeWarningLimit: 700
    }
  }
});
