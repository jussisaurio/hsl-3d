import { workerJob } from "./infrastructure/worker-job.js";
import { bounds } from "./domain/grid.js";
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
import { floorAt, floorNear, floorsLaid } from "./floor-grid.js";
import { step, subdivisions } from "./surface.js";

import { elevation, columns, rows, unpack, coarse } from "./terrain-grid.js";
export { regionSteps } from "./terrain-grid.js";

// The full regional worker prepares all backdrop patches together.
// The opening backdrop is flat and needs no coarse grids.
let regions;
async function prepare(bytes) {
  if (typeof Worker === "undefined") return unpack(bytes);
  try {
    return await workerJob(
      () => new Worker(new URL("./terrain.worker.js", import.meta.url), { type: "module" }),
      bytes, [bytes],
    );
  } catch {
    // A worker startup failure may already have transferred the input.
    return bytes.byteLength ? unpack(bytes) : unpack(await readHeights());
  }
}

let grid,
  blocks,
  loading,
  width = columns,
  height = rows,
  west = -bounds.west * subdivisions,
  north = -bounds.north * subdivisions;
async function readHeights(path = "/terrain.bin") {
  return openingBytes(path);
}

let partial = false,
  coreOnly = false,
  finishing,
  arrivals = 0,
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
    ({ heights: grid, blocks, regions } = await prepare(bytes));
    partial = coreOnly = false;
  }
  width = partial ? side : columns;
  height = partial ? side : rows;
  west = partial ? half : -bounds.west * subdivisions;
  north = partial ? half : -bounds.north * subdivisions;
  arrivals++;
}
async function finishCentre() {
  const bytes = await readHeights("/surround.bin");
  decodeCentre(bytes, surround, grid);
  regions = undefined;
  arrivals++;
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

// Never build a permanent tile against the temporary flat outskirts. Asking
// starts the download, unless it can still wait.
export function terrainReady(x, z, later = false) {
  if (coreOnly) {
    if (!finishing && performance.now() >= retryAfter)
      loadCentre().catch(() => {
        retryAfter = performance.now() + 5000;
      });
    return x >= -coreTiles && x < coreTiles && z >= -coreTiles && z < coreTiles;
  }
  if (!partial || (x >= -4 && x < 4 && z >= -4 && z < 4)) return true;
  if (!later && !expanding && performance.now() >= retryAfter) {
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
// The same two triangles as surfaceHeight. At the outer edge duplicate
// the clamped row or column. Tile construction samples exact vertices.
function metres(x, y) {
  return (blocks ? elevation(blocks, x, y) : grid[y * width + x]) * 0.1;
}
export function heightAt(x, z) {
  if (!grid && !blocks) return 0;
  const gx = x / step,
    gz = z / step;
  const i = Math.floor(gx),
    j = Math.floor(gz);
  const u = gx - i,
    v = gz - j;
  const ix = i + west,
    iz = j + north;
  if (partial && (ix < 0 || iz < 0 || ix >= width || iz >= height)) return 0;
  const x0 = Math.max(0, Math.min(width - 1, ix));
  const y0 = Math.max(0, Math.min(height - 1, iz));
  if (u === 0 && v === 0) return metres(x0, y0);
  const x1 = ix < 0 || ix >= width - 1 ? x0 : x0 + 1;
  const y1 = iz < 0 || iz >= height - 1 ? y0 : y0 + 1;
  const right = metres(x1, y0),
    down = metres(x0, y1);
  if (u + v <= 1) {
    const origin = metres(x0, y0);
    return origin + (right - origin) * u + (down - origin) * v;
  }
  const corner = metres(x1, y1);
  return corner + (down - corner) * (1 - u) + (right - corner) * (1 - v);
}

// What feet, wheels and furniture stand on: the terrain, the floors that are drawn
// above it (floor-grid.js) and the bridges. heightAt() alone is the bare earth.
// Bridges stand above that ground. deck-height.js arrives with the first
// streets. Where there are two levels nobody gets one by default: say which way
// it heads or the `level` it stands on, or ask topAt() or standingAt().
let decked;
export const useDecks = (lookup) => { if (decked !== lookup) arrivals++; decked = lookup; };
// Another number whenever terrain, floors or bridges arrived, for whoever keeps a height.
export const groundVersion = () => arrivals + floorsLaid();
// Whatever turns onto a bridge still heads across it. With the `level` it
// stands on, it gets the one of the two levels that is closer.
export function surfaceAt(x, z, dx, dz, reach, level) {
  if (dx === undefined && level === undefined) throw Error("surfaceAt needs a direction or a level");
  const y = heightAt(x, z), floor = floorAt(x, z, y);
  if (!decked) return floor;
  const h = dx === undefined ? floor : Math.max(floor, decked(x, z, y, dx, dz, reach));
  if (level === undefined) return h;
  const upper = Math.max(floor, decked(x, z, y, NaN, NaN, reach));
  return Math.abs(upper - level) < Math.abs(h - level) ? upper : h;
}
// For what stands or walks. Whoever is below a bridge stays below it.
export const standingAt = (x, z) => surfaceAt(x, z, 0, 0);
// The upper level, for what is seen from above: labels, the map, a view of the city.
export const topAt = (x, z) => surfaceAt(x, z, NaN, NaN);
// Below every bridge, whether or not a way is mapped there.
export const belowDecks = (x, z) => floorAt(x, z, heightAt(x, z));
// For whoever knows the level of the way, see domain/footway.js.
export const levelAt = (x, z, dx, dz, level) => (level > 0 ? topAt(x, z) : level < 0 ? belowDecks(x, z) : surfaceAt(x, z, dx, dz));
// Is there anything but bare earth to ask for?
export const raisedNear = (x, z) => floorNear(x, z) || !!decked?.near?.(x, z);
// A lane or a piece can know by itself how far above bare earth it lies, before the
// platform under it is drawn or where none is.
export function raisedAt(x, z, raise) {
  const y = standingAt(x, z);
  return raise > 0 ? Math.max(y, heightAt(x, z) + raise) : y + (raise || 0);
}
// For whatever travels in one direction. Positions from GPS drift past the edge.
let headingX, headingZ;
const roadAt = (x, z, level) => surfaceAt(x, z, headingX, headingZ, 4, level);
export function roadAlong(dx, dz) {
  headingX = dx;
  headingZ = dz;
  return roadAt;
}

// Transfer an independent central height field to the harbour builder.
// The main map retains its live terrain, including any regional expansion.
export function centreSnapshot() {
  if (partial) return grid.slice();
  const copy = new Int16Array(side * side);
  if (!grid && !blocks) return copy;
  for (let z = 0; z < side; z++) {
    const row = north - half + z;
    if (blocks) {
      for (let x = 0; x < side; x++)
        copy[z * side + x] = elevation(blocks, west - half + x, row);
    } else {
      const start = row * width + west - half;
      copy.set(grid.subarray(start, start + side), z * side);
    }
  }
  return copy;
}

export function regionGrid(dx, dz) {
  if (partial) regions ??= centreRegions(grid);
  return (
    regions?.get(dx + "," + dz) ?? coarse(partial ? null : grid, dx, dz, blocks)
  );
}

// A one-metre footprint usually fits in one grid cell. Share the four
// vertices across all five samples, even when they straddle its diagonal.
function sampleCell(a, b, c, d, u, v) {
  return u + v <= 1
    ? a + (b - a) * u + (c - a) * v
    : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
export function cellFooting(x, z, out) {
  const gx = x / step, gz = z / step;
  const i = Math.floor(gx), j = Math.floor(gz);
  const u = gx - i, v = gz - j, r = 0.5 / step;
  const ix = i + west, iz = j + north;
  if ((!grid && !blocks) || ix < 0 || iz < 0 || ix >= width - 1 || iz >= height - 1 ||
      u <= r || u >= 1 - r || v <= r || v >= 1 - r) return false;
  const a = metres(ix, iz), b = metres(ix + 1, iz);
  const c = metres(ix, iz + 1), d = metres(ix + 1, iz + 1);
  out[0] = sampleCell(a, b, c, d, u, v);
  out[1] = sampleCell(a, b, c, d, u + r, v) - sampleCell(a, b, c, d, u - r, v);
  out[2] = sampleCell(a, b, c, d, u, v + r) - sampleCell(a, b, c, d, u, v - r);
  return true;
}
