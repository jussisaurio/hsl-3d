// A house on the edge of a tile is drawn by both tiles, each up to the edge.
// Each worked out the floor from the corners it knew, so the roofs met in a step
// with a slit. This gives all the pieces of such a house one floor. Run it after
// a change to terrain.bin or public/tiles, before the bakes that measure heights
// from the floor: node bake-levels.js
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { tileKeys, tileLayers } from "./building-survey.js";
import { buildingFootprints } from "./building-footprints.js";
import { floorLevel } from "./buildings.js";
import { localTile, tileSize } from "./domain/grid.js";
import { localHeight, sampleTile } from "./surface.js";
import { heightAt, loadTerrain } from "./terrain.js";
import { saveTopic } from "./tile-props.js";

// Where the outline of a house lies on a line, as spans along it.
export function spansOn(rings, axis, line) {
  const other = axis === "x" ? "y" : "x", cuts = [];
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const p = ring[i], q = ring[(i + 1) % ring.length];
    if (p[axis] > line !== q[axis] > line) cuts.push(p[other] + ((line - p[axis]) * (q[other] - p[other])) / (q[axis] - p[axis]));
  }
  cuts.sort((a, b) => a - b);
  return cuts.flatMap((from, i) => (i % 2 || cuts[i + 1] - from < 0.3 ? [] : [[from, cuts[i + 1]]]));
}
const same = (a, b) => a.some(([p, q]) => b.some(([r, s]) => Math.min(q, s) - Math.max(p, r) > 0.7 * Math.max(q - p, s - r)));

export async function houseLevels(keys = tileKeys()) {
  const fetch = globalThis.fetch;
  globalThis.fetch = async (url) => new Response(readFileSync("public" + new URL(url, "http://bake").pathname));
  try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
  const pieces = [], lines = new Map();
  const cut = (name, side, piece, spans) => {
    if (!spans.length) return;
    if (!lines.has(name)) lines.set(name, [[], []]);
    lines.get(name)[side].push({ piece, spans });
  };
  for (const key of keys) {
    const [a, b] = localTile(key), grid = sampleTile(a, b, heightAt);
    for (const { id, feature, rings, height, base } of buildingFootprints(tileLayers(key).building)) {
      const local = rings.map((ring) => ring.slice(0, -1).map((p) => ({ x: (p.x * tileSize) / feature.extent, y: (p.y * tileSize) / feature.extent })));
      const piece = { key, id, height, base, ring: local[0], grid, own: floorLevel(local[0], grid) };
      piece.group = piece;
      cut(`x${a},${b}`, 1, piece, spansOn(local, "x", 0));
      cut(`x${a + 1},${b}`, 0, piece, spansOn(local, "x", tileSize));
      cut(`y${a},${b}`, 1, piece, spansOn(local, "y", 0));
      cut(`y${a},${b + 1}`, 0, piece, spansOn(local, "y", tileSize));
      pieces.push(piece);
    }
  }
  const root = (piece) => { while (piece.group !== piece) piece = piece.group; return piece; };
  let pairs = 0, steps = 0, alone = 0;
  for (const [low, high] of lines.values()) for (const p of low) {
    const matches = high.filter((q) => p.piece.height === q.piece.height && p.piece.base === q.piece.base && same(p.spans, q.spans));
    if (!matches.length && high.length) alone++;
    for (const q of matches) {
      pairs++;
      if (p.piece.own !== q.piece.own) steps++;
      root(q.piece).group = root(p.piece);
    }
  }
  const houses = new Map();
  for (const piece of pieces) { const r = root(piece); if (!houses.has(r)) houses.set(r, []); houses.get(r).push(piece); }
  const levels = {}, joined = [...houses.values()].filter((parts) => parts.length > 1);
  for (const parts of joined) {
    // Every corner once, from the tile it lies in.
    const inside = ({ x, y }) => x >= 0 && y >= 0 && x < tileSize && y < tileSize, ground = [];
    for (const { ring, grid } of parts) for (const p of ring) if (inside(p)) ground.push(localHeight(grid, p.x, p.y));
    const level = ground.length ? Math.round((ground.reduce((sum, y) => sum + y, 0) / ground.length) * 2) * 0.5 : parts[0].own;
    for (const { key, id, own } of parts) if (own !== level) (levels[key] ??= {})[id] = level;
  }
  return { levels, joined, pairs, steps, alone };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { levels, pairs, steps, alone } = await houseLevels();
  saveTopic("levels", levels);
  console.log(`${pairs} joints of houses on tile edges, ${steps} had a step, ${alone} pieces without a partner, ${Object.values(levels).reduce((n, l) => n + Object.keys(l).length, 0)} floors stored`);
}
