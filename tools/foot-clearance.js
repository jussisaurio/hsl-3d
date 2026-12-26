import "./in-turn.js";
import { approaches } from "./foot-probes.js";
import { decodeStops } from "../street-stop-codec.js";
import { tileProps } from "../tile-props.js";
import assert from "node:assert/strict";
import { fitPavement } from "../walk-corridor.js";
import { readFileSync as file, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { bounds, tileKey, tileSize } from "../domain/grid.js";
import { roofCell } from "../domain/roof-grid.js";
import { sampleTile, localHeight, step, subdivisions } from "../surface.js";
import { unpack, columns } from "../terrain-grid.js";
import { extrude } from "../buildings.js";
import { trackPieces } from "../domain/track-room.js";
import { walkingHeight } from "../walk-height.js";
import { footRoute, footGraph, sheetFor } from "../foot-route.js";
import { roofFloor } from "../domain/camera.js";
const canopies = JSON.parse(file("public/canopies.json"));
const { heights } = unpack(gunzipSync(file("public/terrain.bin")));
const cache = new Map();
function load(x, z) {
  const i = Math.floor(x / tileSize),
    j = Math.floor(z / tileSize),
    key = tileKey(i, j);
  if (cache.has(key)) return cache.get(key);
  const grid = sampleTile(
    i,
    j,
    (x, z) =>
      heights[
        (z / step - bounds.north * subdivisions) * columns +
          x / step -
          bounds.west * subdivisions
      ] * 0.1,
  );
  const mask = "public/city/" + key + ".mask";
  const { building: l, transportation } = new VectorTile(new PbfReader(file("public/tiles/" + key + ".pbf"))).layers;
  const p = tileProps(key);
  const { heights: h, openings } = extrude(
    l,
    key,
    grid,
    existsSync(mask) ? file(mask) : null,
    canopies[key],
    p.finishes,
    p.ridges,
    p.roofs,
    { x: 0, z: 0, tops: p.heights, tracks: trackPieces(transportation, tileSize) },
  );
  const tile = { grid, heights: h, openings, x: i * tileSize, z: j * tileSize };
  cache.set(key, tile);
  return tile;
}
function roof(x, z, centre, legacy = false) {
  const t = load(x, z),
    u = x - t.x,
    v = z - t.z,
    k = roofCell(u, v);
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
for (const { x, z, code } of decodeStops(
  JSON.parse(file("public/stops.json")),
)) {
  for (const [a,b] of approaches(x,z)) {
    const path = route(a,b,x,z);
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
