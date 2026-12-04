// Sticker Wall public export contract, version 1 (PROPOSED in handoff v01, section 4).
// World coordinates are unitless and independent of the screen. A placement's x and y are the CENTER of the
// sticker; width and height are its unrotated size; rotation is in degrees, clockwise, about the center.

export interface PlacementV1 {
  x: number;
  y: number;
  width: number;
  height: number;
  rotationDegrees: number;
  zIndex: number;
}

export interface PublicImageV1 {
  src: string;
  width: number;
  height: number;
}

export interface PublicStickerV1 {
  id: string;
  title?: string;
  description?: string;
  tags?: string[];
  category?: string;
  image: PublicImageV1;
  placement: PlacementV1;
}

export interface PublicManifestV1 {
  schemaVersion: 1;
  title: string;
  generatedAt: string;
  stickers: PublicStickerV1[];
}

export interface WorldRect {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}
