// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { boardingDoors } from "../walk-doors.js";
const fix = (time, doors = 1) => ({
  time,
  doors,
  line: "78",
  to: "Latokartano",
  speed: 0,
  x: 2,
  z: 5,
});
function read(points, cursor = points.length - 1, now = points[cursor].time) {
  return boardingDoors(points[cursor], { points, cursor }, now);
}
test("open duration uses the reports on the displayed timeline only", () => {
  const points = [
    fix(1, 0),
    fix(2),
    fix(3),
    fix(4),
    fix(5, 0),
    fix(6, 0),
    fix(7, 0),
    fix(8, 0),
  ];
  assert.equal(read(points, 0), "Doors closed");
  assert.equal(read(points, 1), "Door open");
  assert.equal(read(points, 2, 3.8), "Door open · 1s+");
  assert.equal(read(points, 3), "Door open · 2s+");
  assert.equal(read(points, 4), "Just closed");
  assert.equal(read(points, 6), "Just closed");
  assert.equal(read(points, 7), "Doors closed");
  assert.equal(read(points, 7, 12), "");
  assert.equal(read(points, 3, 3.8), "");
  assert.equal(read([fix(1, null)]), "");
});
test("no timing across movement, reporting gaps, different journeys or missing data", () => {
  for (const patch of [
    { speed: 0.4 },
    { speed: null },
    { time: 0 },
    { doors: null },
    { x: 8 },
    { line: "77" },
    { to: "Depot" },
  ]) {
    const prev = { ...fix(2), ...patch };
    assert.equal(read([prev, fix(3)]), "Door open");
    assert.equal(read([prev, fix(3, 0)]), "Doors closed");
  }
  assert.equal(read([fix(1), fix(3)]), "Door open · 2s+");
  assert.equal(boardingDoors(fix(2), { points: [fix(1)], cursor: 0 }, 2), "");
});

test("the open duration resets when the same line starts another route", () => {
  assert.equal(
    read([
      { ...fix(1), routeId: "day" },
      { ...fix(2), routeId: "night" },
    ]),
    "Door open",
  );
});
