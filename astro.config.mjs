import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change this to the real domain before deploying.
// Canonical links, the sitemap and social previews are built from it.
export default defineConfig({
  site: 'https://amjadbenessafi.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
