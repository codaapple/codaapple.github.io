import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://zoewelli.de',
  integrations: [svelte(), sitemap()],
  // Alte Adressen, die noch irgendwo verlinkt sein können
  redirects: {
    '/about': '/#werdegang',
  },
});
