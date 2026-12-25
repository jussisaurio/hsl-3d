import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { toWorld } from "../domain/great-hall.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { flights, levels, long, other, route, short, wayDown } from "../domain/metro-way.js";

const eye = 1.68, street = 4.189;
const ground = (x, z, from) => { const deep = deepFloor(x, z, from); return deep > -Infinity ? deep : street; };
function walk(line) {
  let [x, z] = toWorld(...line[0]), y = ground(x, z, street + eye) + eye, steepest = 0;
  for (const corner of line.slice(1)) {
    const [a, b] = toWorld(...corner);
    for (let i = 0; ; i++) {
      const d = Math.hypot(a - x, b - z), s = Math.min(0.08, d);
      if (d < 0.05) break;
      assert(i < 1200, `stuck at ${[x, y, z].map((v) => v.toFixed(2))} on the way to ${corner}`);
      const to = [x + (a - x) * s / d, z + (b - z) * s / d], safe = slideEye({ x, y, z }, ...to, () => -Infinity, undefined, null, ground);
      [x, z] = safe ? [safe.x, safe.z] : to;
      const now = ground(x, z, y) + eye;
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
    }
  }
  return [y - eye, steepest];
}

test("one walks from the square to the platform and back", () => {
  const away = addRoom(wayDown);
  for (const [line, end] of [[route, levels.platform], [other, levels.tunnel], [[...other.slice(0, 6), ...route.slice(6)], levels.platform]]) {
    const [y, step] = walk(line);
    assert(Math.abs(y - end) < 0.01, `${y} instead of ${end}`);
    assert(step < 0.13, `a step of ${step}`);
  }
  away();
});

test("the escalators have the mapped length, direction and a real slope", () => {
  const away = addRoom(wayDown);
  for (const f of flights) assert(f.flat > 0.8 && Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01);
  assert(Math.abs((long.from - long.to) / long.speed - 51) < 2, `${(long.from - long.to) / long.speed} s`);
  const at = (f, lane) => { const u = (f.from + f.to) / 2, [x, z] = toWorld(u, lane.w); return carried(x, z, f.height(u) + eye); };
  // Three of the long ones run up and one down.
  assert.deepEqual(long.lanes.map((lane) => Math.sign(at(long, lane)[0])), [1, 1, -1, 1]);
  assert.equal(at(short, short.lanes[1]), undefined);
  away();
});
