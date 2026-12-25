// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import {
  createStreetSchedule,
  cityCache,
  streetSampling,
  trafficRange,
} from "../application/street-frame.js";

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

test("only settled local frames borrow the prior frustum", () => {
  const planes = [];
  const sample = (options) =>
    streetSampling({
      distance: 1000,
      elevation: 0.54,
      resting: true,
      planes,
      ...options,
    });
  assert.deepEqual(sample({}), { distance: 1000, moving: false, planes });
  for (const options of [
    { distance: 850 },
    { distance: trafficRange },
    { elevation: 0.53 },
    { resting: false },
  ])
    assert.equal(sample(options).planes, null);
  for (const options of [
    { distance: 2000 },
    { regional: true },
    { pending: true },
    { selected: true },
    { exploring: true },
  ])
    assert.deepEqual(sample(options), {
      distance: 0,
      moving: true,
      planes: null,
    });
});

test("city cache uses the submitted camera and keeps near or multisampled streets native", () => {
  const plan = (options) =>
    cityCache({
      now: 6000,
      distance: 1000,
      resting: false,
      samples: 0,
      tracking: false,
      pan: false,
      travelling: false,
      gesturing: false,
      ...options,
    });
  assert.deepEqual(plan({ resting: true }), {
    parked: true,
    panning: false,
    settling: false,
    settleAge: 490,
  });
  assert.equal(plan({ distance: 850, resting: true }).parked, false);
  assert.equal(plan({ now: 5500 }).settling, false);
  assert.equal(plan({ distance: 21 }).settling, false);
  assert.equal(plan({ distance: 22, samples: 4 }).settling, false);
  // Above the roofs a view at rest takes its scenery from the cache, and only
  // the traffic is drawn 60 times a second.
  assert.equal(plan({ distance: 109, samples: 4, resting: true }).settling, false);
  // Where the picture is collected, a street at rest does the same. On a wet
  // road traffic has mirror images, and waves near the eye need every drawing.
  const street = { distance: 22, samples: 4, resting: true, collected: true };
  assert.equal(plan(street).settling, true);
  assert.equal(plan(street).settleAge, 46);
  assert.equal(plan({ ...street, waves: true }).settling, false);
  assert.equal(plan({ ...street, distance: 200 }).settleAge, 100);
  assert.equal(plan({ ...street, distance: 200, waves: true }).settleAge, 46);
  assert.equal(plan({ ...street, mirrors: true }).settling, false);
  assert.equal(plan({ ...street, resting: false }).settling, false);
  assert.equal(plan({ ...street, tracking: true }).settling, false);
  // A phone keeps still scenery from the street on, also right after arriving.
  assert.equal(plan({ distance: 22, samples: 4, compact: true, resting: true }).settling, true);
  assert.equal(plan({ distance: 21, samples: 4, compact: true, resting: true }).settling, false);
  assert.equal(plan({ distance: 60, samples: 4, compact: true }).settling, true);
  assert.equal(plan({ distance: 60, samples: 4, compact: true, gesturing: true }).settling, false);
  assert.equal(plan({ distance: 260, samples: 4 }).settling, false);
  assert.equal(plan({ distance: 260, samples: 4, resting: true }).settling, true);
  assert.equal(plan({ distance: 700, samples: 4, resting: true }).settleAge, 100);
  assert.deepEqual(plan({ distance: 22 }), {
    parked: false,
    panning: false,
    settling: true,
    settleAge: 46,
  });
  // The coarser a pixel of a phone, the longer it takes until something moves by
  // the same part of one. Below the overview vehicles change the ground as well.
  const phone = { samples: 4, compact: true, resting: true };
  assert.equal(plan({ ...phone, distance: 600, pixel: 0.35 }).settleAge, 490);
  assert.equal(plan({ ...phone, distance: 1400, pixel: 1.4 }).settleAge, 1960);
  assert.equal(plan({ ...phone, distance: 3800, pixel: 9 }).settleAge, 4000);
  assert.equal(plan({ ...phone, distance: 499, pixel: 0.6 }).settleAge, 46);
  assert.equal(plan({ distance: 1400, resting: true, samples: 4, pixel: 1.4 }).settleAge, 490);
  assert.equal(plan({ tracking: true, pan: true }).panning, false);
  assert.equal(plan({ pan: true, gesturing: true }).panning, true);
  for (const flag of ["tracking", "travelling", "gesturing"])
    assert.equal(plan({ [flag]: true }).settling, false);
});
