import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import * as T from "three";
import { clipSurvey, surveyBounds } from "../survey-view.js";
import { updateCityDetail, disposeCityDetail } from "../city-detail.js";

const read = (path) => readFile(new URL("../public" + path, import.meta.url));
const root = "/city/detail/";
const pages = JSON.parse(await read(root + "index.json"));
const key = "9327-4742";
const base = JSON.parse(await read("/city/index.json"))[key];
const uniform = { value: true };
const entry = { key, city: [], group: new T.Group() };
const touched = [], sources = [];
for (let i = 0; i < base.parts; i++) {
  const bytes = await read("/city/" + key + "-" + i + ".bin");
  const n = bytes.length / 20;
  touched.push(new Uint8Array(n));
  const geometry = new T.BufferGeometry();
  const ids = Uint32Array.from({length:n}, (_,j) => (j*17) % (n>>1));
  sources.push(ids);
  geometry.setIndex(new T.BufferAttribute(ids.slice(),1));
  geometry.setDrawRange(0,n);
  geometry.setAttribute(
    "position",
    new T.BufferAttribute(new Float32Array((n>>1) * 3), 3),
  );
  const material = new T.ShaderMaterial({ uniforms: { daylight: uniform } });
  const mesh = new T.Mesh(geometry, material);
  clipSurvey(mesh, surveyBounds(geometry.attributes.position.array, 3, ids), undefined, true);
  entry.city.push(mesh);
}
for (const { key: page, ranges } of pages) {
  const bytes = await read(root + page + ".bin");
  const values = new Float32Array(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength / 4,
  );
  assert.ok(
    values.length > 0 &&
      values.length % 15 === 0 &&
      values.every(Number.isFinite),
  );
  for (let i = 0; i < values.length; i += 5) {
    assert.ok(
      values[i] >= 0 &&
        values[i] <= 1216 &&
        values[i + 2] >= 0 &&
        values[i + 2] <= 1216,
    );
    assert.ok(
      values[i + 3] >= 0 &&
        values[i + 3] <= 1 &&
        values[i + 4] >= 0 &&
        values[i + 4] <= 1,
    );
  }
  assert.equal(
    (await read(root + page + ".webp")).toString("ascii", 8, 12),
    "WEBP",
  );
  for (const [part, start, n] of ranges) {
    assert.ok(
      n > 0 &&
        start % 3 === 0 &&
        n % 3 === 0 &&
        start + n <= touched[part].length,
    );
    assert.ok(!touched[part].subarray(start, start + n).some(Boolean));
    touched[part].fill(1, start, start + n);
  }
}
const previousFetch = globalThis.fetch,
  previousBitmap = globalThis.createImageBitmap;
let live = 0;
globalThis.fetch = async (path) => new Response(await read(path));
globalThis.createImageBitmap = async () => {
  live++;
  return { close: () => live-- };
};
// Keep every synthetic vertex in view to isolate replacement from
// frustum rejection. Compare the actual draws with an independent bitmap.
const allVisible = new T.PerspectiveCamera(45, 1, 1, 100);
allVisible.position.z = 20;
allVisible.updateMatrixWorld();
function verifySheet(index, mesh, mask) {
  const g = mesh.geometry;
  const source = sources[index];
  assert.equal(g.index.version, 0);
  assert.deepEqual(g.index.array, source);
  let cursor = 0;
  function draw() {
    const { start, count } = g.drawRange;
    for (let k = start; k < start + count; k++) {
      while (mask[cursor]) cursor++;
      assert.equal(k, cursor, "Reordered, missing or duplicated base triangle");
      assert.equal(g.index.array[k], source[cursor++]);
    }
  }
  const renderer = { renderBufferDirect: draw };
  mesh.onBeforeRender(renderer, null, allVisible);
  draw();
  mesh.onAfterRender(renderer, null, allVisible);
  while (mask[cursor]) cursor++;
  assert.equal(cursor, source.length);
  assert.deepEqual(g.drawRange, {start: 0, count: source.length});
}
try {
  for (const [x, z] of [
    [145, 385],
    [720, 450],
    [405, 482],
  ]) {
    const previous = [...(entry.detailPhotos?.active.keys() ?? [])];
    for (let i = 0; i < 24; i++) {
      updateCityDetail(entry, x, z, 100);
      if (i===0 && previous.length) {
        const { active, wanted }=entry.detailPhotos;
        // A turn must keep the previous sheets until replacements arrive.
        assert.equal(active.size, Math.min(previous.length,wanted.size));
      }
      assert.ok(entry.detailPhotos.active.size<=4);
      await sleep(5);
    }
    const active = entry.detailPhotos.active;
    assert.ok(active.size > 0 && active.size <= 4);
    assert.equal(live, active.size);
    assert.equal(entry.group.children.length, active.size);
    const hidden = touched.map((a) => new Uint8Array(a.length));
    for (const [page, mesh] of active) {
      assert.equal(typeof mesh.userData.refitWalls, "function");
      assert.equal(mesh.material.uniforms.daylight, uniform);
      assert.ok(mesh.layers.isEnabled(1));
      for (const [index, start, count] of page.ranges)
        hidden[index].fill(1, start, start + count);
    }
    for (const [index, mesh] of entry.city.entries())
      verifySheet(index, mesh, hidden[index]);
  }
  // First flyover, low over Kaivokatu. Keep coverage on the station
  // and the nearer roof without increasing the four-page memory limit.
  const camera = new T.PerspectiveCamera(45, 1440 / 940, 1, 90000);
  camera.position.set(121, 82, 515);
  camera.lookAt(150, 4, 340);
  camera.updateMatrixWorld();
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  for (let i = 0; i < 24; i++) {
    updateCityDetail(entry, 150, 340, 194, camera, frustum);
    await sleep(5);
  }
  const visible = [...entry.detailPhotos.active.keys()].map((p) => p.key);
  assert.ok(visible.length <= 4);
  assert.ok(visible.includes("18-149234-75875"), visible.join());
  assert.ok(visible.includes("17-74616-37939"), visible.join());
  assert.ok(visible.includes("17-74617-37939"), visible.join());
  // The oblique flyover streams nearby elevations. Start the ferry
  // check with a fresh cache to isolate its requests from the flyover.
  assert.equal(entry.detailPhotos.requestedWalls, true);
  disposeCityDetail(entry);
  assert.equal(live, 0);
  // Looking from the Route 19 recording across open water. The nearest
  // municipal imagery behind us must not displace the actual waterfront.
  for (const compact of [false, true]) {
    entry.compact = compact;
    camera.aspect = compact ? 390 / 844 : 1400 / 900;
    camera.updateProjectionMatrix();
    camera.position.set(1212, 6.51, 1098);
    camera.rotation.set(-0.088, (-301 * Math.PI) / 180, 0, "YXZ");
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      new T.Matrix4().multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    for (let i = 0; i < 32; i++) {
      updateCityDetail(entry, 1216, 1101, 8.35, camera, frustum);
      await sleep(5);
    }
    const selected = [...entry.detailPhotos.active.keys()].map((p) => p.key);
    console.log("Across the harbour", selected);
    assert.ok(selected.includes("17-74621-37941"), "Market Hall");
    assert.ok(selected.includes("17-74620-37941"), "West quay");
    assert.equal(selected.length, compact ? 2 : 4);
    assert.equal(live, selected.length);
    assert.equal(entry.detailPhotos.requestedWalls, undefined);
    // Look out to sea again.
    camera.rotation.y += Math.PI;
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      new T.Matrix4().multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    updateCityDetail(entry, 1216, 1101, 8.35, camera, frustum);
    assert.ok(
      ![...entry.detailPhotos.wanted].some((p) => p.key === "17-74621-37941"),
    );
    disposeCityDetail(entry);
    assert.equal(live, 0);
  }
  updateCityDetail(entry, 500, 500, 1600);
  assert.equal(live, 0);
  assert.equal(entry.group.children.length, 0);
  for (const [index, mesh] of entry.city.entries())
    verifySheet(index, mesh, new Uint8Array(sources[index].length));
} finally {
  disposeCityDetail(entry);
  globalThis.fetch = previousFetch;
  globalThis.createImageBitmap = previousBitmap;
}
console.log(
  "Verified",
  pages.length,
  "municipal detail pages, geometry replacement, original mesh restoration and disposal",
);
