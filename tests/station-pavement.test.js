import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { footways } from "../footways.js";
import { footwayRoom, sortedFootways } from "../domain/footway.js";
import { stationTile, tileSize } from "../domain/grid.js";

const { transportation } = new VectorTile(new PbfReader(readFileSync(`public/tiles/${stationTile}.pbf`))).layers;
const areas = [];
for (let i = 0; i < transportation.length; i++) {
  const f = transportation.feature(i), k = tileSize / f.extent;
  if (f.type === 3 && f.properties.class === "path" && !f.properties.brunnel)
    areas.push(f.loadGeometry().map((ring) => ring.map((p) => [p.x * k, p.y * k])));
}
const paved = (x, z) => areas.some((rings) => {
  let inside = false;
  for (const ring of rings)
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [a, b] = ring[i], [c, d] = ring[j];
      if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) inside = !inside;
    }
  return inside;
});

// Without the map only the lanes drawn by hand and the platforms remain.
test("the lanes drawn by hand at the station lie on mapped pavement, not on the street", () => {
  let count = 0;
  for (const { x, z, u, v, density, raise } of sortedFootways(footways(null, stationTile))) {
    if (raise > 0.3) continue;
    count++;
    const d = Math.hypot(u - x, v - z), dx = (u - x) / d, dz = (v - z) / d, room = footwayRoom(density);
    let on = 0, all = 0;
    for (let t = 0; t <= d; t++)
      for (const o of [-room, 0, room]) {
        all++;
        if (paved(x + dx * t + dz * o, z + dz * t - dx * o)) on++;
      }
    assert(on / all > 0.9, `${[x, z, u, v]} is on the pavement for ${Math.round((100 * on) / all)} %`);
  }
  assert(count > 12);
});
