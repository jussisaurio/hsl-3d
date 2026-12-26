// node bake-plots.js <folder> [--parking] [tile ...] writes public/plots/<tile>.bin: the
// ground behind the pavements and the cars on it, from surveys (domain/plots.js).
// plot-sources.js fetches those into the folder and names their licences.
//
// Ground. HSY's land cover says where a surface is sealed, green, bare or rock,
// also in the shade and under a crown, where a photograph shows nothing. The
// photograph tells gravel from asphalt.
//
// Parking. The city's register of public areas says where it lies
// (tools/area-register.js, same folder). --parking lays it anew on the ground that is
// stored already, and needs neither photograph nor land cover.
//
// Cars. plots/<tile>.json lists where cars stand in the photograph, as [x, z, direction] in metres of the tile. A search proposed the places
// and each was then looked at (tasks/photographs-trial.md). Only the place is
// taken over: which car stands there is illustrative, as everywhere.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas, ImageData, Path2D } from "@napi-rs/canvas";
import { tileLayers as bundled } from "./building-survey.js";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { cover, coverScale, coverSide as n } from "./domain/paving-layers.js";
import { groundTiles, packPlots, plot, plotGround, plotTiles } from "./domain/plots.js";
import { localTile, tileSize } from "./domain/grid.js";
import { baysOf, clearances } from "./domain/parking.js";
import { roadWidths } from "./domain/street-strips.js";
import { makeCars } from "./simulation/traffic-routes.js";
import { landCover, photograph } from "./plot-sources.js";
import { areaMap, streetAreas } from "./tools/area-register.js";
import { tileProps } from "./tile-props.js";
import { trafficRoutes } from "./tools/traffic-files.js";
import { outline } from "./yard-crowns.js";

Object.assign(globalThis, { OffscreenCanvas: function (w, h) { return createCanvas(w, h); }, ImageData, Path2D });
const { paintCover } = await import("./ground-cover.js");
const cell = 1 / coverScale ** 2;
// The map of a tile that is not bundled is laid into the folder by hand, as map/<tile>.pbf:
// the page gets it from tiles.openfreemap.org, (c) OpenStreetMap contributors, ODbL 1.0.
let maps;
const tileLayers = (key) => groundTiles.has(key) ? new VectorTile(new PbfReader(readFileSync(join(maps, key + ".pbf")))).layers : bundled(key);

// The mean of the marked pixels up to r away, or undefined without any.
function around(values, marked, r) {
  const sums = new Float64Array((n + 1) * (n + 1)), counts = new Uint32Array((n + 1) * (n + 1));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, o = (y + 1) * (n + 1) + x + 1;
    sums[o] = (marked[i] ? values[i] : 0) + sums[o - 1] + sums[o - n - 1] - sums[o - n - 2];
    counts[o] = (marked[i] ? 1 : 0) + counts[o - 1] + counts[o - n - 1] - counts[o - n - 2];
  }
  return (i) => {
    const x = i % n, y = (i - x) / n, a = Math.max(0, x - r), b = Math.min(n, x + r + 1), c = Math.max(0, y - r) * (n + 1), d = Math.min(n, y + r + 1) * (n + 1);
    const count = counts[d + b] - counts[d + a] - counts[c + b] + counts[c + a];
    return count ? (sums[d + b] - sums[d + a] - sums[c + b] + sums[c + a]) / count : undefined;
  };
}

// Warmth, (red - blue) over light, of sealed ground in the sun: half of the
// asphalt of the streets lies below 0.084 and nine tenths below 0.142, half of
// the unpaved tracks above 0.149.
const warmth = 0.145;
export async function groundOf(folder, key) {
  const from = await landCover(folder, key, n, coverScale), photo = await photograph(folder, key, n);
  const kinds = new Uint8Array(n * n), crown = new Uint8Array(n * n), warm = new Float32Array(n * n), lit = new Uint8Array(n * n);
  const names = Object.keys(from), kindOf = { hard: plot.hard, road: plot.hard, track: plot.gravel, bare: plot.gravel, rock: plot.rock };
  const bare = new Uint8Array(n * n);
  for (let i = 0; i < kinds.length; i++) {
    let most;
    for (const name of names) if (from[name][i] > (most ? from[most][i] : 60)) most = name;
    kinds[i] = kindOf[most] ?? plot.green;
    crown[i] = most?.startsWith("tree") ? 1 : 0;
    // Walls, water and what no class names are left to the ground beside them.
    bare[i] = most ? 0 : 1;
    const [r, g, b] = photo.subarray(i * 4, i * 4 + 3), light = (r * 0.26 + g * 0.65 + b * 0.09) / 255;
    if (kinds[i] === plot.hard && light > 0.35) lit[i] = 1, warm[i] = (r - b) / 255 / light;
  }
  const colour = around(warm, lit, 3), sealed = around(kinds.map((k) => (k === plot.hard ? 1 : 0)), kinds.map((_, i) => (crown[i] || bare[i] ? 0 : 1)), 3);
  for (let i = 0; i < kinds.length; i++) {
    // A crown over a car park stands on asphalt. Most crowns stand on a lawn.
    if ((crown[i] || bare[i]) && sealed(i) > 0.85) kinds[i] = plot.hard;
    else if (kinds[i] === plot.hard && colour(i) > warmth) kinds[i] = plot.gravel;
  }
  // Banks paved with rough stone and planted in stripes count as sealed there. Somebody
  // has outlined them in the photograph, and its colour tells the stone from the plants.
  const list = `plots/${key}.json`, { banks = [] } = existsSync(list) ? JSON.parse(readFileSync(list)) : {};
  if (banks.length) {
    const c = createCanvas(n, n).getContext("2d"), red = new Float32Array(n * n), all = new Uint8Array(n * n).fill(1);
    for (const ring of banks) { c.beginPath(); for (const [x, z] of ring) c.lineTo(x * coverScale, z * coverScale); c.closePath(); c.fill(); }
    const { data } = c.getImageData(0, 0, n, n);
    for (let i = 0; i < red.length; i++) red[i] = photo[i * 4] - photo[i * 4 + 1];
    const mean = around(red, all, 1);
    for (let i = 0; i < kinds.length; i++) if (data[i * 4 + 3] > 127) kinds[i] = mean(i) > 4 ? plot.green : plot.gravel;
  }
  // What the map draws itself needs no copy here. Its edge stays, for the soft rim.
  const { known } = paintCover(tileLayers(key)).ground, named = new Uint8Array(n * n);
  for (let i = 0; i < named.length; i++) named[i] = known((i % n) / coverScale, Math.floor(i / n) / coverScale) ? 1 : 0;
  smooth(kinds);
  // Paths are two pixels wide, and smoothing would leave dots of them.
  for (let i = 0; i < kinds.length; i++) if (from.track[i] > 110) kinds[i] = plot.gravel;
  const inner = around(named, named.map(() => 1), 2);
  for (let i = 0; i < kinds.length; i++) if (inner(i) > 0.999) kinds[i] = i < n ? 0 : kinds[i - n];
  return kinds;
}

// Where the map draws a street, square or house of its own, that is what one sees.
export function layParking(ground, areas) {
  const covered = areaMap(areas, "parking", n, coverScale, 0.5);
  return ground.map((kind, i) => (covered[i] > 127 ? plot.parking : kind === plot.parking ? plot.hard : kind));
}

// The most common kind around a pixel, then nothing smaller than 14 square metres.
function smooth(kinds) {
  for (let pass = 0; pass < 2; pass++) {
    const was = kinds.slice();
    for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) {
      const i = y * n + x, votes = [0, 0, 0, 0];
      for (let v = -n; v <= n; v += n) for (let u = -1; u <= 1; u++) votes[was[i + u + v]] += u || v ? 1 : 1.5;
      kinds[i] = votes.indexOf(Math.max(...votes));
    }
  }
  const seen = new Uint8Array(kinds.length);
  for (let i = 0; i < kinds.length; i++) {
    if (seen[i]) continue;
    const spot = [i], votes = [0, 0, 0, 0];
    seen[i] = 1;
    for (const k of spot) for (const [j, inside] of [[k - 1, k % n > 0], [k + 1, k % n < n - 1], [k - n, k >= n], [k + n, k < n * (n - 1)]]) {
      if (!inside) continue;
      if (kinds[j] !== kinds[i]) votes[kinds[j]]++;
      else if (!seen[j]) { seen[j] = 1; spot.push(j); }
    }
    if (spot.length * cell < 14) for (const k of spot) kinds[k] = votes.indexOf(Math.max(...votes));
  }
}

// Cars at the kerb are the business of bake-parking.js, and nobody parks where
// the simulated traffic drives.
export function carsOf(key, list) {
  const [column, row] = localTile(key), ox = column * tileSize, oz = row * tileSize, { transportation: layer, building } = tileLayers(key), lines = [];
  const house = outline(building, () => true), walled = (x, z) => house[Math.min(tileSize - 1, Math.max(0, Math.floor(z))) * tileSize + Math.min(tileSize - 1, Math.max(0, Math.floor(x)))];
  const add = (a, b, reach) => { if (Math.max(a[0], b[0]) > -20 && Math.max(a[1], b[1]) > -20 && Math.min(a[0], b[0]) < tileSize + 20 && Math.min(a[1], b[1]) < tileSize + 20) lines.push([...a, ...b, reach]); };
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i), width = roadWidths[f.properties.class], k = tileSize / f.extent;
    if (f.type !== 2 || !(width > 5) || f.properties.brunnel === "tunnel") continue;
    for (const ring of f.loadGeometry()) for (let j = 1; j < ring.length; j++) add([ring[j - 1].x * k, ring[j - 1].y * k], [ring[j].x * k, ring[j].y * k], width / 2 + 1);
  }
  const drawn = new Set();
  for (const { samples } of makeCars(trafficRoutes(([x0, z0, x1, z1]) => x0 < ox + tileSize && z0 < oz + tileSize && x1 > ox && z1 > oz))) {
    if (drawn.has(samples)) continue;
    drawn.add(samples);
    for (let i = 5; i < samples.length; i += 5) add([samples[i - 5] - ox, samples[i - 4] - oz], [samples[i] - ox, samples[i + 1] - oz], clearances.lane);
  }
  const bays = JSON.parse(readFileSync("public/parking.json")).flatMap((bay) => [...baysOf(bay)]).map(({ x, z }) => [x - ox, z - oz]);
  const away = ([ax, az, bx, bz], x, z) => {
    const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(x - ax - t * dx, z - az - t * dz);
  };
  return list.map(([x, z, yaw]) => ({ x, z, yaw })).filter(({ x, z, yaw }) => {
    // A wall of the map may lie a metre off the one in the photograph.
    for (const u of [-2, 0, 2]) for (const v of [-0.8, 0, 0.8]) if (walled(x + u * Math.cos(yaw) - v * Math.sin(yaw), z + u * Math.sin(yaw) + v * Math.cos(yaw))) return false;
    const ends = [-2, 0, 2].map((d) => [x + d * Math.cos(yaw), z + d * Math.sin(yaw)]);
    return !lines.some((line) => ends.some(([u, v]) => away(line, u, v) < line[4])) && !bays.some(([u, v]) => Math.hypot(u - x, v - z) < 4.6);
  });
}

// A car on ground that is drawn as lawn, rock or pavement stays out, even if the
// photograph shows one there: the streets of the map are narrower than some real
// ones. Of its middle and corners at least three are on something else.
export function onPaving(key, ground) {
  const { kindAt } = paintCover(tileLayers(key), tileProps(key).soil, ground).ground;
  return ({ x, z, yaw }) => {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return [[0, 0], [-1.9, -0.75], [1.9, -0.75], [-1.9, 0.75], [1.9, 0.75]]
      .filter(([a, b]) => ![cover.grass, cover.rock, cover.slabs].includes(kindAt(x + a * c - b * s, z + a * s + b * c))).length > 2;
  };
}

const seenCars = (list) => existsSync(list) ? JSON.parse(readFileSync(list)).cars : [];
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), kept = args.includes("--parking"), [folder, ...only] = args.filter((a) => a !== "--parking");
  maps = join(folder, "map");
  mkdirSync("public/plots", { recursive: true });
  for (const key of only.length ? only : [...plotTiles, ...groundTiles]) {
    const stored = kept ? plotGround(new Uint8Array(readFileSync(join("public/plots", key + ".bin"))).buffer) : await groundOf(folder, key);
    const ground = layParking(stored, streetAreas(folder, key)), list = `plots/${key}.json`, paved = seenCars(list).length && onPaving(key, ground);
    const seen = seenCars(list), cars = seen.length ? carsOf(key, seen).filter(paved) : [];
    const bytes = packPlots({ ground, cars }), share = Object.values(plot).map(() => 0);
    for (const k of ground) share[k]++;
    writeFileSync(join("public/plots", key + ".bin"), bytes);
    console.log(key, bytes.length, "bytes,", cars.length, "of", seen.length, "cars, hectares", Object.fromEntries(Object.entries(plot).map(([name, k]) => [name, +(share[k] * cell / 1e4).toFixed(1)])));
  }
}
