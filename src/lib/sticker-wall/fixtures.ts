import { DEFAULT_PLACEMENT_OPTIONS, findPlacement, WallState } from './placement';
import { makeRng } from './rng';
import type { PublicManifestV1, PublicStickerV1 } from './types';

// Made-up stickers for building and testing the wall. They are generated shapes, not real artwork.
export const FIXTURE_SIZES = { small: 100, medium: 1000, large: 5000 } as const;
export type FixtureSize = keyof typeof FIXTURE_SIZES;

const COLORS = ['#141414', '#B74438', '#E4BD25', '#438CA9', '#A6A6A6'];
const SHAPES = ['circle', 'square', 'hex', 'shield', 'diamond'] as const;
const CATEGORIES = ['Places', 'Brands', 'Events', 'Interests'];
const WORDS = ['Summit', 'Harbor', 'Ridge', 'Compass', 'Anchor', 'Ember', 'Atlas', 'Cedar', 'Signal', 'Orbit', 'Delta', 'Falcon', 'Granite', 'Lantern', 'Meridian', 'North'];

function shapePath(shape: (typeof SHAPES)[number]): string {
  switch (shape) {
    case 'circle': return '<circle cx="50" cy="50" r="46"/>';
    case 'square': return '<rect x="6" y="6" width="88" height="88" rx="14"/>';
    case 'hex': return '<polygon points="50,4 92,27 92,73 50,96 8,73 8,27"/>';
    case 'shield': return '<path d="M12 10h76v44c0 20-20 34-38 40C32 88 12 74 12 54z"/>';
    default: return '<polygon points="50,4 96,50 50,96 4,50"/>';
  }
}

/** A tiny SVG picture, returned as a data address so a fixture needs no files. */
export function fixtureArt(shape: (typeof SHAPES)[number], fill: string, glyph: string): string {
  const ink = fill === '#141414' || fill === '#B74438' || fill === '#438CA9' ? '#F4F4F4' : '#141414';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="${fill}" stroke="#F4F4F4" stroke-width="3">${shapePath(shape)}</g>` +
    `<text x="50" y="62" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="34" fill="${ink}">${glyph}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export function makeFixture(count: number, seed = 20261204): PublicManifestV1 {
  const rng = makeRng(seed);
  const state = new WallState();
  const stickers: PublicStickerV1[] = [];
  for (let i = 0; i < count; i++) {
    const shape = SHAPES[Math.floor(rng() * SHAPES.length)];
    const fill = COLORS[Math.floor(rng() * COLORS.length)];
    const word = WORDS[Math.floor(rng() * WORDS.length)];
    const width = Math.round(90 + rng() * 110);
    const height = Math.round(width * (0.85 + rng() * 0.3));
    const result = findPlacement(state, { width, height, seed: Math.floor(rng() * 2 ** 31) }, DEFAULT_PLACEMENT_OPTIONS);
    if (!result.ok) continue; // a failed spot is skipped, never overlapped
    const id = 'fx-' + String(i + 1).padStart(5, '0');
    const placement = { ...result.placement, zIndex: i };
    state.add(id, placement);
    stickers.push({
      id,
      title: `${word} ${i + 1}`,
      description: 'Fixture sticker used to test the wall. Not real artwork.',
      tags: [word.toLowerCase(), shape],
      category: CATEGORIES[i % CATEGORIES.length],
      image: { src: fixtureArt(shape, fill, word[0]), width: 100, height: 100 },
      placement,
    });
  }
  return { schemaVersion: 1, title: 'Sticker Wall (fixture)', generatedAt: '2026-12-04T00:00:00.000Z', stickers };
}
