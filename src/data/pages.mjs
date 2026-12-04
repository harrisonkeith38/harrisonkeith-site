// Every page on the site, in menu order. This one list drives three things:
//   1. the menu (Header.astro),
//   2. which pages get built (src/pages/[section].astro), and
//   3. what the live site does with pages that are not published yet (astro.config.mjs).
//
// stage: 'live'    the page is public everywhere.
//        'preview' the page appears in the menu and loads on your computer and on Vercel preview links,
//                  but is left out of the production site. On production its address redirects to Home.
//
// To roll a page out: change its stage from 'preview' to 'live', check the preview link, then publish.
// To add a page: add a row here. If it needs its own file, put it in src/pages/. If it is one of the
// framework pages below, add a view in src/views/ and register it in src/pages/[section].astro.
//
// "icon" is a file name in src/assets/icons/ (without .svg).

/** @type {{ id: string, href: string, label: string, icon: string, stage: 'live' | 'preview', view?: string, inMenu?: boolean }[]} */
export const pages = [
  { id: 'home', href: '/', label: 'Home', icon: 'system-grid', stage: 'live' },
  { id: 'path', href: '/path', label: 'My Path', icon: 'direction', stage: 'live' },
  { id: 'projects', href: '/projects', label: 'My Projects', icon: 'product', stage: 'live' },
  // My Interests is switched off for now. vercel.json redirects /interests to Home meanwhile; remove that redirect when the page returns. To bring it back, remove the two slashes below (the view and data files are kept).
  // { id: 'interests', href: '/interests', label: 'My Interests', icon: 'experience', stage: 'preview', view: 'interests' },
  // Sticker Wall is built on preview first. It is not in the menu (inMenu: false); it is reached from a footer button. Change stage to 'live' only when approved.
  { id: 'stickers', href: '/stickers', label: 'Stickers', icon: 'experience', stage: 'preview', view: 'stickers', inMenu: false },
  { id: 'brand', href: '/brand', label: 'My Brand', icon: 'identity', stage: 'live' },
  { id: 'contact', href: '/contact', label: 'Contact', icon: 'communication', stage: 'live' },
];

// Preview pages show everywhere except the production deployment of the live site.
// Override with SHOW_PREVIEW_PAGES=1 (show) or SHOW_PREVIEW_PAGES=0 (hide) when building.
const override = process.env.SHOW_PREVIEW_PAGES;
export const showPreviewPages = override === '1' ? true : override === '0' ? false : process.env.VERCEL_ENV !== 'production';

/** Is this page published in the current build? */
export const isPublished = (page) => page.stage === 'live' || showPreviewPages;

/** Pages that appear in the menu of the current build, in order. */
export const menuPages = pages.filter((p) => isPublished(p) && p.inMenu !== false);

/** Is this page published in the current build? Used for links outside the menu, like the footer. */
export const isPageLive = (id) => pages.some((p) => p.id === id && isPublished(p));

/** Pages that are not published in this build: their addresses redirect to Home. */
export const hiddenPages = pages.filter((p) => !isPublished(p));
