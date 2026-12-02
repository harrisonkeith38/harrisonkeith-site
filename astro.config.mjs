import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { hiddenPages } from './src/data/pages.mjs';

// Pages that are not published in this build send visitors to Home (see src/data/pages.mjs).
const redirects = Object.fromEntries(hiddenPages.map((p) => [p.href, '/']));

// https://astro.build/config
export default defineConfig({
  site: 'https://jharrisonkeith.com',
  integrations: [tailwind()],
  redirects,
});
