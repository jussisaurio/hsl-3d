// Offline. Which squares of the bundled city are solid house from the ground up
// to which height, for leaving out what stands behind them. From the shipped
// geometry alone: at every second metre of height the walls are drawn on a plan
// of one metre squares and the outside is flooded. What stays dry and has a roof
// above it is solid there. So an open hall, a passage or a missing wall lets the
// flood in, and that house hides nothing.
// node bake-solids.js writes public/solids.bin, --tiles=9327-4742 only counts.
import { readFileSync, writeFileSync } from "node:fs";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { gzipSync } from "node:zlib";
import { bundledKeys } from "./domain/map-source.js";
import { surveySheet, tileLayers } from "./building-survey.js";
import { extrude } from "./buildings.js";
import { localTile, tileSize } from "./domain/grid.js";
import { openUp, solidStep } from "./domain/solid-grid.js";
import { monuments } from "./domain/monuments.js";
import { sampleTile } from "./surface.js";
import { heightAt, loadTerrain } from "./terrain.js";
import { tileProps } from "./tile-props.js";

const step = 2, border = 96, side = tileSize + 2 * border;
export async function ready() {
  const fetch = globalThis.fetch;
  globalThis.fetch = async (url) => new Response(readFileSync("public" + new URL(url, "http://bake").pathname));
  try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
}
// Walls that give way to a model of a landmark, see clear() in landmarks.js.
// The models are not looked at here, so their houses hide nothing.
const gone = (p) => monuments.some(({ survey: { x, z, yaw }, clearing }) => {
  if (Math.hypot(p[0] - x, p[2] - z) > 150) return false;
  const c = Math.cos(yaw), s = Math.sin(yaw), u = [0, 3, 6].map((k) => c * (p[k] - x) - s * (p[k + 2] - z)), w = [0, 3, 6].map((k) => s * (p[k] - x) + c * (p[k + 2] - z));
  return clearing.some(([west, east, north, south]) => Math.min(...u) > west && Math.max(...u) < east && Math.min(...w) > north && Math.max(...w) < south);
});
const canopies = JSON.parse(readFileSync("public/canopies.json"));
// All triangles of the houses of a tile as they are drawn, nine numbers each.
const drawn = new Map();
export function houseTriangles(key) {
  if (drawn.has(key)) return drawn.get(key);
  const [a, b] = localTile(key), props = tileProps(key), out = [];
  for (let i = 0, sheet; (sheet = surveySheet(key, i)); i++) {
    const { vertices: v, indices } = sheet;
    for (let k = 0; k < indices.length; k += 3) {
      const p = [0, 1, 2].flatMap((n) => [...v.subarray(indices[k + n] * 5, indices[k + n] * 5 + 3)]);
      if (!gone(p)) out.push(...p);
    }
  }
  let mask;
  try { mask = new Uint8Array(readFileSync(`public/city/${key}.mask`)); } catch { mask = undefined; }
  const { xyz } = extrude(tileLayers(key).building, key, sampleTile(a, b, heightAt), mask, canopies[key], props.finishes, props.ridges, props.roofs,
    { x: a * tileSize, z: b * tileSize, kinds: props.kinds, levels: props.levels, tops: props.heights });
  for (let i = 0; i < (xyz?.length ?? 0); i += 3) out.push(xyz[i] + a * tileSize, xyz[i + 1], xyz[i + 2] + b * tileSize);
  drawn.set(key, Float32Array.from(out));
  return drawn.get(key);
}

export function solidTile(key, keys) {
  const [a, b] = localTile(key), west = a * tileSize - border, north = b * tileSize - border;
  const near = keys.filter((k) => { const [c, d] = localTile(k); return Math.abs(c - a) < 2 && Math.abs(d - b) < 2; });
  const roof = new Float32Array(side * side).fill(-Infinity), triangles = [];
  let low = Infinity, high = -Infinity;
  for (const k of near) {
    const t = houseTriangles(k);
    for (let i = 0; i < t.length; i += 9) {
      const x = [t[i] - west, t[i + 3] - west, t[i + 6] - west], y = [t[i + 1], t[i + 4], t[i + 7]], z = [t[i + 2] - north, t[i + 5] - north, t[i + 8] - north];
      if (Math.max(...x) < 0 || Math.max(...z) < 0 || Math.min(...x) > side || Math.min(...z) > side) continue;
      triangles.push([x, y, z, Math.min(...y), Math.max(...y)]);
      low = Math.min(low, ...y); high = Math.max(high, ...y);
      cover(roof, x, y, z);
    }
  }
  const ground = new Float32Array(side * side), solid = new Float32Array(side * side), open = new Uint8Array(side * side).fill(1);
  for (let j = 0; j < side; j += 4) for (let i = 0; i < side; i += 4) {
    const h = heightAt(west + i + 2, north + j + 2);
    for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) ground[(j + v) * side + i + u] = h;
  }
  const wall = new Uint8Array(side * side), stack = new Int32Array(side * side * 4);
  // `open` stays 1 as long as every plan so far found the square dry.
  const bottom = Math.floor(low / step) * step;
  triangles.sort((a, b) => a[3] - b[3]);
  let reached = 0, live = [];
  for (let y = bottom + 0.9; y < high; y += step) {
    wall.fill(0);
    while (reached < triangles.length && triangles[reached][3] <= y) live.push(triangles[reached++]);
    live = live.filter((t) => t[4] >= y);
    for (const t of live) slice(wall, t, y);
    let n = 0;
    const wet = wall; // 0 dry, 1 wall, 2 flooded
    for (let i = 0; i < side; i++) for (const k of [i, (side - 1) * side + i, i * side, i * side + side - 1]) if (!wet[k]) { wet[k] = 2; stack[n++] = k; }
    while (n) {
      const k = stack[--n], i = k % side;
      if (i > 0 && !wet[k - 1]) { wet[k - 1] = 2; stack[n++] = k - 1; }
      if (i < side - 1 && !wet[k + 1]) { wet[k + 1] = 2; stack[n++] = k + 1; }
      if (k >= side && !wet[k - side]) { wet[k - side] = 2; stack[n++] = k - side; }
      if (k < side * (side - 1) && !wet[k + side]) { wet[k + side] = 2; stack[n++] = k + side; }
    }
    for (let k = 0; k < side * side; k++) {
      if (!open[k] || ground[k] > y) continue;
      if (wet[k] === 2 || roof[k] < y) open[k] = 0;
      else solid[k] = y;
    }
  }
  // The lowest height within each square of the shipped grid.
  const cells = tileSize / solidStep, out = new Uint8Array(cells * cells);
  for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
    let least = Infinity;
    for (let v = 0; v < solidStep; v++) for (let u = 0; u < solidStep; u++) least = Math.min(least, solid[(border + j * solidStep + v) * side + border + i * solidStep + u]);
    out[j * cells + i] = Math.min(255, Math.floor(least));
  }
  return openUp(out, cells, a * tileSize, b * tileSize);
}
// The highest roof over the centre of each square metre.
function cover(roof, x, y, z) {
  const u = x[1] - x[0], v = z[1] - z[0], p = x[2] - x[0], q = z[2] - z[0], det = u * q - v * p;
  if (Math.abs(det) < 0.01) return;
  const right = Math.min(side - 1, Math.max(...x)), end = Math.min(side - 1, Math.max(...z));
  for (let j = Math.max(0, Math.ceil(Math.min(...z) - 0.5)); j <= end; j++) for (let i = Math.max(0, Math.ceil(Math.min(...x) - 0.5)); i <= right; i++) {
    const dx = i + 0.5 - x[0], dz = j + 0.5 - z[0], s = (dx * q - dz * p) / det, t = (dz * u - dx * v) / det;
    if (s < -1e-4 || t < -1e-4 || s + t > 1.0001) continue;
    const k = j * side + i, h = y[0] + s * (y[1] - y[0]) + t * (y[2] - y[0]);
    if (h > roof[k]) roof[k] = h;
  }
}
// Where a triangle crosses the height y, as a line of squares that touch by
// their sides, so the flood cannot slip through a corner.
function slice(wall, [x, y, z], at) {
  const cut = [];
  for (let i = 0; i < 3 && cut.length < 2; i++) {
    const j = (i + 1) % 3;
    if ((y[i] <= at) === (y[j] <= at)) continue;
    const t = (at - y[i]) / (y[j] - y[i]);
    cut.push([x[i] + t * (x[j] - x[i]), z[i] + t * (z[j] - z[i])]);
  }
  if (cut.length < 2) return;
  let [i, j] = cut[0].map(Math.floor);
  const [u, v] = cut[1].map(Math.floor), dx = cut[1][0] - cut[0][0], dz = cut[1][1] - cut[0][1];
  const sx = Math.sign(dx), sz = Math.sign(dz);
  let tx = dx ? ((sx > 0 ? i + 1 : i) - cut[0][0]) / dx : Infinity, tz = dz ? ((sz > 0 ? j + 1 : j) - cut[0][1]) / dz : Infinity;
  for (let n = Math.abs(u - i) + Math.abs(v - j); ; n--) {
    if (i >= 0 && j >= 0 && i < side && j < side) wall[j * side + i] = 1;
    if (n <= 0) break;
    if (tx < tz) { i += sx; tx += Math.abs(1 / dx); } else { j += sz; tz += Math.abs(1 / dz); }
  }
}

const told = (key, cells, ms) => {
  const built = cells.reduce((n, v) => n + (v > 0), 0);
  console.log(key, (100 * built / cells.length).toFixed(1) + " % solid", gzipSync(cells).length, "bytes", ms, "ms");
};
async function bake(keys, all, done) {
  await ready();
  for (const key of keys) {
    const t = Date.now();
    done(key, solidTile(key, all), Date.now() - t);
  }
}
if (!isMainThread) await bake(workerData.keys, workerData.all, (key, cells, ms) => parentPort.postMessage({ key, cells, ms }));
else if (import.meta.url === "file://" + process.argv[1]) {
  const all = bundledKeys(), chosen = process.argv.find((a) => a.startsWith("--tiles="))?.slice(8).split(",");
  if (chosen) await bake(chosen, all, told);
  else {
    // Neighbours stay together, they read the same houses.
    const hands = 5, share = Math.ceil(all.length / hands), found = new Map();
    await Promise.all(Array.from({ length: hands }, (_, i) => new Promise((done, failed) => {
      const hand = new Worker(new URL(import.meta.url), { workerData: { keys: all.slice(i * share, (i + 1) * share), all }, resourceLimits: { maxOldGenerationSizeMb: 6000 } });
      hand.on("message", ({ key, cells, ms }) => { found.set(key, cells); told(key, cells, ms); });
      hand.on("error", failed);
      hand.on("exit", done);
    })));
    if (found.size !== all.length) throw Error("Only " + found.size + " tiles");
    writeFileSync("public/solids.bin", Buffer.concat(all.map((key) => found.get(key))));
  }
}
