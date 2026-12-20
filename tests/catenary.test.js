import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { Group, Vector3 } from "three";
import { sampleTile, localHeight } from "../surface.js";
import { catenaryData } from "../catenary.worker.js";
import { mountCatenary } from "../catenary.js";
const grid = sampleTile(0, 0, (x, z) => 2 + x / 195 + z / 117);
let raw = [];
function band(x, z, u, v, width, t = 0) {
  const d = Math.hypot(u - x, v - z);
  if (!d) return;
  const dx = ((v - z) * width) / d,
    dz = ((x - u) * width) / d;
  function p(a, b, s, l) {
    raw.push(a + s * dx, 0, b + s * dz, s * width, l, width);
  }
  p(x, z, 1, t);
  p(u, v, 1, t + d);
  p(u, v, -1, t + d);
  p(u, v, -1, t + d);
  p(x, z, -1, t);
  p(x, z, 1, t);
}
band(0, 100, 1216, 100, 6);
band(222, 0, 222, 400, 5);
assert.equal(catenaryData(raw, grid).length, 0);
band(-2, 98.4, 1222, 98.4, 0.83);
band(-2, 101.6, 1222, 101.6, 0.83);
const wires = catenaryData(raw, grid);
band(1222, 98.4, -2, 98.4, 0.83);
assert.deepEqual(wires, catenaryData(raw, grid));
let poles = 0;
for (let i = 0; i < wires.length; i += 8) {
  const [x, y, z, u, v, w, width, type] = wires.subarray(i, i + 8);
  assert.ok(x >= 0 && x <= 1216 && u >= 0 && u <= 1216);
  if (type === 1) {
    assert.ok(Math.abs(x - 222) > 5.8 && Math.abs(z - 100) > 6.8);
    poles++;
  }
  if (Math.abs(width - 0.032) < 0.00001) {
    assert.ok(Math.abs(y - localHeight(grid, x, z) - 5.5) < 0.0001);
    assert.ok(Math.abs(v - localHeight(grid, u, w) - 5.5) < 0.0001);
  }
}
assert.ok(poles > 55 && poles <= 72);
const entry = { x: 0, y: 0, group: new Group() };
mountCatenary(entry, wires);
assert.equal(entry.wires.geometry.instanceCount, wires.length / 8);
const sphere = entry.wires.geometry.boundingSphere;
for (let i = 0; i < wires.length; i += 8)
  for (const offset of [0, 3])
    assert.ok(sphere.containsPoint(new Vector3().fromArray(wires, i + offset)));
entry.wires.geometry.dispose();

const read = (name) => readFile(new URL("../public/" + name, import.meta.url));
const layer = new VectorTile(new PbfReader(await read("tiles/9327-4742.pbf")))
  .layers.transportation;
const mask = await read("city/9327-4742.mask");
raw = [];
for (let i = 0; i < layer.length; i++) {
  const f = layer.feature(i),
    p = f.properties;
  const width =
    p.class === "transit" && p.subclass === "tram"
      ? 0.83
      : {
          rail: 1.55,
          primary: 6,
          secondary: 5,
          tertiary: 4.5,
          minor: 3.5,
          service: 2,
        }[p.class];
  if (f.type !== 2 || !width || p.brunnel === "tunnel") continue;
  const k = 1216 / f.extent;
  for (const ring of f.loadGeometry()) {
    let t = 0;
    for (let j = 1; j < ring.length; j++) {
      const a = ring[j - 1],
        b = ring[j];
      band(k * a.x, k * a.y, k * b.x, k * b.y, width, t);
      t += k * Math.hypot(b.x - a.x, b.y - a.y);
    }
  }
}
const data = catenaryData(new Float32Array(raw), grid, mask);
assert.ok(data.every(Number.isFinite));
let length = 0,
  posts = 0;
for (let i = 0; i < data.length; i += 8) {
  const [x, y, z, u, v, w, width, type] = data.subarray(i, i + 8);
  if (type === 1) posts++;
  if (Math.abs(width - 0.032) < 0.00001) length += Math.hypot(x - u, z - w);
}
assert.ok(length > 9000 && length < 12500);
assert.ok(posts > 50 && posts < 500);
console.log(
  "Center tram wire metres",
  Math.round(length),
  "poles",
  posts,
  "segments",
  data.length / 8,
);
