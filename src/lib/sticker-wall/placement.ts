import { bounds, collides, unionRect } from './geometry';
import { makeRng } from './rng';
import { SpatialIndex } from './spatial-index';
import type { PlacementV1, WorldRect } from './types';

// Placement algorithm version. Changing the algorithm means bumping this; existing placements are never recomputed.
export const PLACEMENT_ALGORITHM_VERSION = 1;

export interface PlacementOptions {
  gutter: number; // minimum clear space between neighbors, in world units
  maxRotationDegrees: number;
  maxAttempts: number;
  candidatesToScore: number; // how many valid candidates to compare before choosing
}

export const DEFAULT_PLACEMENT_OPTIONS: PlacementOptions = {
  gutter: 14,
  maxRotationDegrees: 14,
  maxAttempts: 600,
  candidatesToScore: 6,
};

export interface PlacementRequest {
  width: number;
  height: number;
  seed: number;
}

export type PlacementResult =
  | { ok: true; placement: Omit<PlacementV1, 'zIndex'> }
  | { ok: false; reason: 'no-valid-position'; attempts: number };

type Placed = { id: string; placement: PlacementV1 };

/** Mutable state for one wall: the spatial index plus the occupied bounds. */
export class WallState {
  readonly index = new SpatialIndex<Placed>(220);
  occupied: WorldRect | null = null;
  private areaSum = 0;
  count = 0;
  private cx = 0;
  private cy = 0;

  add(id: string, placement: PlacementV1): void {
    this.index.add({ id, placement });
    this.occupied = unionRect(this.occupied, bounds(placement));
    this.areaSum += placement.width * placement.height;
    this.cx += (placement.x - this.cx) / (this.count + 1);
    this.cy += (placement.y - this.cy) / (this.count + 1);
    this.count += 1;
  }

  /** Radius of a disc with the same area as the stickers so far, used to start the spiral near the frontier. */
  get radius(): number {
    return Math.sqrt(this.areaSum / Math.PI);
  }

  get center() {
    return { x: this.cx, y: this.cy };
  }
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/**
 * Find a spot that does not touch any placed sticker. Deterministic for the same state, request and options.
 * Never returns a colliding position: when nothing fits it returns a typed failure.
 */
export function findPlacement(state: WallState, req: PlacementRequest, opts: PlacementOptions = DEFAULT_PLACEMENT_OPTIONS): PlacementResult {
  const rng = makeRng(req.seed);
  const rotation = (rng() * 2 - 1) * opts.maxRotationDegrees;
  const { x: cx, y: cy } = state.center;
  const diag = Math.hypot(req.width, req.height);

  if (state.count === 0) {
    return { ok: true, placement: { x: 0, y: 0, width: req.width, height: req.height, rotationDegrees: round(rotation) } };
  }

  // Start the search just inside the frontier (the radius of a disc holding the stickers so far) and widen the
  // search band as attempts fail, so the engine keeps finding room however large the wall grows.
  const start = Math.max(state.radius * 0.6, diag * 0.5);
  const valid: { x: number; y: number; score: number }[] = [];
  let attempts = 0;
  const startAngle = rng() * Math.PI * 2;

  for (let k = 0; k < opts.maxAttempts; k++) {
    attempts++;
    const angle = startAngle + k * GOLDEN;
    const band = diag * (1 + k * 0.1) + state.radius * 0.5;
    const r = start + rng() * band;
    const x = round(cx + Math.cos(angle) * r);
    const y = round(cy + Math.sin(angle) * r);
    const candidate = { x, y, width: req.width, height: req.height, rotationDegrees: round(rotation) };

    // The gutter test grows each rectangle by half the gutter on every side, which can reach about 1.41x that
    // at a rotated corner, so search the neighborhood with a margin of twice the gutter to be safe.
    const near = state.index.query(bounds(candidate, opts.gutter * 2));
    if (near.some((n) => collides(candidate, n.placement, opts.gutter))) continue;

    // Compactness first, with a little seeded jitter so the result does not look like rings.
    valid.push({ x, y, score: Math.hypot(x - cx, y - cy) + rng() * diag * 0.15 });
    if (valid.length >= opts.candidatesToScore) break;
  }

  if (!valid.length) return { ok: false, reason: 'no-valid-position', attempts };
  valid.sort((a, b) => a.score - b.score);
  const best = valid[0];
  return { ok: true, placement: { x: best.x, y: best.y, width: req.width, height: req.height, rotationDegrees: round(rotation) } };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
