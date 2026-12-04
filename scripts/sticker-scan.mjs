// Production artifact scan for Sticker Wall. Run after `SHOW_PREVIEW_PAGES=0 npm run build`.
// Fails if the production build contains Studio code, fixture data, local paths or private-looking fields.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const forbidden = [
  [/sticker-wall-studio/i, 'Studio project name'],
  [/\/Users\/[A-Za-z0-9._-]+\//, 'local file path'],
  [/originalPath|sourceNotes|originals\//, 'private field or vault path'],
  [/fx-\d{5}/, 'fixture sticker id'],
  [/sw-wall|StickerWall/, 'wall component code (only allowed on a preview build)'],
];

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (/\.(html|js|css|json|svg|txt|xml|map)$/.test(name)) yield p;
  }
}

const problems = [];
let scanned = 0;
for (const file of files(root)) {
  scanned++;
  const text = readFileSync(file, 'utf8');
  for (const [re, label] of forbidden) if (re.test(text)) problems.push(`${file.replace(root, '')}: ${label}`);
}
console.log(`Scanned ${scanned} files in dist/.`);
if (problems.length) {
  console.error('FAIL:\n' + problems.join('\n'));
  process.exit(1);
}
console.log('PASS: no Studio code, fixture data, local paths or private fields in the production build.');
