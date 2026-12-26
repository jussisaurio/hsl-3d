import assert from "node:assert/strict";
import test from "node:test";
import { Matrix4 } from "three";
import { outside, planesIn, through } from "../domain/hatch.js";
import { isBelow, underFloor, wellEdge } from "../domain/hall-stairs.js";
import { toWorld, well } from "../domain/great-hall.js";

const at = (u, y, w) => { const [x, z] = toWorld(u, w); return [x, y, z]; };
// The slow answer: whether the line from the eye to a point goes through the hole.
function passes(eye, point) {
  const t = (wellEdge[0][1] - eye[1]) / (point[1] - eye[1]);
  if (!(t > 0 && t < 1)) return false;
  const x = eye[0] + (point[0] - eye[0]) * t, z = eye[2] + (point[2] - eye[2]) * t;
  const [ax, az] = toWorld(0, 0), [bx, bz] = toWorld(1, 0), [cx, cz] = toWorld(0, 1), u = (x - ax) * (bx - ax) + (z - az) * (bz - az), w = (x - ax) * (cx - ax) + (z - az) * (cz - az);
  return u > well.west && u < well.east && w > well.north && w < well.south;
}

test("nothing that shows through the well is left out, and most of the rest is", () => {
  let seed = 7, shown = 0, dropped = 0, hidden = 0;
  const any = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 60000; i++) {
    const eye = at(-1.8 + 5.6 * any(), 1.9 + 2 * any(), -8 + 15 * any()), far = 4 + 300 * any() ** 2, turn = 7 * any();
    const p = [eye[0] + far * Math.sin(turn), 4.3 + 60 * any() ** 2, eye[2] + far * Math.cos(turn)], size = 3 * any();
    const box = [p[0] - size, p[1] - size, p[2] - size, p[0] + size, p[1] + size, p[2] + size], out = outside(through(eye, wellEdge), box);
    if (passes(eye, p)) { shown++; assert(!out, `${eye} ${p}`); } else { hidden++; if (out) dropped++; }
  }
  assert(shown > 500 && dropped / hidden > 0.8, `${shown} ${dropped / hidden}`);
});

test("the planes stand in the metres of what is asked, and end at the floor", () => {
  const eye = at(1, 2.1, 1), planes = through(eye, wellEdge), pose = new Matrix4().makeRotationY(0.7).setPosition(100, 3, -50), back = pose.clone().invert();
  const own = planesIn(planes, pose.elements);
  for (const p of [at(1, 9, -9), at(20, 5, 40)]) {
    const e = back.elements, q = [0, 1, 2].map((i) => e[i] * p[0] + e[4 + i] * p[1] + e[8 + i] * p[2] + e[12 + i]);
    assert.equal(outside(own, [...q, ...q]), outside(planes, [...p, ...p]));
  }
  assert.equal(through(at(1, 4.2, -5), wellEdge), null);
  const asked = (u, y, w) => { const [x, , z] = at(u, y, w); return underFloor(x, z, y); };
  assert(asked(1, 2.1, 2) && !asked(1, 5.9, -5) && !asked(-10, 2.1, 9) && !asked(1, 2.1, 9));
  const below = (u, w, low) => { const [x, , z] = at(u, 0, w); return isBelow(x, z, low); };
  assert(below(1, 9, 0.4) && !below(1, -12, 4.22) && !below(60, 40, 2));
});
