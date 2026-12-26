import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { plantTrees, streetTrees } from "../tree-register.js";
import { loadTerrain } from "../terrain.js";

// Exercise the real tile LOD with the municipal tree register. Only the
// DOM texture constructors are stubbed, leaving Three's buffers intact.
Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
global.fetch = async (path) => new Response(await readFile("public" + path));
global.createImageBitmap = async () => ({ close() {} });
const brush = new Proxy({}, { get: () => () => {} });
global.document = { createElement: () => ({ getContext: () => brush }) };
T.TextureLoader.prototype.load = () => new T.Texture();
const trees = await import("../vegetation.js"), { vegetation, checkSamples } = trees;
await loadTerrain();
const key = "9327-4742";
const points = plantTrees(await streetTrees(key), []);
const n = points.length / 5;
const group = new T.Group();
const update = vegetation(group, key, points, new Uint8Array(n),
  new Uint8Array(n).fill(255), new Uint16Array(n));
const [lod] = group.children;
const [planted, far, mirror, partial, shade] = lod.children;
const [near, roots] = planted.children;
// The branches arrive after the tile, in the meshes that it already draws.
assert.equal(near.geometry.index, null);
await trees.crowns;
assert(near.geometry.index.count > 0);
assert(far.id < near.id && partial.id < near.id);
assert(shade.instanceMatrix === far.instanceMatrix && shade.count === far.count);
assert(!shade.layers.test(new T.Layers()), "only the light map sees the shade of crowns");
assert(partial.instanceMatrix === near.instanceMatrix);
assert(partial.instanceColor === near.instanceColor);
const camera = new T.PerspectiveCamera();
// Free navigation must not allocate the second set of buffers.
camera.position.set(314, 135, 350);
camera.lookAt(608, 0, 608);
camera.updateMatrixWorld();
update(camera);
lod.update(camera);
assert(planted.visible && far.visible && !partial.visible);
assert(partial.instanceMatrix === near.instanceMatrix);
camera.userData.riding = true;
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
  const submittedFar = far.visible ? n : partial.visible ? partial.count : 0;
  after += near.count * near.geometry.attributes.position.count + submittedFar * far.geometry.attributes.position.count;
  const view = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const crown = new T.Sphere(center, 32);
  // Only the primary and window cameras use the branch frustum.
  // Between them, an unfiltered pass takes over the same instance arrays.
  for (const pass of ["primary", "other", "window"]) {
    if (pass !== "primary") {
      const other = camera.clone();
      other.isGlazingCamera = pass === "window";
      lod.update(other);
    }
    let k = 0;
    for (let i = 0; i < n; i++) {
      center.fromArray(far.instanceMatrix.array, i * 16 + 12).add(lod.position);
      if (k < near.count && near.instanceMatrix.array[k * 16 + 12] === center.x - lod.position.x &&
          near.instanceMatrix.array[k * 16 + 14] === center.z - lod.position.z) {
        assert.equal(near.instanceColor.getX(k++), far.instanceColor.getX(i));
      } else {
        assert(center.distanceTo(camera.position) > 240 ||
          (pass !== "other" && !view.intersectsSphere(crown)), "Missing a tree in the blend zone");
      }
    }
    assert.equal(k, near.count);
  }
  lod.update(camera);
}
assert(after < before / 10, "Excess canopy vertices on the central tile");
// Fine foliage can promote a tree while the camera remains inside the
// guard band. Its low-detail counterpart must fade without a matrix upload.
const revision = near.instanceMatrix.version;
const original = far.instanceColor.array.slice();
const old = near.instanceColor.getX(0);
for (let i = 0; i < n; i++)
  far.instanceColor.setX(i, far.instanceColor.getX(i) + 1);
far.instanceColor.needsUpdate = true;
lod.update(camera);
assert.equal(near.instanceMatrix.version, revision);
assert.equal(near.instanceColor.getX(0), Math.fround(old + 1));
far.instanceColor.array.set(original);
far.instanceColor.needsUpdate = true;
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
// Both levels have been visible together. A reflection can no longer
// clobber the packed canopy when it refreshes branch data.
assert(partial.instanceMatrix !== near.instanceMatrix);
assert(partial.instanceColor !== near.instanceColor);
const packed = partial.instanceMatrix;
let submitted = 0;
for (let t = 0; t < 36; t++) {
  camera.position.set(t < 12 ? 609 : t < 24 ? -450 : 421, t < 12 ? 820 : 12, 350);
  camera.lookAt(camera.position.x + 450 * Math.sin(t), 0, 350 + 450 * Math.cos(t));
  camera.updateMatrixWorld();
  update(camera);
  lod.update(camera);
  assert(partial.instanceMatrix === packed);
  assert.equal(planted.visible, t >= 24);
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
console.log("Coarse tree instances", n * 36, submitted);
assert(submitted < n * 36 * 0.4);

// Compare fine foliage with a full scan across both sides of the guard.
// The limit is fixed when the device profile is selected.
const fine = planted.children[2];
const limit = fine.instanceMatrix.count;
const reach = limit === 64 ? 76 : 114;
// Exercise the real material selection in both render paths. Verify
// omissions from the shader's coverage envelope, independently of the
// CPU distance threshold. Even the brightest texel must be discarded.
for (const samples of [4, 0]) {
  if (!samples) checkSamples({sceneSamples:0});
  assert.equal(fine.material.alphaToCoverage, !!samples);
  let promoted = 0, visible = 0, omitted = 0, invisible = 0;
  const box = new T.Box3(), size = new T.Vector3();
  for (let frame = 0; frame < 360; frame++) {
    const t = frame < 180 ? frame : 359 - frame;
    const heading = t / 12 + (frame < 180 ? 0 : Math.PI);
    camera.position.set(314 + t * 2.45, 12, 340 + 110 * Math.sin(t / 18));
    camera.lookAt(camera.position.x + Math.sin(heading) * 55, 3,
      camera.position.z + Math.cos(heading) * 55);
    camera.updateMatrixWorld();
    update(camera);
    lod.update(camera);
    planes.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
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
    // Membership drives the coarse shader fade even for offscreen trees.
    const selected = new Set(expected.map(e => e.i));
    for (let i = 0; i < n; i++)
      assert(Math.abs(far.instanceColor.getX(i) - original[3*i] - Number(selected.has(i))) < 1e-5);
    promoted += expected.length;
    // Only the visible subset should be submitted, in the same order.
    let cursor = 0;
    for (const { i, d } of expected) {
      const m = far.instanceMatrix.array, p = i * 16;
      center.fromArray(m, p + 12).add(lod.position);
      const pine = [4,12,15,17,18].includes(Math.floor(far.instanceColor.getZ(i)));
      const width = 2 * Math.fround((pine ? 2.5 : 1.91) * Math.hypot(m[p], m[p+2]) + .16 * m[p+5] + .1);
      box.setFromCenterAndSize(center, size.set(width, 4 * m[p+5] + .2, width));
      if (d > (reach - 23 + 1) ** 2 || !planes.intersectsBox(box)) {
        omitted++;
        continue;
      }
      if (cursor >= fine.count || fine.instanceMatrix.array[cursor*16+12] !== m[p+12] ||
          fine.instanceMatrix.array[cursor*16+14] !== m[p+14]) {
        const t = Math.max(0, Math.min(1, (reach - 23 - Math.sqrt(d)) / 30));
        const detail = t*t*(3-2*t);
        const brightest = detail + 1.95 * .5 * detail * (1-detail);
        assert(brightest < (samples ? .025 : .4), "Missing visible crown");
        assert(detail + .3 * .56 < .47, "Missing visible trunk");
        invisible++;
        continue;
      }
      assert.deepEqual(fine.instanceMatrix.array.subarray(cursor * 16, cursor * 16 + 16),
        m.subarray(p, p + 16));
      assert(Math.abs(fine.instanceColor.getX(cursor) - original[3*i]) < 1e-5);
      cursor++;
    }
    assert.equal(fine.count, cursor);
    visible += cursor;
  }
  console.log("Fine tree instances checked", { samples, promoted, visible, omitted, invisible });
  assert(invisible > 0);
  assert(promoted > 500 && visible > 100 && omitted > 100);
}

// A window reflection can refresh the branch arrays independently.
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

// Seen from higher and higher, the tile always has its trees: cards first, then
// points, and both while one hands over to the other.
{
  const dots = lod.children.find(({ name }) => name === "Crowns from afar");
  // The same trees in the same place, but for those sunk in the sea.
  const { position, build, tint } = dots.geometry.attributes, at = new T.Matrix4(), dry = [];
  for (let i = 0; i < n; i++) if (far.instanceMatrix.array[i * 16 + 13] > -50) dry.push(i);
  assert(dots.isPoints && dry.length > 100);
  assert.deepEqual([dots.geometry.drawRange.count, build.count, tint.count], [dry.length, position.count, position.count]);
  // They are sorted by place, in groups that are drawn or left out together.
  const row = (...values) => values.join(), drawn = [];
  for (let k = 0; k < dry.length; k++) drawn.push(row(...position.array.slice(k * 3, k * 3 + 3), ...build.array.slice(k * 3, k * 3 + 3)));
  const planted = dry.map((i) => {
    far.getMatrixAt(i, at);
    const m = at.elements;
    return row(...m.slice(12, 15), m[0], m[8], m[5]);
  });
  assert.deepEqual(drawn.sort(), planted.sort());
  camera.userData.riding = false;
  let both = 0;
  for (let height = 20; height < 4900; height += 50) {
    camera.position.set(608, height, 608);
    camera.lookAt(608, 0, 600);
    camera.updateMatrixWorld();
    update(camera);
    lod.update(camera);
    const cards = far.visible || partial.visible;
    assert(cards || dots.visible, `no trees from ${height} m`);
    if (height < 50) assert(!dots.visible);
    if (height > 1900) assert(!cards);
    both += cards && dots.visible;
  }
  assert(both > 3);
}
// Trees write what they cover and nothing else. Blended, crowns seen from afar
// took three times as long, and after the ground they could not spare it.
for (const { material, renderOrder } of [far, partial, lod.children.find(({ name }) => name === "Crowns from afar")]) {
  assert(!material.transparent && material.blending === T.NormalBlending);
  assert(renderOrder < 0.5, "before the ground, which is at 0.5");
}

// High above the trees neither their branches nor the shade at their roots show.
camera.userData.riding = false;
camera.position.set(608, 330, 608);
camera.lookAt(608, 0, 607);
camera.updateMatrixWorld();
update(camera);
lod.update(camera);
assert(!planted.visible && (far.visible || partial.visible));
const nearest = trees.nearestCrown({ count: 2, instanceMatrix: { array: new Float32Array(32).fill(0).with(12, 100).with(28, 300) } }, new T.Vector3(10, 0, 0));
assert.equal(nearest(new T.Vector3(0, 0, 0)), 110);
assert.equal(nearest(new T.Vector3(0, 0, 30)), 80);
assert.equal(nearest(new T.Vector3(110, 50, 0)), 50);
