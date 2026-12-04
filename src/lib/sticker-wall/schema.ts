import type { PublicManifestV1 } from './types';

const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const str = (v: unknown): v is string => typeof v === 'string';
const SAFE_SRC = /^(\/[A-Za-z0-9._\-\/]+|data:image\/(svg\+xml|webp|png|jpeg)[;,].*)$/;

/** Allowed keys. Anything else in a public record is an error, so a new private field can never leak by accident. */
const STICKER_KEYS = new Set(['id', 'title', 'description', 'tags', 'category', 'image', 'placement']);
const MANIFEST_KEYS = new Set(['schemaVersion', 'title', 'generatedAt', 'stickers']);

/** Returns a list of problems. An empty list means the manifest is valid. */
export function validateManifest(input: unknown): string[] {
  const errors: string[] = [];
  const m = input as Record<string, unknown>;
  if (!m || typeof m !== 'object') return ['manifest is not an object'];
  for (const k of Object.keys(m)) if (!MANIFEST_KEYS.has(k)) errors.push(`manifest has unexpected field "${k}"`);
  if (m.schemaVersion !== 1) errors.push('unsupported schemaVersion');
  if (!str(m.title)) errors.push('title must be text');
  if (!str(m.generatedAt)) errors.push('generatedAt must be text');
  if (!Array.isArray(m.stickers)) return [...errors, 'stickers must be a list'];

  const ids = new Set<string>();
  m.stickers.forEach((raw, i) => {
    const s = raw as Record<string, any>;
    const at = `stickers[${i}]`;
    if (!s || typeof s !== 'object') return errors.push(`${at} is not an object`);
    for (const k of Object.keys(s)) if (!STICKER_KEYS.has(k)) errors.push(`${at} has unexpected field "${k}"`);
    if (!str(s.id) || !s.id) errors.push(`${at}.id is required`);
    else if (ids.has(s.id)) errors.push(`${at}.id "${s.id}" is a duplicate`);
    else ids.add(s.id);
    for (const f of ['title', 'description', 'category']) if (s[f] !== undefined && !str(s[f])) errors.push(`${at}.${f} must be text`);
    if (s.tags !== undefined && !(Array.isArray(s.tags) && s.tags.every(str))) errors.push(`${at}.tags must be a list of text`);
    const im = s.image;
    if (!im || !str(im.src) || !SAFE_SRC.test(im.src)) errors.push(`${at}.image.src is missing or not a safe public path`);
    if (!im || !num(im.width) || !num(im.height) || im.width <= 0 || im.height <= 0) errors.push(`${at}.image needs positive width and height`);
    const p = s.placement;
    if (!p || !['x', 'y', 'width', 'height', 'rotationDegrees', 'zIndex'].every((k) => num(p[k]))) errors.push(`${at}.placement needs numeric x, y, width, height, rotationDegrees, zIndex`);
    else if (p.width <= 0 || p.height <= 0) errors.push(`${at}.placement size must be positive`);
  });
  return errors;
}

export function assertManifest(input: unknown): PublicManifestV1 {
  const errors = validateManifest(input);
  if (errors.length) throw new Error('Invalid sticker manifest:\n' + errors.slice(0, 10).join('\n'));
  return input as PublicManifestV1;
}
