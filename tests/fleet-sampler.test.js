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
