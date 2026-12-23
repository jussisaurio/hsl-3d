import { tileSize as size } from "./domain/grid.js";
import { wetSide } from "./water-view.js";

// Distance from land, painted into the green channel of the day map's water.
// The shader tints shallows and laps foam from it without another texture.
// Real depths are not in the map; this only follows the drawn shoreline.
const n = 288, step = size / 256, margin = 16;
// Vector tiles carry 64 of 4096 units beyond each edge. Everything outside
// that is unknown rather than land.
const known = (size * 64) / 4096 - 1;
export const reach = 15;

// Two passes of a 3-4 chamfer. Coverage at the coast gives the first cell
// its subpixel start, which keeps the painted slope free of stairs.
export function shoreDistance(pixels) {
  const far = new Float32Array(n * n).fill(1e3);
  const lo = margin - Math.floor(known / step), hi = n - lo;
  for (let j = lo; j < hi; j++)
    for (let i = lo; i < hi; i++) {
      const wet = pixels[(j * n + i) * 4 + 3] / 255;
      if (wet < 0.99) far[j * n + i] = wet - 0.5;
    }
  const reachFrom = (i, k, d) => { if (far[k] + d < far[i]) far[i] = far[k] + d; };
  for (let j = 1; j < n; j++)
    for (let i = 1; i < n - 1; i++) {
      const k = j * n + i;
      reachFrom(k, k - 1, 1);
      reachFrom(k, k - n, 1);
      reachFrom(k, k - n - 1, 1.37);
      reachFrom(k, k - n + 1, 1.37);
    }
  for (let j = n - 2; j >= 0; j--)
    for (let i = n - 2; i > 0; i--) {
      const k = j * n + i;
      reachFrom(k, k + 1, 1);
      reachFrom(k, k + n, 1);
      reachFrom(k, k + n + 1, 1.37);
      reachFrom(k, k + n - 1, 1.37);
    }
  return far;
}

// `c` draws in tile metres. `water` holds the paths of every wet polygon.
// Marks the open water in `wet`, a bit per cell, for water-view.js.
export function paintShoals(c, water, wet) {
  if (!water.length) return;
  const canvas = new OffscreenCanvas(n, n);
  const ink = canvas.getContext("2d", { willReadFrequently: true });
  ink.setTransform(1 / step, 0, 0, 1 / step, margin, margin);
  for (const p of water) ink.fill(p, "evenodd");
  const image = ink.getImageData(0, 0, n, n), { data } = image;
  const far = shoreDistance(data);
  for (let i = 0; i < far.length; i++) {
    const near = Math.exp(-Math.max(0, far[i] * step) / reach);
    data[4 * i] = 71;
    data[4 * i + 1] = 159 - 66 * near;
    data[4 * i + 2] = 163;
    data[4 * i + 3] = 255;
  }
  const every = (n - 2 * margin) / wetSide;
  for (let j = 0; j < wetSide; j++)
    for (let i = 0; i < wetSide; i++) {
      const k = (margin + j * every + 1) * n + margin + i * every + 1;
      if (far[k] > 0.3) wet[(j * wetSide + i) >> 3] |= 1 << (i & 7);
    }
  ink.putImageData(image, 0, 0);
  c.save();
  const clip = new Path2D();
  for (const p of water) clip.addPath(p);
  c.clip(clip, "evenodd");
  c.drawImage(canvas, -margin * step, -margin * step, n * step, n * step);
  c.restore();
}
