// One of the quick checks: npm run test:contracts
import { landmarkUniforms } from "../landmarks.js";
import { monumentMaterial, raise } from "../monument-draw.js";
import { monumentTile } from "../monument-meshes.js";
import { sampleTile } from "../surface.js";
import { heightAt } from "../terrain.js";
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

// Test both elevated and horizontal lines of sight against the model
// alone so baked survey artefacts cannot mask a gap in the cladding.
const scene = new T.Scene();
const { claimSurvey } = await import("../landmarks.js");
const { cathedral, clockTower, stationSites } = await import("../domain/landmarks.js");
const { x: sx, z: sz } = cathedral.survey;
// A surveyed sheet with one wall inside the clearing and one well outside.
function sheet() {
  const points = [[0, 0], [2, 0], [0, 2], [60, 0], [62, 0], [60, 2]]
    .flatMap(([x, y]) => [sx + x, 20 + y, sz, 0, 0]);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Float32Array(points), 5), 3, 0));
  g.setIndex([0, 1, 2, 3, 4, 5]);
  g.boundingBox = new T.Box3(new T.Vector3(sx, 20, sz), new T.Vector3(sx + 62, 22, sz));
  return g;
}
const cleared = (g) => [0, 3].map((i) => new Set(g.index.array.slice(i, i + 3)).size === 1);
const early = sheet(), evicted = sheet();
claimSurvey(early);
claimSurvey(evicted);
evicted.dispose();
// The survey stays whole until its model stands.
assert.deepEqual(cleared(early), [false, false]);
const { mesh, finishes: { palette } } = monumentTile(stationSites, sampleTile(0, 0, heightAt));
raise(scene, mesh, monumentMaterial(landmarkUniforms(palette)), stationSites);
assert.deepEqual(cleared(early), [true, false]);
assert.deepEqual(cleared(evicted), [false, false]);
const late = sheet();
claimSurvey(late);
assert.deepEqual(cleared(late), [true, false]);

assert.equal(scene.children.length, 1, "one draw for both landmarks");
const [tower] = scene.children, { x: tx, z: tz } = clockTower.survey;
tower.updateMatrixWorld();
const ids = tower.geometry.attributes.finish;
const finishes = tower.material.uniforms.landmarkFinishes.value.image.data;
for (const name of ["position", "uv", "normal", "finish"])
  assert.ok(tower.geometry.attributes[name].array.every(Number.isFinite));
// The full models. The copies for the distance lie before them in the same list.
tower.geometry.setDrawRange(mesh.parts[0].near[0], Infinity);
for (let i = 0; i < 32; i++) {
  const a = (i * Math.PI) / 16 + 0.003;
  const dir = new T.Vector3(Math.sin(a), 0, Math.cos(a)).applyQuaternion(
    tower.quaternion,
  );
  const cast = (y) => {
    const start = new T.Vector3(tx, 0, tz).addScaledVector(dir, 14);
    start.y = y;
    return new T.Raycaster(start, dir.clone().negate()).intersectObject(
      tower,
    )[0];
  };
  if (i % 8 === 0) assert.equal(finishes[ids.getX(cast(45.05).face.a) * 4 + 3], 10);
  for (let y = 44.4; y < 52; y += 0.17)
    assert.ok(cast(y), `uncovered lantern at ${a},${y}`);
}
// Close up everything is drawn. Mouldings leave beyond 260 m, a light copy
// stands in beyond 420 m, and shadows come from the solid parts alone. The cathedral is out of view.
const camera = new T.PerspectiveCamera(30, 1, 1, 5000);
const range = (distance, height = 900) => {
  camera.position.set(tx, 60, tz + distance);
  camera.lookAt(tx, 40, tz);
  camera.updateMatrixWorld();
  tower.onBeforeRender({ getCurrentViewport: (to) => to.set(0, 0, height, height) }, scene, camera);
  return tower.geometry.drawRange.count;
};
const close = range(90), middle = range(340), away = range(900);
assert(away > 0 && away < middle && middle < close && away < close / 3, `${away} of ${close} indices`);
// A smaller picture takes a copy with larger cells from the same place.
assert(range(2000, 300) < range(2000, 630) && range(2000, 630) < range(2000, 6300));
camera.layers.set(1);
assert(range(90) < close);
