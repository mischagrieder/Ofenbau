// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export const SITE_URL = 'https://www.daetwyler-ofenbau.ch';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    // Alias der Altseite. Beide Slugs waren indexiert, einer bleibt kanonisch.
    '/speicher-und-kachelofen': {
      status: 301,
      destination: '/kachel-und-speicherofen',
    },
  },
});
