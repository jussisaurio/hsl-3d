import { landmarks } from "../landmarks.js";
import { portal } from "../station-portal.js";
import * as T from "three";
import assert from "node:assert/strict";

const parts = [];
const material = new T.MeshBasicMaterial();
let triangles = 0;
portal((geometry, x, y, z, pigment) => {
  for (const name of ["position", "normal", "uv"])
    assert.ok(geometry.attributes[name].array.every(Number.isFinite));
  assert.ok([x, y, z, ...pigment].every(Number.isFinite));
  triangles += (geometry.index ?? geometry.attributes.position).count / 3;
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.updateMatrixWorld();
  mesh.userData.finish = pigment[3] ?? 0;
  parts.push(mesh);
});
assert.ok(triangles < 28000);
const hit = (x, y) =>
  new T.Raycaster(
    new T.Vector3(x - 0.24, y, 12),
    new T.Vector3(0, 0, -1),
  ).intersectObjects(parts, false)[0]?.object.userData.finish;
assert.equal(hit(0, 10.37), 11);
assert.equal(hit(0.516, 4.94), 13);
assert.equal(hit(0.516, 4.55), 12);
assert.equal(hit(0.18, 15.17), 9);
for (const side of [-1, 1]) {
  assert.equal(hit(side * 7, 12), 8);
  assert.equal(hit(side * 7, 14), 8);
}
for (let x = -9.5; x < 9.5; x += 0.23)
  for (let y = 8.32; y < 13.45 + Math.sqrt(10.7 ** 2 - x * x); y += 0.57)
    assert.notEqual(hit(x, y), undefined, `hole at ${x},${y}`);
// Check the four separate carvings, including the recess under the brow.
// The test uses absolute survey coordinates, independent of camera presets.
const panes = parts.filter((m) => m.userData.finish === 14);
assert.equal(panes.length, 4);
for (const pane of panes) {
  const fingers = parts.filter(
    (m) => m.userData.finish === 6 && m.position.equals(pane.position),
  );
  assert.equal(fingers.length, 8);
  for (const finger of fingers) {
    const { position, normal } = finger.geometry.attributes;
    let nearest = Infinity,
      outward = 0;
    for (let i = 0; i < position.count; i++) {
      const p = new T.Vector3().fromBufferAttribute(position, i);
      nearest = Math.min(nearest, p.length());
      if (
        p.length() > 0.81 &&
        p.dot(new T.Vector3().fromBufferAttribute(normal, i)) > 0
      )
        outward++;
    }
    assert(Math.abs(nearest - 0.704) < 0.004 && outward > 0);
  }
}
for (const [x, side] of [
  [-16.35, 1],
  [-13.75, -1],
  [13.2, 1],
  [15.8, -1],
]) {
  const front = (u, y) =>
    new T.Raycaster(
      new T.Vector3(x + u, y, 9),
      new T.Vector3(0, 0, -1),
    ).intersectObjects(parts, false)[0];
  const nose = front(0, 13.565);
  assert.equal(nose.object.userData.finish, 6);
  assert(nose.point.z > 5.63);
  for (const s of [-1, 1]) {
    const eye = front(0.235 * s, 13.9);
    assert.equal(eye.object, nose.object);
    assert(front(0.235 * s, 13.99).point.z - eye.point.z > 0.07);
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * i) / 8 + (s < 0 ? Math.PI : 0);
      const p = front(
        side * 0.045 + 0.48 * Math.cos(angle),
        11.85 + 0.48 * Math.sin(angle),
      );
      assert(panes.includes(p.object));
      assert(Math.abs(p.point.distanceTo(p.object.position) - 0.704) < 0.019);
    }
  }
}
console.log("Central Station entrance checked", triangles, "triangles");

// Test both elevated and horizontal lines of sight against the supplement
// alone so baked survey artefacts cannot mask a gap in the new cladding.
const scene = new T.Scene();
const { landmarkMeshes } = await import("../landmark-meshes.js");
// Mesh emission order need not match the survey manifest.
await landmarks(scene, grid => { const result = landmarkMeshes(grid); result.meshes.reverse(); return result; });
const tower = scene.children.find(
  (m) => Math.abs(m.position.x - 190.34) < 0.01,
);
tower.updateMatrixWorld();
const ids = tower.geometry.attributes.finishId;
const finishes = tower.material.uniforms.landmarkFinishes.value.image.data;
for (const name of ["position", "uv", "normal", "finishId"])
  assert.ok(tower.geometry.attributes[name].array.every(Number.isFinite));
for (let i = 0; i < 32; i++) {
  const a = (i * Math.PI) / 16 + 0.003;
  const dir = new T.Vector3(Math.sin(a), 0, Math.cos(a)).applyQuaternion(
    tower.quaternion,
  );
  const cast = (y) => {
    const start = tower.position.clone().addScaledVector(dir, 14);
    start.y = y;
    return new T.Raycaster(start, dir.clone().negate()).intersectObject(
      tower,
    )[0];
  };
  if (i % 8 === 0) assert.equal(finishes[ids.getX(cast(39.1).face.a) * 4 + 3], 10);
  for (let y = 44.4; y < 52; y += 0.17)
    assert.ok(cast(y), `uncovered lantern at ${a},${y}`);
}

// Preparing the real geometry must not reveal it until the tile commits.
const { prepareSupplements, showFallbacks } = await import("../landmarks.js");
const staged = [];
const { cathedral, clockTower } = await import("../domain/landmarks.js");
const both = { [cathedral.id]: true, [clockTower.id]: true };
prepareSupplements(both, mesh => staged.push(mesh));
assert.equal(staged.length, 2);
assert(staged.every(mesh => !mesh.parent));
assert(staged.some(mesh => mesh.geometry === tower.geometry && mesh.material === tower.material));
assert.equal(tower.visible, false);
const dome = scene.children.find(m => m.position.x === cathedral.survey.x);
showFallbacks({ [cathedral.id]: true });
assert(dome.visible && !tower.visible);
showFallbacks({ [clockTower.id]: true });
assert(!dome.visible && tower.visible);
showFallbacks(both);
assert.equal(tower.visible, true);
showFallbacks();
assert.equal(tower.visible, false);
