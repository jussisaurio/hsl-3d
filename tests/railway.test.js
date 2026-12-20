import { train } from "../domain/train.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { tramTile, alignRailway } from "../tram.js";
import { stationTracks, alignTrain } from "../station.js";
import { approachWires } from "../railway-wires.js";
import { sampleTile, localHeight } from "../surface.js";
import { sm5 } from "../sm5.js";
import * as T from "three";

const tracks = [];
for (const y of [0, -1]) {
  const key = "9327-" + (4742 + y);
  const layer = new VectorTile(
    new PbfReader(readFileSync("public/tiles/" + key + ".pbf")),
  ).layers.transportation;
  if (!y) tracks.push(...stationTracks(layer, 1216));
  const rail = [];
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i);
    if (
      f.properties.subclass !== "rail" ||
      f.properties.class !== "rail" ||
      f.properties.brunnel === "tunnel"
    )
      continue;
    for (const ring of f.loadGeometry())
      for (let j = 1; j < ring.length; j++) {
        for (const p of [ring[j - 1], ring[j]])
          rail.push((p.x * 1216) / f.extent, (p.y * 1216) / f.extent);
      }
  }
  tramTile({ key, x: 0, y }, null, rail);
  if (y) {
    const grid = sampleTile(0, y, (x, z) => 2 + x / 80 + z / 160);
    const wires = approachWires(
      key,
      new Float32Array(rail),
      grid,
      new Float32Array(),
    );
    assert.ok(wires.length > 2000 && wires.every(Number.isFinite));
    for (let i = 0; i < wires.length; i += 8) {
      if (Math.abs(wires[i + 6] - 0.035) > 1e-6) continue;
      for (let j of [i, i + 3])
        assert.ok(
          Math.abs(
            wires[j + 1] - localHeight(grid, wires[j], wires[j + 2]) - 5.83,
          ) < 0.001,
        );
    }
  }
}
const rows = JSON.parse(readFileSync("public/replay.json")).filter(
  (r) => r[2] === "90-1020" && r[0] >= 1797190573,
);
let track,
  rail,
  prior,
  worst = 0,
  bend = 0,
  steps = 0;
assert.ok(rows.length >= 26);
for (let i = 1; i < rows.length; i++)
  for (let frame = 0; frame < 60; frame++) {
    const mix = (k) =>
      rows[i - 1][k] + ((rows[i][k] - rows[i - 1][k]) * frame) / 60;
    const angle = mix(7),
      lat = mix(5),
      lon = mix(6),
      mode = "train";
    const x = ((lon / 360) * 16384 + 8192 - 9327) * 1216,
      z =
        (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
          4742) *
        1216;
    const v = { mode, x, z, angle };
    track = alignTrain(v, tracks, track);
    rail = track ? { x: v.x, z: v.z } : alignRailway(v, rail);
    assert.ok(rail);
    assert.ok(Math.hypot(x - v.x, z - v.z) <= 9);
    if (prior)
      worst = Math.max(worst, Math.hypot(v.x - prior.x, v.z - prior.z));
    if (v.railOffsets) bend = Math.max(bend, ...v.railOffsets.map(Math.abs));
    prior = v;
    steps++;
  }
console.log(
  "Airport train",
  steps,
  "samples, max step",
  worst,
  "max bend",
  bend,
);
assert.ok(worst < 1.1 && bend > 0.7 && bend < 5);
for (const near of [false, true]) {
  const bounds = new T.Box3();
  let triangles = 0,
    doors = 0;
  function part(g, x, y, z, c, finish) {
    g.computeBoundingBox();
    bounds.union(g.boundingBox.translate(new T.Vector3(x, y, z)));
    triangles += (g.index?.count ?? g.attributes.position.count) / 3;
    for (const a of Object.values(g.attributes))
      assert.ok(a.array.every(Number.isFinite));
  }
  function box(x, y, z, w, h, d, c) {
    if (c === "#ffd964") doors++;
    part(new T.BoxGeometry(w, h, d), x, y, z);
  }
  sm5({ near, box, part });
  assert.ok(near ? triangles < 6500 : triangles < 2000);
  assert.equal(doors, near ? 12 : 0);
  assert.ok(bounds.max.x < 1.69 && bounds.min.x > -1.69);
  assert.ok(
    bounds.min.z >= -train.length / 2 && bounds.max.z <= train.length / 2,
  );
  assert.ok(Math.abs(bounds.max.y + 0.025 - 5.83) < 0.005);
  console.log(near ? "Near" : "Far", "Sm5 triangles", triangles);
}
import { footways } from "../footways.js";
import { section } from "../platform-profile.js";
const outlines = Object.values(
  JSON.parse(readFileSync("central-platforms.json")),
);
for (const north of [false, true]) {
  const paths = footways(null, north ? "9327-4741" : "9327-4742");
  let checked = 0;
  for (let i = 0; i < paths.length; i += 6) {
    const [x, z, u, v, , h] = paths.subarray(i, i + 6);
    if (Math.abs(h - 0.55) > 0.001) continue;
    for (let k = 0; k <= 20; k++) {
      const a = x + ((u - x) * k) / 20,
        b = z + ((v - z) * k) / 20 - (north ? 1216 : 0);
      assert.ok(
        outlines.some((points) => {
          const span = section(points, b);
          return span && a > span[0] + 0.56 && a < span[1] - 0.56;
        }),
        "walker outside platform " + a + " " + b,
      );
    }
    checked++;
  }
  assert.ok(checked > 20);
  console.log("Verified", checked, "platform paths");
}
