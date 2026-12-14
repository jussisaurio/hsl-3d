import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { buildHarbor } from "./harbor.js";
import { loadTerrain } from "./terrain.js";
const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(await readFile("public" + p));
await loadTerrain();
globalThis.fetch = original;
const data = JSON.parse(await readFile("public/harbor.json"));
const scene = new T.Scene();
console.time("Harbor");
const build = buildHarbor(scene, data);
while (!build.next().done) {}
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
  total += g.attributes.position.count / 3;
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
      triangles += m.geometry.attributes.position.count / 3;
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
  assert(Math.abs(levelAt(x, z) - 2.13) < 0.001);
}
assert(levelAt(2489, 2789) < levelAt(2495, 2789));
import { spans, walkingHeight, spanWater } from "./island-spans.js";
for (const { x, z, d, u, v, h } of spans) {
  const key = 9327 + Math.floor(x / 1216) + "-" + (4742 + Math.floor(z / 1216));
  assert(spanWater(key).includes(String(x)));
  for (const f of [0.15, 0.37, 0.5, 0.77]) {
    const a = x + d * f * u,
      b = z + d * f * v;
    assert(Math.abs(levelAt(a, b) - walkingHeight(a, b)) < 0.002);
    assert(Math.abs(levelAt(a, b) - (h - 0.42 * Math.abs(2 * f - 1))) < 0.002);
  }
}
assert.equal(spanWater("9327-4742"), "");
