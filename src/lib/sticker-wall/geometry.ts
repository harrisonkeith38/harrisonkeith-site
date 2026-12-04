import type { PlacementV1, WorldRect } from './types';

export interface Pt {
  x: number;
  y: number;
}

type Box = Pick<PlacementV1, 'x' | 'y' | 'width' | 'height' | 'rotationDegrees'>;

/** Corners of the rotated rectangle, grown by `pad` on every side. */
export function corners(p: Box, pad = 0): Pt[] {
  const hw = p.width / 2 + pad;
  const hh = p.height / 2 + pad;
  const r = (p.rotationDegrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh],
    [-hw, hh],
  ].map(([dx, dy]) => ({ x: p.x + dx * c - dy * s, y: p.y + dx * s + dy * c }));
}

/** Axis-aligned bounds of the rotated rectangle. */
export function bounds(p: Box, pad = 0): WorldRect {
  const pts = corners(p, pad);
  const xs = pts.map((q) => q.x);
  const ys = pts.map((q) => q.y);
  return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
}

function axes(pts: Pt[]): Pt[] {
  return [
    { x: pts[1].x - pts[0].x, y: pts[1].y - pts[0].y },
    { x: pts[3].x - pts[0].x, y: pts[3].y - pts[0].y },
  ];
}

function project(pts: Pt[], axis: Pt): [number, number] {
  let lo = Infinity;
  let hi = -Infinity;
  for (const q of pts) {
    const d = q.x * axis.x + q.y * axis.y;
    if (d < lo) lo = d;
    if (d > hi) hi = d;
  }
  return [lo, hi];
}

/**
 * Do two rotated rectangles come closer than `gutter`? Separating-axis test, with each rectangle
 * grown by half the gutter. Rectangles that exactly touch at the gutter distance do NOT collide.
 */
export function collides(a: Box, b: Box, gutter = 0): boolean {
  const pa = corners(a, gutter / 2);
  const pb = corners(b, gutter / 2);
  for (const axis of [...axes(pa), ...axes(pb)]) {
    const [aLo, aHi] = project(pa, axis);
    const [bLo, bHi] = project(pb, axis);
    const eps = 1e-9 * Math.hypot(axis.x, axis.y) * 1e3;
    if (aHi <= bLo + eps || bHi <= aLo + eps) return false;
  }
  return true;
}

export function rectsIntersect(a: WorldRect, b: WorldRect): boolean {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY;
}

export function unionRect(a: WorldRect | null, b: WorldRect): WorldRect {
  if (!a) return { ...b };
  return {
    minX: Math.min(a.minX, b.minX),
    minY: Math.min(a.minY, b.minY),
    maxX: Math.max(a.maxX, b.maxX),
    maxY: Math.max(a.maxY, b.maxY),
  };
}
