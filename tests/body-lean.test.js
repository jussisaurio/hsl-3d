import assert from "node:assert/strict";
import { test } from "node:test";
import { bodyLean } from "../simulation/body-lean.js";

function drive(seconds, turn, pace, v = { x: 0, z: 0 }, yaw = 0, from = 0) {
  let state;
  for (let i = 0; i < seconds * 60; i++) {
    yaw += turn / 60;
    v.x -= Math.sin(yaw) * pace / 60;
    v.z -= Math.cos(yaw) * pace / 60;
    state = bodyLean(v, yaw, from + i / 60);
  }
  return { ...state };
}
test("a body leans out of the curve by a degree or two and settles upright", () => {
  const left = drive(4, 0.15, 10), right = drive(4, -0.15, 10);
  assert(left.roll < -0.015 && left.roll > -0.04);
  assert(right.roll > 0.015 && right.roll < 0.04);
  const straight = drive(4, 0, 10);
  assert(Math.abs(straight.roll) < 0.004);
});
test("a parked vehicle is still, and a snap or a gap is not a manoeuvre", () => {
  const parked = drive(5, 0, 0);
  assert.equal(Math.abs(parked.roll), 0);
  const v = { x: 0, z: 0 };
  drive(4, 0.15, 10, v);
  v.x += 40;
  assert.equal(bodyLean(v, 0.6, 4).roll, 0);
  assert.equal(bodyLean(v, 2, 9).pitch, 0);
});
