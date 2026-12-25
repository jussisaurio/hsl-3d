// Follows every walking lane with both levels, the ground with its floors and the
// bridge above it, and writes lane-levels.json: on which of the two each lane runs.
// Whoever walks is on a bridge only if the way led there without a step.
// Again after a change of the tiles, decks.json, the terrain or the drawn floors:
//   node bake-lane-levels.js
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extrude } from "./buildings.js";
import { addDecks, deckHeight } from "./deck-height.js";
import { deckMeshes } from "./deck-meshes.js";
import { footwayRoom, sortedFootways } from "./domain/footway.js";
import { localTile, tileSize } from "./domain/grid.js";
import { floorAt, layFloor, packFloor } from "./floor-grid.js";
import { bareFootways } from "./footways.js";
import { harborMeshes } from "./harbor-meshes.js";
import { shoreMeshes } from "./shore-meshes.js";
import { meeting } from "./simulation/stroll.js";
import { sampleTile } from "./surface.js";
import { heightAt, loadTerrain, useDecks } from "./terrain.js";
import { tileProps } from "./tile-props.js";

// The highest step that anybody takes without a stair, how much air a head needs,
// and the shortest piece of a lane that is worth walking.
export const kerb = 0.18;
const head = 2.2, step = 0.05, shortest = 8, back = 0.3;
const read = (name) => JSON.parse(readFileSync(`public/${name}.json`));

export async function layCity() {
  const { fetch } = globalThis;
  globalThis.fetch = async (path) => new Response(readFileSync("public" + path));
  try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
  useDecks(addDecks(read("decks")));
  for (const [name, make] of Object.entries({ harbor: harborMeshes, shore: shoreMeshes, decks: deckMeshes }))
    layFloor(name, packFloor([...make(read(name), heightAt)].filter(Boolean), heightAt));
}
export const laneTiles = () => readdirSync("public/tiles").filter((name) => name.endsWith(".pbf")).map((name) => name.slice(0, -4)).filter((key) => existsSync(`public/city/${key}.mask`));

let canopies, tools;
// The lanes of a tile as `make` gives them, in their own metres.
export async function lanesOf(key, make) {
  canopies ??= read("canopies");
  tools ??= { ...await import("@mapbox/vector-tile"), ...await import("pbf") };
  const { layers } = new tools.VectorTile(new tools.PbfReader(readFileSync(`public/tiles/${key}.pbf`))), props = tileProps(key);
  const { heights } = extrude(layers.building, key, sampleTile(0, 0, () => 0), readFileSync(`public/city/${key}.mask`), canopies[key], props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights });
  return make(layers.transportation, key, heights);
}

function levelsAt(x, z) {
  const ground = heightAt(x, z), low = floorAt(x, z, ground);
  return [low, Math.max(low, deckHeight(x, z, ground, NaN, NaN))];
}
// The pieces of a lane as [from, to, level], and its height as a function.
export function follow(x, z, u, v) {
  const length = Math.hypot(u - x, v - z), dx = (u - x) / length, dz = (v - z) / length, at = [];
  for (let d = 0; d <= length + 1e-6; d += step) at.push(levelsAt(x + dx * d, z + dz * d));
  // The cheapest way along. A step costs 10, a metre with the head in a bridge 2,
  // a metre on a bridge a trifle, since the map marks none of these lanes as one.
  const shut = ([low, high]) => high - low > kerb && high - low < head;
  const own = (s, q) => s ? (q[1] - q[0] > 0.02 ? 0.001 * step : 1e-6) : shut(q) ? 2 * step : 0;
  let cost = [own(0, at[0]), own(1, at[0])];
  const from = [[0, 1]];
  for (let k = 1; k < at.length; k++) {
    const ways = [0, 1].map((s) => [0, 1].map((o) => cost[o] + (Math.abs(at[k][s] - at[k - 1][o]) > kerb ? 10 : 0)));
    from.push(ways.map(([a, b]) => (a <= b ? 0 : 1)));
    cost = ways.map((way, s) => Math.min(...way) + own(s, at[k]));
  }
  const state = [];
  for (let k = at.length - 1, s = cost[0] <= cost[1] ? 0 : 1; k >= 0; k--) { state[k] = s; s = from[k][s]; }
  const pieces = [];
  let piece;
  at.forEach((q, k) => {
    const s = state[k];
    if (piece && (!s && shut(q) || Math.abs(q[s] - at[k - 1][state[k - 1]]) > kerb)) { piece[3] = true; piece = undefined; }
    if (!s && shut(q)) return;
    if (!piece) pieces.push(piece = [k * step, 0, 0, false]);
    piece[1] = k === at.length - 1 ? length : k * step;
    if (q[1] - q[0] > kerb) piece[2] = s ? 1 : -1;
  });
  // Nobody turns round with the toes over an edge.
  for (const p of pieces) {
    if (p[0] > 0) p[0] += back;
    if (p[1] < length) p[1] -= back;
  }
  const kept = pieces.filter(([a, b]) => b - a >= Math.min(shortest, length)).map(([a, b, level]) => [a, b, level]);
  return { length, pieces: kept, plain: kept.length === 1 && kept[0][0] === 0 && kept[0][1] === length && !kept[0][2] };
}

if (import.meta.url === "file://" + process.argv[1]) {
  await layCity();
  const result = {}, round = (v) => Math.round(v * 100) / 100, count = { lanes: 0, marked: 0, metres: 0, lost: 0, apart: 0 };
  for (const key of laneTiles()) {
    const [ox, oz] = localTile(key).map((v) => v * tileSize), rows = [], lanes = [], apart = [];
    for (const { x, z, u, v, density, raise } of sortedFootways(await lanesOf(key, bareFootways))) {
      const { length, pieces, plain } = raise ? { length: 0, pieces: [[0, Math.hypot(u - x, v - z), 0]], plain: true } : follow(x + ox, z + oz, u + ox, v + oz);
      count.lanes++; count.metres += length;
      if (!plain) { rows.push({ at: [x, z, u, v].map(round), pieces: pieces.map((p) => p.map(round)) }); count.marked++; count.lost += length - pieces.reduce((sum, [a, b]) => sum + b - a, 0); }
      const l = Math.hypot(u - x, v - z), dx = (u - x) / l, dz = (v - z) / l;
      for (const [a, b, level] of pieces) lanes.push({ x: x + dx * a, z: z + dz * a, dx, dz, length: b - a, level, raise, room: footwayRoom(density) });
    }
    // The longer ways join lanes that come within 3 m of each other, see simulation/stroll.js.
    // Is there a step between the two places, on the straight line from one to the other?
    const apartAt = (a, t, b, w, d) => {
      const x = a.x + a.dx * t, z = a.z + a.dz * t, u = b.x + b.dx * w - x, v = b.z + b.dz * w - z, n = Math.ceil(d / step) || 1;
      for (let k = 0, last; k <= n; k++) for (const lane of k * 2 === n ? [a, b] : [k * 2 < n ? a : b]) {
        const y = levelsAt(x + u * k / n + ox, z + v * k / n + oz)[lane.level > 0 ? 1 : 0];
        if (Math.abs(y - last) > kerb) return true;
        last = y;
      }
    };
    for (let i = 0; i < lanes.length; i++) for (let j = 0; j < i; j++) {
      const a = lanes[i], b = lanes[j], reach = (a.length + b.length) / 2 + 9;
      if (Math.hypot(a.x + a.dx * a.length / 2 - b.x - b.dx * b.length / 2, a.z + a.dz * a.length / 2 - b.z - b.dz * b.length / 2) > reach || Math.abs(a.raise - b.raise) > 0.05 || a.raise) continue;
      const [t, w, d] = meeting(a, b);
      if (d > 3 || !apartAt(a, t, b, w, d)) continue;
      apart.push([(a.x + a.dx * t + b.x + b.dx * w) / 2, (a.z + a.dz * t + b.z + b.dz * w) / 2].map(round));
    }
    count.apart += apart.length;
    if (rows.length || apart.length) result[key] = { lanes: rows, apart };
  }
  writeFileSync("lane-levels.json", "{\n" + Object.entries(result).map(([key, row]) => `"${key}":${JSON.stringify(row)}`).join(",\n") + "\n}\n");
  console.log(count);
}
