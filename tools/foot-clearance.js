import { decodeStops } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { fitPavement } from "../walk-corridor.js";
import { readFileSync as file, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { sampleTile, localHeight } from "../surface.js";
import { unpack, columns } from "../terrain-grid.js";
import { extrude } from "../buildings.js";
import { walkingHeight } from "../walk-height.js";
import { footRoute, footGraph, sheetFor } from "../foot-route.js";
import { roofFloor } from "../camera.js";
const canopies = JSON.parse(file("public/canopies.json"));
const { heights } = unpack(gunzipSync(file("public/terrain.bin")));
const cache = new Map();
function load(x, z) {
  const i = Math.floor(x / 1216),
    j = Math.floor(z / 1216),
    key = 9327 + i + "-" + (4742 + j);
  if (cache.has(key)) return cache.get(key);
  const grid = sampleTile(
    i,
    j,
    (x, z) => heights[(z / 16 + 22 * 76) * columns + x / 16 + 23 * 76] * 0.1,
  );
  const mask = "public/city/" + key + ".mask";
  const l = new VectorTile(new PbfReader(file("public/tiles/" + key + ".pbf")))
    .layers.building;
  const p = JSON.parse(file("public/props/" + key + ".json"));
  const { heights: h, openings } = extrude(
    l,
    key,
    grid,
    existsSync(mask) ? file(mask) : null,
    canopies[key],
    p.finishes,
    p.ridges,
  );
  const tile = { grid, heights: h, openings, x: i * 1216, z: j * 1216 };
  cache.set(key, tile);
  return tile;
}
function roof(x, z, centre, legacy = false) {
  const t = load(x, z),
    u = x - t.x,
    v = z - t.z,
    k = Math.floor(v / 2) * 608 + Math.floor(u / 2);
  return legacy ? t.heights[k] || -Infinity : walkingHeight(t, k, u, v, centre);
}
function ground(x, z) {
  const t = load(x, z);
  return localHeight(t.grid, x - t.x, z - t.z);
}
const sheets = new Map();
function route(x, z, u, v) {
  const sheet = sheetFor(u, v),
    key = sheet.join("_");
  if (!sheets.has(key))
    sheets.set(
      key,
      footGraph(
        gunzipSync(file("footpaths/" + key + ".pack")).buffer,
        ...sheet,
      ),
    );
  return footRoute(sheets.get(key), x, z, u, v);
}
const old = (x, z) => roof(x, z, false, true);
function blocked(path, legacy) {
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1],
      [u, v] = path[i],
      n = Math.max(1, Math.ceil(Math.hypot(u - x, v - z) / 0.4));
    for (let j = 1; j <= n; j++) {
      let a = x + ((u - x) * j) / n,
        b = z + ((v - z) * j) / n,
        y = ground(a, b) + 1.7;
      if (
        roofFloor(a, b, legacy ? old : roof, y, legacy ? undefined : ground) > y
      ) {
        return true;
      }
    }
  }
  return false;
}
const example = route(735, 31, 640.25, -73.77);
assert(blocked(example, true));
assert.equal(fitPavement(example, ground, roof), undefined);
assert(!blocked(example, false));
console.log("H2061 changed from blocked to clear");
if (process.argv.includes("--example")) process.exit();
let plain = 0;
let adjusted = 0,
  total = 0,
  before = 0,
  after = 0,
  lost = 0;
const gained = new Set();
for (const { x, z, code } of decodeStops(JSON.parse(file("public/stops.json")))) {
  if (!["0_0", "-1_0", "0_-1", "-1_-1"].includes(sheetFor(x, z).join("_")))
    continue;
  for (let i = 0; i < 8; i++) {
    const path = route(
      x + 100 * Math.sin((i * Math.PI) / 4),
      z + 100 * Math.cos((i * Math.PI) / 4),
      x,
      z,
    );
    if (!path) continue;
    total++;
    const n = path.length;
    plain += !blocked(path, false);
    const was = !blocked(path, true),
      hit = fitPavement(path, ground, roof),
      now = !hit;
    if (now && n !== path.length) adjusted++;
    before += was;
    after += now;
    if (was && !now) {
      lost++;
      console.log(
        code,
        hit,
        roof(...hit, true) === Infinity ? "support" : "other",
        path.slice(-3),
      );
    }
    if (now && !was) gained.add(code);
  }
}
console.log({
  total,
  plain,
  adjusted,
  before,
  after,
  lost,
  stops: gained.size,
  tiles: cache.size,
  openCells: [...cache.values()].reduce(
    (s, t) => s + (t.openings?.size || 0),
    0,
  ),
});
