// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://palatino-luxuryhomes.gr',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'el', 'tr'],
    routing: { prefixDefaultLocale: false },
  },
  // Old WordPress URLs → new structure (keeps Google rankings & shared links alive)
  redirects: {
    '/el/home': '/el/',
    '/en/home-6': '/',
    '/en': '/',
    '/el/houses-kokkali': '/el/homes/villa-kokkali/',
    '/el/house-alinda-1': '/el/homes/alinda-suite/',
    '/el/μεγάλο-σπίτι-άλιντα-2': '/el/homes/alinda-beach-house/',
    // Same URL percent-encoded: Cloudflare matches redirects on the encoded path
    '/el/%CE%BC%CE%B5%CE%B3%CE%AC%CE%BB%CE%BF-%CF%83%CF%80%CE%AF%CF%84%CE%B9-%CE%AC%CE%BB%CE%B9%CE%BD%CF%84%CE%B1-2': '/el/homes/alinda-beach-house/',
    '/homes/alinda-house': '/homes/alinda-beach-house/',
    '/el/homes/alinda-house': '/el/homes/alinda-beach-house/',
    '/tr/homes/alinda-house': '/tr/homes/alinda-beach-house/',
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', el: 'el', tr: 'tr' },
      },
    }),
  ],
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
