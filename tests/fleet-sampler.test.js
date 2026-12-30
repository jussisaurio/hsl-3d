// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createFleetSampler } from "../infrastructure/fleet-sampler.js";
import { interpolate } from "../timeline.js";
import { Session } from "../application/session.js";
import { createStreetPlatform } from "../application/street-platform.js";
import { hopCandidate, hopRange } from "../domain/ride-candidates.js";

function bus(id, x = 0, time = 100) {
  const fix = { x, z: 0, angle: 0, speed: 5, time, line: "67", to: "Centre" };
  return { id, mode: "bus", points: [fix], pose: {} };
}
const view = { x: 0, z: 0, distance: 1000 };
const away = Array(4).fill({ normal: { x: -1, y: 0, z: 0 }, constant: 0 });
function fixture(...streams) {
  const fleet = new Map(streams.map((v) => [v.id, v]));
  const calls = [];
  const sample = createFleetSampler((stream, frame) => {
    calls.push(stream.id);
    return interpolate(stream, frame.time, frame.online);
  });
  return {
    calls,
    fleet,
    read(time, props = {}, camera = view) {
      calls.length = 0;
      return sample(
        fleet,
        { online: true, connected: true, time, batch: 1, ...props },
        camera,
      );
    },
  };
}
const ids = (vehicles) => vehicles.map((v) => v.id);

test("expiry during an idle sweep leaves no stale entry in either index", () => {
  const expired = bus("past", 0, 65);
  const { read, calls } = fixture(
    bus("first"),
    expired,
    bus("last"),
    bus("far", 9000),
  );
  assert.deepEqual(ids(read(100).vehicles), ["first", "past", "last", "far"]);
  const partial = read(100.1);
  assert.deepEqual(calls, ["first", "past", "last"]);
  assert.deepEqual(ids(partial.vehicles), ["first", "last", "far"]);
  assert.deepEqual(ids(partial.draw), ["first", "last"]);
  assert.deepEqual(ids(partial.actors), ["first", "last"]);
  expired.points.push({ ...expired.points[0], time: 100.2 });
  const resumed = read(100.2);
  assert.deepEqual(ids(resumed.vehicles), ["first", "past", "last", "far"]);
  assert.deepEqual(ids(resumed.actors), ["first", "past", "last"]);
  assert.deepEqual(calls, ["first", "past", "last", "far"]);
});

test("a stationary camera sees a new batch replacing the same fleet number", () => {
  const { read, fleet } = fixture(bus("same", 9000));
  assert.equal(read(100).actors.length, 0);
  const replacement = bus("same", 2);
  replacement.points[0].line = "78";
  fleet.set("same", replacement);
  const next = read(100.01, { batch: 2 });
  assert.equal(next.vehicles[0], replacement.pose);
  assert.equal(next.actors[0].line, "78");
  assert.equal(next.draw[0].x, 2);
});

test("a batch of live reports looks only at those who reported", () => {
  const near = bus("near"), far = bus("far", 9000), other = bus("other", 9100);
  const fleet = new Map([near, far, other].map((v) => [v.id, v])), calls = [];
  // Each stands where it last reported.
  const sample = createFleetSampler((stream) => {
    calls.push(stream.id);
    return stream.gone ? undefined : Object.assign(stream.pose, stream.points.at(-1), { id: stream.id, mode: "bus" });
  });
  const read = (time, batch, ...reported) => {
    calls.length = 0;
    return sample(fleet, { online: true, connected: true, time, batch, reported: new Set(reported) }, view);
  };
  const report = (stream, x, time) => stream.points.push({ ...stream.points[0], x, time });
  read(100, 1);
  report(far, 9001, 100.02);
  let next = read(100.02, 2, far);
  assert.deepEqual(calls, ["far", "near"]);
  assert.deepEqual(ids(next.actors), ["near"]);
  assert.deepEqual(ids(next.vehicles), ["near", "far", "other"]);
  // One that turns up somewhere else is there at once and stays in the short list.
  report(other, 3, 100.03);
  next = read(100.04, 3, other);
  assert.deepEqual(ids(next.actors), ["near", "other"]);
  next = read(100.05, 3);
  assert.deepEqual(calls, ["near", "other"]);
  assert.deepEqual(ids(next.draw), ["near", "other"]);
  // One that is gone leaves the list of the city in the same picture.
  far.gone = true;
  assert.deepEqual(ids(read(100.055, 4, far).vehicles), ["near", "other"]);
  read(100.057, 4);
  // It is back, and a new stream stands under a known number: neither is in the list.
  far.gone = false;
  assert.deepEqual(ids(read(100.06, 5, far).vehicles), ["near", "far", "other"]);
  const heir = bus("near", 2);
  fleet.set("near", heir);
  next = read(100.07, 6, heir);
  assert.equal(calls.length, 3);
  assert.equal(next.vehicles[0], heir.pose);
  // The whole city is still looked at now and then.
  read(100.3, 7, heir);
  assert.equal(calls.length, 2);
  read(100.58, 8, heir);
  assert.equal(calls.length, 3);
});

test("turning away changes only draw membership and retains the suggested line", () => {
  // It rolls on a little while no new report comes.
  const near = bus("offer", hopRange.first.retain - 1);
  const { read, calls } = fixture(near, bus("offscreen", 3200));
  const first = read(100);
  const previous = { ...first.actors[0] };
  assert.deepEqual(ids(first.draw), ["offer", "offscreen"]);
  const culled = read(100.1, {}, { ...view, planes: away });
  assert.deepEqual(ids(culled.draw), ["offer"]);
  assert.deepEqual(ids(culled.actors), ["offer", "offscreen"]);
  assert.deepEqual(calls, ["offer", "offscreen"]);
  assert.equal(
    hopCandidate(culled.actors, 100, 0, 0, "", new Set(), previous),
    near.pose,
  );
  const visible = read(100.2);
  assert.deepEqual(ids(visible.draw), ["offer", "offscreen"]);
  assert.deepEqual(ids(visible.actors), ["offer", "offscreen"]);
});

test("a disconnected seat can render a held pose without simulating an open bus", () => {
  const { read } = fixture(bus("held"));
  const session = new Session();
  const platform = createStreetPlatform({});
  const first = read(100);
  const pose = first.vehicles[0];
  Object.assign(pose, { doors: 1, speed: 0 });
  session.select(pose, true);
  session.track("passenger");
  platform.sample(first, 1, 1000, []);
  assert.deepEqual(platform.open, [pose]);
  const gap = read(100.1, { connected: false });
  session.sample(gap, 1100);
  assert(session.held);
  assert.deepEqual(gap.actors, []);
  assert.deepEqual(gap.vehicles, [pose]);
  assert.deepEqual(session.display(gap.draw), [session.pose]);
  assert.notEqual(session.pose, pose);
  platform.sample(gap, 1.1, 1000, []);
  assert.deepEqual(platform.open, []);
  assert.equal(platform.doors.value(pose), 0);
  assert.deepEqual(platform.vehicles, []);
  assert.deepEqual(
    ids(read(100.2, { online: false, connected: false }).actors),
    ["held"],
  );
});

test("a future live pose can draw but cannot act or move a reconnecting rider", () => {
  const stream = bus("ahead", 10, 102);
  const { read } = fixture(stream);
  const session = new Session();
  const original = { ...stream.points[0], x: 1, time: 99, id: stream.id, mode: stream.mode };
  session.select(original, true);
  session.track("passenger");
  const early = read(100);
  assert.deepEqual(ids(early.draw), ["ahead"]);
  assert.deepEqual(early.actors, []);
  assert.equal(session.sample(early, 0).x, 1);
  assert.equal(session.observed, undefined);
  const current = read(102);
  assert.deepEqual(ids(current.actors), ["ahead"]);
  assert.equal(session.sample(current, 2000).x, 10);
  assert.equal(session.observed, stream.pose);
});

function recordedBus(id, count = 10) {
  const v = bus(id, 9000);
  v.points = Array.from({ length: count }, (_, i) => ({
    ...v.points[0], time: 100 + 3 * i, z: -15 * i,
  }));
  return v;
}

test("between sweeps a bounded slice of the recording prepares without moving vehicles", () => {
  const buses = Array.from({ length: 40 }, (_, i) => recordedBus(String(i)));
  const { calls, read } = fixture(...buses);
  const replay = { online: false, connected: false };
  const prepared = () => buses.filter(v => v.points[2].knot).length;
  read(101.9, replay);
  assert.equal(prepared(), 0);
  const poses = buses.map(v => ({ ...v.pose }));
  for (const [time, count] of [[102, 16], [102.1, 32], [102.2, 40]]) {
    read(time, replay);
    assert.deepEqual(calls, []);
    assert.equal(prepared(), count);
    assert.deepEqual(buses.map(v => v.pose), poses);
    assert(buses.every(v => v.cursor === 0 && !v.points[3].knot));
  }
  // An ordinary interpolator without preparation, including after a seek.
  const reference = recordedBus("0");
  interpolate(reference, 101.9, false);
  for (const time of [103, 103.6, 105, 100, 103.2]) {
    read(time, replay);
    assert.deepEqual(buses[0].pose, interpolate(reference, time, false));
  }
});

test("live fixes, unfinished recording tails and future kerb positions stay unplanned", () => {
  const live = recordedBus("live");
  const { read } = fixture(live);
  read(102);
  read(102.1);
  assert(!live.points[2].knot);
  const tail = recordedBus("tail", 7), stop = recordedBus("stop"), ready = recordedBus("ready");
  stop.points[2].speed = 0;
  const playback = fixture(tail, stop, ready);
  for (const time of [102, 102.1]) playback.read(time, { online: false, connected: false });
  assert(ready.points[2].knot);
  assert(!tail.points[2].knot);
  assert(!stop.points[2].knot);
});
