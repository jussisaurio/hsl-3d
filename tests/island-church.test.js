import { jettyArch } from "../jetty.js";
import * as T from "three";
import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
import { churchCrown, centre, flash } from "../island-church.js";
import { waveTime } from "../look.js";

const transitions = [];
let prev = false;
for (let i = 0; i < 30000; i++) {
  const active = flash(i / 1000);
  if (active !== prev) transitions.push(i);
  prev = active;
}
assert.deepEqual(
  transitions,
  [
    0, 200, 2500, 2700, 5000, 5200, 7500, 7700, 15000, 15200, 17500, 17700,
    20000, 20200, 22500, 22700,
  ],
);
const group = churchCrown(),
  scene = new T.Scene();
scene.add(group);
scene.updateMatrixWorld();
const [body, flare] = group.children;
assert.equal(flare.position.y, 54);
assert.equal(flare.material.depthWrite, false);
assert.equal(flare.material.depthTest, true);
assert(approx(body.geometry.attributes.position.array));
function approx(a) {
  return a.length > 9000 && a.every(Number.isFinite);
}
for (const time of [1, 2.52, 10, 15.08]) {
  waveTime.value = time;
  body.onBeforeRender();
  assert.equal(flare.material.uniforms.lamp.value, +flash(time));
}
function church(key) {
  const data = read("public/city/" + key + ".bin"),
    verts = new Float32Array(data.buffer, data.byteOffset, data.length / 4);
  const coords = [];
  for (let i = 0; i < verts.length; i += 15) {
    const sum = (d) =>
      (verts[i + d] + verts[i + 5 + d] + verts[i + 10 + d]) / 3;
    if (Math.hypot(sum(0) - centre[0], sum(2) - centre[1]) >= 24) continue;
    for (let j = i; j < i + 15; j += 5) coords.push(...verts.slice(j, j + 3));
  }
  assert.equal(coords.length, 248 * 9);
  return coords;
}
const coarse = church("9329-4744-0"),
  near = church("detail/9329-4744-15-18658-9488");
assert.deepEqual(coarse, near);
const passage = jettyArch();
passage.updateMatrixWorld();
const ray = (x, y, z, dx, dy, dz) =>
  new T.Raycaster(
    passage.localToWorld(new T.Vector3(x, y, z)),
    new T.Vector3(dx, dy, dz).applyQuaternion(passage.quaternion),
  ).intersectObject(passage);
assert(!ray(0, 4, 0, 0, 0, 1).length);
assert(Math.abs(ray(0, 4, 11, 1, 0, 0)[0].distance - 2.45) < 0.001);
assert(Math.abs(ray(0, 4, 11, 0, 1, 0)[0].distance - 4.49) < 0.001);
passage.material.dispose();
passage.geometry.dispose();
for (const data of [near, coarse]) {
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(data, 3));
  const shell = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  for (let i = 0; i < 4; i++) {
    const point = new T.Vector3(-0.04, 39.85, 0.1).applyMatrix4(
      group.matrixWorld,
    );
    const dir = new T.Vector3(
      Math.sin((i * Math.PI) / 2),
      0,
      Math.cos((i * Math.PI) / 2),
    ).applyQuaternion(group.quaternion);
    const [wall] = new T.Raycaster(point, dir).intersectObject(shell);
    assert(Math.abs(wall.distance - 6.095) < 0.15, wall.distance);
  }
  const [cap] = new T.Raycaster(
    new T.Vector3(centre[0], 55, centre[1]),
    new T.Vector3(0, -1, 0),
  ).intersectObject(shell);
  assert(cap.point.y >= 52.74 && cap.point.y <= 53.01);
}
let disposed = 0;
for (const mesh of group.children)
  for (const obj of [mesh.material, mesh.geometry])
    obj.addEventListener("dispose", () => disposed++);
group.release();
assert.equal(disposed, 4);
assert(!scene.children.length);
console.log(
  "Verified church and lantern alignment, four flashes in 15 s, cleanup",
);
