// What stands behind houses, seen from near one point. The houses are squares
// of `solidStep` metres that are solid from the ground to a height. For every
// direction it is noted how steeply one has to look up to see over all houses
// that are closer than a distance. Whatever lies lower than that, in all the
// directions it takes up, is hidden.
//
// It holds for every eye within `reach` metres of the point on the plan and no
// higher than `top`: each square counts only as high as the lowest one around
// it, and it is wider than the gap between two directions and the way that a
// line of sight can shift inside it (the shrunk occluders of Wonka, 2000).
import { solidStep } from "./solid-grid.js";

export const directions = 4096, reach = 1;
const turn = 2 * Math.PI / directions, nearest = 6;
// Distances in steps of a ninth, up to where a square is as wide as the gap.
const ratio = 1.125, rings = 45;
export const ringAt = (d) => Math.min(rings - 1, Math.floor(Math.log(d / nearest) / Math.log(ratio)));
const starts = Float32Array.from({ length: rings + 1 }, (_, i) => nearest * ratio ** i);
export const farthest = starts[rings];

// Each square as high as the lowest in the nine around it.
export function shrink(cells, width, height) {
  const least = new Uint8Array(cells.length), rows = new Uint8Array(cells.length);
  for (let j = 0; j < height; j++) for (let i = 1; i < width - 1; i++) {
    const k = j * width + i;
    rows[k] = Math.min(cells[k - 1], cells[k], cells[k + 1]);
  }
  for (let j = 1; j < height - 1; j++) for (let i = 0; i < width; i++) {
    const k = j * width + i;
    least[k] = Math.min(rows[k - width], rows[k], rows[k + width]);
  }
  return least;
}

// `solid` = { cells, width, height, west, north }, shrunk. Slopes over the houses, for each
// direction and ring: the houses that end before the ring begins.
export function look(solid, x, top, z, slopes = new Float32Array(directions * rings)) {
  const { cells, width, height, west, north } = solid, px = (x - west) / solidStep, pz = (z - north) / solidStep;
  const at = Math.floor(pz) * width + Math.floor(px);
  // Nobody looks out of a wall. There nothing is certain.
  const inside = px < 0 || pz < 0 || px >= width || pz >= height || cells[at] > 0;
  for (let a = 0; a < directions; a++) {
    const dx = Math.sin(a * turn) / solidStep, dz = -Math.cos(a * turn) / solidStep;
    let slope = -Infinity, d = nearest;
    for (let ring = 0; ring < rings; ring++) {
      slopes[a * rings + ring] = inside ? -Infinity : slope;
      for (const end = starts[ring + 1]; d < end; d += 2) {
        const i = Math.floor(px + d * dx), j = Math.floor(pz + d * dz);
        if (i < 0 || j < 0 || i >= width || j >= height) { d = end; break; }
        const h = cells[j * width + i];
        if (h) { const s = (h - top) / d; if (s > slope) slope = s; }
      }
    }
  }
  return slopes;
}

// Whether a box is hidden: [west, low, north, east, high, south].
export function hides(slopes, x, top, z, box, o = 0, slack = 0.3) {
  const west = box[o] - slack - x, east = box[o + 3] + slack - x, north = box[o + 2] - slack - z, south = box[o + 5] + slack - z;
  const nx = Math.max(west, -east, 0), nz = Math.max(north, -south, 0), near = Math.hypot(nx, nz) - 2 * reach;
  if (near < nearest * ratio) return false;
  const high = box[o + 4] + slack - top;
  const slope = high / (high > 0 ? near : Math.hypot(Math.max(-west, east), Math.max(-north, south)) + 2 * reach);
  const ring = ringAt(near);
  // The corners that lie farthest apart to the left and to the right.
  let from, to;
  if (west <= 0 && east >= 0) [from, to] = north > 0 ? [[east, north], [west, north]] : [[west, south], [east, south]];
  else if (north <= 0 && south >= 0) [from, to] = west > 0 ? [[west, north], [west, south]] : [[east, south], [east, north]];
  else if ((west > 0) === (north > 0)) [from, to] = west > 0 ? [[east, north], [west, south]] : [[west, south], [east, north]];
  else [from, to] = west > 0 ? [[west, north], [east, south]] : [[east, south], [west, north]];
  const angle = ([u, v]) => Math.atan2(u, -v), first = Math.floor(angle(from) / turn) - 1;
  let last = Math.ceil(angle(to) / turn) + 1;
  if (last < first) last += directions;
  for (let a = first; a <= last; a++) if (slopes[((a + directions) % directions) * rings + ring] <= slope) return false;
  return true;
}
