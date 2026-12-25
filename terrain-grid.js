import { regionSheets, regionTiles } from "./domain/region-grid.js";
import { bounds } from "./domain/grid.js";
import { subdivisions } from "./surface.js";

// NLS Finland elevation model, N2000 metres. See TERRAIN.md for provenance.
export const columns = (bounds.east - bounds.west) * subdivisions + 1,
  rows = (bounds.south - bounds.north) * subdivisions + 1;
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
  for (const { dx, dz } of regionSheets())
    regions.set(dx + "," + dz, coarse(heights, dx, dz));
  return { heights, regions };
}

// The backdrop shares the NLS grid with streets. A 64 m vertex bounds
// all 16 m triangles touching its four coarse cells from below. Consequently
// the entire coarse triangle stays below every fine triangle that covers it,
// including steep shores and joins between two 9.7 km background patches.
// Round the central station it sinks deeper: people walk under the street there,
// see domain/metro-way.js. Steps of 16 m from the origin, the corners at 64 to 192
// and 384 to 448 m.
export const overCellar = (x, z) => x >= 4 && x <= 12 && z >= 24 && z <= 28;
export const cellarDepth = 12;
export const regionSteps = (subdivisions * regionTiles) / 4;
export function coarse(grid, dx, dz, blocks) {
  const count = regionSteps + 1;
  const result = new Float32Array(count * count);
  if (!grid && !blocks) return result.fill(-2);
  const startX = (dx - bounds.west) * subdivisions,
    startZ = (dz - bounds.north) * subdivisions;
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
        if (blocks) {
          for (let k = left; k <= right; k++)
            minimum = Math.min(minimum, elevation(blocks, k, r));
          continue;
        }
        const end = r * columns + right;
        for (let k = r * columns + left; k <= end; k++)
          minimum = Math.min(minimum, grid[k]);
      }
      const joined = Math.min(cells[i + 1], minimum);
      cells[i + 1] = minimum;
      if (i >= 0 && j >= 0)
        result[j * count + i] = Math.min(joined, prev) * 0.1 - (overCellar(dx * subdivisions + i * 4, dz * subdivisions + j * 4) ? cellarDepth : 2);
      prev = joined;
    }
  }
  return result;
}

// Heights are signed decimetres. Flat blocks need only a base. Positive
// addresses point into the byte deltas, negative ones into full samples.
const across = Math.ceil(columns / 8);
export function packHeights(heights) {
  const count = across * Math.ceil(rows / 8);
  const base = new Int16Array(count),
    address = new Int32Array(count);
  let small = 0,
    wide = 0;
  for (let y = 0, p = 0; y < rows; y += 8)
    for (let x = 0; x < columns; x += 8, p++) {
      let lo = 32767,
        hi = -32768;
      for (let j = y; j < Math.min(rows, y + 8); j++)
        for (let i = x; i < Math.min(columns, x + 8); i++) {
          const value = heights[j * columns + i];
          lo = Math.min(lo, value);
          hi = Math.max(hi, value);
        }
      base[p] = lo;
      if (hi === lo) continue;
      if (hi - lo <= 255) address[p] = ++small;
      else {
        wide++;
        address[p] = -wide;
      }
    }
  const bytes = new Uint8Array(small * 64),
    full = new Int16Array(wide * 64);
  for (let p = 0; p < count; p++) {
    const id = address[p];
    if (!id) continue;
    const x = (p % across) * 8,
      y = Math.floor(p / across) * 8;
    const values = id > 0 ? bytes : full;
    const offset = (Math.abs(id) - 1) * 64;
    const bias = id > 0 ? base[p] : 0;
    for (let j = 0; j < Math.min(8, rows - y); j++)
      for (let i = 0; i < Math.min(8, columns - x); i++)
        values[offset + j * 8 + i] = heights[(y + j) * columns + x + i] - bias;
  }
  return { base, address, bytes, full };
}

export function elevation(grid, x, y) {
  const p = (y >> 3) * across + (x >> 3);
  const id = grid.address[p];
  if (!id) return grid.base[p];
  const k = (y & 7) * 8 + (x & 7);
  return id > 0
    ? grid.base[p] + grid.bytes[(id - 1) * 64 + k]
    : grid.full[(-id - 1) * 64 + k];
}
