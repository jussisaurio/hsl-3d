import { subdivisions } from "./surface.js";
import { columns, regionSteps } from "./terrain-grid.js";
export const half = 4 * subdivisions + 4;
export const side = half * 2 + 1;
export const origin =
  (22 * subdivisions - half) * columns + 23 * subdivisions - half;

// One contiguous rectangle of signed horizontal/vertical residuals.
// Keep only the rectangle until an outer tile needs regional elevations.
export function centreGrid(bytes) {
  const residual = new Int8Array(bytes),
    heights = new Int16Array(side * side);
  let p = 0;
  for (let z = 0; z < side; z++) {
    let left = 0,
      nw = 0;
    for (let x = 0, i = z * side; x < side; x++, i++) {
      const north = z ? heights[i - side] : 0;
      let d = residual[p++];
      if (d === -128) d = (residual[p++] & 255) | (residual[p++] << 8);
      left = heights[i] = d + left + north - nw;
      nw = north;
    }
  }
  // The photo backdrop may be flat beyond the opening neighbourhood.
  // Inside, all vertices match the 64 m conservative surface exactly.
  const regions = new Map();
  const count = regionSteps + 1;
  const flat = new Float32Array(count * count).fill(-2);
  for (let dz = -22; dz < 10; dz += 8)
    for (let dx = -23; dx < 17; dx += 8) {
      // Patches are read-only and replaced together on expansion.
      if (dx >= 4 || dx + 8 <= -4 || dz >= 4 || dz + 8 <= -4) {
        regions.set(dx + "," + dz, flat);
        continue;
      }
      const values = flat.slice();
      regions.set(dx + "," + dz, values);
      for (let j = 0; j < count; j++) {
        const z = dz * subdivisions + j * 4;
        if (Math.abs(z) > half - 4) continue;
        for (let i = 0; i < count; i++) {
          const x = dx * subdivisions + i * 4;
          if (Math.abs(x) > half - 4) continue;
          let h = 32767;
          for (let r = -4; r <= 4; r++) {
            const k = (half + z + r) * side + half + x;
            for (let q = k - 4; q <= k + 4; q++) h = Math.min(h, heights[q]);
          }
          values[j * count + i] = h * 0.1 - 2;
        }
      }
    }
  if (p !== residual.length) throw Error("Invalid centre grid");
  return { heights, regions };
}
