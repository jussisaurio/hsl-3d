import assert from "node:assert/strict";
import * as T from "three";
import { groveView } from "./grove-view.js";

// Exercise the range boundary, a steep tilt and the narrow phone lens.
// The close branch batch borrows its buffer back between camera passes.
const count = 1024,
  origin = new T.Vector3(-608, 0, 608);
const source = new T.InstancedMesh(
  new T.BufferGeometry(),
  new T.MeshBasicMaterial(),
  count,
);
const near = new T.InstancedMesh(source.geometry, source.material, count);
const m = new T.Matrix4(),
  color = new T.Color(),
  p = new T.Vector3();
for (let i = 0; i < count; i++) {
  source.setMatrixAt(
    i,
    m.makeTranslation(
      (i % 32) * 38 - 590,
      i % 19,
      Math.floor(i / 32) * 38 - 590,
    ),
  );
  source.setColorAt(i, color.setRGB(i, 0, 0));
}
near.setColorAt(0, color);
const { partial, update } = groveView(source, origin, near);
assert.equal(partial.instanceMatrix, near.instanceMatrix);
assert.equal(partial.instanceColor, near.instanceColor);
const camera = new T.PerspectiveCamera(45, 1, 0.1, 90000);
const view = new T.Frustum(),
  bounds = new T.Box3();
let checked = 0,
  reduced = 0;
for (const aspect of [1.6, 390 / 844]) {
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  for (let i = 0; i < 64; i++) {
    const angle = (i * Math.PI) / 32;
    camera.position
      .copy(origin)
      .add(
        new T.Vector3(
          1050 * Math.sin(angle),
          i % 2 ? 25 : 800,
          1050 * Math.cos(angle),
        ),
      );
    camera.lookAt(origin.x + 700 * Math.sin(2 * angle), 0, origin.z - 550);
    camera.updateMatrixWorld();
    view.setFromProjectionMatrix(
      m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    update(camera);
    if (source.visible) continue;
    reduced++;
    const ids = [];
    if (partial.visible) {
      const version = near.instanceMatrix.version;
      update(camera);
      assert.equal(near.instanceMatrix.version, version);
      near.instanceMatrix.array.fill(NaN);
      near.instanceMatrix.needsUpdate = true;
      near.instanceColor.array.fill(NaN);
      near.instanceColor.needsUpdate = true;
      update(camera);
      for (let j = 0; j < partial.count; j++) {
        const id = partial.instanceColor.getX(j);
        assert(Number.isInteger(id) && id > (ids.at(-1) ?? -1) && id < count);
        ids.push(id);
        partial.getMatrixAt(j, m);
        assert(
          m.equals(
            new T.Matrix4().fromArray(source.instanceMatrix.array, id * 16),
          ),
        );
      }
    }
    const kept = new Set(ids);
    for (let j = 0; j < count; j++) {
      if (kept.has(j)) continue;
      source.getMatrixAt(j, m);
      p.setFromMatrixPosition(m).add(origin);
      bounds.min.copy(p).addScalar(-32);
      bounds.max.copy(p).addScalar(32);
      assert(
        p.distanceTo(camera.position) >= 1600 || !view.intersectsBox(bounds),
      );
      checked++;
    }
  }
}
assert(checked > 10000 && reduced > 60);
console.log(
  "Conservative canopy omissions",
  checked,
  "across",
  reduced,
  "reduced views",
);
