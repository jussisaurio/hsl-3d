import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { person } from "../pedestrian-model.js";
import { curtainCode, curtainColumns, curtainPoint, curtainRows, curtainShape, headParts } from "../domain/head-parts.js";
import { ahead, around, normalAt } from "../domain/face-shape.js";
import { reliefMap } from "../domain/face-relief.js";
import { faceRelief, walkerSurface, walkerVertex } from "../pedestrian-shader.js";
import { riderDeclare, riderSurface } from "../rider-finish.js";
import { bicycle, scooter } from "../cycle-model.js";
import { seatRider } from "../street-cycles.js";
import { props } from "../domain/street-life.js";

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

test("whoever rides a bicycle or a scooter wears the head of the street", () => {
  // The cycles bring no body of their own: nothing reaches a chin.
  for (const g of [bicycle(true), bicycle(false), scooter()]) {
    g.computeBoundingBox();
    assert(g.boundingBox.max.y < 1.3, "up to " + g.boundingBox.max.y);
  }
  for (const kick of [false, true]) {
    const p = seatRider({ px: 0, pz: 0, dx: 0, dz: 1, lean: 0, steer: 0, alpha: 1, look: 0.4, pace: 5, phase: 0, scooter: kick, matrix: null, body: null });
    assert.equal(p.prop, kick ? props.scooter : props.bicycle);
    assert(p.skin >= 0 && p.skin < 1, "A face from the cast");
  }
});

test("a near hand has four fingers and a thumb, a far one a mitten", () => {
  const digits = (close) => {
    const { joint } = person(close).attributes, seen = new Set();
    for (let i = 0; i < joint.count; i++) if (joint.getX(i) === 9) {
      const digit = Math.round((Math.abs(joint.getY(i)) - 1) * 10);
      if (digit > 0) seen.add(Math.sign(joint.getY(i)) * digit);
    }
    return seen.size;
  };
  assert.equal(digits(true), 10);
  assert(digits(false) < 3);
});

test("long hair hangs in the shader where the middle figure was simplified, facing outwards", () => {
  // The shader's own lines, read as script. Normals that pointed inwards once
  // made loose hair black from behind.
  const source = walkerVertex.match(/vec3 curtainAt\(float i,vec4 row\)\{([^}]*)\}/)[1];
  const at = new Function("i", "row", "sin", "cos", source.replace(/float /g, "let ").replace(/vec3\((.*)\);/s, "[$1];"));
  const point = (i, row) => { const [x, y, z, w] = curtainShape[row]; return at(i, { x, y, z, w }, Math.sin, Math.cos); };
  assert(walkerVertex.includes("n=normalize(cross(across,upward));"));
  const minus = (a, b) => a.map((v, k) => v - b[k]);
  for (let row = 0; row < curtainRows.length; row++)
    for (let column = 0; column < curtainColumns; column++) {
      const p = point(column, row);
      curtainPoint(curtainCode(0, row, column)).forEach((v, k) => assert(Math.abs(v - p[k]) < 1e-3));
      const a = minus(point(column + 0.5, row), point(column - 0.5, row));
      const b = minus(point(column, Math.min(row + 1, curtainRows.length - 1)), point(column, Math.max(row - 1, 0)));
      assert((a[1] * b[2] - a[2] * b[1]) * p[0] + (a[0] * b[1] - a[1] * b[0]) * p[2] > 0, `row ${row}, column ${column}`);
    }
});

test("the hair grows out of the skin, and costs no more than the cap before it", () => {
  const near = person(true), { position: p, joint: j } = near.attributes;
  // At the hairline a strand lies within a millimetre of the head.
  let edge = 0;
  for (let i = 0; i < j.count; i++) {
    if (j.getX(i) !== headParts.hair.joint || j.getY(i) !== 0) continue;
    edge++;
    const angle = Math.atan2(p.getX(i), p.getZ(i) - 0.02);
    const [x, , z] = around(p.getY(i) * 1000 - 7, angle);
    assert(Math.hypot(p.getX(i) * 1000, p.getZ(i) * 1000 - 20) - Math.hypot(x, z - 20) < 1);
  }
  assert(edge > 20);
  assert(near.index.count / 3 <= 8700, "triangles of a near figure");
  assert(readFileSync("walker-mid.bin").length / 6 <= 2673, "triangles from 25 metres on");
});

test("a head has the proportions of an adult", () => {
  const wide = (y) => 2 * Math.max(...Array.from({ length: 91 }, (_, a) => around(y, (a * Math.PI) / 90)[0]));
  const skull = Math.max(...[1680, 1690, 1700, 1710, 1720].map(wide));
  assert(skull > 144 && skull < 158, `skull ${skull}`);
  assert(wide(1650) / skull > 0.88 && wide(1650) / skull < 0.96, "cheekbones a little narrower than the skull");
  assert(wide(1585) / skull > 0.64 && wide(1585) / skull < 0.75, "the corners of the jaw much narrower");
  assert(wide(1530) / skull < 0.68, "a neck of two thirds");
  // The chin comes to a round point: at its height the front is narrow.
  assert(around(1567, Math.PI / 4)[2] < around(1567, 0)[2] - 35);
  // The neck stands back from the chin by a third of the head.
  assert(around(1570, 0)[2] - around(1535, 0)[2] > 50);
});
