// Workers sort with this, so nothing here may know the page: device.js would bring
// the renderer along.

// Wide surfaces first in the index, wires and mullions last, so that a view from
// afar can stop before what is thinner than a part of a pixel. The buffer stays as it is.
export const widths = [1, .7, .5, .35, .25, .12, .05];
const limits = widths.map(width => (.9 * width) ** 2);
const squared = (x, y, z) => x * x + y * y + z * z;

// Sorts whole triangles by their smallest height, within a band in the order they
// had. Returns how much of the index holds all that is at least as wide as each of
// `widths`, and last the whole of it.
export function broadFirst(position, index) {
  const count = index.length / 3, band = new Uint8Array(count), sizes = new Uint32Array(widths.length + 1);
  for (let i = 0; i < count; i++) {
    const a = 3 * index[3 * i], b = 3 * index[3 * i + 1], c = 3 * index[3 * i + 2];
    const ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2];
    const vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2];
    // Float32 positions leave ample range for squared areas in double precision.
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const area2 = squared(x, y, z);
    const side2 = Math.max(squared(ux, uy, uz), squared(vx, vy, vz), squared(ux - vx, uy - vy, uz - vz));
    const height2 = area2 / (side2 || 1);
    let k = 0;
    // A tenth less, for a side of 25 cm comes out of Float32 a hair narrower.
    while (k < limits.length && height2 < limits[k]) k++;
    // Keep the original rounding for triangles on a band boundary.
    if ((k < limits.length && height2 - limits[k] < 1e-14) || (k && limits[k - 1] - height2 < 1e-14)) {
      const height = Math.hypot(x, y, z) / Math.max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz), Math.hypot(ux - vx, uy - vy, uz - vz));
      k = 0;
      while (k < widths.length && height < .9 * widths[k]) k++;
    }
    sizes[band[i] = k]++;
  }
  const ends = new Uint32Array(sizes.length), next = new Uint32Array(sizes.length);
  for (let k = 0, n = 0; k < sizes.length; k++) { next[k] = n; ends[k] = n += 3 * sizes[k]; }
  const old = index.slice();
  for (let i = 0; i < count; i++) {
    const at = next[band[i]];
    index[at] = old[3 * i];
    index[at + 1] = old[3 * i + 1];
    index[at + 2] = old[3 * i + 2];
    next[band[i]] = at + 3;
  }
  return ends;
}
