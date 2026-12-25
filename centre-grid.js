import { regionSheets, regionTiles } from "./domain/region-grid.js";
import { bounds } from "./domain/grid.js";
import { subdivisions } from "./surface.js";
import { cellarDepth, columns, overCellar, regionSteps } from "./terrain-grid.js";
const radius = 4;
export const half = radius * subdivisions + 4;
export const side = half * 2 + 1;
export const origin =
  (-bounds.north * subdivisions - half) * columns +
  -bounds.west * subdivisions -
  half;

// Independent rectangles let the first 4 × 4 tiles render without the
// rest of the city. Half-open bounds ensure every sample travels once.
export const coreTiles = 2;
const margin = (radius - coreTiles) * subdivisions;
const edge = side - margin;
export const core = [[margin, margin, edge, edge]];
export const surround = [
  [0, 0, side, margin],
  [0, margin, margin, edge],
  [edge, margin, side, edge],
  [0, edge, side, side],
];

export function decodeCentre(
  bytes,
  rectangles,
  heights = new Int16Array(side * side),
) {
  const residual = new Int8Array(bytes);
  let p = 0;
  for (const [x0, z0, x1, z1] of rectangles) {
    for (let z = z0; z < z1; z++) {
      let left = 0,
        nw = 0;
      for (let i = z * side + x0, end = z * side + x1; i < end; i++) {
        const north = z > z0 ? heights[i - side] : 0;
        let d = residual[p++];
        if (d === -128) d = (residual[p++] & 255) | (residual[p++] << 8);
        left = heights[i] = d + left + north - nw;
        nw = north;
      }
    }
  }
  if (p !== residual.length) throw Error("Invalid centre grid");
  return heights;
}

export function centreRegions(heights) {
  // The photo backdrop may be flat beyond the opening neighbourhood.
  // Inside, all vertices match the 64 m conservative surface exactly.
  const regions = new Map();
  const count = regionSteps + 1;
  const flat = new Float32Array(count * count).fill(-2);
  for (const { dx, dz } of regionSheets()) {
    // Patches are read-only and replaced together on expansion.
    if (
      dx >= radius ||
      dx + regionTiles <= -radius ||
      dz >= radius ||
      dz + regionTiles <= -radius
    ) {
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
        values[j * count + i] = h * 0.1 - (overCellar(x, z) ? cellarDepth : 2);
      }
    }
  }
  return regions;
}
