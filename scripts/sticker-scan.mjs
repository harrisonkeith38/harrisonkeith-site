// Production artifact scan for Sticker Wall. Run after `SHOW_PREVIEW_PAGES=0 npm run build`.
// Fails if the production build contains Studio code, fixture code or data, local paths or private-looking fields,
// or if the published manifest points at a picture that is not in the build.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const forbidden = [
  [/sticker-wall-studio/i, 'Studio project name'],
  [/\/Users\/[A-Za-z0-9._-]+\//, 'local file path'],
  [/originalPath|sourceNotes|originals\//, 'private field or vault path'],
  [/fx-\d{5}/, 'fixture sticker id'],
  [/makeFixture|fixtureArt|Fixture sticker used to test/, 'fixture generator (previews only)'],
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
const manifest = JSON.parse(readFileSync(new URL('../src/data/sticker-wall/manifest.json', import.meta.url), 'utf8'));
for (const st of manifest.stickers) {
  try { statSync(join(root, st.image.src)); } catch { problems.push(`manifest picture missing from build: ${st.image.src}`); }
}
console.log(`Scanned ${scanned} files in dist/.`);
if (problems.length) {
  console.error('FAIL:\n' + problems.join('\n'));
  process.exit(1);
}
console.log('PASS: no Studio code, fixture data, local paths or private fields in the production build.');
