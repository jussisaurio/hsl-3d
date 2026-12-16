// Pass a local copy of the previous survey-view.js for an alternating
// benchmark. Compare every draw first, including its order within a pass.
const { clipSurvey: original } = await import(process.argv[2]);
import { clipSurvey, surveyBounds } from "../survey-view.js";
import {
  Sphere,
  Box3,
  Vector3,
  Mesh,
  PerspectiveCamera,
  Frustum,
  Matrix4,
} from "three";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const meshes = [];
const multi = process.argv.includes("--multi");

for (const name of readdirSync("public/city").filter((n) =>
  n.endsWith(".bin"),
)) {
  const b = readFileSync("public/city/" + name),
    v = new Float32Array(b.buffer, b.byteOffset, b.length / 4),
    boxes = surveyBounds(v);

  const pair = [original, clipSurvey].map((fn) => {
    const m = new Mesh();
    m.geometry.setDrawRange(0, v.length / 5);
    m.geometry.attributes.position = { count: v.length / 5 };
    if (multi)
      m.geometry.index = { count: v.length / 5, array: new Uint32Array(0) };
    fn(m, boxes, undefined, multi);
    return m;
  });
  const sphere = new Sphere();
  const box = new Box3(),
    pt = new Vector3();
  for (let i = 0; i < boxes.length; i += 3)
    box.expandByPoint(pt.fromArray(boxes, i));
  meshes.push([pair, box.getBoundingSphere(sphere)]);
}

let result;
const extension = {
  multiDrawElementsWEBGL(mode, counts, first, type, starts, offset, length) {
    if (result)
      for (let i = 0; i < length; i++)
        result.push(starts[offset + i] / 4, counts[first + i]);
  },
};
const renderer = {
  extensions: { has: () => multi, get: () => extension },
  getContext() {
    return this;
  },
  info: { update() {} },
  renderBufferDirect(c, s, g) {
    if (result) result.push(g.drawRange.start, g.drawRange.count);
  },
};
for (const distance of [30, 400, 1370]) {
  const tasks = [];
  for (let i = 0; i < 240; i++) {
    const c = new PerspectiveCamera(45, i % 2 ? 1.65 : 390 / 844, 1, 90000),
      y = (i * Math.PI) / 120;
    c.position.set(
      185 + distance * Math.cos(0.55) * Math.sin(y),
      5 + distance * Math.sin(0.55),
      515 + distance * Math.cos(0.55) * Math.cos(y),
    );
    c.lookAt(185, 5, 515);
    c.updateMatrixWorld();
    const f = new Frustum().setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse),
    );
    for (const [pair, s] of meshes)
      if (f.intersectsSphere(s)) tasks.push([pair, c]);
  }
  function run(j) {
    for (const [pair, c] of tasks) {
      const m = pair[j];
      m.onBeforeRender(renderer, null, c);
      if (result)
        result.push(-1, m.geometry.drawRange.start, m.geometry.drawRange.count);
      m.onAfterRender(renderer, null, c);
    }
  }
  result = [];
  run(0);
  const expected = result;
  result = [];
  run(1);
  if (process.argv.includes("--subset")) {
    // Every new submission must be contained in an old range from the
    // same mesh and camera. Never accept a shifted or overlapping run.
    function visits(data) {
      const out = [];
      for (let i = 0; i < data.length;) {
        if (data[i] === -1) {
          out.push([]);
          i++;
        }
        const start = data[i++],
          count = data[i++];
        const ranges = out.at(-1);
        assert(start >= (ranges.at(-1)?.[1] ?? 0) && count >= 0);
        if (count) ranges.push([start, start + count]);
      }
      assert.equal(out.length, tasks.length);
      return out;
    }
    const original = visits(expected),
      current = visits(result);
    let before = 0,
      after = 0;
    for (let i = 0; i < original.length; i++) {
      const prior = original[i];
      for (const [a, b] of prior) before += (b - a) / 3;
      for (const [a, b] of current[i]) {
        assert(prior.some(([x, y]) => x <= a && b <= y));
        after += (b - a) / 3;
      }
    }
    if (tasks[0][1].position.y >= 500) assert.deepEqual(result, expected);
    else assert(after < before);
    console.log("Triangles", before, "→", after);
  } else assert.deepEqual(result, expected);
  result = null;
  const samples = [[], []];
  for (let i = 0; i < 24; i++)
    for (let k = 0; k < 2; k++) {
      const j = (i + k) % 2,
        t = performance.now();
      run(j);
      samples[j].push(performance.now() - t);
    }
  console.log({
    distance,
    meshVisits: tasks.length,
    medianMs: samples.map((s) => {
      s.sort((a, b) => a - b);
      return (s[11] + s[12]) / 2;
    }),
  });
}
