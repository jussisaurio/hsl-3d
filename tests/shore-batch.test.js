import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { loadTerrain, heightAt } from "../terrain.js";
import { harborMeshes } from "../harbor-meshes.js";
import { shoreMeshes } from "../shore-meshes.js";
import { deckMeshes } from "../deck-meshes.js";
import { joinParts, record } from "../shore-batch.js";
import { mountHarbor } from "../harbor.js";
const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(await readFile("public" + p));
await loadTerrain();
globalThis.fetch = original;
const read = async (name) => JSON.parse(await readFile("public/" + name));
const sets = [];
for (const [name, make] of [["decks", deckMeshes], ["harbor", harborMeshes], ["shore", shoreMeshes]])
  sets.push([...make(await read(name + ".json"), heightAt)].filter((part) => part?.index.length));

// The corners of some triangles, as text that can be sorted and compared.
const corners = ({ xyz, uv, finish }, index, start, count) => {
  const out = [];
  for (let i = start; i < start + count; i++) { const v = index[i]; out.push([xyz[3 * v], xyz[3 * v + 1], xyz[3 * v + 2], uv[2 * v], uv[2 * v + 1], finish[v]].join()); }
  // The wide ones come first, so compare them in an order of their own.
  return Array.from({ length: count / 3 }, (_, i) => out.slice(3 * i, 3 * i + 3).join()).sort().join(";");
};

test("no part is lost or changed, and few meshes hold them all", () => {
  let meshes = 0;
  for (const parts of sets) {
    const batches = joinParts(parts), have = new Set();
    meshes += batches.length;
    for (const batch of batches) {
      assert(batch.finish.length <= 65535);
      for (let k = 0; k < batch.ranges.length; k += record) {
        const [near, n, far, f] = batch.ranges.subarray(k + 6, k + 10);
        have.add(corners(batch, batch.index, near, n) + "|" + corners(batch, batch.index, far, f));
      }
    }
    assert.equal(have.size, parts.length);
    for (const part of parts) assert(have.has(corners(part, part.index, 0, part.index.length) + "|" + corners(part, part.far ?? [], 0, part.far?.length ?? 0)));
  }
  assert(meshes < 20, `${meshes} meshes`);
});

// A walk through the harbour, checked against the levels of detail of Three.
test("every part changes and ends where a level of detail of its own would", () => {
  const camera = new T.PerspectiveCamera(45, 1.6, 1, 10000), frustum = new T.Frustum(), renderer = { info: { update() {} }, domElement: { width: 1e9, height: 1e9 } };
  let compared = 0, hidden = 0, light = 0, unsent = 0;
  for (const parts of sets) {
    const scene = new T.Scene(), lods = new Map();
    for (const batch of joinParts(parts)) mountHarbor(scene, batch);
    // Here whole parts count. Their clusters have a test of their own.
    for (const { children: [mesh] } of scene.children) mesh.clusters.boxes = mesh.clusters.boxes.map((_, i) => i % 6 < 3 ? -1e6 : 1e6);
    for (const { bounds: [x, y, z, r], index, far, reach, detail } of parts) {
      const lod = new T.LOD();
      lod.position.set(x, y, z);
      lod.updateMatrixWorld(true);
      lod.addLevel(Object.assign(new T.Group(), { count: index.length }), 0);
      const end = r + (reach ?? (detail ? 320 : 1700));
      if (far?.length && r * 0.7 + 260 < end) lod.addLevel(Object.assign(new T.Group(), { count: far.length }), r * 0.7 + 260, 0.08);
      lod.addLevel(Object.assign(new T.Group(), { count: 0 }), end, 0.08);
      // Three starts with every level in sight, which counts as coming back.
      for (const { object } of lod.levels.slice(1)) object.visible = false;
      lods.set(lod, new T.Sphere(new T.Vector3(x, y, z), r));
    }
    for (let step = 0; step < 240; step++) {
      const t = step / 20;
      camera.position.set(900 + 2600 * Math.sin(t * 0.7), 20 + 500 * (1 + Math.sin(t * 1.9)), 900 + 2400 * Math.cos(t));
      camera.lookAt(1000, 0, 800);
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      let want = 0, got = 0;
      for (const [lod, ball] of lods) {
        lod.update(camera);
        const { count } = lod.levels.find(({ object }) => object.visible).object;
        if (frustum.intersectsSphere(ball)) want += count; else hidden++;
        if (count && lod.levels[1].object.visible) light++;
      }
      renderer.getContext = () => ({});
      renderer.extensions = new Map([["WEBGL_multi_draw", { multiDrawElementsWEBGL(_, counts, from, type, starts, first, n) { for (let i = 0; i < n; i++) got += counts[from + i]; } }]]);
      for (const lod of scene.children) {
        // As Three does it: the choice first, then what is still to be drawn.
        lod.update(camera);
        const [mesh] = lod.children;
        if (!mesh.visible) { unsent++; continue; }
        mesh.onBeforeRender(renderer, scene, camera);
        got += mesh.geometry.drawRange.count;
        mesh.onAfterRender(renderer);
      }
      assert.equal(got, want, `step ${step}`);
      compared++;
      // The sun stands far off, and its shadows still follow the viewer.
      if (step % 40) continue;
      const sun = new T.OrthographicCamera(-4000, 4000, 4000, -4000, 0, 9000);
      sun.layers.set(1);
      sun.position.set(3000, 4000, 2000);
      sun.lookAt(500, 0, 500);
      sun.updateMatrixWorld();
      frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse));
      want = got = 0;
      for (const [lod, ball] of lods) if (frustum.intersectsSphere(ball)) want += lod.levels.find(({ object }) => object.visible).object.count;
      for (const { children: [mesh] } of scene.children) {
        if (!mesh.visible) continue;
        mesh.onBeforeRender(renderer, scene, sun);
        got += mesh.geometry.drawRange.count;
        mesh.onAfterRender(renderer);
      }
      assert.equal(got, want, `shadows at step ${step}`);
    }
  }
  assert(unsent > 1000, `${unsent} meshes left out`);
  assert(compared === 720 && hidden > 1000 && light > 100, [compared, hidden, light].join());
});

test("of a part along the shore only the clusters in the view are drawn, and nothing in the view is missing", () => {
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(45, 402 / 714, 1, 10000), frustum = new T.Frustum(), corner = new T.Vector3();
  for (const parts of sets) for (const batch of joinParts(parts)) mountHarbor(scene, batch);
  let whole = 0, less = 0;
  const drawn = (mesh) => {
    const ranges = [], bytes = mesh.geometry.index.array.BYTES_PER_ELEMENT;
    const multi = { multiDrawElementsWEBGL(_, counts, from, type, starts, first, n) { for (let i = 0; i < n; i++) ranges.push([starts[first + i] / bytes, counts[from + i]]); } };
    const renderer = { info: { update() {} }, domElement: { width: 1e9, height: 1e9 }, getContext: () => ({}), extensions: new Map([["WEBGL_multi_draw", multi]]) };
    mesh.onBeforeRender(renderer, scene, camera);
    ranges.push([mesh.geometry.drawRange.start, mesh.geometry.drawRange.count]);
    mesh.onAfterRender(renderer);
    return ranges.flatMap(([start, count]) => Array.from({ length: count / 3 }, (_, i) => start + 3 * i));
  };
  for (let step = 0; step < 40; step++) {
    camera.position.set(900 + 1600 * Math.sin(step), 5 + step, 900 + 1400 * Math.cos(step));
    camera.rotation.set(-.1, 2 * step, 0, "YXZ");
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const lod of scene.children) {
      lod.update(camera);
      const [mesh] = lod.children;
      if (!mesh.visible) continue;
      const { boxes } = mesh.clusters, some = drawn(mesh), have = new Set(some);
      assert.equal(have.size, some.length, "nothing twice");
      mesh.clusters.boxes = boxes.map((_, i) => i % 6 < 3 ? -1e6 : 1e6);
      const all = drawn(mesh);
      mesh.clusters.boxes = boxes;
      whole += all.length;
      less += some.length;
      const { index, attributes: { position } } = mesh.geometry;
      for (const i of all) if (!have.has(i)) for (let k = 0; k < 3; k++) assert(!frustum.containsPoint(corner.fromBufferAttribute(position, index.getX(i + k))));
    }
  }
  assert(less < whole * 0.8, `${less} of ${whole}`);
  console.log("Triangles along the water", whole, "in whole parts,", less, "in clusters");
});

test("what is thinner than half a pixel stays out from afar, but not for the sun", () => {
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(45, 1.6, 1, 10000), sun = new T.OrthographicCamera(-5000, 5000, 5000, -5000, 0, 20000);
  for (const batch of joinParts(sets[2])) mountHarbor(scene, batch);
  camera.position.set(1000, 900, 2200);
  camera.lookAt(1000, 0, 800);
  camera.updateMatrixWorld();
  sun.position.set(0, 9000, 0);
  sun.lookAt(0, 0, 0);
  sun.updateMatrixWorld();
  const drawn = (height, lens) => {
    let sum = 0;
    const multi = { multiDrawElementsWEBGL(_, counts, from, type, starts, first, n) { for (let i = 0; i < n; i++) sum += counts[from + i]; } };
    const renderer = { info: { update() {} }, domElement: { width: height, height }, getContext: () => ({}), extensions: new Map([["WEBGL_multi_draw", multi]]) };
    for (const lod of scene.children) {
      lod.update(camera);
      const [mesh] = lod.children;
      if (!mesh.visible) continue;
      mesh.onBeforeRender(renderer, scene, lens);
      sum += mesh.geometry.drawRange.count;
      mesh.onAfterRender(renderer);
    }
    return sum / 3;
  };
  const all = drawn(1e9, camera), phone = drawn(628, camera);
  console.log("Shore from 900 m", all, "at the height of a phone", phone);
  assert(phone > 0 && phone < .9 * all);
  assert.equal(drawn(628, sun), drawn(1e9, sun));
});
