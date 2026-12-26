import "./tools/in-turn.js";
import fs from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { tileSize, originX, originZ } from "./domain/grid.js";
import { modelledPier } from "./domain/pier-area.js";

// node bake-piers.js, after bake-harbor.py. That one reads the simple ways of
// OpenStreetMap. Jetties mapped as relations, such as the deck of the sea pool
// with its basins, are only in the vector tiles. Add those that have no deck.
const file = "public/harbor.json", data = JSON.parse(fs.readFileSync(file));
// Numbers below zero mark what this script made, so it can run again.
data.decks = data.decks.filter(([id]) => id > 0);
const inside = (ring, x, z) => {
  let odd = false;
  for (const [i, a] of ring.entries()) {
    const b = ring[(i + 1) % ring.length];
    if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) odd = !odd;
  }
  return odd;
};
const beside = (path, reach, x, z) => path.some((a, i) => {
  if (!i) return false;
  const b = path[i - 1], dx = b[0] - a[0], dz = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z) < reach;
});
// Looks every half metre whether a deck lies there already.
function known(ring) {
  const [xs, zs] = [0, 1].map((k) => ring.map((p) => p[k]));
  let all = 0, covered = 0;
  for (let x = Math.min(...xs) + 0.25; x < Math.max(...xs); x += 0.5)
    for (let z = Math.min(...zs) + 0.25; z < Math.max(...zs); z += 0.5) {
      if (!inside(ring, x, z)) continue;
      all++;
      if (data.decks.some(([, wide, , path]) => wide ? beside(path, wide / 2, x, z) : inside(path.slice(0, -1), x, z))) covered++;
    }
  return covered > all * 0.4;
}
const area = (ring) => ring.reduce((sum, a, i) => {
  const b = ring[(i + 1) % ring.length];
  return sum + (a[0] * b[1] - b[0] * a[1]) / 2;
}, 0);
// Tiles overlap by some metres. Each keeps what lies on its own ground.
function clip(ring, axis, limit, sign) {
  const result = [], inside = (p) => sign * (p[axis] - limit) >= 0;
  for (const [i, a] of ring.entries()) {
    const b = ring[(i + 1) % ring.length];
    if (inside(a)) result.push(a);
    if (inside(a) !== inside(b)) {
      const t = (limit - a[axis]) / (b[axis] - a[axis]);
      result.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return result;
}
// A deck is one ring. Join each basin to the outline where they are nearest.
function join(ring, hole) {
  let best = [Infinity];
  for (const [i, a] of ring.entries())
    for (const [j, b] of hole.entries()) {
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d < best[0]) best = [d, i, j];
    }
  const [, i, j] = best;
  return [...ring.slice(0, i + 1), ...hole.slice(j), ...hole.slice(0, j + 1), ...ring.slice(i)];
}

// Drop the corners that the grid of the tiles adds to straight edges.
function straight(ring) {
  let path = ring.map((p) => p.map((v) => Math.round(v * 10) / 10));
  for (let i = 0; path.length > 4 && i < path.length;) {
    const a = path.at(i - 1), b = path[i], c = path[(i + 1) % path.length];
    const l = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const off = Math.abs((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / (l || 1);
    if (l > 1 && off < 0.3) path.splice(i, 1);
    else i++;
  }
  return path;
}

let made = 0;
for (const name of fs.readdirSync("public/tiles").sort()) {
  const [column, row] = name.match(/\d+/g).map((v, i) => v - [originX, originZ][i]);
  const { transportation: layer } = new VectorTile(new PbfReader(fs.readFileSync("public/tiles/" + name))).layers;
  for (let i = 0; i < layer?.length; i++) {
    const f = layer.feature(i);
    if (f.type !== 3 || f.properties.class !== "pier") continue;
    const shapes = [];
    for (const raw of f.loadGeometry()) {
      let ring = raw.slice(0, -1).map((p) => [(p.x / f.extent + column) * tileSize, (p.y / f.extent + row) * tileSize]);
      const hole = area(ring) < 0, close = modelledPier(...ring[0]);
      for (const [axis, at] of [[0, column], [1, row]])
        ring = clip(clip(ring, axis, at * tileSize, 1), axis, (at + 1) * tileSize, -1);
      if (!close || ring.length < 3 || Math.abs(area(ring)) < 2) continue;
      ring = straight(ring);
      if (!hole) shapes.push(ring);
      else if (shapes.length) shapes.push(join(shapes.pop(), ring));
    }
    for (const ring of shapes) {
      if (known(ring)) continue;
      data.decks.push([-++made, 0, 0, [...ring, ring[0]]]);
    }
  }
}
fs.writeFileSync(file, JSON.stringify(data));
console.log("Decks added", made, "of", data.decks.length);
