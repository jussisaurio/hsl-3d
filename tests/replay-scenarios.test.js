// One of the quick checks: npm run test:contracts
import { createReplay } from "../application/replay.js";
import { loadPackedReplay } from "../infrastructure/packed-replay.js";
import { packReplay } from "../replay-codec.js";
import { splitReplay } from "../replay-columns.js";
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

test("a missing departure cannot silently select a later trip or bridge a dropout", () => {
  const ride = { mode: "bus", id: "new", line: "77", to: "Town", departure: 30 };
  const lookup = (...times) => new Map([[ride.id, { mode: ride.mode,
    points: times.map(time => ({ time, line: ride.line, to: ride.to })) }]]);
  assert.equal(rideSpan(ride, lookup(90, 100)), undefined);
  assert.deepEqual(rideSpan(ride, lookup(30, 40, 76, 80)), replaySpan(30, 40));
  assert.equal(rideSpan(ride, lookup(30, 34, 70, 80)), undefined);
});

test("only the selected crossing vessel changes operating end", async t => {
  const rows = [100, 105, 110, 115].flatMap(time =>
    ["other", "ship"].map(id =>
      [time, "ferry", id, "19", "Island", 60.17, 24.94, 0, 0, 0]));
  const feed = await loadFeed(t, { rows, approach: 100, reverse: 103, ferryId: "ship" });
  await feed.connect(true);
  const { vehicles } = feed.read(performance.now(), { x: 0, z: 0 });
  assert.equal(vehicles.find(v => v.id === "ship").reverse, true);
  assert.equal(vehicles.find(v => v.id === "other").reverse, false);
});

for (const direct of [true, false]) {
  for (const fault of ["offline", "truncated", "bad service", "none"]) {
    test("packed replay " + (direct ? "ride" : "opening") + " with tail fault " + fault, async t => {
      const rows = Array.from({ length: 60 }, (_, i) =>
        [100 + i, "bus", "vehicle", "A", "Town", 60.17, 24.94, 0, 0, 0]);
      const [{columns, ...metadata}, rest] = splitReplay(rows);
      const opening = packReplay(columns, {...metadata, hours: []});
      if (fault === "bad service") {
        // Fail after the opening and several tail rows have been staged.
        const [services, , keys] = rest;
        keys[keys.length - 1] = services.length;
      }
      const full = packReplay(rest);
      const streams = new Map(), replay = createReplay(streams);
      const gate = Promise.withResolvers();
      const ready = Promise.withResolvers();
      t.mock.method(globalThis, "fetch", async path => {
        if (path === "/replay-start.pack") return new Response(opening);
        assert.equal(path, "/replay.pack");
        await gate.promise;
        if (fault === "offline") return new Response(null, {status: 503});
        return new Response(fault === "truncated" ? full.subarray(0, -2) : full);
      });
      const task = loadPackedReplay(streams, replay, direct, ready.resolve);
      await ready.promise;
      assert.equal(streams.size, direct ? 0 : 1);
      gate.resolve();
      if (fault === "none") await task;
      else await assert.rejects(task, /HTTP 503|Truncated|Invalid replay service/);
      assert.equal(replay.window().until, fault === "none" ? 158 : 111);
      assert.equal(streams.get("vehicle").points.length, fault === "none" ? 60 : 14);
      assert(Number.isFinite(replay.time(performance.now())));
    });
  }
}

test("the rest of the recording is fetched at once, but stays packed until it is wanted", async t => {
  const rows = Array.from({ length: 60 }, (_, i) =>
    [100 + i, "bus", "vehicle", "A", "Town", 60.17, 24.94, 0, 0, 0]);
  const [{columns, ...metadata}, rest] = splitReplay(rows), asked = [];
  const packs = { "/replay-start.pack": packReplay(columns, {...metadata, hours: []}), "/replay.pack": packReplay(rest) };
  t.mock.method(globalThis, "fetch", async path => { asked.push(path); return new Response(packs[path]); });
  const streams = new Map(), replay = createReplay(streams), wanted = Promise.withResolvers();
  const task = loadPackedReplay(streams, replay, false, undefined, wanted.promise);
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.deepEqual(asked.sort(), Object.keys(packs));
  assert.equal(streams.get("vehicle").points.length, 14);
  wanted.resolve();
  await task;
  assert.equal(streams.get("vehicle").points.length, 60);
  assert.equal(replay.window().until, 158);
});

test("arrival skip moves the whole crossing and cannot run while suspended", () => {
  const replay = createReplay(new Map());
  const span = replaySpan(100, 300);
  replay.start(span, 1000, { id: "ship", reverse: 200 });
  const cue = { window: replay.window(), due: 215, observed: 105 };
  replay.pause(2000);
  assert.equal(replay.watchArrival(cue, 3000), undefined);
  assert.equal(replay.time(3000), 105);
  replay.resume(4000);
  assert.equal(replay.watchArrival(cue, 4000), true);
  assert.equal(replay.time(4000), 190);
  assert.equal(replay.watchArrival(cue, 4100), false);
  replay.start(span, 4500, { id: "another ship" });
  assert.equal(replay.watchArrival(cue, 4700), undefined);
  replay.start(span, 5000);
  assert.equal(replay.crossingFor("ship"), undefined);
  assert.equal(replay.watchArrival(cue, 5000), undefined);
});
