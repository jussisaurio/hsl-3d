// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { doorLabel, doorChange, slowing, speedOf } from "../domain/vehicle-instruments.js";
import { reports } from "../domain/report-window.js";
import { instrumentTrace } from "../recorder-data.js";
const a = {
  time: 1,
  doors: 0,
  line: "67",
  to: "A",
  speed: 0,
  acceleration: -1,
  x: 0,
  z: 0,
};
const b = { ...a, time: 2, doors: 1, acceleration: 0 };
test("bus door cues require a fresh transition on the same service", () => {
  assert.equal(doorChange(a, b), "open");
  assert.equal(doorChange(b, { ...a, time: 3 }), "close");
  for (const bad of [
    { time: 1 },
    { time: 5 },
    { id: "replacement" },
    { mode: "tram" },
    { line: "9" },
    { to: "B" },
    { doors: null },
    { speed: 10 },
    { speed: null },
    { doors: 0 },
  ]) {
    assert.equal(doorChange(a, { ...b, ...bad }), undefined);
  }
  assert.equal(doorChange(null, b), undefined);
  assert.equal(doorLabel(null), "");
  assert.equal(doorLabel(0), "Doors closed");
});
test("recorder never bridges absent telemetry or missing intervals", () => {
  const data = instrumentTrace([
    a,
    b,
    { ...b, time: 3, doors: null, acceleration: null },
    { ...b, time: 4 },
    { ...b, time: 12 },
  ]);
  assert.equal(data.x(1), 10);
  assert.equal(data.x(12), 330);
  assert.equal(data.doors.split("H").length, 1);
  assert.equal(data.acceleration.split("L").length, 2);
  const joined = instrumentTrace([b, { ...b, time: 3 }]);
  assert.match(joined.doors, /H10$/);
});

test("brake lights require moving road transit and a finite deceleration", () => {
  for (const mode of ["bus", "tram"]) {
    const fix = { mode, speed: 6, acceleration: -0.65 };
    assert(slowing(fix));
    for (const speed of [0, 0.69, null, NaN, Infinity])
      assert(!slowing({ ...fix, speed }));
    for (const acceleration of [0, -0.64, 1, null, undefined, -Infinity, NaN])
      assert(!slowing({ ...fix, acceleration }));
    for (const other of ["train", "metro", "ferry"])
      assert(!slowing(fix, other));
  }
});

test("route reassignments cannot synthesize a chime or connect recorder traces", () => {
  const first = { ...a, routeId: "0067" };
  const next = { ...b, routeId: "0067B" };
  assert.equal(doorChange(first, next), undefined);
  assert.deepEqual(reports({ points: [first, next], cursor: 1 }, 2), [next]);
  const trace = instrumentTrace([{ ...first, doors: 1 }, next]);
  assert(!trace.doors.includes("H"));
});

test("a metro shows the speed of its way, not of its last report", () => {
  assert.equal(speedOf({ mode: "metro", speed: 12.2, pace: 0 }), 0);
  assert.equal(speedOf({ mode: "metro", speed: 12.2 }), 12.2);
  assert.equal(speedOf({ mode: "tram", speed: 5, pace: 4 }), 5);
  assert.equal(speedOf({ mode: "bus" }), undefined);
});
