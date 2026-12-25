// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createBoarding } from "../application/boarding.js";
import { createNavigation } from "../application/navigation.js";
import { createRideEntry } from "../application/ride-entry.js";
import { createRideSelection } from "../application/ride-selection.js";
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

function fixture({
  crossing = false,
  link,
  seek = assert.fail,
  ready = () => true,
  prepare = assert.fail,
} = {}) {
  const session = new Session();
  const navigation = createNavigation();
  const entry = createRideEntry(navigation, seek, link);
  const reads = [];
  const commits = [];
  const boarding = createBoarding({
    ready,
    prepare,
    reachable: () => session.walking && { station: "pole:H2041" },
    enter(v, options) {
      // Selection and the transfer UI query the published sample synchronously.
      const state = transit.serviceState();
      assert.ok(state.vehicles.includes(v));
      commits.push({ v, time: state.time, second: transit.second });
      rides.selectVehicle(v, { ...options, view: "passenger" });
    },
  });
  const updates = [];
  const rides = createRideSelection({
    session,
    navigation,
    boarding,
    online: () => transit.current.online,
    prepareSelection() {},
    stopSteering: () => session.navigate("pan"),
    publish: (change) => updates.push(change),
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
        boarding.begin(arrival.vehicle, transit.current, "intro", now);
      else {
        rides.selectVehicle(arrival.vehicle, { view: arrival.view });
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
  return {
    session,
    entry,
    boarding,
    commits,
    sample,
    reads,
    rides,
    navigation,
    updates,
  };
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
  f.boarding.begin(vehicle, { online: false, vehicles: [vehicle] }, "direct", 1050);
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
  f.boarding.begin(vehicle, { online: true, connected: true, time: 10, vehicles: [vehicle] }, "walk", 900, "pole:H2041");
  const first = f.sample(10, [vehicle], true);
  assert.equal(first.vehicle, vehicle);
  const gap = f.sample(11, [], true, false);
  assert.ok(gap.waitingChanged);
  assert.equal(gap.lost, undefined);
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

test("service loss retires only the old visit while another boarding warms", () => {
  let ready = false,
    releases = 0;
  const f = fixture({ ready: () => ready, prepare: () => () => releases++ });
  const next = { ...vehicle, id: "another" };
  f.rides.selectVehicle(vehicle);
  f.rides.trackCamera("passenger");
  f.boarding.begin(next, { online: false, vehicles: [next] }, "direct", 900);
  const reassigned = { ...vehicle, to: "Depot" };
  const { lost } = f.sample(11, [reassigned, next]);
  assert.equal(lost.reason, "reassigned");
  assert.equal(f.rides.retire(lost), undefined);
  assert(!f.session.selected);
  assert(f.boarding.pending);
  assert.equal(releases, 0);
  assert.equal(f.updates.at(-1).chasingChanged, true);
  ready = true;
  const result = f.sample(12, [next]);
  assert.equal(result.vehicle, next);
  assert.equal(result.lost, undefined);
  assert.equal(releases, 1);
  assert(f.session.passenger);
  assert.equal(f.commits.length, 1);
});

test("expiry cannot cancel foreground work or retire a new selection of the same fleet number", async () => {
  const f = fixture();
  f.rides.selectVehicle(vehicle);
  const load = Promise.withResolvers();
  let shown;
  const menu = f.navigation.open(
    () => load.promise,
    (value) => (shown = value),
    assert.fail,
  );
  const { lost } = f.sample(11, []);
  f.rides.retire(lost);
  assert(f.navigation.pending);
  load.resolve("trips");
  await menu;
  assert.equal(shown, "trips");
  f.rides.selectVehicle(vehicle);
  const count = f.updates.length;
  f.rides.retire(lost);
  assert.equal(f.updates.length, count);
  assert.equal(f.session.observed, vehicle);
});

test("camera commands cancel competing work only when the view is supported", async () => {
  const f = fixture();
  f.rides.selectVehicle(vehicle);
  const waiting = f.navigation.open(
    () => new Promise(() => {}),
    assert.fail,
    assert.fail,
  );
  f.rides.trackCamera("unknown");
  assert(f.navigation.pending);
  f.rides.trackCamera("passenger", { pass: true });
  assert(!f.navigation.pending);
  await waiting;
  assert(f.updates.at(-1).enteredRide);
  assert.deepEqual(f.updates.at(-1).options, { pass: true });
  f.rides.trackCamera("operator");
  assert(!f.updates.at(-1).enteredRide);
  assert(!f.updates.at(-1).selectionChanged);
  f.rides.untrack();
  assert.equal(f.session.view, "pan");
  assert.equal(f.session.observed, vehicle);
  assert(f.updates.at(-1).chasingChanged);
});

test("a replay crossing loss is reported only once", () => {
  const f = fixture({ crossing: true });
  f.rides.selectVehicle(vehicle);
  f.rides.trackCamera("passenger");
  assert.equal(f.sample(25, [vehicle]).lost, undefined);
  const { lost } = f.sample(1, [vehicle]);
  assert.equal(f.rides.retire(lost), "End of recorded ride");
  assert.equal(f.rides.retire(lost), undefined);
  assert.equal(f.sample(2, []).lost, undefined);
});

test("boarding publishes one final camera state and retains a recorded Walk transfer", () => {
  const f = fixture();
  f.session.navigate("walk", { id: "previous", visit: true, online: false });
  f.boarding.begin(vehicle, { online: false, vehicles: [vehicle] }, "transfer", 900, "pole:H2041");
  f.sample(10, [vehicle]);
  assert.equal(f.updates.length, 1);
  assert(f.updates[0].enteredRide && f.updates[0].options.pass);
  assert(f.session.selection.visit);
  assert(f.session.passenger);
  const old = f.session.selection;
  assert.equal(f.rides.selectVehicle(vehicle, { view: "unknown" }), false);
  assert.equal(f.session.selection, old);
  assert.equal(f.updates.length, 1);
  f.rides.selectVehicle(
    { ...vehicle, id: "replacement" },
    { view: "passenger" },
  );
  assert.equal(f.updates.length, 2);
  assert(f.updates[1].enteredRide);
  assert(f.updates[1].selectionChanged);
  assert.equal(f.updates[1].chasingChanged, false);
});
