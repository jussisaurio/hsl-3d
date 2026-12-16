import { branchView } from "../branch-view.js";
import assert from "node:assert/strict";
import * as T from "three";
import { groveView } from "../grove-view.js";

// Exercise the range boundary, a steep tilt and the narrow phone lens.
// The close branch batch borrows its buffer back between camera passes.
const count = 1024,
  origin = new T.Vector3(-608, 0, 608);
const source = new T.InstancedMesh(
  new T.BufferGeometry(),
  new T.MeshBasicMaterial(),
  count,
);
const packed = new T.InstancedMesh(source.geometry, source.material, 0);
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
const { partial, update } = groveView(source, origin, near, packed);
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

// Crossing the branch threshold without changing cells must populate the
// new buffers immediately, then keep them independent of the branch pass.
assert(partial.visible && partial.count > 0);
const prefix = attr => attr.array.slice(0, partial.count * attr.itemSize);
const expectedTransforms = prefix(partial.instanceMatrix);
const expectedColors = prefix(partial.instanceColor);
update(camera, true);
assert(partial.instanceMatrix !== near.instanceMatrix);
assert(partial.instanceColor !== near.instanceColor);
const detachedVersion = partial.instanceMatrix.version;
near.instanceMatrix.array.fill(NaN);
near.instanceMatrix.needsUpdate = true;
near.instanceColor.array.fill(NaN);
near.instanceColor.needsUpdate = true;
update(camera, false);
assert.equal(partial.instanceMatrix.version, detachedVersion);
assert.deepEqual(prefix(partial.instanceMatrix), expectedTransforms);
assert.deepEqual(prefix(partial.instanceColor), expectedColors);
const first = partial.instanceColor.getX(0);
source.instanceColor.setX(first, -10);
source.instanceColor.needsUpdate = true;
update(camera, true);
assert.equal(partial.instanceColor.getX(0), -10);
assert.equal(partial.instanceMatrix.version, detachedVersion);
assert(near.instanceColor.array.every(Number.isNaN));

// Retain the actual rejected set across pans, turns, FOV changes and
// secondary passes. A centre can enter the shader's range after a move.
{
  const branches = branchView(294);
  const camera = new T.PerspectiveCamera(45, 1.65, 0.1, 2000);
  const sphere = new T.Sphere(new T.Vector3(), 32);
  const frustum = new T.Frustum(), clip = new T.Matrix4();
  const rejected = new Uint8Array(4096);
  let refreshes = 0, skipped = 0;
  for (let frame = 0; frame < 360; frame++) {
    camera.position.set(12000 + frame * 0.57, 8, -7800 + Math.sin(frame / 30) * 55);
    camera.rotation.set(Math.sin(frame / 75) * 0.6, frame * 0.009, 0);
    camera.aspect = frame % 120 < 60 ? 1.65 : 0.46;
    camera.zoom = 1.2 + 0.5 * Math.cos(frame / 28);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const filter = frame % 73 !== 0;
    const refresh = branches.refresh(camera, filter);
    if (refresh) refreshes++;
    for (let i = 0; i < rejected.length; i++) {
      const v = sphere.center.set(11780 + (i % 64) * 11, i % 21, -8150 + (i >> 6) * 11);
      if (refresh) rejected[i] = +branches.outside(v.x, v.y, v.z);
      if (!rejected[i] || v.distanceTo(camera.position) > 294) continue;
      assert(filter && !frustum.intersectsSphere(sphere));
      skipped++;
    }
  }
  assert(refreshes < 180 && skipped > 100000);
  console.log({ refreshes, skipped });
}
