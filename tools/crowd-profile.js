import "./in-turn.js";
import { updateCrowd } from "../tools/crowd-fixture.js";
import { walkers } from "../street-population.js";
import { stationTile } from "../domain/grid.js";
// Rotate over the forecourt with a counter-rotating mirror. Compare the same camera with
// and without access to the four screen edges, keeping the exact sphere test.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import * as T from "three";
import { footways } from "../footways.js";
import { heightAt, loadTerrain } from "../terrain.js";
import { installCrowd, forwardCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";

// The first people come by the clock otherwise, a little different in every run.
globalThis.__HSL_CROWD_AT_ONCE__ = true;
const fetch = globalThis.fetch;
try {
  globalThis.fetch = async () =>
    new Response(await readFile("public/terrain.bin"));
  await loadTerrain();
} finally {
  globalThis.fetch = fetch;
}
assert(heightAt(141, 405) > 1);
const scene = new T.Scene();
installCrowd(scene)(person(true), person());
walkers(
  { x: 0, y: 0, concourse: [], key: stationTile },
  footways(null, stationTile),
);
const camera = new T.PerspectiveCamera(45, 1.6, 0.1, 1500);
const mirror = new T.Frustum(),
  front = new T.Frustum();
const matrix = new T.Matrix4(),
  eye = new T.Vector3(111, 6, 408);
let tests = 0;
const exact = (view) => ({
  planes: direct ? undefined : view.planes,
  intersectsSphere(s) {
    tests++;
    return view.intersectsSphere(s);
  },
});
const direct = process.argv.includes("--exact");
const mainView = exact(front);
const pane = exact(mirror);
function orient(view, angle, pitch) {
  camera.position.copy(eye);
  camera.rotation.set(pitch, angle, 0, "YXZ");
  camera.updateMatrixWorld();
  view.setFromProjectionMatrix(
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
  );
}
function sweep(start, digest) {
  let total = 0;
  for (let i = 0; i < 480; i++) {
    const angle = (Math.PI * i) / 240;
    orient(front, angle, -0.25 + 0.35 * Math.sin(angle));
    if (i % 4 === 0) orient(mirror, -angle, -0.05);
    const actors = updateCrowd(
      141,
      405,
      30,
      (start + i) / 60,
      eye,
      1,
      mainView,
      i % 4 === 0 ? pane : null,
    );
    total += actors.length;
    if (digest) record(digest);
    forwardCrowd();
    if (digest) record(digest);
  }
  return total;
}
function record(digest) {
  for (const mesh of scene.children) {
    digest.update(String(mesh.count) + "/");
    // Expand into the original attribute order so the digest compares
    // both render layouts, including mirror-only poses and shadows.
    const a = mesh.geometry.attributes;
    const matrices = new Float32Array(mesh.count * 16);
    for (let i = 0; i < mesh.count; i++) {
      const c = a.axisScale.getX(i),
        s = a.axisScale.getY(i);
      matrices.set(
        [
          c,
          0,
          -s,
          0,
          0,
          a.axisScale.getZ(i),
          0,
          0,
          s,
          0,
          c,
          0,
          a.origin.getX(i),
          a.origin.getY(i),
          a.origin.getZ(i),
          1,
        ],
        i * 16,
      );
    }
    digest.update(matrices);
    for (const attr of a.gait
      ? [a.coatTint, a.gait, a.grade, a.legs, a.shoes, a.grip]
      : [a.legs, a.pavement]) {
      const values = new Float32Array(mesh.count * attr.itemSize);
      for (let i = 0; i < mesh.count; i++)
        for (let j = 0; j < attr.itemSize; j++)
          values[i * attr.itemSize + j] = attr.getComponent(i, j);
      digest.update(values);
    }
  }
}
const digest = createHash("sha256");
const total = sweep(0, digest);
const sample = { total, hash: digest.digest("hex"), tests };
if (process.argv.includes("--check") && !direct) {
  const full = JSON.parse(
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.url), "--check", "--exact"],
      { encoding: "utf8" },
    ),
  );
  assert(total > 60000 && tests > 0);
  assert.equal(total, full.total);
  assert.equal(sample.hash, full.hash);
  assert(tests < full.tests * 0.29, "Insufficient early pedestrian rejection");
  console.log("Exact sphere checks", full.tests, "→", tests);
}
console.log(JSON.stringify(sample));
if (!process.argv.includes("--check")) {
  const times = [];
  for (let i = 1; i <= 14; i++) {
    const start = performance.now();
    sweep(i * 480);
    if (i > 3) times.push(performance.now() - start);
  }
  console.log(
    "Median 480 frames",
    times.sort((a, b) => a - b)[5].toFixed(2),
    "ms",
  );
}
