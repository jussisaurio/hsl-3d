import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import * as T from "three";
import { palaceFacade, palaceBays } from "../palace.js";
const palace = palaceFacade();
const { geometry } = palace;
assert.ok(geometry.index.count / 3 < 6000);
assert.ok(palace.layers.isEnabled(1));
for (const a of Object.values(geometry.attributes))
  assert(a.array.every(Number.isFinite));
const source = await readFile("public/city/detail/17-74620-37942.bin");
const wall = new T.BufferGeometry();
const survey = new T.InterleavedBuffer(
  new Float32Array(source.buffer, source.byteOffset + 1143 * 20, 48 * 5),
  5,
);
wall.setAttribute("position", new T.InterleavedBufferAttribute(survey, 3, 0));
const shell = new T.Mesh(wall, new T.MeshBasicMaterial({ side: T.DoubleSide }));
const ray = new T.Raycaster();
const light = new T.Vector3(-1, 0, 0);
for (let bay = 0; bay < palaceBays; bay++) {
  const z = 962.57 + ((bay + 0.5) * (1044.04 - 962.57)) / palaceBays;
  for (const [h, kind] of [
    [9.74, 0],
    [12.705, 0],
    [15.67, 0],
    [18.635, 0],
    [21.6, 0],
    [24.565, 0],
    [11.2, 2],
  ]) {
    ray.set(new T.Vector3(760, h, z), light);
    const a = ray.intersectObject(palace)[0],
      b = ray.intersectObject(shell)[0];
    assert.ok(a && b);
    assert.equal(geometry.attributes.panel.getW(a.face.a), kind);
    assert.ok(
      b.distance - a.distance > 0.045 && b.distance - a.distance < 0.36,
    );
  }
}
console.log(
  "Verified six rows against the municipal waterfront facade",
  geometry.index.count / 3,
  "triangles",
);

const { position, panel } = geometry.attributes;
const kinds = new Set();
for (let i = 0; i < geometry.index.count; i += 3) {
  const ids = [0, 1, 2].map((j) => geometry.index.getX(i + j));
  const k = panel.getW(ids[0]);
  assert(ids.every((j) => j < position.count && panel.getW(j) === k));
  kinds.add(k);
  const t = new T.Triangle(
    ...ids.map((j) => new T.Vector3().fromBufferAttribute(position, j)),
  );
  assert.ok(t.getArea() > 1e-8);
  if (k === 5) assert(t.a.y > 33.4 && t.a.y < 36);
}
assert.equal(kinds.size, 7);
