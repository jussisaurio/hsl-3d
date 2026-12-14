import { openingBytes } from "./boot-assets.js";
import {
  decodeCentre,
  centreRegions,
  core,
  surround,
  coreTiles,
  half,
  side,
} from "./centre-grid.js";
import files from "./asset-index.js";
import { step, subdivisions } from "./surface.js";

import { columns, rows, unpack, coarse } from "./terrain-grid.js";
export { regionSteps } from "./terrain-grid.js";

// The full regional worker prepares all backdrop patches together.
// The opening backdrop is flat and needs no coarse grids.
let regions;
async function prepare(bytes) {
  if (typeof Worker === "undefined") return unpack(bytes);
  let worker;
  try {
    worker = new Worker(new URL("./terrain.worker.js", import.meta.url), {
      type: "module",
    });
    return await new Promise((resolve, reject) => {
      worker.onmessage = ({ data }) => resolve(data);
      worker.onerror = worker.onmessageerror = reject;
      worker.postMessage(bytes, [bytes]);
    });
  } catch {
    // A worker startup failure may already have transferred the input.
    return bytes.byteLength ? unpack(bytes) : unpack(await readHeights());
  } finally {
    worker?.terminate();
  }
}

let grid,
  loading,
  width = columns,
  height = rows,
  west = 23 * subdivisions,
  north = 22 * subdivisions;
async function readHeights(path = "/terrain.bin") {
  return openingBytes(path);
}

let partial = false,
  coreOnly = false,
  finishing,
  expanding,
  retryAfter = 0;
async function decode(path) {
  const bytes = await readHeights(path);
  // A preloaded crop resolves in a microtask. Let the browser dispatch
  // pending input before decoding the elevation residuals.
  if (path === "/centre.bin")
    await new Promise((resolve) => setTimeout(resolve, 0));
  if (path === "/centre.bin") {
    grid = decodeCentre(bytes, core);
    partial = coreOnly = true;
  } else {
    ({ heights: grid, regions } = await prepare(bytes));
    partial = coreOnly = false;
  }
  width = partial ? side : columns;
  height = partial ? side : rows;
  west = partial ? half : 23 * subdivisions;
  north = partial ? half : 22 * subdivisions;
}
async function finishCentre() {
  const bytes = await readHeights("/surround.bin");
  decodeCentre(bytes, surround, grid);
  regions = undefined;
  coreOnly = false;
  performance.mark("hsl-surround");
}

// Islands and harbour fittings can span tiles beyond the opening view.
// Share the request with tile streaming and retain the full-grid fallback.
export async function loadCentre() {
  await loadTerrain();
  if (coreOnly) {
    finishing ??= finishCentre().catch(async () => {
      try {
        await decode();
      } finally {
        finishing = undefined;
      }
    });
    await finishing;
  }
}

// Never build a permanent tile against the temporary flat outskirts.
export function terrainReady(x, z) {
  if (coreOnly) {
    if (!finishing && performance.now() >= retryAfter)
      loadCentre().catch(() => {
        retryAfter = performance.now() + 5000;
      });
    return x >= -coreTiles && x < coreTiles && z >= -coreTiles && z < coreTiles;
  }
  if (!partial || (x >= -4 && x < 4 && z >= -4 && z < 4)) return true;
  if (!expanding && performance.now() >= retryAfter) {
    expanding = decode().catch((error) => {
      expanding = null;
      retryAfter = performance.now() + 5000;
      console.warn("Regional terrain unavailable", error);
    });
  }
  return false;
}
export function terrainPending() {
  return partial;
}
async function initialTerrain() {
  if (files?.["/centre.bin"]) {
    try {
      await decode("/centre.bin");
      // Deep links can place the initial camera outside the opening crop.
      if (globalThis.location?.search) await finishCentre();
      return;
    } catch (error) {
      console.warn("Loading full terrain", error);
    }
  }
  return decode();
}
export function loadTerrain() {
  return (loading ??= initialTerrain().catch((error) => {
    console.warn("Terrain unavailable", error);
  }));
}
// The same two triangles as surfaceHeight, using one grid address for
// all three corners. At the outer edge duplicate the clamped row/column.
export function heightAt(x, z) {
  if (!grid) return 0;
  const gx = x / step,
    gz = z / step;
  const i = Math.floor(gx),
    j = Math.floor(gz);
  const u = gx - i,
    v = gz - j;
  const ix = i + west,
    iz = j + north;
  if (partial && (ix < 0 || iz < 0 || ix >= width || iz >= height)) return 0;
  const k =
    Math.max(0, Math.min(height - 1, iz)) * width +
    Math.max(0, Math.min(width - 1, ix));
  const a = ix >= 0 && ix < width - 1 ? 1 : 0;
  const b = iz >= 0 && iz < height - 1 ? width : 0;
  const right = grid[k + a] * 0.1,
    down = grid[k + b] * 0.1;
  if (u + v <= 1) {
    const origin = grid[k] * 0.1;
    return origin + (right - origin) * u + (down - origin) * v;
  }
  const corner = grid[k + a + b] * 0.1;
  return corner + (down - corner) * (1 - u) + (right - corner) * (1 - v);
}

export function regionGrid(dx, dz) {
  if (partial) regions ??= centreRegions(grid);
  return regions?.get(dx + "," + dz) ?? coarse(partial ? null : grid, dx, dz);
}
