import { roads } from "../road-strips.js";
import { strip, stripCode } from "../domain/street-strips.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { Frustum, Group, Matrix4, PerspectiveCamera, Vector3 } from "three";
import { sampleTile, localHeight } from "../surface.js";
import { catenaryData } from "../catenary.worker.js";
import { mountCatenary, trimWires } from "../catenary.js";
const grid = sampleTile(0, 0, (x, z) => 2 + x / 195 + z / 117);
let raw = [];
function band(x, z, u, v, width, kind = strip.road, t = 0) {
  const d = Math.hypot(u - x, v - z);
  if (!d) return;
  const dx = ((v - z) * width) / d,
    dz = ((x - u) * width) / d;
  function p(a, b, s, l) {
    raw.push(a + s * dx, 0, b + s * dz, s * width, l, stripCode(kind, width));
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
band(-2, 98.4, 1222, 98.4, 0.83, strip.tram);
band(-2, 101.6, 1222, 101.6, 0.83, strip.tram);
const wires = catenaryData(raw, grid);
band(1222, 98.4, -2, 98.4, 0.83, strip.tram);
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
{
  const { geometry, userData: kit } = entry.wires, lens = new PerspectiveCamera(50, 0.56, 1, 2000);
  const look = (x, y, z, to) => { lens.position.set(x, y, z); lens.lookAt(...to); lens.updateMatrixWorld();
    const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(lens.projectionMatrix, lens.matrixWorldInverse));
    trimWires(entry, lens, frustum); return frustum; };
  entry.wires.visible = true;
  assert.equal(kit.plots.reduce((sum, { lines }) => sum + lines.length, 0), wires.length);
  const has = (n) => new Set(Array.from({ length: n }, (_, i) => geometry.attributes.startPoint.data.array.subarray(i * 8, i * 8 + 8).join()));
  for (const [eye, to] of [[[222, 12, 100], [300, 5, 100]], [[222, 12, 100], [120, 5, 160]], [[90, 30, 40], [200, 0, 200]]]) {
    const frustum = look(...eye, to), seen = has(kit.seen), listed = has(kit.listed);
    assert.ok(kit.seen < wires.length / 8, "less than all");
    for (let i = 0; i < wires.length; i += 8) {
      const row = wires.subarray(i, i + 8), ends = [0, 3].map((k) => new Vector3().fromArray(row, k));
      if (Math.min(...ends.map((p) => p.distanceTo(lens.position))) > 310) continue;
      assert.ok(listed.has(row.join()));
      if (ends.some((p) => frustum.containsPoint(p))) assert.ok(seen.has(row.join()));
    }
    const { version } = geometry.attributes.startPoint.data;
    look(eye[0] + 1, eye[1], eye[2], [to[0] + 1, to[1], to[2]]);
    assert.equal(geometry.attributes.startPoint.data.version, version, "one list for a few metres");
  }
}
const sphere = entry.wires.geometry.boundingSphere;
for (let i = 0; i < wires.length; i += 8)
  for (const offset of [0, 3])
    assert.ok(sphere.containsPoint(new Vector3().fromArray(wires, i + offset)));
entry.wires.geometry.dispose();

const read = (name) => readFile(new URL("../public/" + name, import.meta.url));
const layer = new VectorTile(new PbfReader(await read("tiles/9327-4742.pbf")))
  .layers.transportation;
const mask = await read("city/9327-4742.mask");
const data = catenaryData(roads(layer, []).road, grid, mask);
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
