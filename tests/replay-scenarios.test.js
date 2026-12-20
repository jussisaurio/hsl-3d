import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { recordedRides, rideFor, rideSpan, crossingChapter, replaySpan, replaySecond } from "../domain/replay.js";
import { sameService } from "../domain/service.js";

async function loadFeed(t, rows) {
  const events = { addEventListener() {} };
  globalThis.document = globalThis.window = events;
  t.after(() => {
    delete globalThis.window;
    delete globalThis.document;
  });
  t.mock.method(globalThis, "fetch", async path =>
    new Response(rows ? JSON.stringify(rows) : readFileSync("public" + path)));
  return import("../feed.js?case=" + encodeURIComponent(t.name));
}

for (const ride of recordedRides) test("recording opens the advertised " + ride.mode + " " + ride.line, async t => {
  const feed = await loadFeed(t);
  const target = await feed.connect(false, rideFor(ride.mode, ride.line));
  assert.equal(target, ride);
  const { from, until } = feed.replayWindow();
  assert.equal(from, ride.departure + 4);
  assert(until > from);
  const sample = feed.read(performance.now(), { x: 0, z: 0 });
  assert.equal(sample.online, false);
  const pose = sample.vehicles.find(v => sameService(v, target));
  assert(pose);
  assert.equal(pose.doors, null);
  assert.equal(pose.acceleration, null);
});

test("missing requested trip leaves the rest of the replay playable", async t => {
  const feed = await loadFeed(t);
  await assert.rejects(feed.connect(false, { ...rideFor("bus"), id: "missing" }), /unavailable/);
  const frame = feed.read(performance.now(), { x: 0, z: 0 });
  assert(Number.isFinite(frame.time) && frame.vehicles.length);
});

test("a replacement scenario selects only its continuous service", () => {
  const ride = { mode: "bus", id: "new", line: "77", to: "Town", departure: 30 };
  const lookup = new Map([[ride.id, { mode: ride.mode, points: [30, 35, 40, 50, 60]
    .map(time => ({ time, line: ride.line, to: time === 50 ? "Other" : ride.to })) }]]);
  assert.equal(rideFor("bus", "77", [ride]), ride);
  assert.equal(rideFor("bus", "78", [ride]), undefined);
  assert.deepEqual(rideSpan(ride, lookup), replaySpan(30, 40));
  for (const change of [{ mode: "tram" }, { to: "Other" }, { departure: 55 }])
    assert.equal(rideSpan({ ...ride, ...change }, lookup), undefined);
  assert.equal(replaySecond(replaySpan(30, 30), 20), 30);
  assert.equal(replaySecond(replaySpan(30, 35), 11), 31);
  assert.throws(() => replaySpan(35, 30));
});

test("crossing chapters resolve a ferry by identity irrespective of fleet order", () => {
  const data = { approach: 40, arrival: 74, reverse: 80, rows: [
    [10, "tram", "tram"], [11, "ferry", "boat"], [100, "ferry", "boat"],
  ] };
  for (const [chapter, start] of [["island", 10], ["arrival", 50], [undefined, 40]]) {
    const voyage = crossingChapter(data, chapter);
    assert.equal(voyage.id, "boat");
    assert.equal(voyage.span.start, start);
  }
  data.rows.push([102, "ferry", "second"]);
  assert.throws(() => crossingChapter(data), /ambiguous/);
  assert.equal(crossingChapter({ ...data, ferryId: "second" }).id, "second");
});

test("the public replay reader samples recorded instruments without claiming to be live", async t => {
  const row = [100, "bus", "replay", "A", "Town", 60.17, 24.94, 0, 0, 10, 123, 1, -0.5, "001"];
  const rows = [100, 104, 110, 125].map(time => [time, ...row.slice(1)]);
  const feed = await loadFeed(t, rows);
  const target = await feed.connect(false,
    { mode: "bus", id: "replay", line: "A", to: "Town", departure: 100 });
  const now = performance.now();
  const frame = feed.read(now, { x: 0, z: 0 });
  assert.equal(frame.online, false);
  assert.equal(frame.vehicles[0].doors, 1);
  assert.equal(frame.vehicles[0].acceleration, -0.5);
  assert.equal(feed.history(target.id, false).points[0].routeId, "001");
  assert.equal(feed.history(target.id, false).points[0].nextStop, 123);
  const stale = feed.read(now + 4500, { x: 0, z: 0 });
  assert.equal(stale.vehicles[0].doors, null);
  assert.equal(stale.vehicles[0].acceleration, null);
});

for (const ambiguous of [false, true]) test("raw crossing with " +
  (ambiguous ? "multiple vessels keeps a usable clock" : "one vessel selects that ferry"), async t => {
  const rows = [100, 105, 110].flatMap(time =>
    (ambiguous ? ["a", "b"] : ["a"]).map(id =>
      [time, "ferry", id, "19", "Island", 60.17, 24.94, 0, 0, 0]));
  const feed = await loadFeed(t, rows);
  if (ambiguous) await assert.rejects(feed.connect(true), /ambiguous/);
  else assert.equal((await feed.connect(true)).id, "a");
  assert(Number.isFinite(feed.read(performance.now(), { x: 0, z: 0 }).time));
});
