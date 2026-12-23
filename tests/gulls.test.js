import assert from "node:assert/strict";
import * as T from "three";
import { daylight } from "../lighting.js";
import { installGulls } from "../gulls.js";

const scene = new T.Scene();
const update = installGulls(scene);
const camera = new T.PerspectiveCamera(45, 1.5, 0.1, 2000);
function aim(x, z, y, target) {
  camera.position.set(x, y, z);
  camera.lookAt(x, target, z);
  camera.updateMatrixWorld();
}
aim(824, 752, 240, 0);
update(camera, 0);
// The flock exists from the start, so its shader links before it is seen.
const mesh = scene.children[0];
assert.equal(mesh.visible, false);
daylight.value = true;
aim(824, 752, 600, 0);
update(camera, 0);
aim(824, 752, 240, 310);
update(camera, 0);
assert.equal(mesh.visible, false);
aim(824, 752, 240, 0);
update(camera, 0);
assert.ok(mesh.visible && mesh.isInstancedMesh);
assert.ok(mesh.material.forceSinglePass);
assert.ok(mesh.geometry.index.count <= 900);
mesh.geometry.computeBoundingBox();
const span = mesh.geometry.boundingBox.getSize(new T.Vector3()).x;
assert.ok(span > 1.4 && span < 1.45);

const previous = new T.Vector3(),
  position = new T.Vector3();
const matrix = new T.Matrix4(),
  forward = new T.Vector3();
const bend = mesh.geometry.attributes.bend;
let range = 0;
for (let frame = 0; frame < 3600; frame++) {
  update(camera, frame / 60);
  assert.ok(mesh.visible && mesh.count >= 3);
  mesh.getMatrixAt(0, matrix);
  position.setFromMatrixPosition(matrix);
  assert.ok(position.y > 8 && position.y < 12);
  if (frame) {
    const speed = previous.distanceTo(position) * 60;
    assert.ok(speed > 7 && speed < 12);
    forward.set(0, 0, -1).transformDirection(matrix);
    assert.ok(forward.dot(position.clone().sub(previous).normalize()) > 0.999);
  }
  previous.copy(position);
  range = Math.max(range, Math.abs(bend.getW(0)));
  assert.ok(Math.abs(Math.hypot(bend.getZ(0), bend.getW(0)) - 1) < 1e-6);
}
assert.ok(range > 0.8);
aim(2490, 2733, 210, 0);
update(camera, 0);
assert.ok(mesh.visible && mesh.count >= 2);
assert.equal(scene.children.length, 1);
daylight.value = false;
update(camera, 1);
assert.ok(!mesh.visible);
daylight.value = true;
aim(0, 0, 80, 0);
update(camera, 2);
assert.ok(!mesh.visible);
console.log(
  "Harbour gulls: continuous flight, articulated wings, culling and batching passed",
);
