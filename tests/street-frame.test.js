import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import { createStreetSchedule } from "../application/street-frame.js";

const bus = { id: "bus", mode: "bus", line: "67", to: "Centre", time: 10 };
function board(session) {
  session.select(bus, true);
  assert(session.track("passenger"));
}
test("a ride stages streaming and reflections once per selection, including reboarding the same bus", () => {
  const s = new Session(),
    schedule = createStreetSchedule();
  const frame = (now) => schedule.sample(now, s, false, false, 5);
  board(s);
  assert.deepEqual(frame(1), {
    rideFrame: 1,
    rideCut: true,
    tiles: false,
    reflections: false,
  });
  assert(s.track("operator"));
  assert.deepEqual(frame(17), {
    rideFrame: 2,
    rideCut: false,
    tiles: true,
    reflections: false,
  });
  s.sample({ vehicles: [], time: 11, online: true, connected: true }, 33);
  assert(s.held);
  assert.deepEqual(frame(33), {
    rideFrame: 0,
    rideCut: false,
    tiles: false,
    reflections: true,
  });
  s.sample({ vehicles: [bus], time: 11, online: true, connected: true }, 49);
  assert(!s.held);
  assert.equal(frame(49).rideFrame, 0);
  board(s);
  assert.equal(frame(65).rideCut, true);
  s.navigate("walk");
  assert.deepEqual(frame(81), {
    rideFrame: 0,
    rideCut: false,
    tiles: true,
    reflections: false,
  });
});

test("inspecting a vehicle leaves the street alone, following it refreshes the new focus", () => {
  const s = new Session(),
    schedule = createStreetSchedule();
  const frame = (now) => schedule.sample(now, s, false, false, 100);
  assert(frame(1).tiles);
  s.select(bus, true);
  assert(!frame(17).tiles);
  s.track("follow");
  assert.deepEqual(frame(33), {
    rideFrame: 0,
    rideCut: false,
    tiles: true,
    reflections: true,
  });
  s.releaseFollow();
  assert(frame(49).tiles);
});

test("regional transitions and cuts bypass the idle street cadence", () => {
  const s = new Session(),
    schedule = createStreetSchedule();
  const frame = (now, regional = false, idle = true) =>
    schedule.sample(now, s, regional, idle, regional ? 5000 : 1000);
  assert(frame(7000).tiles);
  assert(!frame(7300).tiles);
  assert(frame(7316, true).tiles);
  assert(!frame(7332, true).tiles);
  assert(frame(7348).tiles);
  schedule.invalidate();
  assert(frame(7364).tiles);
  assert(!frame(7600).tiles);
  assert(frame(7616, false, false).tiles);
  assert(frame(8300).tiles);
});
