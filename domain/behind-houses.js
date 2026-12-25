// What stands behind houses, seen from near one point. The houses are squares
// of `solidStep` metres that are solid from the ground to a height. For every
// direction it is noted how steeply one has to look up to see over all houses
// that are closer than a distance. Whatever lies lower than that, in all the
// directions it takes up, is hidden.
//
// It holds for every eye within `reach` metres of the point on the plan and no
// higher than `top`. Each square counts only as high as the lowest one around
// it, so the house goes on for 4 m from every place where it was met. A line of
// sight from another eye passes that place at most 1 m aside for the gap between
// two directions and `reach` for the eye. With 2 m that leaves 2.6 m of house in
// front of and behind it, more than the 2 m by which the distances may differ.
// So 3 m would be too far, also where no test finds a fault.
import { solidStep } from "./solid-grid.js";

export const reach = 2;
const nearest = 6, ratio = 1.125, rings = 45, full = 2 * Math.PI;
// Where each ring begins, how many directions it has, and where they start in
// the table. A direction is half as wide as a square or less.
const starts = Float32Array.from({ length: rings + 1 }, (_, i) => nearest * ratio ** i);
const counts = Int32Array.from({ length: rings }, (_, i) => 2 ** Math.max(6, Math.ceil(Math.log2(Math.PI * starts[i + 1]))));
const offsets = new Int32Array(rings + 1);
for (let i = 0; i < rings; i++) offsets[i + 1] = offsets[i] + counts[i];
export const tableSize = offsets[rings], farthest = starts[rings];
const ringAt = (d) => {
  let ring = Math.min(rings - 1, Math.max(0, Math.floor(Math.log(d / nearest) / Math.log(ratio))));
  // Rounded numbers must not choose a ring that begins behind the thing.
  while (ring && starts[ring] > d) ring--;
  return ring;
};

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

// `solid` = { cells, width, height, west, north }, shrunk. The table holds for
// each ring and direction the slope over the houses that are closer than the ring.
export function look(solid, x, top, z, slopes = new Float32Array(tableSize)) {
  const { cells, width, height, west, north } = solid, px = (x - west) / solidStep, pz = (z - north) / solidStep;
  // Nobody looks out of a wall. There nothing is certain.
  if (px < 0 || pz < 0 || px >= width || pz >= height || cells[Math.floor(pz) * width + Math.floor(px)] > 0) return slopes.fill(-Infinity);
  slopes.fill(-Infinity, 0, counts[0]);
  for (let ring = 0; ring < rings - 1; ring++) {
    const count = counts[ring], more = counts[ring + 1] / count, from = offsets[ring], to = offsets[ring + 1];
    const begin = starts[ring], end = starts[ring + 1], pace = Math.min(4, Math.max(2, begin / 80)), steps = Math.max(1, Math.round((end - begin) / pace));
    for (let a = 0; a < count; a++) {
      const angle = (a + 0.5) * full / count, dx = Math.sin(angle) / solidStep, dz = -Math.cos(angle) / solidStep;
      let slope = slopes[from + a];
      for (let k = 0; k < steps; k++) {
        const d = begin + (k + 0.5) * (end - begin) / steps, i = Math.floor(px + d * dx), j = Math.floor(pz + d * dz);
        if (i < 0 || j < 0 || i >= width || j >= height) break;
        const h = cells[j * width + i];
        if (h > 0 && h - top > slope * d) slope = (h - top) / d;
      }
      for (let k = 0; k < more; k++) slopes[to + a * more + k] = slope;
    }
  }
  return slopes;
}

// Whether a box is hidden: [west, low, north, east, high, south].
export function hides(slopes, x, top, z, box, o = 0, slack = 0.3) {
  const west = box[o] - slack - x, east = box[o + 3] + slack - x, north = box[o + 2] - slack - z, south = box[o + 5] + slack - z;
  const near = Math.hypot(Math.max(west, -east, 0), Math.max(north, -south, 0)) - 2 * reach;
  if (near < starts[1]) return false;
  const high = box[o + 4] + slack - top;
  const slope = high / (high > 0 ? near : Math.hypot(Math.max(-west, east), Math.max(-north, south)) + 2 * reach);
  const ring = ringAt(near), count = counts[ring], from = offsets[ring];
  // The first and the last corner of the box, clockwise.
  let ax, az, bx, bz;
  if (south < 0) { ax = west; az = west > 0 ? north : south; bx = east; bz = east < 0 ? north : south; }
  else if (north > 0) { ax = east; az = east < 0 ? south : north; bx = west; bz = west > 0 ? south : north; }
  else if (west > 0) { ax = bx = west; az = north; bz = south; }
  else { ax = bx = east; az = south; bz = north; }
  const first = Math.floor(Math.atan2(ax, -az) / full * count) - 1;
  let last = Math.floor(Math.atan2(bx, -bz) / full * count) + 1;
  if (last < first) last += count;
  if (last - first >= count) return false;
  for (let a = first; a <= last; a++) if (slopes[from + ((a + count) % count)] <= slope) return false;
  return true;
}
