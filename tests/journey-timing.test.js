// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { transfers, transferLabel } from "../domain/journey.js";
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

import { departureCheck, changeLabel } from "../domain/journey.js";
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

import {
  createJourneyCheck,
  journeyProgress,
} from "../application/journey-check.js";
import { boardLifetime } from "../domain/departure-board.js";
import { gtfsStop, stopId } from "../domain/gtfs.js";
import { readFileSync } from "node:fs";

test("pole IDs round-trip through the route and platform registers", () => {
  const load = (path) =>
    JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
  for (const id of [
    ...Object.values(load("../public/stop-ids.json")),
    ...load("../platform-stops.json").map((row) => row.at(-1)),
  ])
    assert.equal(stopId(gtfsStop(id)), id);
  for (const ref of [
    null,
    1234567,
    "VR:1234567",
    "HSL:0012345",
    "HSL:1234567.0",
    "HSL:12345678",
  ])
    assert.equal(stopId(ref), undefined);
});

const epoch = Date.parse(time(0).scheduledTime);
function fixture(line) {
  const jobs = [],
    paints = [],
    upgrades = [];
  const ride = {
    ...leg("BUS", 600, 900),
    route: { shortName: line },
    trip: { gtfsId: "HSL:" + line },
    from: { stop: { code: "H0070" } },
  };
  const scheduledAt = epoch / 1000 + 600;
  const check = createJourneyCheck({
    leg: ride,
    now: () => epoch,
    change: { margin: 10000, walking: 0 },
    request(signal) {
      const job = Promise.withResolvers();
      jobs.push({ ...job, signal });
      return job.promise;
    },
    paint: (state) => paints.push(state),
    upgrade: (version) => upgrades.push(version),
  });
  const board = (cancelled, time = epoch) => ({
    code: "H0070",
    time,
    rows: [
      {
        tripId: ride.trip.gtfsId,
        scheduledAt,
        live: true,
        at: scheduledAt - 20,
        cancelled,
      },
    ],
  });
  return { check, jobs, paints, upgrades, board };
}

test("retries preserve a cancellation without extending its lifetime", async () => {
  const { check, jobs, paints, board } = fixture("55");
  const initial = check.check();
  assert.equal(await check.check(), false);
  assert.equal(jobs.length, 1);
  jobs[0].resolve(board(true));
  await initial;
  for (const [status, response] of [
    ["older", board(false, epoch - 1)],
    ["unavailable", {}],
    ["limited", new Error("429")],
    ["failed", new Error("503")],
  ]) {
    const next = check.check();
    assert.equal(paints.at(-1).reading.state, "cancelled");
    if (response instanceof Error) jobs.at(-1).reject(response);
    else jobs.at(-1).resolve(response);
    await next;
    assert.equal(paints.at(-1).status, status);
    assert.equal(check.current.state, "cancelled");
  }
  assert.equal(check.tick(epoch + boardLifetime - 1), epoch + boardLifetime);
  assert.equal(check.tick(epoch + boardLifetime), Infinity);
  assert.equal(check.current, undefined);
  assert.equal(paints.at(-1).status, "expired");
});

test("a retired request cannot replace a reopened planner result or request an upgrade", async () => {
  const { check, jobs, upgrades, board } = fixture("55");
  const obsolete = check.check();
  check.pause();
  assert(jobs[0].signal.aborted);
  const reopened = check.check();
  jobs[1].resolve(board(true));
  await reopened;
  jobs[0].reject({ minimum: 2 });
  assert.equal(await obsolete, false);
  assert.deepEqual(upgrades, []);
  assert.equal(check.current.state, "cancelled");
  const active = check.check();
  jobs[2].reject({ minimum: 3 });
  await active;
  assert.deepEqual(upgrades, [3]);
});

test("cancellation takes precedence across legs even when a missed transfer resolves last", async () => {
  const a = fixture("55"),
    b = fixture("67");
  const plan = {
    start: epoch + 100000,
    board: epoch + 600000,
    first: a.check,
    checks: [a.check, b.check],
  };
  const later = b.check.check(),
    earlier = a.check.check();
  a.jobs[0].resolve(a.board(true, epoch - 1000));
  await earlier;
  b.jobs[0].resolve(b.board(false));
  await later;
  assert.deepEqual(journeyProgress(plan, epoch), {
    message: "55 cancelled",
    next: epoch + boardLifetime - 1000,
  });
  assert.equal(
    journeyProgress(plan, epoch + boardLifetime - 1000).message,
    "Transfer to 67 no longer fits the plan",
  );
  assert.deepEqual(journeyProgress(plan, epoch + boardLifetime), {
    message: "",
    next: plan.start,
  });
});
