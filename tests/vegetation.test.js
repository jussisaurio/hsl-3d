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
await trees.undergrowth();
const group = new T.Group();
const update = vegetation(group, key, points, new Uint8Array(n),
  new Uint8Array(n).fill(255), new Uint16Array(n));
const [lod] = group.children;
const [planted, far, mirror, shade] = lod.children;
const [near, roots] = planted.children;
// The branches may arrive after the tile, in the meshes that it already draws.

await trees.crowns;
assert(near.geometry.index.count > 0);
assert(far.id < near.id);
assert(!shade.layers.test(new T.Layers()), "only the light map sees the shade of crowns");
// One list for all levels, neighbours next to each other, and nothing written again.
assert.equal(far.count, n);
for (const mesh of [near, roots, mirror, shade]) assert(mesh.instanceMatrix === far.instanceMatrix && mesh.count === n);
for (const mesh of [near, mirror, shade]) assert(mesh.instanceColor === far.instanceColor);
const planes = new T.Frustum(), center = new T.Vector3(), whole = new T.Matrix4();
const camera = new T.PerspectiveCamera(45, 402 / 714, 0.5, 90000);
const { array: m } = far.instanceMatrix, bushes = [];
const place = (i) => center.fromArray(m, 16 * i + 12).add(lod.position);
for (let i = 0; i < n; i++) bushes.push(Math.floor(far.instanceColor.getZ(i)) === 19);
let apart = 0;
for (let i = 1; i < n; i++) apart += Math.hypot(m[16 * i + 12] - m[16 * i - 4], m[16 * i + 14] - m[16 * i - 2]) / n;
assert(apart < 40, "neighbours follow each other: " + apart);
// What one camera is given of a mesh, as a set of trees.
const given = (mesh, camera) => {
  let list;
  mesh.onBeforeRender({ sceneSamples: 4, getContext: () => ({ getExtension: () => ({ next: (l) => { list = l && [...l]; } }) }) }, null, camera);
  far.material.userData.checked = false;
  const ids = new Set();
  for (let k = 0; k < list.length; k += 2) for (let i = list[k]; i < Math.min(n, list[k] + list[k + 1]); i++) ids.add(i);
  return ids;
};
const look = (camera, x, y, z, yaw, pitch = 0) => {
  camera.position.set(x, y, z);
  camera.rotation.set(pitch, yaw, 0, "YXZ");
  camera.updateMatrixWorld();
  lod.updateMatrixWorld(true);
};
const original = far.instanceColor.array.slice();
const versions = () => [far.instanceMatrix.version, roots.instanceColor.version];
const before = versions();
let submitted = 0, needed = 0, shown = 0;
for (let t = 0; t < 72; t++) {
  const other = camera.clone();
  look(camera, t < 24 ? 609 : t < 48 ? -250 : 421, [2, 12, 60, 135, 400][t % 5], 350, t, -(t % 5) / 6);
  look(other, 300, 5, 300, 2 * t);
  update(camera);
  // The second camera is that of a mirror. It sees its own trees.
  for (const eye of [camera, other]) {
    lod.update(eye);
    planes.setFromProjectionMatrix(whole.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse));
    const cards = far.visible ? given(far, eye) : new Set(), branches = planted.visible ? given(near, eye) : new Set(), under = planted.visible ? given(roots, eye) : new Set();
    submitted += branches.size;
    for (let i = 0; i < n; i++) {
      const range = place(i).distanceTo(eye.position), far_ = range * (bushes[i] ? 2 : 1);
      center.y -= 1.143 * m[16 * i + 5];
      const foot = center.distanceTo(eye.position);
      if (planes.containsPoint(center) && foot < 225) assert(under.has(i));
      place(i);
      if (!planes.containsPoint(center)) continue;
      if (far_ > 192 && far_ < 1270) assert(cards.has(i), `card ${i} at ${range}`);
      const fine = far.instanceColor.getX(i) > 1;
      if (far_ < 240 && !(fine && far_ < 30)) { needed++; assert(branches.has(i), `branches ${i} at ${range}`); }
      if (fine && far_ < 30) assert(!branches.has(i), "the finest crown stands there");
    }
    shown += branches.size > 0;
  }
}
assert.deepEqual(versions(), before);
assert(shown > 40 && submitted < 2 * needed, `${submitted} for ${needed}`);
console.log("Trees with branches submitted", submitted, "with their middle in the view", needed);
// A place in the sea takes no tree that was only estimated.
{
  const sea = new T.Group(), dry = vegetation(sea, key, [608, 608, 3, 5, 1], [0], [255], [0]);
  assert.equal(sea.children[0].children[1].count, 1);
  assert.equal(typeof dry, "function");
}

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
      place(i);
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
      box.setFromCenterAndSize(center, size.set(width, 2.6 * m[p+5] + .2, width));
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
    const cards = far.visible;
    assert(cards || dots.visible, `no trees from ${height} m`);
    if (height < 50) assert(!dots.visible);
    if (height > 1900) assert(!cards);
    both += cards && dots.visible;
  }
  assert(both > 3);
}
// Trees write what they cover and nothing else. Blended, crowns seen from afar
// took three times as long, and after the ground they could not spare it.
for (const { material, renderOrder } of [far, lod.children.find(({ name }) => name === "Crowns from afar")]) {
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
assert(!planted.visible && (far.visible));
const nearest = trees.nearestCrown({ count: 2, instanceMatrix: { array: new Float32Array(32).fill(0).with(12, 100).with(28, 300) } }, new T.Vector3(10, 0, 0));
assert.equal(nearest(new T.Vector3(0, 0, 0)), 110);
assert.equal(nearest(new T.Vector3(0, 0, 30)), 80);
assert.equal(nearest(new T.Vector3(110, 50, 0)), 50);
