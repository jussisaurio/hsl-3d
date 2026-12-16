import * as T from "three";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { grillGeometry } from "../grilli.js";
import { clearCanopy } from "../kiosk-footprint.js";

function replace(path) {
  const b = readFileSync(path);
  const data = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
  const before = data.slice();
  const count = clearCanopy(data);
  let changed = 0;
  for (let i = 0; i < data.length; i += 15) {
    if (
      before[i + 5] === data[i + 5] &&
      before[i + 6] === data[i + 6] &&
      before[i + 7] === data[i + 7]
    )
      continue;
    changed++;
    for (const j of [5, 10]) {
      assert.deepEqual(data.slice(i, i + 3), data.slice(i + j, i + j + 3));
      assert.deepEqual(
        data.slice(i + j + 3, i + j + 5),
        before.slice(i + j + 3, i + j + 5),
      );
    }
  }
  assert.equal(changed, count);
  return count;
}
assert.equal(
  replace("public/city/9327-4742-0.bin") +
    replace("public/city/9327-4742-1.bin"),
  12,
);
assert.equal(replace("public/city/detail/17-74617-37938.bin"), 12);
const g = grillGeometry(() => 2.79);
for (const a of Object.values(g.attributes))
  assert(a.array.every(Number.isFinite));
assert(g.attributes.position.count / 3 < 2200);
g.computeBoundingBox();
assert(Math.abs(g.boundingBox.max.y - 5.98) < 0.01);
const mesh = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }));
const yaw = 1.18;
for (const [height, kind] of [
  [0.72, 4],
  [1.41, 5],
  [2.25, 5],
]) {
  const eye = new T.Vector3(
    219.56 + Math.sin(yaw) * 7.4,
    2.79 + height,
    399.54 + Math.cos(yaw) * 7.4,
  );
  const ray = new T.Raycaster(
    eye,
    new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)),
  );
  const [hit] = ray.intersectObject(mesh);
  assert.equal(g.attributes.kind.getX(hit.face.a), kind);
  assert(hit.uv.x > 0.25 && hit.uv.x < 0.8);
}
const under = new T.Raycaster(
  new T.Vector3(222.1, 4, 392),
  new T.Vector3(0, 0, 1),
  0,
  15,
);
assert.equal(
  under.intersectObject(mesh).length,
  0,
  "Sightline through open canopy",
);
console.log("Kiosk atlas replacements, open canopy and menu sightlines passed");
