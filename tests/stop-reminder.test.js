// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import { StopReminder } from "../application/stop-reminder.js";

function fixture(mode = "bus") {
  const session = new Session();
  const vehicle = { id: "7", mode, line: "1", to: "East", time: 10 };
  session.select(vehicle, true);
  session.track("passenger");
  const reminder = new StopReminder();
  const route = {
    stops: [
      [0, 0, "West"],
      [1, 0, "East"],
    ],
    marks: [300, 600],
    distance: 0,
    next: 0,
  };
  function update(position = route, point, time = 10, now = 0) {
    return reminder.update(
      session.stopRide,
      session.passenger,
      time,
      session.observed && position,
      point,
      now,
    );
  }
  return { session, vehicle, reminder, route, update };
}

test("a held session remembers the request but cannot ring or offer a fresh stop", () => {
  const { session, vehicle, reminder, update } = fixture();
  assert(reminder.request(update().bell));
  assert(update().chime);
  session.sample(
    { online: true, connected: false, vehicles: [], time: 11 },
    100,
  );
  const lost = update();
  assert.equal(lost.status, "Signal lost");
  assert(!lost.choices && !lost.bell && !lost.chime);
  session.sample(
    { online: true, connected: true, vehicles: [vehicle], time: 12 },
    200,
  );
  assert.equal(update().status, "Next stop");
  assert(!update().chime);
  session.track("follow");
  assert(!update().target);
});

test("bell eligibility follows the seat, reminders follow the ride", () => {
  for (const mode of ["bus", "tram", "train"]) {
    const { session, reminder, update } = fixture(mode);
    const { choices, bell } = update();
    assert.equal(!!bell, mode !== "train");
    session.track("operator");
    assert(!update().bell);
    assert(!reminder.request(bell));
    assert(reminder.choose(choices, 1));
    session.track("passenger");
    assert.equal(update().target.index, 1);
  }
});

test("stale controls cannot silently select a different stop or a new ride on the same pattern", () => {
  const { session, vehicle, reminder, route, update } = fixture();
  const old = update();
  update({ ...route, next: 1 });
  assert(!reminder.request(old.bell));
  assert(!reminder.choose(old.choices, 1));
  const current = update();
  assert(!reminder.choose(current.choices, NaN));
  assert(!reminder.choose(current.choices, 2));
  assert(reminder.choose(current.choices, 0));
  session.select(vehicle, true);
  session.track("passenger");
  assert(!update().target);
  assert(!reminder.choose(current.choices, 0));
});

test("arrival highlights only the requested call and passed reminders expire on a monotonic clock", () => {
  const { reminder, route, update } = fixture();
  assert(reminder.request(update().bell));
  update();
  const at = { ...route, distance: 300, next: 1 };
  const here = update(at, { stop: "West" });
  assert(here.arrived && !here.target && !here.chime);
  assert(!update(at).arrived);
  assert(reminder.choose(update(at).choices, 1));
  const near = { ...at, distance: 500 };
  assert(update(near).chime);
  assert(!update(near).chime);
  const past = { ...at, next: 2, distance: 700 };
  assert.equal(update(past, undefined, 12, 100).status, "Passed");
  assert(update(past, undefined, 12, 8099).target);
  assert(!update(past, undefined, 12, 8100).target);
});
