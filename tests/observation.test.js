// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { hfpReport } from "../hfp-batch.js";
import { replayColumns, splitReplay } from "../replay-columns.js";
import { packReplay, openReplay } from "../replay-codec.js";
import { extendReplay } from "../replay-stream.js";
import { appendLive, appendRecorded } from "../infrastructure/vehicle-stream.js";
import { sampleTelemetry } from "../domain/observation.js";
import { interpolate } from "../timeline.js";

function report(time, doors, acceleration, route = "0067") {
  return hfpReport("/hfp/v2/journey/ongoing/vp/bus/6/1082/" + route + "/1/Harbour/10:40/1020444/2/",
    JSON.stringify({ VP: { tsi: time, oper: 6, veh: 1082, desi: "67", lat: 60.17,
      long: 24.94, hdg: 200, spd: 0, dl: -9, drst: doors, acc: acceleration } }));
}
const decode = columns => openReplay(Uint8Array.from(packReplay(columns)).buffer);

test("recorded HFP survives both packs, a route change and incremental publication", async () => {
  const rows = Array.from({ length: 60 }, (_, i) =>
    report(100 + i, i % 2, i === 17 ? null : i / -123, i < 20 ? "0067" : "0067B"));
  const [head, tail] = splitReplay(rows);
  const a = decode(head.columns), b = decode(tail);
  assert.equal(a.version, 2);
  assert.equal(b.version, 2);
  const recorded = new Map(), live = new Map();
  a.read(appendRecorded.bind(null, recorded));
  await extendReplay(recorded, null, b, appendRecorded);
  for (const row of rows) appendLive(live, ...row);
  const stream = recorded.get("6-1082");
  assert.equal(stream.source, "recorded");
  assert.equal(stream.points.length, rows.length);
  assert.equal(stream.points[0].routeId, "0067");
  assert.equal(stream.points[0].nextStop, 1020444);
  assert.equal(stream.points[0].doors, 0);
  assert.equal(stream.points[1].doors, 1);
  assert.equal(stream.points[17].acceleration, null);
  assert.equal(stream.points[20].routeId, "0067B");
  assert.deepEqual(stream.points.slice(-45), live.get(stream.id).points);
  const decoded = [];
  const reader = decode(replayColumns(rows));
  while (!reader.read((...row) => decoded.push(row), 7)) {}
  assert.deepEqual(decoded, rows);
});

test("legacy and mixed recordings preserve unknowns instead of closed doors", () => {
  const legacy = report(10, 0, 0).slice(0, 10);
  const full = report(20, 1, 0);
  const old = decode(replayColumns([legacy]));
  assert.equal(old.version, 1);
  old.read((...row) => assert.deepEqual(row, legacy));
  const map = new Map();
  decode(replayColumns([legacy, full])).read(appendRecorded.bind(null, map));
  const stream = map.get(legacy[2]);
  assert.equal(stream.points[0].routeId, null);
  for (const [time, doors, acceleration] of [[10, null, null], [19, null, null], [20, 1, 0],
    [24, null, null], [21, 1, 0], [9, null, null]]) {
    const pose = interpolate(stream, time, false);
    sampleTelemetry(pose, stream.points[stream.cursor], time);
    assert.deepEqual([pose.doors, pose.acceleration], [doors, acceleration]);
  }
});

test("unknown versions, incomplete reports and truncated telemetry are rejected", () => {
  const row = report(10, 1, 0);
  assert.throws(() => replayColumns([row.slice(0, 11)]), /width/);
  const bytes = Uint8Array.from(packReplay(replayColumns([row])));
  assert.throws(() => openReplay(bytes.slice(0, -1).buffer), /Truncated/);
  bytes[3] = 90;
  assert.throws(() => openReplay(bytes.buffer), /header/);
});

test("HFR1 bytes from the pre-telemetry packer remain readable", () => {
  const bytes = Buffer.from("SEZSMUYAAAABAAAAAQAAAAQAAAAEAAAAAgAAAAEAAAABAAAAeyJzZXJ2aWNlcyI6W1siYnVzIiwiNi0xMDgyIiwiNjciLCJIYXJib3VyIl1dLCJjb3VudCI6MSwibWV0YWRhdGEiOnt9fRYCovywOcK35BeSAwIT", "base64");
  const rows = [];
  openReplay(Uint8Array.from(bytes).buffer).read((...row) => rows.push(row));
  assert.deepEqual(rows, [report(10, 0, 0).slice(0, 10)]);
});

test("a newer live assignment in another mode starts an independent stream", () => {
  const store = new Map();
  const publish = (time, mode) =>
    appendLive(store, time, mode, "same", "67", "Harbour", 60.17, 24.94, 30, 2);
  assert(publish(10, "bus"));
  const bus = store.get("same");
  assert(!publish(9, "tram"));
  assert.equal(store.get("same"), bus);
  assert(publish(11, "tram"));
  const tram = store.get("same");
  assert.equal(tram.mode, "tram");
  assert.equal(interpolate(tram, 11, true).mode, "tram");
  assert.equal(tram.points.length, 1);
  assert.equal(bus.points.length, 1);
});

test("recorded mode conflicts and orphaned AIS cannot rewrite a stream", () => {
  const store = new Map();
  const fix = [60.17, 24.94, 30, 2];
  assert(appendRecorded(store, 10, "bus", "same", "67", "Harbour", ...fix));
  assert(!appendRecorded(store, 11, "tram", "same", "7", "Harbour", ...fix));
  assert.equal(store.get("same").points.length, 1);
  const ships = new Map();
  const ais = (time) => appendLive(ships, time, "ferry", "F", "19", "Kauppatori",
    ...fix, null, null, null, null, null, true);
  assert(!ais(10));
  assert(appendLive(ships, 11, "ferry", "F", "19", "Kauppatori", ...fix));
  assert(ais(12));
  assert(appendLive(ships, 12, "ferry", "F", "19", "Suomenlinna", ...fix));
  assert.equal(ships.get("F").points.length, 2);
  assert.equal(ships.get("F").points.at(-1), ships.get("F").hfp);
});

test("a missing heading cannot establish a stationary north-facing doorway", async () => {
  const { stableOpening } = await import("../simulation/bus-transfer.js");
  for (const heading of [null, 0]) {
    const store = new Map();
    for (let time = 10; time <= 13; time++)
      appendLive(
        store,
        time,
        "bus",
        "fixture",
        "67",
        "Harbour",
        60.17,
        24.94,
        time === 11 ? heading : 0,
        0,
        0,
        1020444,
        1,
        0,
        "0067",
      );
    const stream = store.get("fixture");
    const pose = interpolate(stream, 10, true);
    sampleTelemetry(pose, stream.points[stream.cursor], 10);
    assert.equal(pose.routeId, "0067");
    assert.equal(stableOpening(pose, stream, 10), heading === 0);
    pose.routeId = "0067B";
    assert.equal(stableOpening(pose, stream, 10), false);
  }
});
