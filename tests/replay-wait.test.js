// One of the quick checks: npm run test:contracts
import { decodeStops } from "../street-stop-codec.js";
import { rideFor, rideSpan } from "../domain/replay.js";
import { appendRecorded } from "../infrastructure/vehicle-stream.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { recordedConnection } from "../application/recorded-connection.js";
test("ferry 19 clock counts down across the wrap to a recorded tram 2 stop", () => {
  const poles = decodeStops(JSON.parse(readFileSync("public/stops.json")));
  const rows = JSON.parse(readFileSync("public/replay.json"));
  const streams = new Map();
  for (const row of rows) appendRecorded(streams, ...row);
  const { from, until } = rideSpan(rideFor("ferry"), streams);
  const clock = { from, until, streams: [streams.get("40-437")] };
  const target = {
    mode: "tram",
    line: "2",
    row: poles.find((p) => p.code === "H0431"),
  };
  const route = recordedConnection(target, poles, clock);
  const wait = (time) => route.read(time, [])?.seconds;
  assert.equal(wait(from), 4);
  assert.equal(wait(until - 0.5), 5);
  assert.equal(wait(from + 50), 30);
  assert.equal(wait(until), undefined);
  assert.equal(
    recordedConnection(
      { ...target, to: "Wrong direction" },
      poles,
      clock,
    )?.read(from, []),
    undefined,
  );
  assert.equal(
    recordedConnection({ ...target, line: "2H" }, poles, clock)?.read(from, []),
    undefined,
  );
  assert.equal(
    recordedConnection(target, poles, { ...clock, until: from + 4 })?.read(
      from,
      [],
    ),
    undefined,
  );
});

import { createReplay } from "../application/replay.js";
import { arrivalSkip, crossingChapter, replaySpan } from "../domain/replay.js";
import { sample } from "../timeline.js";
import { ferryAccess, resolveConnection } from "../domain/landings.js";

const pole = { x: 50, z: 60, mode: "bus", code: "X", services: ["20"] };
const target = { row: pole, mode: "bus", line: "20" };
const fix = (time, to = "East", speed = 0) => ({
  time,
  line: "20",
  to,
  speed,
  x: 50,
  z: 60,
  angle: 90,
});
function stream(id, ...points) {
  return { id, mode: "bus", points };
}
function connection(streams, direction) {
  return recordedConnection({ ...target, to: direction }, [pole], {
    streams,
    from: 100,
    until: 400,
    crossing: true,
  });
}

test("a replay cue follows the actual stopped service even with a same-line vehicle first", () => {
  const match = stream("runner", fix(103, "East", 4), fix(122));
  const other = stream("other", fix(105, "West", 7), fix(121, "West"));
  const route = connection([other, match], "East via City");
  const bus = sample(match, 110, false);
  const vehicles = [sample(other, 110, false), bus];
  const cue = route.read(110, vehicles);
  assert.equal(cue.vehicle, bus);
  assert.equal(cue.seconds, 12);
  assert.equal(cue.vehicle.id, "runner");
  for (const patch of [
    { to: "West" },
    { line: "20B" },
    { mode: "tram" },
    { id: "other" },
    { time: 111 },
  ]) {
    assert.equal(route.read(110, [{ ...bus, ...patch }]).vehicle, undefined);
  }
  bus.to = "West";
  assert.equal(route.read(110, vehicles).vehicle, undefined);
});

test("a tied call, a loop, a long gap and a reassigned fleet number cannot supply an approach", () => {
  const a = stream("a", fix(100, "East", 4), fix(120));
  const b = stream("b", fix(120, "West"));
  const tied = connection([a, b]);
  const current = sample(a, 110, false);
  assert.equal(tied.read(110, [current]).seconds, 10);
  assert.equal(tied.read(110, [current]).vehicle, undefined);
  const wrapped = connection([a]).read(390, [{ ...current, time: 390 }]);
  assert.equal(wrapped.seconds, 30);
  assert.equal(wrapped.vehicle, undefined);
  const changed = stream(
    "a",
    fix(100, "East", 3),
    fix(111, "West", 2),
    fix(120),
  );
  const missing = stream("a", fix(100, "East", 4), fix(140));
  for (const s of [changed, missing])
    assert.equal(connection([s]).read(110, [current]).vehicle, undefined);
});

test("the ferry recording keeps the same connecting service across seek and actual approach", () => {
  const data = JSON.parse(readFileSync("public/crossing.json"));
  const poles = decodeStops(JSON.parse(readFileSync("public/stops.json")));
  const target = resolveConnection(ferryAccess.gates[0].connection, poles);
  const chapter = crossingChapter(data, "arrival");
  const streams = new Map();
  for (const row of data.rows) appendRecorded(streams, ...row);
  const replay = createReplay(streams);
  replay.start(chapter.span, 0, chapter);
  const route = recordedConnection(target, poles, replay.window());
  const now = 70000;
  const before = route.read(replay.time(now), []);
  assert(before.canSkip);
  assert(route.skip((cue) => replay.watchArrival(cue, now + 730)));
  assert(!route.skip(() => assert.fail("stale skip")));

  const time = replay.time(now + 730);
  const vehicles = [...streams.values()]
    .map((s) => sample(s, time, false))
    .filter(Boolean);
  const after = route.read(time, vehicles);
  assert(after.face);
  assert.equal(after.seconds, arrivalSkip.lead);
  assert.equal(after.vehicle.line, target.line);
  assert.equal(after.vehicle.to, "Messukeskus");
  assert(!after.canSkip);
  assert(!route.read(time, vehicles).face);
});

test("replacing a recording with the same end time retires its displayed skip", () => {
  const replay = createReplay([stream("bus", fix(210))]);
  const span = replaySpan(100, 300);
  replay.start(span, 0, { id: "boat" });
  const route = recordedConnection(target, [pole], replay.window());
  assert(route.read(105, []).canSkip);
  replay.start(span, 1000, { id: "boat" });
  assert.notEqual(route.window, replay.window());
  assert(!route.skip((cue) => replay.watchArrival(cue, 2000)));
  assert.equal(replay.time(2000), 105);
});

test("an alternate terminal frames the requested tram once its own approach appears", () => {
  const pole = { x: 50, z: 60, mode: "tram", code: "Y", services: ["9"] };
  const rows = [pole];
  const target = resolveConnection(
    { pole: "Y", mode: "tram", line: "9" },
    rows,
  );
  const route = (id) => ({
    mode: "tram",
    id,
    points: [fix(180, "West", 7), fix(210, "West")].map((p) => ({
      ...p,
      line: "9",
    })),
  });
  const a = route("a"),
    b = route("b");
  const replay = createReplay(new Map([[a.id, a]]));
  replay.start(replaySpan(100, 300), 0, { id: "boat" });
  const link = recordedConnection(target, rows, replay.window());
  assert(link.read(105, []).canSkip);
  assert(link.skip((cue) => replay.watchArrival(cue, 1000)));
  const now = replay.time(1000);
  const wrong = sample(b, now, false);
  assert.equal(link.read(now, [wrong]).vehicle, undefined);
  const right = sample(a, now, false);
  const arrival = link.read(now, [wrong, right]);
  assert.equal(arrival.vehicle, right);
  assert(arrival.face);
  assert(!link.read(now, [right]).face);
  const tie = recordedConnection(target, rows, {
    ...replay.window(),
    streams: [a, b],
  });
  assert.equal(tie.read(105, []).canSkip, false);
  assert(!tie.skip(() => assert.fail("Ambiguous stop must not seek")));
});

test("a delayed skip cannot cross the wait threshold or select the next loop", () => {
  const replay = createReplay([stream("bus", fix(210))]);
  replay.start(replaySpan(100, 300), 0, { id: "boat" });
  const link = recordedConnection(target, [pole], replay.window());
  assert(link.read(105, []).canSkip);
  assert(!link.skip((cue) => replay.watchArrival(cue, 46000)));
  assert.equal(replay.time(46000), 150);
  assert(link.read(270, []).canSkip);
  assert(!link.skip((cue) => replay.watchArrival(cue, 196000)));
  assert.equal(replay.time(196000), 105);
});
