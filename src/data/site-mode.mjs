// One switch for the whole site.
//   true  = every address shows the "under construction" page and search engines are told not to index it
//           (the page is src/components/UnderConstruction.astro; the redirects are at the top of vercel.json).
//   false = the full site.
// To bring the site back: set this to false, and remove the first redirect, the headers block in vercel.json
// and public/robots.txt (or revert the commit that turned it on).
export const underConstruction = true;
