import { touchScreen } from "./device.js";

// Wide surfaces first in the index, wires and mullions last, so that a view from
// afar can stop before what is thinner than a part of a pixel. The buffer stays as it is.
export const widths = [1, .7, .5, .35, .25, .12, .05];

// Sorts whole triangles by their smallest height, within a band in the order they
// had. Returns how much of the index holds all that is at least as wide as each of
// `widths`, and last the whole of it.
export function broadFirst(position, index) {
  const count = index.length / 3, band = new Uint8Array(count), sizes = new Uint32Array(widths.length + 1);
  for (let i = 0; i < count; i++) {
    const [a, b, c] = [3 * index[3 * i], 3 * index[3 * i + 1], 3 * index[3 * i + 2]];
    const ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2];
    const vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2];
    const area = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
    const height = area / (Math.max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz), Math.hypot(ux - vx, uy - vy, uz - vz)) || 1);
    let k = 0;
    // A tenth less, for a side of 25 cm comes out of Float32 a hair narrower.
    while (k < widths.length && height < .9 * widths[k]) k++;
    sizes[band[i] = k]++;
  }
  const ends = new Uint32Array(sizes.length), next = new Uint32Array(sizes.length);
  for (let k = 0, n = 0; k < sizes.length; k++) { next[k] = n; ends[k] = n += 3 * sizes[k]; }
  const old = index.slice();
  for (let i = 0; i < count; i++) {
    index.set(old.subarray(3 * i, 3 * i + 3), next[band[i]]);
    next[band[i]] += 3;
  }
  return ends;
}

// How much of the index shows at a distance. `focal` is the pixels of a metre at a
// distance of one metre, `thin` the part of a pixel that may go: many dark bars under
// a glass roof still make a tone together, so a computer keeps them longer. The list may stand in a longer one from `first` on.
export function shownFrom(ends, away, focal, first = 0, thin = touchScreen ? .4 : .2) {
  const least = thin * Math.max(away, 0) / focal;
  let k = widths.length;
  while (k > 0 && widths[k - 1] <= least) k--;
  return ends[first + k];
}
