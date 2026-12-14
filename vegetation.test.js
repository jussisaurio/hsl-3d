import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { plantTrees, streetTrees } from "./tree-register.js";
import { loadTerrain } from "./terrain.js";

// Exercise the real tile LOD with the municipal tree register. Only the
// DOM texture constructors are stubbed, leaving Three's buffers intact.
Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
global.fetch = async (path) => new Response(await readFile("public" + path));
global.createImageBitmap = async () => ({ close() {} });
const brush = new Proxy({}, { get: () => () => {} });
global.document = { createElement: () => ({ getContext: () => brush }) };
T.TextureLoader.prototype.load = () => new T.Texture();
const { vegetation } = await import("./vegetation.js");
await loadTerrain();
const key = "9327-4742";
const points = plantTrees(await streetTrees(key), []);
const n = points.length / 5;
const group = new T.Group();
const update = vegetation(group, key, points, new Uint8Array(n),
  new Uint8Array(n).fill(255), new Uint16Array(n));
const [lod] = group.children;
const [planted, far, mirror, partial] = lod.children;
const [near, roots] = planted.children;
const camera = new T.PerspectiveCamera();
let before = 0, after = 0;
const center = new T.Vector3();
for (const x of [275, 295, 314, 316, 850, -15, 1230, 305]) {
  camera.position.set(x, 135, 350);
  camera.lookAt(608, 0, 608);
  camera.updateMatrixWorld();
  update(camera);
  lod.update(camera);
  assert((far.visible || partial.visible) && planted.visible);
  assert.equal(far.count, n);
  assert.equal(mirror.instanceMatrix, far.instanceMatrix);
  assert.equal(roots.instanceMatrix, far.instanceMatrix);
  before += n * (near.geometry.attributes.position.count + far.geometry.attributes.position.count);
  after += near.count * near.geometry.attributes.position.count + n * far.geometry.attributes.position.count;
  let k = 0;
  for (let i = 0; i < n; i++) {
    center.fromArray(far.instanceMatrix.array, i * 16 + 12).add(lod.position);
    if (k < near.count && near.instanceMatrix.array[k * 16 + 12] === center.x - lod.position.x &&
        near.instanceMatrix.array[k * 16 + 14] === center.z - lod.position.z) {
      assert.equal(near.instanceColor.getX(k++), far.instanceColor.getX(i));
    } else {
      assert(center.distanceTo(camera.position) > 293, "Missing a tree in the blend zone");
    }
  }
  assert.equal(k, near.count);
}
assert(after < before / 2);
// Fine foliage can promote a tree while the camera remains inside the
// guard band. Its low-detail counterpart must fade without a matrix upload.
const revision = near.instanceMatrix.version;
const old = near.instanceColor.getX(0);
for (let i = 0; i < n; i++)
  far.instanceColor.setX(i, far.instanceColor.getX(i) + 1);
far.instanceColor.needsUpdate = true;
lod.update(camera);
assert.equal(near.instanceMatrix.version, revision);
assert.equal(near.instanceColor.getX(0), Math.fround(old + 1));
camera.position.y = 500;
camera.lookAt(608, 0, 608);
camera.updateMatrixWorld();
lod.update(camera);
assert(!planted.visible && (far.visible || partial.visible));
camera.position.y = 2000;
lod.update(camera);
assert(!planted.visible && !far.visible && !partial.visible);
console.log("Central tile canopy vertices submitted over eight views", { n, before, after });

// Independently test the expanded billboard for every omitted instance.
// Include turns in place, rapid cuts and a second camera between frames.
const planes = new T.Frustum(), sphere = new T.Sphere(center, 32);
assert.equal(partial.instanceMatrix, near.instanceMatrix);
assert.equal(partial.instanceColor, near.instanceColor);
let submitted = 0;
for (let t = 0; t < 24; t++) {
  camera.position.set(t < 12 ? 609 : -450, t < 12 ? 820 : 12, 350);
  camera.lookAt(camera.position.x + 450 * Math.sin(t), 0, 350 + 450 * Math.cos(t));
  camera.updateMatrixWorld();
  update(camera);
  lod.update(camera);
  assert(!(far.visible && partial.visible));
  const batch = far.visible ? far : partial.visible ? partial : null;
  planes.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  let cursor = 0;
  for (let i = 0; i < n; i++) {
    center.fromArray(far.instanceMatrix.array, i * 16 + 12);
    if (batch && cursor < batch.count &&
        batch.instanceMatrix.array[cursor * 16 + 12] === center.x &&
        batch.instanceMatrix.array[cursor * 16 + 14] === center.z) {
      assert.equal(batch.instanceColor.getX(cursor++), far.instanceColor.getX(i));
    } else {
      center.add(lod.position);
      assert(center.distanceTo(camera.position) > 1600 || !planes.intersectsSphere(sphere));
    }
  }
  assert.equal(cursor, batch?.count ?? 0);
  submitted += cursor;
  const revision = partial.instanceMatrix.version;
  lod.update(camera.clone());
  assert(far.visible && !partial.visible);
  lod.update(camera);
  assert.equal(partial.instanceMatrix.version, revision);
}
console.log("Coarse tree instances", n * 24, submitted);
assert(submitted < n * 24 * 0.6);

// Compare fine foliage with a full scan across both sides of the guard.
// The limit is fixed when the device profile is selected.
const fine = planted.children[2];
const limit = fine.instanceMatrix.count;
const reach = limit === 64 ? 76 : 114;
let promoted = 0;
for (let t = 0; t < 180; t++) {
  camera.position.set(314 + t * 2.45, 12, 340 + 110 * Math.sin(t / 18));
  update(camera);
  const expected = [];
  for (let i = 0; i < n; i++) {
    center.fromArray(far.instanceMatrix.array, i * 16 + 12).add(lod.position);
    const d = center.distanceToSquared(camera.position);
    if (d < reach * reach) expected.push({ i, d });
  }
  if (expected.length > limit) {
    expected.sort((a, b) => a.d - b.d);
    expected.length = limit;
  }
  assert.equal(fine.count, expected.length);
  promoted += fine.count;
  for (let k = 0; k < fine.count; k++) {
    const i = expected[k].i;
    assert.deepEqual(fine.instanceMatrix.array.subarray(k * 16, k * 16 + 16),
      far.instanceMatrix.array.subarray(i * 16, i * 16 + 16));
  }
}
assert(promoted > 500);
console.log("Fine tree instances checked", promoted);

// A window reflection can temporarily take over the same instance arrays.
// Return to exactly the same main camera so a stale cache would be observable.
const secondary = camera.clone();
secondary.position.set(314, 12, 340);
camera.position.set(614, 820, 350);
camera.lookAt(614, 0, 800);
camera.updateMatrixWorld();
update(camera);
lod.update(camera);
assert(partial.visible && partial.count > 0);
function snapshot(mesh) {
  return [
    mesh.instanceMatrix.array.slice(0, mesh.count * 16),
    mesh.instanceColor.array.slice(0, mesh.count * 3),
  ];
}
const coarse = snapshot(partial);
lod.update(secondary);
assert(planted.visible && near.count > 0 && !partial.visible);
const branches = snapshot(near);
lod.update(camera);
assert.deepEqual(snapshot(partial), coarse);
lod.update(secondary);
assert.deepEqual(snapshot(near), branches);
