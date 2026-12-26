// node bake-shore-edges.js: where a mapped square or promenade reaches the
// water, its edge is built. The bank of loose stones that bake-shore.py laid
// there becomes a plain wall. Run it after bake-shore.py. A second run
// changes nothing.
import "./tools/in-turn.js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { tileKey, tileSize } from "./domain/grid.js";

const wall = 1, rubble = 2;
const file = new URL("./public/shore.json", import.meta.url), data = JSON.parse(readFileSync(file, "utf8"));
const tiles = new Map();
function squares(a, b) {
  const key = tileKey(a, b);
  if (tiles.has(key)) return tiles.get(key);
  const out = [], path = new URL(`./public/tiles/${key}.pbf`, import.meta.url);
  if (existsSync(path)) {
    const layer = new VectorTile(new PbfReader(readFileSync(path))).layers.transportation;
    for (let i = 0; i < (layer?.length ?? 0); i++) {
      const f = layer.feature(i), p = f.properties, k = tileSize / f.extent;
      if (f.type === 3 && p.class === "path" && p.subclass === "pedestrian" && !p.brunnel)
        out.push(f.loadGeometry().map((ring) => ring.map((q) => [a * tileSize + q.x * k, b * tileSize + q.y * k])));
    }
  }
  tiles.set(key, out);
  return out;
}
function inside(x, z) {
  return squares(Math.floor(x / tileSize), Math.floor(z / tileSize)).some((rings) => {
    let odd = false;
    for (const ring of rings) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, az] = ring[i], [bx, bz] = ring[j];
      if (az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) odd = !odd;
    }
    return odd;
  });
}
// Which points of a line have a square within a few metres.
function paved(line) {
  return line.map(([x, z], i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [2, 4].some((s) => [1, -1].some((h) => inside(x + h * (b[1] - a[1]) / d * s, z - h * (b[0] - a[0]) / d * s)));
  });
}
// Corners only: a wall needs no stations.
function corners(line) {
  const out = [line[0]];
  for (let i = 1; i < line.length - 1; i++) {
    const a = out.at(-1), b = line[i], c = line[i + 1], d = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
    if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / d > 0.15) out.push(b);
  }
  return [...out, line.at(-1)];
}
const pack = (line) => line.flatMap(([x, z], i) => [Math.round(x * 10) - (i ? Math.round(line[i - 1][0] * 10) : 0), Math.round(z * 10) - (i ? Math.round(line[i - 1][1] * 10) : 0)]);

const runs = [];
let metres = 0;
for (const run of data.runs) {
  const [kind, island, closed, flat, reach] = run;
  if (kind !== rubble || island) { runs.push(run); continue; }
  const line = [];
  let x = 0, z = 0;
  for (let i = 0; i < flat.length; i += 2) line.push([(x += flat[i]) / 10, (z += flat[i + 1]) / 10]);
  const flags = paved(line);
  // Whole stretches: no wall under 16 m, no bank under 12 m between two walls.
  const spans = [];
  for (const [i, on] of flags.entries()) if (spans.at(-1)?.on === on) spans.at(-1).to = i; else spans.push({ on, from: i, to: i });
  const merge = (on, least) => {
    for (let i = 0; i < spans.length; i++) {
      const s = spans[i];
      if (s.on !== on || (s.to - s.from + 1) * 3.2 >= least || spans.length === 1 || (!on && (!i || i === spans.length - 1))) continue;
      s.on = !on;
      for (let j = spans.length - 1; j > 0; j--) if (spans[j].on === spans[j - 1].on) spans[j - 1].to = spans[j].to, spans.splice(j, 1);
      i = -1;
    }
  };
  merge(false, 12);
  merge(true, 16);
  if (!spans.some((s) => s.on)) { runs.push(run); continue; }
  for (const { on, from, to } of spans) {
    const part = line.slice(from, Math.min(line.length, to + 2)), last = closed && to === line.length - 1 ? [...part, line[0]] : part;
    if (last.length < 2) continue;
    if (!on) { runs.push([rubble, 0, 0, pack(last), [...reach.slice(from, from + part.length), ...(last.length > part.length ? [reach[0]] : [])]]); continue; }
    const face = corners(last);
    for (let i = 1; i < last.length; i++) metres += Math.hypot(last[i][0] - last[i - 1][0], last[i][1] - last[i - 1][1]);
    runs.push([wall, 0, 0, pack(face), face.map(() => 10)]);
  }
}
data.runs = runs;
writeFileSync(file, JSON.stringify(data));
console.log(`${Math.round(metres)} m of bank became wall, ${runs.length} runs`);
