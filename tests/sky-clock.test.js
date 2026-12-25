// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createSkyClock } from "../application/sky-clock.js";

const noon = Date.parse("2026-12-23T12:00+02:00"), hour = 3600000;
function fixture() {
  const calls = [];
  let time = noon;
  const sky = createSkyClock({
    now: () => time,
    fixed: (day) => calls.push(day ? "day" : "night"),
    place: (ms) => { calls.push(ms); return true; },
  });
  return { sky, calls, pass: (ms) => (time += ms) };
}

test("the toggle crosses twilight before the fixed rig takes over", () => {
  const steps = [];
  const fixed = [];
  const sky = createSkyClock({ now: () => noon, fixed: (day) => fixed.push(day), place() {},
    cross: () => (t) => { steps.push(t); return true; } });
  sky.cross(false, 0);
  assert.equal(sky.mode, "night");
  assert(sky.moving);
  sky.sample(1100);
  assert.equal(steps[0], 0.5);
  assert.deepEqual(fixed, []);
  sky.sample(2200);
  assert.deepEqual(fixed, [false]);
  assert.equal(sky.moving, false);
});

test("live follows the wall clock at a bounded rate and fixed light ignores it", () => {
  const { sky, calls, pass } = fixture();
  sky.live();
  sky.sample(0);
  calls.length = 0;
  pass(60000);
  assert.equal(sky.sample(100), false);
  assert.equal(sky.sample(6000), true);
  assert.deepEqual(calls, [noon + 60000]);
  sky.fixed(true);
  calls.length = 0;
  sky.sample(60000);
  assert.deepEqual(calls, []);
  assert.equal(sky.dated, false);
});

test("a sweep passes through the hours between and lands exactly", () => {
  const { sky, calls } = fixture();
  sky.set(noon);
  sky.sweep(noon + 4 * hour, 1000);
  calls.length = 0;
  sky.sample(1750);
  assert(sky.time > noon && sky.time < noon + 4 * hour && sky.moving);
  sky.sample(3000);
  assert.equal(sky.time, noon + 4 * hour);
  assert.equal(sky.moving, false);
});

test("a new command replaces a running sweep", () => {
  const { sky } = fixture();
  sky.set(noon);
  sky.sweep(noon + 4 * hour, 0);
  sky.set(noon - hour);
  sky.sample(5000);
  assert.equal(sky.time, noon - hour);
});

test("playback wraps at midnight without changing the date", () => {
  const { sky } = fixture();
  sky.set(Date.parse("2026-12-23T23:59+02:00"));
  sky.play();
  sky.sample(0);
  sky.sample(100);
  assert.equal(new Date(sky.time + 2 * hour).toISOString().slice(0, 10), "2026-12-23");
  assert(sky.time < Date.parse("2026-12-23T01:00+02:00"));
  sky.play();
  assert.equal(sky.moving, false);
});
