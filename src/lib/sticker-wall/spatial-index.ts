import { bounds, rectsIntersect } from './geometry';
import type { PlacementV1, WorldRect } from './types';

/** Uniform grid over world space. Items are stored in every cell their bounds touch. */
export class SpatialIndex<T extends { id: string; placement: Pick<PlacementV1, 'x' | 'y' | 'width' | 'height' | 'rotationDegrees'> }> {
  private cells = new Map<string, T[]>();
  private boxes = new Map<string, WorldRect>();

  constructor(private cellSize = 200) {}

  private key(ix: number, iy: number) {
    return ix + ',' + iy;
  }

  private range(r: WorldRect) {
    const s = this.cellSize;
    return [Math.floor(r.minX / s), Math.floor(r.maxX / s), Math.floor(r.minY / s), Math.floor(r.maxY / s)];
  }

  add(item: T): void {
    const box = bounds(item.placement);
    this.boxes.set(item.id, box);
    const [x0, x1, y0, y1] = this.range(box);
    for (let ix = x0; ix <= x1; ix++) {
      for (let iy = y0; iy <= y1; iy++) {
        const k = this.key(ix, iy);
        const list = this.cells.get(k);
        if (list) list.push(item);
        else this.cells.set(k, [item]);
      }
    }
  }

  /** Every item whose rotated bounds intersect `r`. Each item appears once. */
  query(r: WorldRect): T[] {
    const seen = new Set<string>();
    const out: T[] = [];
    const [x0, x1, y0, y1] = this.range(r);
    // A huge query rectangle would visit millions of empty cells, so scan the items directly instead.
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > 4096) {
      for (const list of this.cells.values()) {
        for (const item of list) {
          if (seen.has(item.id)) continue;
          seen.add(item.id);
          if (rectsIntersect(this.boxes.get(item.id)!, r)) out.push(item);
        }
      }
      return out;
    }
    for (let ix = x0; ix <= x1; ix++) {
      for (let iy = y0; iy <= y1; iy++) {
        const list = this.cells.get(this.key(ix, iy));
        if (!list) continue;
        for (const item of list) {
          if (seen.has(item.id)) continue;
          seen.add(item.id);
          if (rectsIntersect(this.boxes.get(item.id)!, r)) out.push(item);
        }
      }
    }
    return out;
  }
}
