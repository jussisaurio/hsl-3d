// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { initialRideView } from "../application/ride-view.js";
import { Session } from "../application/session.js";
import { appendLive } from "../infrastructure/vehicle-stream.js";
import { interpolate } from "../timeline.js";

const bus = {
  id: "vehicle",
  line: "67",
  mode: "bus",
  to: "Centre",
  x: 1,
  z: 2,
  angle: 30,
  time: 10,
  speed: 3,
};
const feed = (v, online = true) => ({
  online,
  connected: true,
  time: 10,
  vehicles: v ? [v] : [],
});
function ride(v = bus, online = true) {
  const session = new Session();
  session.select(v, online);
  assert(session.track("operator"));
  return session;
}

test("inspection preserves walking until a valid camera takes ownership", () => {
  const s = new Session();
  assert(!s.track("passenger"));
  s.navigate("walk");
  s.select(bus, true);
  assert(s.walking);
  assert(!s.track("railSide"));
  assert(s.walking);
  assert(s.track("passenger"));
  assert(s.seated && s.chasing && !s.steering);
  s.releaseFollow();
  assert(s.seated);
  s.track("follow");
  s.releaseFollow();
  assert.equal(s.view, "pan");
  assert.equal(s.selected, bus.id);
  s.navigate("walk");
  assert(!s.selected);
  assert.throws(() => s.navigate("operator"));
  // Where the metro has no rails there is no body, so no seat either.
  s.select({ ...bus, mode: "metro", surfaced: false }, true);
  assert(!s.track("cab"));
  assert(s.track("follow"));
});

test("reused mutable feed objects cannot move a held seat or become a boarding candidate", () => {
  const v = { ...bus, hinges: [1], railOffsets: [2], doors: 1 };
  const s = ride(v);
  v.hinges[0] = 4;
  v.railOffsets[0] = 6;
  v.x = 5;
  const stale = { ...feed(v), connected: false };
  const held = s.sample(stale, 100);
  assert.equal(s.observed, undefined);
  assert.equal(s.pose, held);
  assert.equal(held.x, 1);
  assert.deepEqual(held.hinges, [1]);
  assert.deepEqual(held.railOffsets, [2]);
  assert.equal(held.doors, null);
  assert.equal(held.speed, null);
  const display = s.display(stale.vehicles);
  assert.deepEqual(display, [held]);
  assert.deepEqual(stale.vehicles, [v]);
  assert.equal(v.speed, 3);
  assert(s.track("passenger"));
  assert(s.held);
  assert.equal(s.sample(feed(v), 200), v);
  assert(!s.held);
  assert.equal(s.observed, v);
  assert.equal(s.pose, v);
  assert.equal(display.length, 1);
  assert.equal(s.view, "passenger");
});

test("live reconnect gets a fresh window after suspension, replay can wait across a loop", () => {
  const s = ride();
  assert(s.sample(feed(null), 0));
  s.resume(90000);
  assert(s.sample(feed(null), 149999));
  assert.equal(s.sample(feed(null), 150000), undefined);
  assert.equal(s.loss, "expired");
  const recorded = ride(bus, false);
  assert(recorded.sample(feed(null, false), 0));
  assert(recorded.sample(feed(null, false), 300000));
  assert.equal(recorded.sample(feed(bus, false), 300001), bus);
  assert(recorded.operator);
});

test("a live reassignment reaches the rider even when line and destination are unchanged", () => {
  const streams = new Map();
  function sample(time, mode) {
    appendLive(streams, time, mode, bus.id, bus.line, bus.to, 60.17, 24.94, 30, 2);
    return interpolate(streams.get(bus.id), time, true);
  }
  const session = ride(sample(10, "bus"));
  session.sample(feed(null), 0);
  assert.equal(session.sample({ ...feed(sample(11, "tram")), time: 11 }, 1), undefined);
  assert.equal(session.loss, "reassigned");
});

test("a reused fleet number cannot transfer a rider across services or sources", () => {
  for (const change of [{ line: "68" }, { to: "Depot" }, { mode: "train" }]) {
    const v = { ...bus };
    const s = ride(v);
    s.sample(feed(null), 0);
    Object.assign(v, change);
    assert.equal(s.sample(feed(v), 1), undefined);
    assert.equal(s.loss, "reassigned");
  }
  const s = ride();
  assert.equal(s.sample(feed(bus, false), 0), undefined);
  assert.equal(s.loss, "source");
});

test("ferry can turn around on its line until the recording ends", () => {
  const ferry = { ...bus, mode: "ferry" };
  const s = ride(ferry, false);
  const back = { ...ferry, to: "Island" };
  assert.equal(s.sample(feed(back, false), 0), back);
  assert.equal(s.sample(feed(back, false), 1, true), undefined);
  assert.equal(s.loss, "crossing");
});

test("initial URL views are scoped to one ride", () => {
  assert.equal(initialRideView("bus", "seat"), "operator");
  assert.equal(initialRideView("train", "seat"), "passenger");
  assert.equal(initialRideView("train", "side"), "railSide");
  assert.equal(initialRideView("ferry", "deck", true), "alongside");
  assert.equal(initialRideView("ferry", null, true), "chase");
  assert.equal(initialRideView("tram", "side"), "alongside");
});

test("cached and uncached motion cannot drift towards a future assignment", () => {
  const next = { ...bus, time: 20, to: "Depot", x: 300 };
  const stream = { id: bus.id, mode: bus.mode, pose: {}, points: [bus, next] };
  for (const time of [10, 14, 19.99, 20, 13]) {
    const pose = interpolate(stream, time, true);
    assert.equal(pose.x, time < 20 ? bus.x : next.x);
    assert.equal(pose.to, time < 20 ? bus.to : next.to);
  }
});

test("every reported mode has an orbit and only supported ride commands", async () => {
  const { modes } = await import("../domain/transit-modes.js");
  for (const mode of modes) {
    const s = new Session();
    s.select({ ...bus, mode }, true);
    assert(s.canTrack("follow"), mode);
    assert.equal(s.canTrack("cab"), ["bus", "tram", "train", "metro"].includes(mode));
    assert(s.canTrack("passenger"), mode);
    assert.equal(s.canTrack("railSide"), mode === "train");
    assert.equal(s.canTrack("front"), ["tram", "bus"].includes(mode));
    assert(!s.track("unknown"));
    assert.equal(s.view, "pan");
  }
});

test("inspecting another vehicle cannot replace a recorded platform with Live", () => {
  const s = new Session();
  s.select(bus, false, { visit: true });
  assert(s.track("passenger"));
  const exit = s.stopRide;
  s.select(null);
  s.navigate("walk", exit);
  assert.equal(s.lastExit, bus.id);
  assert.equal(s.rideSource, false);
  s.select({ ...bus, id: "tram", mode: "tram" }, false);
  assert.equal(s.rideSource, false);
  assert(!s.returnLive(true, false));
  s.select(null);
  assert.equal(s.rideSource, false);
  assert(!s.returnLive(false, false));
  assert(!s.returnLive(true, true));
  assert(s.returnLive(true, false));
  assert.equal(s.lastExit, undefined);
  assert.equal(s.rideSource, undefined);
  assert(s.walking);
});

test("a transfer carries the platform source but switching to Fly ends the visit", () => {
  const s = new Session();
  s.select(bus, false, { visit: true });
  s.track("passenger");
  s.navigate("walk", s.stopRide);
  s.select({ ...bus, id: "next" }, false);
  s.navigate("pan");
  s.track("passenger");
  s.navigate("walk", s.stopRide);
  assert.equal(s.lastExit, "next");
  assert.equal(s.rideSource, false);
  s.navigate("fly");
  s.navigate("walk");
  assert.equal(s.lastExit, undefined);
  assert.equal(s.rideSource, undefined);
});

test("an automatic offline fallback cannot exclude a live vehicle with the same fleet id", () => {
  const s = ride(bus, false);
  s.navigate("walk", s.stopRide);
  assert.equal(s.lastExit, bus.id);
  assert.equal(s.rideSource, undefined);
  s.sample(feed(bus), 10);
  assert.equal(s.lastExit, undefined);
});

test("filtering a ride pins only its own vehicle without changing actors or selection", () => {
  const s = ride();
  const tram = { ...bus, mode: "tram", id: "tram" };
  const other = { ...bus, id: "another" };
  const actors = [other, tram, bus];
  const selection = s.selection;
  assert.deepEqual(s.display(actors, "tram"), [bus, tram]);
  assert.deepEqual(s.display([tram], "train"), [bus]);
  assert.deepEqual(actors, [other, tram, bus]);
  assert.equal(s.selection, selection);
  assert(s.operator);

  const changed = { ...bus, mode: "tram", x: 500 };
  const held = s.sample({ ...feed(changed), connected: false }, 0);
  assert.deepEqual(s.display([changed, tram], "tram"), [held, tram]);
  assert.equal(s.observed, undefined);
  assert.equal(s.sample(feed(bus), 1), bus);
  assert.equal(s.display(actors, ""), actors);
  s.select(null);
  assert.deepEqual(s.display(actors, "tram"), [tram]);
});

test("a held pose only retains service and geometry, never unrelated mutable feed fields", () => {
  const vessel = { ...bus, mode: "ferry", reverse: true, bend: 1, ais: true,
    routeId: "1019", nextStop: 555, extra: { speed: 20 } };
  const s = new Session();
  s.select(vessel, true);
  assert(s.track("passenger"));
  const held = s.sample(feed(null), 0);
  assert.equal(held.reverse, true);
  assert.equal(held.routeId, "1019");
  assert.equal(held.nextStop, undefined);
  assert.equal(held.extra, undefined);
  assert.equal(held.ais, undefined);
  const resumed = { ...bus, mode: "ferry" };
  s.sample(feed(resumed), 1);
  const next = s.sample(feed(null), 2);
  assert.equal(next.reverse, undefined);
  assert.equal(next.routeId, undefined);
});

test("an inspection expires with its draw pose, a followed vehicle gets reconnect grace", () => {
  const session = new Session();
  session.select(bus, true);
  assert(session.sample({ ...feed(bus), time: 25 }, 0));
  assert(session.held);
  assert.equal(session.sample(feed(null), 10), undefined);
  assert.equal(session.loss, undefined);
  assert(ride().sample(feed(null), 10));
});
