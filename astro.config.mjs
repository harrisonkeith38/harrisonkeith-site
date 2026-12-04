import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { hiddenPages, showPreviewPages } from './src/data/pages.mjs';

// Pages that are not published in this build send visitors to Home (see src/data/pages.mjs).
const redirects = Object.fromEntries(hiddenPages.map((p) => [p.href, '/']));

// https://astro.build/config
export default defineConfig({
  site: 'https://jharrisonkeith.com',
  integrations: [tailwind()],
  // Lets preview-only code be left out of a production build entirely (see src/pages/[section].astro).
  vite: { define: { __SHOW_PREVIEW_PAGES__: JSON.stringify(showPreviewPages) } },
  redirects,
});
