import fs from "node:fs";
import assert from "node:assert/strict";
import { createCanvas } from "@napi-rs/canvas";
import { Scene } from "three";
import { installStops, updateStops } from "./stops.js";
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
