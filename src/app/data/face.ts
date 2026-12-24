/** A box on the portrait, in percentages of the photo's width and height. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Where OpenCV finds the face in assets/portrait.webp (haarcascade_frontalface_alt_tree,
 * detectMultiScale with scaleFactor 1.05 and minNeighbors 6). Run it again if the photo changes.
 */
export const FACE: Box = { x: 27.8, y: 10.9, w: 43.5, h: 34.8 };

/** Overlap, in percent, from which object detection counts a box as correct (the PASCAL VOC rule). */
export const HIT = 50;

/** Intersection over union, in percent: the area two boxes share out of the area they cover together. */
export function overlap(a: Box, b: Box) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (w <= 0 || h <= 0) return 0;
  return Math.round((100 * w * h) / (a.w * a.h + b.w * b.h - w * h));
}
