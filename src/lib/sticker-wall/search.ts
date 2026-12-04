import type { PublicStickerV1 } from './types';

/** Text search over title, description, tags and category, combined with an optional category filter. */
export function searchStickers(stickers: PublicStickerV1[], query: string, category = ''): PublicStickerV1[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return stickers.filter((s) => {
    if (category && s.category !== category) return false;
    if (!terms.length) return true;
    const hay = [s.title, s.description, s.category, ...(s.tags ?? [])].filter(Boolean).join(' ').toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}
