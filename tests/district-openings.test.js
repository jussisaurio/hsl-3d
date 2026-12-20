import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { updateWindows } from "../rooms.js";
const pages = JSON.parse(read("district-openings.json"));
const native = JSON.parse(read("public/city/walls/index.json"));
function floats(file) {
  const b = read("public/city/" + file + ".bin");
  return new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
}
let total = 0;
for (const [page, count] of Object.entries(pages)) {
  assert(!(page in native));
  const windows = floats("openings/" + page),
    mesh = floats("detail/" + page);
  assert.equal(windows.length, count * 8);
  for (let i = 0; i < windows.length; i += 8) {
    const [tri, x, y, z, nx, nz, w, h] = windows.subarray(i, i + 8),
      p = (tri < 0 ? (~tri >>> 2) : tri) * 15;
    assert(Number.isInteger(tri) && Number.isFinite(y));
    assert(Math.abs(Math.hypot(nx, nz) - 1) < 1e-5);
    assert(Math.abs((x - mesh[p]) * nx + (z - mesh[p + 2]) * nz) < 0.04, page);
    const transom = tri === 486 && page === "9327-4743-17-74617-37945";
    const maxWidth = tri < 0 ? 4.75 : transom ? 47 / 16 : 2.875;
    assert(w >= 9 / 16 && w <= maxWidth && h >= 1 && h <= (tri < 0 ? 4.25 : 3.75));
  }
  total += count;
}
assert(total >= 68000);
// The station survey stores each three-light bay as a single opening.
// A pier shadow used to replace most of the middle row with narrow strips.
const station = floats("openings/18-149234-75875");
const wings = new Map([
  [21, 20],
  [258, 52],
  [279, 14],
  [656, 18],
]);
for (const [patch, count] of wings) {
  const bays = [];
  for (let i = 0; i < station.length; i += 8) {
    if (station[i] !== patch) continue;
    assert.equal(station[i + 6], 34 / 16);
    bays.push(station[i + 7]);
  }
  assert.equal(bays.length, count);
  if (patch === 258) {
    assert.equal(bays.filter((h) => h === 19 / 16).length, 2);
    assert.equal(bays.filter((h) => h === 52 / 16).length, 2);
  }
}

// Arkadiankatu has a complete low row of twelve paired with those above.
const street = floats("openings/9326-4742-15-18652-9484");
const row = (height) => {
  const z = [];
  for (let i = 0; i < street.length; i += 8)
    if (street[i] === 4622 && Math.round(street[i + 2]) === height)
      z.push(street[i + 3]);
  return z.sort((a, b) => a - b);
};
const bottom = row(12),
  above = row(16);
assert.equal(bottom.length, 12);
assert.equal(above.length, 12);
assert(bottom.every((z, i) => Math.abs(z - above[i]) < 0.2));
const mesh = new T.Mesh(new T.BufferGeometry(), new T.ShaderMaterial());
mesh.name = Object.keys(pages).sort((a, b) => pages[b] - pages[a])[0];
const records = floats("openings/" + mesh.name);
const eye = { x: records[1], z: records[3] };
const prev = global.fetch;
global.fetch = async (url) => new Response(read("public" + url));
updateWindows(mesh, 19, eye);
await new Promise(setImmediate);
global.fetch = prev;
const panes = mesh.userData.windowJob.panes;
assert(panes.count > 0 && panes.count < records.length / 8);
function verify() {
  let count = 0;
  for (let i = 0; i < records.length; i += 8) {
    if (Math.hypot(records[i + 1] - eye.x, records[i + 3] - eye.z) > 145)
      continue;
    const m = new T.Matrix4();
    panes.getMatrixAt(count++, m);
    assert.deepEqual(
      m.elements.slice(12, 15),
      Array.from(records.subarray(i + 1, i + 4)),
    );
  }
  assert.equal(panes.count, count);
  assert.equal(panes.visible, count > 0);
}
verify();
panes.computeBoundingSphere();
eye.x += 500;
updateWindows(mesh, 50, eye);
assert.equal(panes.boundingSphere, null);
verify();
eye.x -= 500;
updateWindows(mesh, 50, eye);
verify();
updateWindows(mesh, 140, eye);
assert.equal(mesh.children.length, 0);
assert(!mesh.userData.windowJob);
console.log(total, "district openings aligned, streamed and evicted");

// Survey span and positions are measured in the rectified photograph.
import { balconyPage, balconies } from "../balconies.js";
const ledges = balconies({ value: null });
const wall = floats("detail/" + balconyPage);
const origin = new T.Vector3().fromArray(wall, 768 * 5);
const n = new T.Vector3(0.81942387, 0, -0.57318803);
for (let i = 768; i < 774; i++) {
  const p = new T.Vector3().fromArray(wall, i * 5);
  assert(Math.abs(n.dot(p.sub(origin))) < 0.005);
}
let floors = 0;
for (let i = 0; i < ledges.count; i++) {
  const m = new T.Matrix4();
  ledges.getMatrixAt(i, m);
  const p = new T.Vector3().setFromMatrixPosition(m);
  const depth = p.sub(origin).dot(n);
  assert(depth > -0.02 && depth < 1.9);
  const size = new T.Vector3().setFromMatrixScale(m);
  if (size.z > 1.62 && size.z < 1.64 && size.x > 3) floors++;
}
assert.equal(floors, 20);
assert(ledges.layers.isEnabled(1));

// Inspect the station batch through its real stream and eviction path.
import { heightAt, loadTerrain } from "../terrain.js";
import { doorwayDetails } from "../doorway.js";
import { setTimeout as wait } from "node:timers/promises";
const originalBitmap = globalThis.createImageBitmap;
let openPrints = 0;
globalThis.createImageBitmap = async () => {
  openPrints++;
  return { close() { openPrints--; } };
};
global.fetch = async (url) => new Response(read("public" + url));
try {
  await loadTerrain();
  const wall = new T.Mesh(
    new T.BufferGeometry(),
    new T.ShaderMaterial({
      uniforms: { grain: { value: null } },
    }),
  );
  wall.name = "18-149234-75875";
  updateWindows(wall, 12);
  for (let i = 0; i < 50 && !wall.userData.windowJob.doors; i++) await wait(2);
  const doors = wall.getObjectByName("Street doors");
  assert.equal(doors.count, 441);
  let handles = 0,
    thresholds = 0;
  const m = new T.Matrix4(),
    pos = new T.Vector3(),
    size = new T.Vector3();
  for (let i = 0; i < doors.count; i++) {
    doors.getMatrixAt(i, m);
    assert(m.determinant() > 0);
    pos.setFromMatrixPosition(m);
    size.setFromMatrixScale(m);
    if (Math.abs(size.x - 2.2) < 0.001) {
      const step = pos.y + size.y / 2 - heightAt(pos.x, pos.z);
      assert(step > 0 && step < 0.1);
      thresholds++;
    }
    if (Math.abs(size.y - 0.68) < 0.001) {
      const reach = pos.y - heightAt(pos.x, pos.z);
      assert(reach > 1 && reach < 1.4);
      handles++;
    }
  }
  assert.equal(thresholds, 4);
  assert.equal(handles, 8);
  let disposed = 0;
  for (const item of [doors, doors.geometry, doors.material])
    item.addEventListener("dispose", () => disposed++);
  updateWindows(wall, 140);
  assert.equal(disposed, 3);
  assert.equal(wall.children.length, 0);
  updateWindows(wall, 15);
  updateWindows(wall, 140);
  await wait(10);
  assert.equal(wall.children.length, 0);
  // These pages carry a surveyed door each without bespoke frontage metadata.
  for (const page of ["9327-4743-17-74616-37944", "9327-4743-17-74617-37945"]) {
    wall.name = page;
    updateWindows(wall, 12);
    for (let i = 0; i < 50 && !wall.userData.windowJob.doors; i++) await wait(2);
    assert.equal(wall.getObjectByName("Street doors")?.count, 8, page);
    updateWindows(wall, 140);
    assert.equal(wall.children.length, 0);
  }
  for (const [name, count] of [
    ["17-74617-37943", 8],
    ["17-74619-37942", 27],
    ["17-74620-37941", 24],
  ]) {
    const detail = doorwayDetails(name, floats("openings/" + name), {
      value: null,
    });
    assert.equal(detail.count, count);
  }
  assert.equal(openPrints, 0);
} finally {
  if (originalBitmap) globalThis.createImageBitmap = originalBitmap;
  else delete globalThis.createImageBitmap;
  global.fetch = prev;
}
