import fs from "node:fs";
import assert from "node:assert/strict";
import { createCanvas } from "@napi-rs/canvas";
import { Scene } from "three";
import { installStops, updateStops } from "./stops.js";
import { boardUniforms, updateGuides } from "./boards.js";
import { loadTerrain } from "./terrain.js";
const stops = JSON.parse(fs.readFileSync("public/stops.json"));
const codes = new Set();
for (const [x, z, a, f, code, name, routes, sx, sz] of stops) {
  assert.ok([x, z, a].every(Number.isFinite));
  assert.ok(!codes.has(code) && name && routes);
  codes.add(code);
  if (f & 2) assert.ok(Math.hypot(sx - x, sz - z) < 12);
}
global.document = { createElement: () => createCanvas(1024, 1024) };
global.fetch = async (p) => new Response(fs.readFileSync("public" + p));
await loadTerrain();
// Moving away before the upload turn must leave no blank guide texture.
const row = stops.find((s) => s[3] & 2);
const [, , , , , , , sx, sz] = row;
updateGuides([row], sx, sz, 50);
assert.equal(boardUniforms.guideSheet.value, null);
updateGuides([], sx, sz, 1500);
await new Promise(setImmediate);
assert.equal(boardUniforms.guideSheet.value, null);
updateGuides([row], sx, sz, 50);
assert.equal(boardUniforms.guideSlots.value.x, -1);
await new Promise(setImmediate);
assert.equal(boardUniforms.guideSlots.value.x, 0);
assert.equal(boardUniforms.guideSheet.value.image.width, 1024);
const scene = new Scene();
installStops(scene);
await new Promise(setImmediate);
const group = scene.children[0];
for (const [x, z] of [
  [126, 439],
  [440, 620],
  [10000, 500],
  [-9421, 520],
  [-40000, -40000],
]) {
  updateStops(x, z, 80);
  assert.equal(group.children.length, 5);
  for (const mesh of group.children) {
    assert.ok(mesh.count <= mesh.instanceMatrix.count);
    assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
    assert.equal(mesh.visible, mesh.count > 0);
    if (mesh.count) {
      for (const attr of [
        mesh.instanceMatrix,
        mesh.instanceColor,
        mesh.geometry.attributes.kind,
      ]) {
        assert.deepEqual(attr.updateRanges, [
          { start: 0, count: mesh.count * attr.itemSize },
        ]);
      }
    }
  }
  if (x === 126) assert.ok(group.children.every((mesh) => mesh.count > 0));
}
updateStops(0, 0, 1500);
assert.ok(!group.visible);
console.log(
  "Verified",
  stops.length,
  "unique stop references and near-field batches",
);
