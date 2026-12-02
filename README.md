# jharrisonkeith.com

Harrison Keith's personal site. Static [Astro](https://astro.build) site with Tailwind CSS, hosted on Vercel.

## Pages

| Route | What it is | Edit |
| --- | --- | --- |
| `/` | Name, short intro, LinkedIn, headshot | `src/pages/index.astro` |
| `/path` | My Path: timeline with the year pinned while scrolling | `src/data/milestones.ts` |
| `/brand` | Logo, color, type, materials, topography, icons | `src/pages/brand.astro` |
| `/contact` | Photo, school email, LinkedIn, résumé request, location | `src/pages/contact.astro` |
| (404) | Not-found page | `src/pages/404.astro` |

My Projects is hidden: rename `src/pages/_projects.astro` back to `projects.astro`, restore its nav link in `Header.astro` and remove its redirect.

My Interests is hidden: rename `src/pages/_interests.astro` back to `interests.astro`, restore its nav link in `Header.astro` and remove its redirect.

`vercel.json` redirects old URLs (`/about`, `/connect`, `/career`, `/timeline`).

## Run it

```bash
npm install
npm run dev
npm run build
```

## Design

- Colors: Carbon, Concrete, Chalk, Signal Yellow, Racing Red, Alpine Blue (HK Brand Kit v02, in `brand/` and `tailwind.config.mjs`).
- Stripes: three equal bars, yellow, red, blue, skewed -12 degrees.
- Type: Panchang and General Sans (loaded from Fontshare) and Martian Mono, standing in for the kit's licensed fonts.
- Logo files in `public/brand/` are cut from Harrison's artwork.
- Timeline logos are in `src/assets/marks/`.

## Scripts

- `node scripts/topography.mjs`: redraws the background contour lines.
- `node scripts/og-image.mjs`: redraws the link preview image.
- `node scripts/career-map.mjs`: redraws the state map. The map (`src/components/CareerMap.astro`) is switched off for now.

## Publishing

Work on a branch, review the Vercel preview, then merge into `main`, which deploys to the live site. Contact is LinkedIn and the school email on `/contact`. Replace the school address (it may end after May 2027) once mail is set up for the domain.

Content rule: never add accomplishments, dates or roles that Harrison hasn't confirmed.

## Rolling out a new page

Every page is listed, in menu order, in `src/data/pages.mjs`. A page has a **stage**:

- `live`: public everywhere.
- `preview`: shows in the menu and loads on your computer and on Vercel preview links, with a yellow "Preview only" notice. It is **left out of the production site**, and its address redirects to Home there.

Production is detected from Vercel's `VERCEL_ENV`. To test the production behaviour locally, build with `VERCEL_ENV=production npm run build`; to force preview pages on or off, use `SHOW_PREVIEW_PAGES=1` or `0`.

**To publish a preview page:** change its `stage` to `'live'`, check the Vercel preview link, then merge to `main`.
**To add a page:** add a row to `pages.mjs`. A page with its own file goes in `src/pages/`. The two framework pages (My Projects, My Interests) are built from `src/views/` by `src/pages/[section].astro`; their content is in `src/data/projects.ts` and `src/data/interests.ts`.
With more than four pages, the full menu appears at 1100px and wider; below that the compact "Menu" dropdown is used.

## Planned

- On `/contact`, replace "Request résumé" with "Download résumé", using a separate, less detailed public copy that Harrison approves first. No phone number, clearance or unpublished work. Until then, no résumé file goes in this repository.
