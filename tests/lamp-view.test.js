import assert from "node:assert/strict";
import test from "node:test";
import { initialBytes } from "../gpu/stream-prefix.js";
import { Frustum, Matrix4, MeshBasicMaterial, PerspectiveCamera } from "three";
import { classic, lampBatch, lampView, polesShow, lanes } from "../presentation/lamp-view.js";
import { lampSheet, lampSteps } from "../presentation/street-kit-models.js";

const lens = (x, y, z, at) => {
  const camera = new PerspectiveCamera(45, 1.6, 1, 6000);
  camera.position.set(x, y, z);
  camera.lookAt(...at);
  camera.updateMatrixWorld();
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  return { eye: camera.position, frustum, focal: 0.5 * 1100 * camera.projectionMatrix.elements[5], camera };
};
const batches = (capacity = 6000) => Array.from({ length: 2 * lampSteps }, () => lampBatch(new MeshBasicMaterial(), capacity));
const standing = (list) => Float32Array.from(list.flatMap(([x, z, height = 1]) => [x, 0, z, 1, 0, height]));
const counts = (all) => all.map(({ mesh }) => mesh.geometry.instanceCount);

test("a lamp gets the step that suits its size, and one behind the eye gets none", () => {
  const all = batches(), place = lampView(), lamps = standing([[0, -20], [0, -20, classic], [0, -100], [0, -400], [0, 40], [400, -40]]);
  place(lamps, 6, all, lens(0, 2, 0, [0, 2, -10]), true);
  assert.deepEqual(counts(all), [1, 1, 1, 0, 1, 0]);
  assert.deepEqual(all.map(({ mesh }) => mesh.visible), [true, true, true, false, true, false]);
  assert.deepEqual([...all[1].transforms.array.slice(0, lanes)], [0, 0, -20, 1, 0, Math.fround(classic)]);
});

test("no lamp with a corner in the picture is left out, also in the wider picture of a moving map", () => {
  const all = batches(), place = lampView(), random = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const lamps = standing(Array.from({ length: 3000 }, () => [1300 * (random() - 0.5), 1300 * (random() - 0.5)]));
  for (let k = 0; k < 40; k++) {
    const view = lens(300 * (random() - 0.5), 2 + 200 * random() ** 3, 300 * (random() - 0.5), [300 * (random() - 0.5), 0, 300 * (random() - 0.5)]);
    place(lamps, 3000, all, view, k === 0);
    const drawn = new Set(all.flatMap(({ mesh, transforms }) => Array.from({ length: mesh.geometry.instanceCount }, (_, i) => transforms.array.slice(i * lanes, i * lanes + 3).join())));
    // The night picture of a moving map has 34 pixels more on each side of 1,100.
    const clip = new Matrix4().multiplyMatrices(view.camera.projectionMatrix, view.camera.matrixWorldInverse).elements, edge = 1 + 68 / 1100;
    for (let i = 0; i < lamps.length; i += lanes) for (const [dx, y] of [[0, 0], [0, 7], [1.3, 7], [-1.3, 7]]) {
      const [x, z] = [lamps[i] + dx, lamps[i + 2]], at = (r) => clip[r] * x + clip[r + 4] * y + clip[r + 8] * z + clip[r + 12], w = at(3);
      if (w > 1 && Math.abs(at(0)) < edge * w && Math.abs(at(1)) < edge * w) assert(drawn.has(lamps.slice(i, i + 3).join()), `lamp ${i / lanes} in view ${k}`);
    }
  }
});

test("nothing is written while the view rests, and a small move keeps the step", () => {
  const all = batches(), place = lampView(), focal = lens(0, 2, 0, [0, 2, -10]).focal, edge = 0.036 * focal;
  const lamps = standing([[0, -edge + 1]]);
  place(lamps, 1, all, lens(0, 2, 0, [0, 2, -10]), true);
  const { version } = all[0].transforms;
  assert.equal(initialBytes(all[0].transforms.array), lanes * 4);
  place(lamps, 1, all, lens(0, 2, 0, [0, 2, -10]), false);
  assert.equal(all[0].transforms.version, version);
  place(lamps, 1, all, lens(0, 2, 3, [0, 2, -10]), false);
  assert.deepEqual(counts(all), [1, 0, 0, 0, 0, 0]);
  assert.equal(all[0].transforms.version, version);
  assert.deepEqual(all[0].transforms.updateRanges, [{ start: 0, count: lanes }]);
  lamps[4] = 0.75;
  place(lamps, 1, all, lens(0, 2, 0, [0, 2, -10]), true);
  assert.equal(all[0].transforms.version, version + 1);
  assert.equal(all[0].transforms.array[4], 0.75);
  place(lamps, 1, all, lens(0, 2, 8, [0, 2, -10]), false);
  assert.deepEqual(counts(all), [0, 0, 1, 0, 0, 0]);
});

test("a full batch hands its lamps to the plainer one", () => {
  const all = batches(2), place = lampView();
  place(standing([[0, -20], [1, -20], [2, -20], [3, -20], [4, -20]]), 5, all, lens(0, 2, 0, [0, 2, -10]), true);
  assert.deepEqual(counts(all), [2, 0, 2, 0, 1, 0]);
});

test("each step of a lamp is plainer, as high and reaches as far as the finest", () => {
  const { position, index, ranges } = lampSheet();
  const box = ([start, count]) => {
    const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
    for (const i of index.subarray(start, start + count)) for (let k = 0; k < 3; k++) { low[k] = Math.min(low[k], position[3 * i + k]); high[k] = Math.max(high[k], position[3 * i + k]); }
    return [low[0], low[1], high[0], high[1]];
  };
  for (const family of [0, 1]) for (let step = 1; step < lampSteps; step++) {
    const fine = box(ranges[family]), plain = box(ranges[2 * step + family]);
    assert(ranges[2 * step + family][1] < 0.5 * ranges[2 * step - 2 + family][1]);
    plain.forEach((v, k) => assert(Math.abs(v - fine[k]) < 0.17, `family ${family}, step ${step}: ${plain} and ${fine}`));
  }
});

test("a phone leaves the poles out where they are a seventh of a pixel wide", () => {
  assert.equal(polesShow(500, 757, true), true);
  assert.equal(polesShow(720, 757, true), false);
  assert.equal(polesShow(5000, 757, false), true);
});
