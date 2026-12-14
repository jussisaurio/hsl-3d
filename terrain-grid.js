import { subdivisions } from "./surface.js";

// NLS Finland elevation model, N2000 metres. See TERRAIN.md for provenance.
export const columns = 40 * subdivisions + 1,
  rows = 32 * subdivisions + 1;
export function unpack(bytes) {
  const residual = new Int8Array(bytes);
  const heights = new Int16Array(rows * columns);
  let p = 0;
  // Reverse horizontal and vertical differences with one streaming pass.
  for (let row = 0; row < rows; row++) {
    let left = 0,
      northwest = 0;
    for (let i = row * columns; i < (row + 1) * columns; i++) {
      const north = row ? heights[i - columns] : 0;
      let delta = residual[p++];
      if (delta === -128) delta = (residual[p++] & 255) | (residual[p++] << 8);
      left = heights[i] = left + north - northwest + delta;
      northwest = north;
    }
  }
  if (p !== residual.length) throw Error("Unexpected elevation grid size");
  const regions = new Map();
  for (let z = -22; z < 10; z += 8)
    for (let x = -23; x < 17; x += 8)
      regions.set(x + "," + z, coarse(heights, x, z));
  return { heights, regions };
}

// The backdrop shares the NLS grid with streets. A 64 m vertex bounds
// all 16 m triangles touching its four coarse cells from below. Consequently
// the entire coarse triangle stays below every fine triangle that covers it,
// including steep shores and joins between two 9.7 km background patches.
export const regionSteps = (subdivisions * 8) / 4;
export function coarse(grid, dx, dz) {
  const count = regionSteps + 1;
  const result = new Float32Array(count * count);
  if (!grid) return result.fill(-2);
  const startX = (dx + 23) * subdivisions,
    startZ = (dz + 22) * subdivisions;
  // Reuse a row of minima, including one cell outside each edge.
  const cells = new Int16Array(count + 1);
  cells.fill(32767);
  for (let j = -1; j < count; j++) {
    const z = startZ + j * 4;
    const lo = Math.max(z, 0),
      hi = Math.min(rows - 1, z + 4);
    let prev = 32767;
    for (let i = -1; i < count; i++) {
      const x = startX + i * 4;
      const left = Math.max(x, 0),
        right = Math.min(columns - 1, x + 4);
      let minimum = 32767;
      for (let r = lo; r <= hi; r++) {
        const end = r * columns + right;
        for (let k = r * columns + left; k <= end; k++)
          minimum = Math.min(minimum, grid[k]);
      }
      const joined = Math.min(cells[i + 1], minimum);
      cells[i + 1] = minimum;
      if (i >= 0 && j >= 0)
        result[j * count + i] = Math.min(joined, prev) * 0.1 - 2;
      prev = joined;
    }
  }
  return result;
}
