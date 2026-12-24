import test from "node:test";
import assert from "node:assert/strict";
import { wallClock } from "../wall-clock.js";

const start = 1.8e12;

test("late frames do not shake a vehicle that follows the clock", () => {
  let wall;
  const clock = wallClock(() => wall);
  let previous, uneven = 0, raw = 0, last;
  for (let i = 0; i < 1200; i++) {
    const now = (i * 1000) / 60;
    wall = Math.floor(start + now + 3 + 3 * Math.sin(i * 7.3));
    const time = clock(now);
    if (i) {
      uneven = Math.max(uneven, Math.abs(time - previous - 1000 / 60));
      raw = Math.max(raw, Math.abs(wall - last - 1000 / 60));
    }
    assert(Math.abs(time - wall) < 10);
    previous = time;
    last = wall;
  }
  // 14 m/s are 14 mm in a millisecond.
  assert(raw * 14 > 40, "the clock itself is uneven");
  assert(uneven * 14 < 5, `${uneven * 14} mm`);
});

test("the clock follows drift, sleep and a changed time", () => {
  let wall = start;
  const clock = wallClock(() => wall);
  clock(0);
  // One second fast in three hours.
  for (let i = 1; i < 60 * 60 * 5; i++) {
    const now = (i * 1000) / 60;
    wall = start + now * (1 + 1 / 10800);
    assert(Math.abs(clock(now) - wall) < 5);
  }
  const now = 300100;
  wall = start + now + 3600e3;
  assert.equal(clock(now), wall, "an hour of sleep");
  wall = start - 7200e3;
  assert.equal(clock(now + 16), wall, "set back");
});
