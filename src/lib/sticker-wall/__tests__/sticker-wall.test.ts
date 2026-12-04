import { describe, expect, it } from 'vitest';
import { bounds, collides } from '../geometry';
import { makeFixture } from '../fixtures';
import { DEFAULT_PLACEMENT_OPTIONS, findPlacement, WallState } from '../placement';
import { validateManifest } from '../schema';
import { searchStickers } from '../search';
import { SpatialIndex } from '../spatial-index';
import { fitRect, visibleRect, zoomAt } from '../viewport';

const box = (x: number, y: number, w = 100, h = 100, r = 0) => ({ x, y, width: w, height: h, rotationDegrees: r });

describe('collision geometry', () => {
  it('detects overlap and containment', () => {
    expect(collides(box(0, 0), box(50, 0))).toBe(true);
    expect(collides(box(0, 0, 200, 200), box(0, 0, 20, 20))).toBe(true);
  });
  it('treats touching edges as clear when the gutter is zero, and as a collision when a gutter is required', () => {
    expect(collides(box(0, 0), box(100, 0), 0)).toBe(false);
    expect(collides(box(0, 0), box(100, 0), 10)).toBe(true);
    expect(collides(box(0, 0), box(110, 0), 10)).toBe(false);
  });
  it('handles a near miss between rotated rectangles', () => {
    expect(collides(box(0, 0, 100, 20, 45), box(20, 0, 100, 20, 45), 0)).toBe(true);
    expect(collides(box(0, 0, 100, 20, 45), box(80, 0, 100, 20, 45), 0)).toBe(false);
    expect(collides(box(0, 0, 100, 20, 0), box(0, 40, 100, 20, 0), 0)).toBe(false);
    expect(collides(box(0, 0, 100, 20, 45), box(0, 90, 100, 20, 45), 0)).toBe(false);
  });
  it('corners and a diagonal box agree', () => {
    const b = bounds(box(0, 0, 100, 100, 45));
    expect(b.maxX).toBeCloseTo(70.71, 1);
  });
});

describe('spatial index', () => {
  it('returns the same set as a brute-force scan', () => {
    const items = Array.from({ length: 300 }, (_, i) => ({ id: 'a' + i, placement: box((i * 37) % 900, (i * 53) % 700, 60 + (i % 5) * 10, 70, (i * 11) % 30) }));
    const idx = new SpatialIndex(200);
    items.forEach((it) => idx.add(it));
    const r = { minX: 200, minY: 150, maxX: 520, maxY: 400 };
    const brute = items.filter((it) => {
      const b = bounds(it.placement);
      return b.minX <= r.maxX && b.maxX >= r.minX && b.minY <= r.maxY && b.maxY >= r.minY;
    });
    expect(idx.query(r).map((i) => i.id).sort()).toEqual(brute.map((i) => i.id).sort());
  });
});

describe('placement engine', () => {
  it('never overlaps: 400 stickers, every pair clear by the gutter', () => {
    const m = makeFixture(400, 7);
    expect(m.stickers.length).toBeGreaterThan(380);
    const gutter = DEFAULT_PLACEMENT_OPTIONS.gutter;
    for (let i = 0; i < m.stickers.length; i++) {
      for (let j = i + 1; j < m.stickers.length; j++) {
        const a = m.stickers[i].placement;
        const b = m.stickers[j].placement;
        if (Math.abs(a.x - b.x) > 600 || Math.abs(a.y - b.y) > 600) continue;
        expect(collides(a, b, gutter)).toBe(false);
      }
    }
  });
  it('keeps finding room as the wall grows: 1500 requested, none skipped', () => {
    expect(makeFixture(1500, 21).stickers.length).toBe(1500);
    expect(makeFixture(400, 5).stickers.length).toBe(400);
  });
  it('is deterministic for the same seed', () => {
    const a = makeFixture(60, 11).stickers.map((s) => s.placement);
    const b = makeFixture(60, 11).stickers.map((s) => s.placement);
    expect(a).toEqual(b);
    expect(makeFixture(60, 12).stickers.map((s) => s.placement)).not.toEqual(a);
  });
  it('does not move existing stickers when a new one is placed', () => {
    const m = makeFixture(30, 3);
    const before = JSON.stringify(m.stickers.map((s) => s.placement));
    const state = new WallState();
    m.stickers.forEach((s) => state.add(s.id, s.placement));
    findPlacement(state, { width: 100, height: 100, seed: 5 });
    expect(JSON.stringify(m.stickers.map((s) => s.placement))).toBe(before);
  });
  it('returns a typed failure instead of a collision when nothing fits', () => {
    const state = new WallState();
    state.add('big', { x: 0, y: 0, width: 100, height: 100, rotationDegrees: 0, zIndex: 0 });
    const r = findPlacement(state, { width: 100, height: 100, seed: 1 }, { ...DEFAULT_PLACEMENT_OPTIONS, maxAttempts: 50, gutter: 1e9 });
    expect(r).toEqual({ ok: false, reason: 'no-valid-position', attempts: 50 });
  });
});

describe('manifest schema', () => {
  it('accepts a generated fixture', () => {
    expect(validateManifest(makeFixture(20, 1))).toEqual([]);
  });
  it('rejects unknown versions, duplicate ids, bad sizes and unexpected (private) fields', () => {
    const m: any = makeFixture(3, 1);
    expect(validateManifest({ ...m, schemaVersion: 2 })).toContain('unsupported schemaVersion');
    const dup = { ...m, stickers: [m.stickers[0], m.stickers[0]] };
    expect(validateManifest(dup).join()).toContain('duplicate');
    const priv = { ...m, stickers: [{ ...m.stickers[0], sourceNotes: 'private', originalPath: '/Users/me/x.png' }] };
    expect(validateManifest(priv).join()).toContain('unexpected field "sourceNotes"');
    const bad = { ...m, stickers: [{ ...m.stickers[0], placement: { ...m.stickers[0].placement, width: -1 } }] };
    expect(validateManifest(bad).join()).toContain('size must be positive');
    const path = { ...m, stickers: [{ ...m.stickers[0], image: { src: 'file:///Users/me/a.png', width: 1, height: 1 } }] };
    expect(validateManifest(path).join()).toContain('safe public path');
  });
});

describe('search and viewport', () => {
  const m = makeFixture(50, 2);
  it('combines text and category filters', () => {
    const all = searchStickers(m.stickers, '');
    expect(all.length).toBe(m.stickers.length);
    const places = searchStickers(m.stickers, '', 'Places');
    expect(places.every((s) => s.category === 'Places')).toBe(true);
    expect(searchStickers(m.stickers, 'no-such-thing-xyz')).toEqual([]);
  });
  it('zooms around the pointer without moving the point under it', () => {
    const cam = { x: 100, y: 50, zoom: 1 };
    const next = zoomAt(cam, 2, 300, 200, 800, 600);
    const before = { x: cam.x + (300 - 400) / cam.zoom, y: cam.y + (200 - 300) / cam.zoom };
    const after = { x: next.x + (300 - 400) / next.zoom, y: next.y + (200 - 300) / next.zoom };
    expect(after.x).toBeCloseTo(before.x);
    expect(after.y).toBeCloseTo(before.y);
  });
  it('fits a rectangle and reports the visible area', () => {
    const cam = fitRect({ minX: -500, minY: -250, maxX: 500, maxY: 250 }, 1000, 500);
    const v = visibleRect(cam, 1000, 500);
    expect(v.minX).toBeLessThanOrEqual(-500);
    expect(v.maxX).toBeGreaterThanOrEqual(500);
  });
});
