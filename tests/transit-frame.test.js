import { test } from "node:test";
import assert from "node:assert/strict";
import { createBoarding } from "../application/boarding.js";
import { createNavigation } from "../application/navigation.js";
import { createRideEntry } from "../application/ride-entry.js";
import { Session } from "../application/session.js";
import { createTransitFrame } from "../application/transit-frame.js";

const vehicle = {
  id: "7",
  mode: "tram",
  line: "7",
  to: "Centre",
  time: 10,
  x: 1,
  z: 2,
};

function fixture({ crossing = false, link, seek = assert.fail } = {}) {
  const session = new Session();
  const entry = createRideEntry(createNavigation(), seek, link);
  const reads = [];
  const commits = [];
  const boarding = createBoarding({
    ready: () => true,
    prepare: assert.fail,
    reachable: () => session.walking && { station: "pole:H2041" },
    enter(v, options) {
      // Selection and the transfer UI query the published sample synchronously.
      const state = transit.serviceState();
      assert.ok(state.vehicles.includes(v));
      commits.push({ v, time: state.time, second: transit.second });
      session.select(v, state.online, options);
      session.track("passenger");
    },
  });
  let frame;
  const transit = createTransitFrame({
    entry,
    boarding,
    session,
    crossing,
    read(now, view) {
      reads.push(view.rideSource);
      return frame;
    },
    arrive(arrival, now) {
      if (arrival.kind === "intro")
        boarding.begin(arrival.vehicle, transit.current.online, "intro", now);
      else {
        session.select(arrival.vehicle, transit.current.online);
        session.track(arrival.view);
      }
    },
  });
  function sample(time, vehicles, online = false, connected = true) {
    frame = {
      time,
      vehicles,
      online,
      connected,
      draw: vehicles,
      actors: connected ? vehicles : [],
    };
    const result = transit.sample(1000 + reads.length * 100, { x: 0, z: 0 });
    assert.equal(result.feed, frame);
    return result;
  }
  return { session, entry, boarding, commits, sample, reads };
}

test("a warm introductory ride seeks before reading and commits on that one sample", () => {
  const f = fixture({ seek: () => vehicle });
  const pose = { ...vehicle, x: 20 };
  f.entry.introduce();
  const result = f.sample(10.3, [pose]);
  assert.deepEqual(f.reads, [false]);
  assert.deepEqual(f.commits, [{ v: pose, time: 10.3, second: 10 }]);
  assert.equal(result.vehicle, pose);
  assert.equal(f.session.observed, pose);
  assert.equal(f.session.rideSource, false);
  assert.equal(f.entry.pending, false);
  assert.equal(f.boarding.pending, false);
});

test("only the selection that crossed the end of a recording can expire there", () => {
  const f = fixture({ crossing: true });
  f.session.select(vehicle, false);
  f.session.track("passenger");
  f.sample(45, [vehicle]);
  f.boarding.begin(vehicle, false, "direct", 1050);
  const next = { ...vehicle, x: 3 };
  assert.equal(f.sample(10, [next]).vehicle, next);
  assert.equal(f.session.loss, undefined);
  assert.equal(f.sample(9, [next]).vehicle, undefined);
  assert.equal(f.session.loss, "crossing");
});

test("a crossing link takes ownership after waiting for the recording", () => {
  const f = fixture({ crossing: true, link: { crossing: true } });
  f.sample(90, []);
  f.entry.loaded(vehicle);
  assert.equal(f.sample(12, [vehicle]).vehicle, vehicle);
  assert.equal(f.session.loss, undefined);
  assert.equal(f.sample(13, []).vehicle, undefined);
  assert.equal(f.session.loss, "crossing");
  assert.deepEqual(f.reads, [false, false, false]);
});

test("a held rider and the street both see the same reconnect boundary", () => {
  const f = fixture();
  f.session.navigate("walk");
  f.boarding.begin(vehicle, true, "walk", 900, "pole:H2041");
  const first = f.sample(10, [vehicle], true);
  assert.equal(first.vehicle, vehicle);
  const gap = f.sample(11, [], true, false);
  assert.ok(gap.waitingChanged);
  assert.equal(f.session.observed, undefined);
  assert.deepEqual(gap.feed.actors, []);
  assert.equal(f.session.display(gap.feed.draw)[0], gap.vehicle);
  assert.equal(f.sample(12, [], true, false).waitingChanged, false);
  const resumed = { ...vehicle, time: 13, x: 12 };
  const recovery = f.sample(13, [resumed], true);
  assert.ok(recovery.waitingChanged);
  assert.equal(recovery.vehicle, resumed);
  assert.equal(f.commits.length, 1);
  assert.deepEqual(f.reads, [true, true, true, true]);
});
