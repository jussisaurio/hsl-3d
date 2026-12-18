import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { createHash } from "node:crypto";
import * as T from "three";
import { doorwayDetails } from "../doorway.js";
import { loadTerrain, heightAt } from "../terrain.js";
import { printLayout } from "../retail-print.js";

const review = JSON.parse(read("tools/corridors/pane-review.json"));
const manifest = JSON.parse(read("public/city/walls/blocks.json"));
const sha = (data) => createHash("sha256").update(data).digest("hex");
function verifyRegistration(page, groups, photos) {
  const registered = groups.filter((g) => g.key.includes("-corridor-"));
  assert.deepEqual(
    registered,
    photos.map((p) => p.group),
    page + " image registration",
  );
  for (const { group, sha: digest } of photos)
    assert.equal(
      sha(read("public/city/walls/" + group.key + ".webp")),
      digest,
      group.key + " changed image",
    );
}
function checkDoor(row, parts) {
  const [, x, y, z, nx, nz, w, h] = row;
  const bottom = y - h / 2;
  for (const u of [-w / 2, 0, w / 2]) {
    const clearance = bottom - heightAt(x + u * nz, z - u * nx);
    assert(Math.abs(clearance) < 0.1, "door offset from grade " + clearance);
  }
  // Recover the kick plate and pull in local wall coordinates. A correct
  // ground height alone would let hardware appear on the next bay over.
  const foot = Math.max(bottom, heightAt(x, z) + 0.015);
  function count(u, v, d) {
    return parts.filter((m) => {
      const dx = m[12] - x,
        dz = m[14] - z;
      return (
        Math.abs(dx * nz - dz * nx - u) < 0.005 &&
        Math.abs(m[13] - v) < 0.005 &&
        Math.abs(dx * nx + dz * nz - d) < 0.005
      );
    }).length;
  }
  assert.equal(count(0, foot + 0.112, 0.098), 1, "door kick plate position");
  assert.equal(
    count(w / 2 - 0.133, foot + 1.1, 0.197),
    1,
    "door pull position",
  );
}
const backup = global.fetch;
try {
  global.fetch = async (path) => new Response(read("public" + path));
  await loadTerrain();
} finally {
  global.fetch = backup;
}
function clearance(matrix) {
  const point = new T.Vector3();
  let min = Infinity;
  for (const x of [-0.5, 0.5])
    for (const y of [-0.5, 0.5])
      for (const z of [-0.5, 0.5]) {
        point.set(x, y, z).applyMatrix4(matrix);
        const gap = point.y - heightAt(point.x, point.z);
        assert(gap > 2.3, "awning clearance " + gap);
        min = Math.min(min, gap);
      }
  return min;
}
const tally = [0, 0, 0, 0, 0];
let minimum = Infinity,
  awnings = 0,
  parts = 0;
for (const [page, p] of Object.entries(review)) {
  verifyRegistration(page, manifest[page], p.photos);
  assert.throws(
    () => verifyRegistration(page, [], p.photos),
    /image registration/,
  );
  const wrongDigest = structuredClone(p.photos);
  wrongDigest[0].sha = "0".repeat(64);
  assert.throws(
    () => verifyRegistration(page, manifest[page], wrongDigest),
    /changed image/,
  );
  const copies = structuredClone(manifest[page]);
  copies.find((group) => group.key.includes("-corridor-")).spans[0][4] += 0.02;
  assert.throws(
    () => verifyRegistration(page, copies, p.photos),
    /image registration/,
  );
  assert.equal(sha(read("public/city/detail/" + page + ".bin")), p.geometry);
  const data = new Float32Array(
    Uint8Array.from(read("public/city/openings/" + page + ".bin")).buffer,
  );
  const tiles = printLayout(data);
  const doors = [];
  const imageSpans = new Set(
    p.photos.flatMap(({ group }) => group.spans.map((s) => s[0] / 3)),
  );
  for (let i = p.upperCount * 8; i < data.length; i += 8) {
    const [tag, x, y, z, , , , h] = data.subarray(i, i + 8);
    const kind = tag < 0 ? ~tag & 3 : 4;
    tally[kind]++;
    assert(
      imageSpans.has(tag < 0 ? ~tag >> 2 : tag),
      "opening outside registered imagery",
    );
    assert(!tiles?.[i / 8] || tiles[i / 8] >= 6);
    const gap = y - h / 2 - heightAt(x, z);
    if (kind === 2) doors.push(data.subarray(i, i + 8));
    else assert(gap >= -0.05, page + " display gap " + gap);
  }
  const mesh = doorwayDetails(page, data, { value: null });
  assert(mesh.count < 128);
  parts += mesh.count;
  const matrix = new T.Matrix4();
  const transforms = [];
  let valanceEnd = -1;
  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, matrix);
    transforms.push(matrix.toArray());
    assert(matrix.elements.every(Number.isFinite) && matrix.determinant() > 0);
    if (i > valanceEnd && matrix.elements[9] > -0.1) continue;
    if (
      matrix.elements[9] < -0.1 &&
      Math.hypot(...matrix.elements.slice(0, 3)) > 1
    ) {
      awnings++;
      valanceEnd = i + 2;
    }
    minimum = Math.min(minimum, clearance(matrix));
    if (i === valanceEnd) {
      const low = matrix.clone();
      low.elements[13] -= 1.5;
      assert.throws(() => clearance(low), /awning clearance/);
    }
  }
  assert.equal(
    new Set(transforms.map((m) => m.join(","))).size,
    mesh.count,
    "duplicate frame hardware",
  );
  for (const door of doors) checkDoor(door, transforms);
  const shifted = doors[0].slice();
  shifted[2] += 0.25;
  assert.throws(() => checkDoor(shifted, transforms), /door offset from grade/);
  const movedHardware = transforms.map((m) => {
    const moved = m.slice();
    moved[12] += 0.15;
    return moved;
  });
  assert.throws(
    () => checkDoor(doors[0], movedHardware),
    /kick plate position/,
  );
  assert.equal(
    sha(new Uint8Array(data.buffer)),
    p.after,
    page + " changed opening registration",
  );
  mesh.dispose();
  mesh.geometry.dispose();
  mesh.material.dispose();
}
console.log({ tally, awnings, minimum, parts });
assert.deepEqual(tally, [32, 0, 14, 33, 6]);
assert(awnings === 12 && minimum > 2.3 && parts < 230);
