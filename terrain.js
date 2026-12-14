import { assetFetch as fetch } from "./asset-url.js";
import { step, subdivisions } from "./surface.js";

import { columns, rows, unpack, coarse } from "./terrain-grid.js";
export { regionSteps } from "./terrain-grid.js";

// Decode once, before the first frame. Keep the 20 background patches
// (~1.8 MiB) ready instead of scanning the elevation grid on camera moves.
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

let grid, loading;
async function readHeights() {
  const response = await fetch("/terrain.bin");
  if (!response.ok) throw Error("Terrain HTTP " + response.status);
  return new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
}

async function decode() {
  ({ heights: grid, regions } = await prepare(await readHeights()));
}
export function loadTerrain() {
  return (loading ??= decode().catch((error) => {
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
  const ix = i + 23 * subdivisions,
    iz = j + 22 * subdivisions;
  const k =
    Math.max(0, Math.min(rows - 1, iz)) * columns +
    Math.max(0, Math.min(columns - 1, ix));
  const a = ix >= 0 && ix < columns - 1 ? 1 : 0;
  const b = iz >= 0 && iz < rows - 1 ? columns : 0;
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
  return regions?.get(dx + "," + dz) ?? coarse(grid, dx, dz);
}
