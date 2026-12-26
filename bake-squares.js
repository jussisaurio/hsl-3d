// Lamps for the ground that no carriageway lights: squares, pedestrian streets
// and platforms. The squares are mapped, the lamps on them are illustrative, like
// those along the streets. Only the Senate square has its lamps where they are in the
// orthophoto. Large squares get a few tall masts, as in Helsinki,
// squares of the old centre branched lanterns, narrow ground single lanterns.
// Every one stands clear of tracks, lanes, crossings, trees, stops, monuments,
// stalls and furniture. Run it again when one of these changes, then bake.js.
import { readFileSync as read, readdirSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "./buildings.js";
import { tileProps, saveTopic } from "./tile-props.js";
import { roads } from "./road-strips.js";
import { footways } from "./footways.js";
import { plantTrees } from "./tree-register.js";
import { catenaryData } from "./catenary.worker.js";
import { signalTiles } from "./signal-sites.js";
import { stationTracks } from "./station.js";
import { roofCell } from "./domain/roof-grid.js";
import { stationTile, localTile, tileSize as size } from "./domain/grid.js";
import { forEachFootway } from "./domain/footway.js";
import { entryDistance, forecourtRoutes } from "./domain/station-entrances.js";
import { kiosk } from "./domain/survey-landmarks.js";
import { monuments } from "./domain/monuments.js";
import { kauppatori } from "./domain/kauppatori.js";
import { aisles, hut, solidFrames, statue } from "./domain/christmas-square.js";
import { footprints, openKit } from "./domain/street-kit.js";
import { mast, mastKinds } from "./domain/squares.js";
import { lamps as senate } from "./domain/senate-square.js";
import { bounded, buckets } from "./bake-street-kit.js";
import { sampleTile } from "./surface.js";

const json = (path) => JSON.parse(read("public/" + path));
const crossings = json("crossings.json"), canopies = json("canopies.json"), stops = json("stops.json"),
  treeCounts = json("trees/index.json");
const kitFile = read("public/street-kit.bin");
const furniture = openKit(kitFile.buffer.slice(kitFile.byteOffset, kitFile.byteOffset + kitFile.byteLength));

// The old centre and the sea fortress have cast iron, as in streets.js.
const old = (x, z) => (x > 330 && z > 230 && z < 1750) || (x > 1800 && z > 2300);
// Metres between two lamps of a kind, and from the last street lamp.
const gaps = [34, 21, 27], fromStreet = [15, 13, 13];
const least = 260; // square metres of a square that is worth a lamp

function inside(ring, x, z) {
  if (x < ring.box[0] || z < ring.box[1] || x > ring.box[2] || z > ring.box[3]) return false;
  let odd = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++)
    if (ring[i][1] > z !== ring[j][1] > z &&
        x < ((ring[j][0] - ring[i][0]) * (z - ring[i][1])) / (ring[j][1] - ring[i][1]) + ring[i][0]) odd = !odd;
  return odd;
}
const within = (rings, x, z) => rings.reduce((odd, ring) => odd !== inside(ring, x, z), false);
function toEdge(rings, x, z) {
  let best = Infinity;
  for (const ring of rings)
    for (let i = 0; i < ring.length; i++) {
      const [a, b] = ring[i], [u, v] = ring[(i + 1) % ring.length], dx = u - a, dz = v - b, d2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / d2));
      best = Math.min(best, Math.hypot(x - a - t * dx, z - b - t * dz));
    }
  return best;
}
const areaOf = (rings) => Math.abs(rings.reduce((sum, ring) => sum + ring.reduce((s, [x, z], i) => {
  const [u, v] = ring[(i + 1) % ring.length];
  return s + x * v - u * z;
}, 0), 0)) / 2;
// The direction, within a quarter turn, that most of an outline follows.
function axisOf(rings) {
  let c = 0, s = 0;
  for (const ring of rings)
    for (let i = 0; i < ring.length; i++) {
      const [a, b] = ring[i], [u, v] = ring[(i + 1) % ring.length], d = Math.hypot(u - a, v - b), t = 4 * Math.atan2(v - b, u - a);
      c += d * Math.cos(t);
      s += d * Math.sin(t);
    }
  return Math.atan2(s, c) / 4;
}

// Everything in one tile that a lamp keeps away from, and its open ground.
function site(key) {
  const layers = new VectorTile(new PbfReader(read(`public/tiles/${key}.pbf`))).layers, props = tileProps(key);
  const [col, row] = localTile(key), ox = col * size, oz = row * size, flat = sampleTile(0, 0, () => 0);
  let mask;
  try { mask = read(`public/city/${key}.mask`); } catch { /* outside the survey */ }
  const { heights } = extrude(layers.building, key, flat, mask, canopies[key], props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights });
  const tracks = key === stationTile ? stationTracks(layers.transportation, size) : null;
  const { road, occupied, curb } = roads(layers.transportation, props.lamps, key, tracks);
  const register = treeCounts[key] && new DataView(new Uint8Array(read(`public/trees/${key}.bin`)).buffer);
  const trees = plantTrees(register, props.grove, heights, undefined, occupied, props.yards);
  const standing = buckets(), street = buckets();
  for (let i = 0; i < curb.length; i += 3) street.add(curb[i], curb[i + 1]);
  // A crown over a lamp would swallow it.
  for (let i = 0; i < trees.length; i += 5) standing.add(trees[i], trees[i + 1], Math.min(4, 0.8 + 0.7 * trees[i + 2]));
  const wires = catenaryData(road, flat, heights, curb);
  for (let i = 0; i < wires.length; i += 8) if (wires[i + 7] === 1) standing.add(wires[i], wires[i + 2], 1.2);
  for (const { x, z } of signalTiles.get(key) ?? []) standing.add(x - ox, z - oz, 2.5);
  for (const [x, z] of crossings[key] ?? []) standing.add(x, z, 5);
  for (const [x, z, , , , , , sx, sz] of stops) {
    if (Math.abs(x - ox - size / 2) > size || Math.abs(z - oz - size / 2) > size) continue;
    standing.add(x - ox, z - oz, 5);
    if (sx != null) standing.add(sx - ox, sz - oz, 6);
  }
  for (const { x, z, kind } of furniture.rows(key) ?? []) standing.add(x, z, Math.hypot(...footprints[kind]) + 0.6);
  const lanes = [];
  const lane = (x, z, u, v) => { const d = Math.hypot(u - x, v - z); if (d) lanes.push([x, z, (u - x) / d, (v - z) / d, d]); };
  forEachFootway(footways(layers.transportation, key, heights), lane);
  if (key === stationTile) for (const { via } of forecourtRoutes) for (let i = 1; i < via.length; i++) lane(...via[i - 1], ...via[i]);
  const walked = (x, z) => lanes.some(([a, b, dx, dz, d]) => {
    const t = Math.max(0, Math.min(d, (x - a) * dx + (z - b) * dz));
    return Math.hypot(x - a - t * dx, z - b - t * dz) < 1.7;
  });
  const shapes = (name, accept) => {
    const out = [];
    for (let i = 0; i < (layers[name]?.length ?? 0); i++) {
      const f = layers[name].feature(i), k = size / f.extent;
      if (f.type === 3 && accept(f.properties)) out.push(f.loadGeometry().map((ring) => bounded(ring.map((p) => [p.x * k, p.y * k]))));
    }
    return out;
  };
  const water = shapes("water", () => true), green = shapes("landcover", ({ subclass }) => subclass !== "park");
  const solid = solidFrames(), stalls = kauppatori.stalls;
  const free = (x, z) => {
    if (x < 1 || z < 1 || x > size - 1 || z > size - 1) return false;
    const wx = x + ox, wz = z + oz;
    if (occupied(x, z, 1.1) || standing.near(x, z, 0.5) || walked(x, z)) return false;
    for (let a = -2.5; a <= 2.5; a += 2.5) for (let b = -2.5; b <= 2.5; b += 2.5) {
      const u = x + a, v = z + b;
      if (u > 0 && v > 0 && u < size && v < size && heights[roofCell(u, v)] > 0) return false;
    }
    if (water.some((rings) => within(rings, x, z) || toEdge(rings, x, z) < 2) || green.some((rings) => within(rings, x, z))) return false;
    if (entryDistance(wx, wz) < 4 || Math.hypot(wx - kiosk.x, wz - kiosk.z) < 9) return false;
    if (wx > 100 && wx < 172 && wz > 285 && wz < 343) return false; // the platform hall
    if (stalls.some((s) => Math.hypot(s.x - wx, s.z - wz) < 3.2) || Math.hypot(statue.x - wx, statue.z - wz) < statue.radius + 3) return false;
    // The huts of Christmas and the people between them.
    if (solid.some((f) => Math.hypot(f.x - wx, f.z - wz) < f.boxes[0].halfLength + 1.6)) return false;
    if (aisles.some(({ path: [a, b, u, v] }) => {
      const d = Math.hypot(u - a, v - b), dx = (u - a) / d, dz = (v - b) / d, t = Math.max(0, Math.min(d, (wx - a) * dx + (wz - b) * dz));
      return Math.hypot(wx - a - t * dx, wz - b - t * dz) < hut.offset - hut.halfDepth;
    })) return false;
    return !monuments.some(({ parts, survey: s }) => {
      if (!parts) return false;
      const c = Math.cos(s.yaw), n = Math.sin(s.yaw), u = c * (wx - s.x) - n * (wz - s.z), w = n * (wx - s.x) + c * (wz - s.z);
      return u > parts[0] - 2 && u < parts[1] + 2 && w > parts[2] - 2 && w < parts[3] + 2;
    });
  };
  const open = shapes("transportation", (p) => p.class === "path" && !p.brunnel && (p.subclass === "pedestrian" || p.subclass === "platform"));
  const ways = [];
  for (let i = 0; i < (layers.transportation?.length ?? 0); i++) {
    const f = layers.transportation.feature(i), p = f.properties, k = size / f.extent;
    if (f.type === 2 && p.class === "path" && p.subclass === "pedestrian" && !p.brunnel)
      for (const ring of f.loadGeometry()) ways.push(ring.map((q) => [q.x * k, q.y * k]));
  }
  return { ox, oz, open, ways, free, street };
}

// `placed` lists the lamps of all tiles so far in world metres, since a square can
// lie on two of them.
export function squareMasts(key, placed = []) {
  const { ox, oz, open, ways, free, street } = site(key), rows = [];
  // A lamp may stand a little beside its place in the pattern.
  const settle = (x, z, kind, rings, edge) => {
    for (let d = 0; d <= 5; d += 1)
      for (let n = d ? 12 : 1, i = 0; i < n; i++) {
        const u = x + d * Math.cos(2 * Math.PI * i / n), v = z + d * Math.sin(2 * Math.PI * i / n);
        if (senate.covers(u + ox, v + oz)) continue;
        if (rings && (!within(rings, u, v) || toEdge(rings, u, v) < edge)) continue;
        if (street.near(u, v, fromStreet[kind]) || placed.some(([a, b]) => Math.hypot(a - u - ox, b - v - oz) < 0.72 * gaps[kind]) || !free(u, v)) continue;
        return [u, v];
      }
    return null;
  };
  const put = ([x, z], yaw, kind) => {
    rows.push([x, z, yaw, kind]);
    placed.push([x + ox, z + oz]);
  };
  if (key === stationTile) {
    for (const spot of senate.edges) put(spot, 0.05, mast.tall);
    for (const spot of senate.pillars) put(spot, 0.05 + Math.PI / 4, mast.branched);
  }
  const areas = open.map((rings) => ({ rings, area: areaOf(rings) })).filter(({ area }) => area > least).sort((a, b) => b.area - a.area);
  for (const { rings, area } of areas) {
    const [a, b, u, v] = rings[0].box, mid = [(a + u) / 2, (b + v) / 2], axis = axisOf(rings);
    // Width of the ground: the farthest a point gets from its edge.
    let width = 0;
    for (let x = a + 1.5; x < u; x += 3) for (let z = b + 1.5; z < v; z += 3) if (within(rings, x, z)) width = Math.max(width, toEdge(rings, x, z));
    const kind = width < 9 || area < 900 ? mast.lantern : old(mid[0] + ox, mid[1] + oz) ? mast.branched : mast.tall;
    const gap = gaps[kind], c = Math.cos(axis), s = Math.sin(axis), half = Math.hypot(u - a, v - b) / 2, edge = Math.min(4, 0.5 * width);
    // Of all the ways to lay the pattern, the one that finds room for most lamps
    // and has them deepest in the square.
    let best = [], score = 0;
    for (let m = 0; m < 6; m++) for (let n = 0; n < 6; n++) {
      const spots = [];
      let worth = 0;
      for (let p = -half + gap * m / 6; p <= half; p += gap) for (let q = -half + gap * n / 6; q <= half; q += gap) {
        const x = mid[0] + p * c - q * s, z = mid[1] + p * s + q * c;
        if (!within(rings, x, z)) continue;
        const depth = toEdge(rings, x, z);
        if (depth < edge) continue;
        spots.push([x, z]);
        worth += 1 + 0.4 * Math.min(1, depth / (0.5 * gap));
      }
      if (worth > score) [best, score] = [spots, worth];
    }
    for (const spot of best) {
      const at = settle(...spot, kind, rings, edge);
      if (at) put(at, -axis, kind);
    }
  }
  // Streets for walking are lines. Their lamps stand beside the walkers.
  for (const line of ways) {
    let next = 8, side = 1;
    for (let i = 1; i < line.length; i++) {
      const [a, b] = line[i - 1], dx = line[i][0] - a, dz = line[i][1] - b, d = Math.hypot(dx, dz);
      for (; next < d; next += gaps[mast.lantern] + 3, side = -side) {
        const at = settle(a + dx * next / d - 2.4 * side * dz / d, b + dz * next / d + 2.4 * side * dx / d, mast.lantern);
        if (at) put(at, Math.atan2(-dz, dx), mast.lantern);
      }
      next -= d;
    }
  }
  return rows;
}
// Whole numbers, as in the other topics.
export const packMasts = (rows) => rows.flatMap(([x, z, yaw, kind]) => [Math.round(10 * x), Math.round(10 * z), Math.round(100 * yaw), kind]);

if (process.argv[1]?.endsWith("bake-squares.js")) {
  const placed = [], tiles = {}, total = mastKinds.map(() => 0);
  for (const file of readdirSync("public/tiles").sort()) {
    const key = file.slice(0, -4), rows = squareMasts(key, placed);
    for (const [, , , kind] of rows) total[kind]++;
    if (rows.length) tiles[key] = packMasts(rows);
  }
  saveTopic("masts", tiles);
  console.log("Masts", Object.keys(tiles).length, "tiles, tall, single and branched:", total.join(", "));
}
