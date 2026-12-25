import test from "node:test";
import assert from "node:assert/strict";
import { addRoom, carried, deepFloor, indoorCeiling, indoorFloor, stands } from "../domain/indoors.js";
import { roofFloor, slideEye } from "../domain/camera.js";

const eye = 1.68, street = 4;
const ground = (x, z, from) => Math.max(deepFloor(x, z, from), deepFloor(x, z, from) > -Infinity ? -Infinity : street);
// A ramp down from the street along x, then a passage. Somebody else walks above it.
const height = (x) => street - Math.max(0, Math.min(6, x)) * 0.6;
const room = {
  box: [-3, 20, -2, 2], deep: true,
  floor: (x, z, from) => (Math.abs(z) < 1 && stands(height(x), from) ? height(x) : -Infinity),
  ceiling(x, z, from) { return this.floor(x, z, from) + 2.2; },
  carry: (x) => (x > 0 && x < 6 ? [0.5, 0] : undefined),
};
function walk(from, to) {
  let [x, z] = from, y = ground(x, z, street + eye) + eye;
  for (let i = 0; i < 400; i++) {
    const d = Math.hypot(to[0] - x, to[1] - z), s = Math.min(0.2, d);
    if (d < 0.01) break;
    const a = x + (to[0] - x) * s / d, b = z + (to[1] - z) * s / d, safe = slideEye({ x, y, z }, a, b, () => -Infinity, undefined, null, ground);
    [x, z] = safe ? [safe.x, safe.z] : [a, b];
    y = ground(x, z, y) + eye;
  }
  return [x, z, y - eye];
}

test("a room below the street is entered at its mouth only", () => {
  const away = addRoom(room), near = (a, b) => a.forEach((v, i) => assert(Math.abs(v - b[i]) < 0.02, `${a} instead of ${b}`));
  near(walk([-2, 0], [12, 0]), [12, 0, 0.4]);
  // Somebody in the street over the passage stays there, and nobody below walks into the rock.
  near(walk([12, 5], [12, -5]), [12, -5, street]);
  assert.equal(roofFloor(12, 1.5, () => -Infinity, 0.4 + eye, ground), Infinity);
  assert.equal(indoorCeiling(12, 0, street + eye), -Infinity);
  assert.deepEqual(carried(3, 0, street), [0.5, 0]);
  away();
  assert.equal(indoorFloor(12, 0, 0.4 + eye), -Infinity);
  assert.equal(roofFloor(12, 1.5, () => -Infinity, 0.4 + eye, ground), -Infinity);
});
