import assert from "node:assert/strict";
import { readFileSync as file } from "node:fs";
import { gunzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { sampleTile, localHeight } from "../surface.js";
import { tileProps } from "../tile-props.js";
import { unpack, columns } from "../terrain-grid.js";
import { extrude } from "../buildings.js";
import { gateAngle, gateOrigin, passageCeiling } from "../domain/passage.js";
import { slideEye, walkLanding, roofFloor } from "../domain/camera.js";

const key = "9329-4744";
const { layers } = new VectorTile(
  new PbfReader(file("public/tiles/" + key + ".pbf")),
);
const props = tileProps(key);
const { heights } = unpack(gunzipSync(file("public/terrain.bin")));
const grid = sampleTile(
  2,
  2,
  (x, z) => heights[(z / 16 + 22 * 76) * columns + x / 16 + 23 * 76] * 0.1,
);
const mask = file("public/city/" + key + ".mask");
const shell = extrude(
  layers.building,
  key,
  grid,
  mask,
  JSON.parse(file("public/canopies.json"))[key],
  props.finishes,
  props.ridges,
  props.roofs,
  { x: 0, z: 0, tops: props.heights },
);
const roof = (x, z) =>
  shell.heights[
    Math.floor((z - 2432) / 2) * 608 + Math.floor((x - 2432) / 2)
  ] || -Infinity;
const ground = (x, z) => localHeight(grid, x - 2432, z - 2432);
const c = Math.cos(gateAngle),
  s = Math.sin(gateAngle);
function world(a, b) {
  const x = gateOrigin[0] + a * c - b * s,
    z = gateOrigin[1] + a * s + b * c;
  return { x, z, y: ground(x, z) + 1.7 };
}
function local({ x, z }) {
  const dx = x - gateOrigin[0],
    dz = z - gateOrigin[1];
  return [dx * c + dz * s, dz * c - dx * s];
}
const layer = layers.transportation;
const path = Array.from({ length: layer.length }, (_, i) =>
  layer.feature(i),
).find((f) => f.id === 1174262742);
assert.equal(path.properties.brunnel, "tunnel");
assert.equal(path.properties.surface, "paved");
const axis = path.loadGeometry()[0].map((p) =>
  local({
    x: 2432 + (1216 * p.x) / path.extent,
    z: 2432 + (1216 * p.y) / path.extent,
  }),
);
assert.ok(axis.every(([a]) => Math.abs(a) < 0.22));
assert.ok(
  Math.abs(axis[0][1]) < 0.2 && Math.abs(axis.at(-1)[1] - 19.18) < 0.05,
);
const midpoint = world(0, 12);
assert.ok(roof(midpoint.x, midpoint.z) > midpoint.y);
assert.ok(roofFloor(midpoint.x, midpoint.z, roof) > midpoint.y);
assert.ok(roofFloor(midpoint.x, midpoint.z, roof, 12) > midpoint.y);
assert.ok(Math.abs(passageCeiling(midpoint.x, midpoint.z) - 8.09) < 0.001);
assert.equal(passageCeiling(0, 0), -Infinity);
for (const a of [-1.97, -0.21, 0, 1.97]) {
  for (const sign of [-1, 1]) {
    const start = world(a, sign > 0 ? -10 : 29),
      end = world(a, sign > 0 ? 29 : -10);
    assert.equal(slideEye(start, end.x, end.z, roof, null, null, ground), null);
    for (let d = -10; d < 29; d += 0.1) {
      const p = world(a, d);
      assert.equal(walkLanding(p.x, p.z, roof, ground), null);
    }
  }
}
for (const sign of [-1, 1]) {
  const side = world(8 * sign, 12);
  const stop = slideEye(midpoint, side.x, side.z, roof);
  assert.ok(stop && Math.abs(local(stop)[0]) <= 2.05);
  const entry = world(sign * 2.85, 2),
    exit = world(sign * 2.85, 9);
  const jamb = slideEye(entry, exit.x, exit.z, roof);
  assert.ok(jamb && local(jamb)[1] < 6.53);
  const wing = world(7 * sign, -10),
    back = world(7 * sign, 29);
  assert.ok(slideEye(wing, back.x, back.z, roof));
}
const start = world(0, -10),
  end = world(0, 29);
assert.ok(
  slideEye(
    start,
    end.x,
    end.z,
    roof,
    null,
    (x, z) => Math.abs(z - midpoint.z) < 1,
  ),
);
assert.ok(slideEye({ ...start, y: 9 }, end.x, end.z, roof));
console.log(
  "Rantakasarmi · measured paved tunnel, approaches, landing, gate jambs, ceiling, side walls and occupied path passed",
);
