import test from "node:test";
import assert from "node:assert/strict";
import { transfers, transferLabel } from "../journey-timing.js";
const time = (seconds) => ({
  scheduledTime: new Date(
    Date.parse("2026-01-29T21:59Z") + seconds * 1000,
  ).toISOString(),
});
const leg = (mode, start, end) => ({
  mode,
  start: time(start),
  end: time(end),
});

test("transfer budget spans midnight, excludes access walks and resets at every ride", () => {
  const legs = [
    leg("WALK", -60, 0),
    leg("RAIL", 0, 120),
    leg("WALK", 120, 180),
    leg("WALK", 200, 260),
    leg("BUS", 360, 540),
    leg("TRAM", 570, 700),
  ];
  const changes = transfers(legs);
  assert.deepEqual(changes, [
    null,
    null,
    null,
    null,
    { walking: 120000, margin: 120000 },
    { walking: 0, margin: 30000 },
  ]);
  assert.equal(transferLabel(changes[4]), "2 min to spare after walking");
  assert.equal(transferLabel(changes[5]), "Under 1 min to spare");
});

test("estimated times override schedules and preserve missed connections", () => {
  const legs = [
    leg("RAIL", 0, 100),
    leg("WALK", 100, 180),
    leg("BUS", 200, 320),
  ];
  legs[0].end.estimated = { time: time(125).scheduledTime };
  assert.equal(
    transferLabel(transfers(legs)[2]),
    "Transfer no longer fits after walking",
  );
  legs[2].start.estimated = { time: time(205).scheduledTime };
  assert.equal(
    transferLabel(transfers(legs)[2]),
    "No spare time after walking",
  );
});
