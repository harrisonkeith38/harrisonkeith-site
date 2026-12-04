import type { WorldRect } from './types';

export interface Camera {
  x: number; // world coordinate at the center of the screen
  y: number;
  zoom: number; // screen pixels per world unit
}

export const MIN_ZOOM = 0.05;
export const MAX_ZOOM = 4;

export const clampZoom = (z: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));

export function visibleRect(cam: Camera, screenW: number, screenH: number, margin = 0): WorldRect {
  const hw = screenW / 2 / cam.zoom + margin;
  const hh = screenH / 2 / cam.zoom + margin;
  return { minX: cam.x - hw, maxX: cam.x + hw, minY: cam.y - hh, maxY: cam.y + hh };
}

/** Zoom while keeping the world point under (sx, sy) fixed on screen. */
export function zoomAt(cam: Camera, factor: number, sx: number, sy: number, screenW: number, screenH: number): Camera {
  const zoom = clampZoom(cam.zoom * factor);
  const wx = cam.x + (sx - screenW / 2) / cam.zoom;
  const wy = cam.y + (sy - screenH / 2) / cam.zoom;
  return { zoom, x: wx - (sx - screenW / 2) / zoom, y: wy - (sy - screenH / 2) / zoom };
}

/** Camera that fits a world rectangle on screen with some breathing room. */
export function fitRect(r: WorldRect, screenW: number, screenH: number, pad = 0.9): Camera {
  const w = Math.max(1, r.maxX - r.minX);
  const h = Math.max(1, r.maxY - r.minY);
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2, zoom: clampZoom(Math.min((screenW * pad) / w, (screenH * pad) / h)) };
}
