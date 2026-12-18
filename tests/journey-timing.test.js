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

import { departureCheck, changeLabel } from "../journey-timing.js";
test("Stop board checks require the exact trip and scheduled visit on the right service day", () => {
  const ride = leg("RAIL", 120, 600);
  ride.trip = { gtfsId: "HSL:K1" };
  ride.from = { stop: { code: "H0070" } };
  ride.start.estimated = { time: time(170).scheduledTime };
  const scheduledAt = Date.parse(ride.start.scheduledTime) / 1000;
  const now = scheduledAt * 1000 - 1000;
  const match = {
    scheduledAt,
    tripId: ride.trip.gtfsId,
    at: scheduledAt + 90,
    live: true,
  };
  const read = (rows, changes = {}) =>
    departureCheck(ride, { time: now, code: "H0070", rows, ...changes }, now);
  const others = [
    { ...match, tripId: "HSL:K2", cancelled: true },
    { ...match, scheduledAt: scheduledAt + 86400 },
    { ...match, scheduledAt: scheduledAt + 60 },
  ];
  assert.equal(read(others).state, "absent");
  assert.equal(read([...others, match]).delta, 40000);
  assert.equal(read([{ ...match, cancelled: true }]).state, "cancelled");
  assert.equal(read([{ ...match, live: false }]).state, "scheduled");
  assert.equal(read([match, match]).state, "unavailable");
  assert.equal(read([match], { time: now - 90000 }).state, "unavailable");
  assert.equal(read([match], { time: now + 10001 }).state, "unavailable");
  assert.equal(read([match], { code: "H0072" }).state, "unavailable");
  assert.equal(read([{ ...match, at: null }]).state, "unavailable");
  assert.equal(changeLabel(-61000), "1 min 1 s earlier than plan");
  assert.equal(changeLabel(30000), "30 s later than plan");
  assert.equal(changeLabel(0), "Same as plan");
});
