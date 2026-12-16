import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { eastWing } from "../station-east.js";
const panels = [];
let tris = 0;
eastWing(
  (x, y, z, w, h, d, color, yaw) => {
    assert.ok([x, y, z, w, h, d, yaw, ...color].every(Number.isFinite));
    assert.ok(w > 0 && d > 0 && h > 0);
    panels.push({ x, y, z, w, h, d, color, yaw });
    tris += 12;
  },
  (g, x, y, z, color, angle) => {
    const { normal, position } = g.attributes;
    assert.ok(normal.array.every(Number.isFinite));
    assert.equal(color[3], 16);
    g.rotateY(angle).translate(x, y, z);
    g.computeBoundingBox();
    assert.ok(g.boundingBox.min.x > 194.94 && g.boundingBox.max.x > 195.38);
    tris += (g.index?.count ?? position.count) / 3;
  },
);
assert.ok(tris < 9000);
const bytes = Buffer.concat(
  [0, 3].map((n) => readFileSync("public/city/9327-4742-" + n + ".bin")),
);
const mesh = new Float32Array(
  bytes.buffer,
  bytes.byteOffset,
  bytes.byteLength / 4,
);
for (const [x, z] of [
  [196.96, 377.48],
  [194.03, 357.16],
  [194.48, 356.94],
  [193.41, 339.29],
  [191.61, 357.06],
]) {
  let nearest = Infinity;
  for (let i = 0; i < mesh.length; i += 5)
    nearest = Math.min(nearest, Math.hypot(mesh[i] - x, mesh[i + 2] - z));
  assert.ok(nearest < 0.02);
  assert.ok(
    panels.some(
      (p) =>
        p.color[3] === 15 &&
        p.h > 3 &&
        Math.abs((x - p.x) * Math.cos(p.yaw) - (z - p.z) * Math.sin(p.yaw)) <=
          p.w / 2 + 0.01 &&
        Math.abs((x - p.x) * Math.sin(p.yaw) + (z - p.z) * Math.cos(p.yaw)) <
          p.d / 2,
    ),
  );
}
const door = panels.find((p) => p.color[3] === 16 && p.w > 3);
assert.ok(door.x > 194.72 + 0.1 && door.y - door.h / 2 < 3.6);
assert.ok(
  panels.some((p) => p.color[3] === 16 && p.x + p.d / 2 > door.x + 0.5),
);
const footing = panels.find(
  (p) =>
    p.color[3] === 15 &&
    p.w > door.w &&
    p.x + p.d / 2 > door.x + door.d / 2 &&
    Math.abs(p.z - door.z) < 0.02 &&
    p.y < 3,
);
assert.ok(
  footing &&
    footing.y - footing.h / 2 < 2.5 &&
    footing.y + footing.h / 2 >= door.y - door.h / 2,
);
console.log("Rautatientori facade fits municipal corners,", tris, "triangles");
