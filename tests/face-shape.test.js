import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { person } from "../pedestrian-model.js";
import { headParts } from "../domain/head-parts.js";
import { ahead, normalAt, reliefMap } from "../domain/face-shape.js";
import { faceRelief, walkerSurface } from "../pedestrian-shader.js";
import { riderDeclare, riderSurface } from "../rider-finish.js";

test("the baked relief belongs to the present shape", () => {
  execFileSync(process.execPath, ["bake-face.js"]);
});

test("a face has sockets, a nose, cheeks and a chin", () => {
  assert(ahead(0, 1637) - ahead(30, 1637) > 20, "the nose stands out");
  assert(ahead(30, 1683) - ahead(30, 1667) > 3, "the brow stands over the eye");
  assert(ahead(48, 1648) > ahead(53, 1614) - 1, "the cheekbone over the hollow");
  assert(ahead(0, 1574) > ahead(0, 1588), "the chin below the lip");
  for (let x = 0; x < 60; x += 3) assert.equal(ahead(x, 1650), ahead(-x, 1650));
});

test("normals point outwards and turn smoothly from pixel to pixel", () => {
  for (let y = 1560; y < 1780; y += 5) {
    let last = null;
    for (let a = -180; a <= 180; a += 3) {
      const n = normalAt(y, (a * Math.PI) / 180);
      assert(Math.abs(Math.hypot(...n) - 1) < 1e-6);
      if (last && Math.abs(a) > 60) assert(n[0] * last[0] + n[1] * last[1] + n[2] * last[2] > 0.9, `crease at ${y} mm, ${a} degrees`);
      last = n;
    }
  }
});

test("the hair of a street figure faces outwards down to its edge", () => {
  const { position: p, normal: n, joint: j } = person(true).attributes;
  let count = 0;
  for (let i = 0; i < j.count; i++) {
    if (j.getX(i) !== headParts.hair.joint) continue;
    count++;
    assert(p.getX(i) * n.getX(i) + (p.getZ(i) - 0.02) * n.getZ(i) + Math.max(0, p.getY(i) - 1.7) * n.getY(i) > 0);
  }
  assert(count > 100);
});

test("the relief is read with a named level where the code branches", () => {
  // An implicit level inside a branch drew a dashed line down the cheek.
  assert.match(faceRelief, /float faceDepth\(vec2 at\)\{[^}]*textureLod/);
  assert.equal(readFileSync("face-relief.bin").length, reliefMap.width * reliefMap.height * 4);
  assert(walkerSurface.includes(faceRelief));
});

test("a cabin takes no texture for the shape of a face", () => {
  // In snow its program already fills the sixteen that every browser grants.
  const names = [...(riderDeclare + riderSurface).matchAll(/uniform (?:\w+ )?sampler2D (\w+)/g)].map((m) => m[1]);
  assert.deepEqual(names.sort(), ["fabricSheet", "faceSheet"]);
});
