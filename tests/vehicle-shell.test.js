import assert from "node:assert/strict";
import * as T from "three";
import { routeCode, alphabet, rearShell } from "../vehicle-shell.js";
import { roofEquipment } from "../vehicle-roofs.js";
for (const mode of ["tram", "bus"]) {
  const tram = mode === "tram";
  const w = tram ? 2.4 : 2.55;
  const body = rearShell(w, tram);
  const { position, normal, uv } = body.attributes;
  assert.ok(uv.array.every((v) => Number.isFinite(v) && v >= 0 && v <= 1));
  for (let i = 0; i < position.count; i++) {
    assert.ok(normal.getZ(i) > 0);
    assert.ok(Math.abs(position.getX(i)) < w / 2 + 0.02);
  }
  const extent = new T.Box3();
  let triangles = 0;
  function part(g, x, y, z) {
    g.computeBoundingBox();
    extent.union(g.boundingBox.translate(new T.Vector3(x, y, z)));
    assert.ok(g.attributes.normal.array.every(Number.isFinite));
    triangles += (g.index?.count || g.attributes.position.count) / 3;
  }
  const box = (x, y, z, w, h, d) => part(new T.BoxGeometry(w, h, d), x, y, z);
  for (let j = 0; j < (tram ? 3 : 1); j++)
    roofEquipment({
      part,
      box,
      mode,
      j,
      w,
      d: tram ? 28 / 3 - 0.46 : 12.8,
      z: tram ? ((j - 1) * 28) / 3 : 0,
    });
  assert.ok(triangles < 3000);
  assert.ok(extent.min.x >= -w / 2 && extent.max.x <= w / 2);
  if (tram) assert.ok(Math.abs(extent.max.y + 0.025 - 5.5) < 0.001);
}
const lines = new T.InstancedBufferAttribute(new Uint8Array(4), 4);
for (const name of ["1", "12", "1H", "600", "123A"]) {
  routeCode(lines, 0, name);
  assert.equal(
    Array.from(lines.array, (i) => alphabet[i])
      .join("")
      .trim(),
    name,
  );
}
assert(alphabet.length <= 64);
for (const first of alphabet) {
  routeCode(lines, 0, first + "23A", true);
  assert.equal(lines.getX(0), alphabet.indexOf(first) + 64);
  lines.setX(0, lines.getX(0) + 128);
  assert.equal(lines.getX(0) % 64, alphabet.indexOf(first));
  assert.equal(lines.getW(0), alphabet.indexOf("A"));
  routeCode(lines, 0, first);
  assert.equal(lines.getX(0), alphabet.indexOf(first));
}
console.log("Vehicle body, line signs, roof geometry and pantograph passed");
