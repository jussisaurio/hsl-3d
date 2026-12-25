import { packHarbor, readPackedHarbor } from "../pack-harbor.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { createHash } from "node:crypto";
import { harbor, mountHarbor } from "../harbor.js";
import { landingLevel } from "../harbor-meshes.js";
import { loadTerrain, centreSnapshot } from "../terrain.js";
const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(await readFile("public" + p));
await loadTerrain();
globalThis.fetch = original;
const data = JSON.parse(await readFile("public/harbor.json"));
const scene = new T.Scene();
console.time("Harbor");
const bytes = await readFile("public/harbor.json");
const packed = packHarbor(bytes);
assert(packed.byteLength < 53000);
if (process.argv.includes("--pages")) assert.deepEqual(await readPackedHarbor(), packed);
let parts;
globalThis.self = {
  postMessage(message, transfer) {
    parts = structuredClone(message, { transfer });
    assert(transfer.every(buffer => !buffer.byteLength));
  },
};
await import("../harbor.worker.js");
self.onmessage({ data: { bytes: packed, heights: centreSnapshot() } });
delete globalThis.self;
assert.equal(parts.length, 66);
const hash = createHash("sha256");
let size = 0;
for (const part of parts) {
  mountHarbor(scene, part);
  const lod = scene.children.at(-1), g = lod.children[0].geometry;
  size += g.index.array.byteLength;
  for (const attr of Object.values(g.attributes)) size += attr.array.byteLength;
  const expanded = g.toNonIndexed();
  for (const [key, attr] of Object.entries(expanded.attributes)) {
    hash.update(key === "uv" ? Float32Array.from(attr.array) : attr.array);
  }
  hash.update(new Float64Array([...lod.position.toArray(), lod.levels[1].distance]));
}
assert(size <= 5300000);
console.log("Harbour bytes", size);
assert.equal(hash.digest("hex"), "caac7c5ccb37f6b5030fcb27212033a5f11af680b0812dc59f2bcce9117774e8");
// The joints of a quay run square to its edge, also in the stones that a
// corner cuts along the mitre.
let stones = 0;
for (const { xyz, uv, finish, index } of parts) for (let i = 0; i + 5 < index.length; i += 6) {
  const [a, b, c, , d] = index.slice(i, i + 5);
  const p = (v) => [xyz[3 * v], xyz[3 * v + 2]], [A, B, C, D] = [a, b, c, d].map(p);
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]);
  if (finish[a] !== 1 || index[i + 5] !== a || l < 1 || Math.abs(uv[2 * b] - uv[2 * a] - l) > 0.02) continue;
  const along = (q) => ((q[0] - A[0]) * (B[0] - A[0]) + (q[1] - A[1]) * (B[1] - A[1])) / l;
  for (const [v, q] of [[c, C], [d, D]]) assert(Math.abs(uv[2 * v] - uv[2 * a] - along(q)) < 0.02);
  stones++;
}
assert(stones > 500);
// If module workers are unavailable the same mesh builder yields to frames.
const fallback = new T.Scene();
const Worker = globalThis.Worker;
const raf = globalThis.requestAnimationFrame;
try {
  globalThis.Worker = undefined;
  globalThis.requestAnimationFrame = (fn) => setImmediate(fn);
  globalThis.fetch = async (path) => new Response(path === "/harbor.json" ? bytes : await readFile("public" + path));
  await harbor(fallback);
} finally {
  globalThis.fetch = original;
  globalThis.Worker = Worker;
  globalThis.requestAnimationFrame = raf;
}
assert.equal(performance.getEntriesByName("hsl-harbor").at(-1).detail, "fallback");
// Every mapped pier in the area has a deck, also the sea pool with its basins.
const pool = data.decks.find(([, , , path]) => path.some(([x, z]) => x === 1031 && z === 769.8))[3];
const wooden = (x, z) => pool.slice(1).reduce((odd, b, i) => {
  const a = pool[i];
  return a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0] ? !odd : odd;
}, false);
assert(wooden(1020, 780) && wooden(1010, 805));
for (const [x, z] of [[1008, 794], [1009, 820], [1017, 841]]) assert(!wooden(x, z));
// The shorelines and the boats at the piers follow the quays.
assert(fallback.children.length > parts.length + 100);
fallback.children.slice(0, parts.length).forEach((lod, i) => {
  const g = lod.children[0].geometry;
  assert.deepEqual(g.attributes.position.array, parts[i].xyz);
  assert.deepEqual(g.attributes.uv.array, parts[i].uv);
  assert.deepEqual(g.attributes.finish.array, parts[i].finish);
  assert.deepEqual(g.index.array, parts[i].index);
  assert.deepEqual(g.boundingSphere, scene.children[i].children[0].geometry.boundingSphere);
});
const wallLength = data.walls.reduce(
  (sum, [, path]) =>
    sum +
    path
      .slice(1)
      .reduce(
        (s, [x, z], i) => s + Math.hypot(path[i][0] - x, path[i][1] - z),
        0,
      ),
  0,
);
assert.ok(wallLength > 4855 && wallLength < 4856);
assert.equal(data.rings.length, 98);
assert(data.decks.some(([id]) => id === 117426287));
assert.equal(data.walls.find(([id]) => id === 117426265)[1].length, 15);
assert.ok(data.decks.length > 130);
const endpoints = data.walls.flatMap(([, path]) => [
  path[0].join(),
  path.at(-1).join(),
]);
assert.equal(
  endpoints.filter((p) => endpoints.indexOf(p) === endpoints.lastIndexOf(p))
    .length,
  8,
);

console.timeEnd("Harbor");
let count = 0,
  total = 0;
scene.traverse((o) => {
  if (!o.isMesh) return;
  count++;
  const g = o.geometry;
  assert.ok(g.attributes.position.array.every(Number.isFinite));
  assert.equal(g.attributes.position.count, g.attributes.uv.count);
  assert.equal(g.attributes.position.count, g.attributes.finish.count);
  total += g.index.count / 3;
});
assert.ok(count > 0 && total > 1000);
console.log(count, total);
for (const pos of [
  [140, 1300, 420],
  [731, 296, 621],
  [980, 45, 812],
  [-1357, 85, 2700],
]) {
  const camera = new T.PerspectiveCamera(45, 1.66, 1, 10000);
  camera.position.set(...pos);
  camera.lookAt(pos[0], 0, pos[2] + 60);
  camera.updateMatrixWorld();
  scene.updateMatrixWorld();
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  let draws = 0,
    triangles = 0;
  for (const lod of scene.children) {
    lod.update(camera);
    const m = lod.children[0];
    if (m.visible && frustum.intersectsObject(m)) {
      draws++;
      triangles += m.geometry.index.count / 3;
    }
  }
  console.log(pos, draws, triangles);
}
const levelAt = (x, z) =>
  new T.Raycaster(
    new T.Vector3(x, 5, z),
    new T.Vector3(0, -1, 0),
  ).intersectObjects(scene.children.map((o) => o.children[0]))[0].point.y;
for (const [x, z] of [
  [2558, 2787],
  [2560, 2798],
  [2503, 2784],
  [2510, 2781],
]) {
  assert(Math.abs(levelAt(x, z) - landingLevel) < 0.001);
}
// The coping beside the slabs is no kerb: nobody sees a loose beam from below.
for (const [x, z] of [[2555.2, 2799], [2564.6, 2799], [2560, 2781]]) {
  const lip = levelAt(x, z) - landingLevel;
  assert(lip >= 0 && lip < 0.03, `${x} ${z} ${lip}`);
}
// The shore between its two parts has no slabs, so nothing hangs over it.
for (const x of [2526, 2536, 2546]) {
  const [a, b] = data.walls.find(([id]) => id === 117426265)[1].slice(8, 10), z = a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) + 1.45;
  assert(levelAt(x, z) < 2.1, `${x} ${levelAt(x, z)}`);
}
assert(levelAt(2489, 2789) < levelAt(2495, 2789));
import { spans, walkingHeight, spanUniforms } from "../island-spans.js";
for (const { x, z, d, u, v, h } of spans) {
  const key = 9327 + Math.floor(x / 1216) + "-" + (4742 + Math.floor(z / 1216));
  const { spanLine, spanLength } = spanUniforms(key);
  const slot = spanLine.value.findIndex((line) => line.z === x && line.w === z);
  assert.equal(spanLength.value[slot], d);
  for (const f of [0.15, 0.37, 0.5, 0.77]) {
    const a = x + d * f * u,
      b = z + d * f * v;
    assert(Math.abs(levelAt(a, b) - walkingHeight(a, b)) < 0.002);
    assert(Math.abs(levelAt(a, b) - (h - 0.42 * Math.abs(2 * f - 1))) < 0.002);
  }
}
assert.deepEqual(spanUniforms("9327-4742").spanLength.value, [0, 0]);
