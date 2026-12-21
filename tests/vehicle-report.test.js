import test from "node:test";
import assert from "node:assert/strict";
import { cabDisplay } from "../cab-display.js";

const vehicle = {
  id: "bus",
  mode: "bus",
  line: "67",
  to: "Town",
  x: 0,
  z: 0,
  speed: 5,
  time: 10,
  delay: 0,
  doors: 0,
};
test("instrument sheet replaces stop labels on branch changes and clears stale speed within a tick", () => {
  const text = [];
  const context = {
    fillText: (value) => text.push(value),
    fillRect() {},
    beginPath() {},
    arc() {},
    fill() {},
  };
  const original = globalThis.document;
  globalThis.document = {
    createElement: () => ({ getContext: () => context }),
  };
  try {
    const display = cabDisplay();
    const path = (name) => ({ id: vehicle.id, stops: [[1, 0, name]] });
    display.update(vehicle, path("West"), 1);
    assert(text.includes("West"));
    text.length = 0;
    const east = path("East");
    display.update(vehicle, east, 2);
    assert(text.includes("East"));
    text.length = 0;
    display.update({ ...vehicle, speed: null }, east, 2);
    assert(text.includes("–"));
    text.length = 0;
    display.update(vehicle, east, 2);
    assert(text.includes(18));
    text.length = 0;
    display.update(vehicle, { ...east }, 3);
    assert.deepEqual(text, []);
  } finally {
    if (original === undefined) delete globalThis.document;
    else globalThis.document = original;
  }
});

import { Session } from "../application/session.js";
import {
  recorderRequest,
  recorderStream,
} from "../application/recorder-request.js";
import { telemetry, speedTrace } from "../presentation/vehicle-report.js";
import { reports } from "../domain/report-window.js";

test("held display suppresses telemetry without consulting a replacement stream", () => {
  const s = new Session();
  const v = { ...vehicle };
  s.select(v, true);
  s.track("passenger");
  const stream = { id: v.id, mode: v.mode, points: [{ ...v }], cursor: 0 };
  const ticket = recorderRequest(s);
  for (const other of [
    { ...stream, mode: "train" },
    { ...stream, id: "another" },
    { ...stream, points: [{ ...v, time: 11 }] },
  ]) {
    assert.equal(
      recorderStream(ticket, s, () => other),
      undefined,
    );
    assert.equal(telemetry(s, 10, () => other).path, "");
  }
  assert.equal(telemetry(s, 10, () => stream).detail, "Doors closed");
  assert.equal(
    recorderStream(ticket, s, () => stream),
    stream,
  );
  s.sample({ online: true, connected: false, time: 11, vehicles: [v] }, 100);
  const stale = telemetry(s, 11, () => assert.fail("queried held stream"));
  assert.equal(stale.label, "Last known position");
  assert.equal(stale.path, "");
  assert.equal(recorderRequest(s), undefined);
  assert.equal(
    recorderStream(ticket, s, () => stream),
    undefined,
  );
  s.sample({ online: true, connected: true, time: 11, vehicles: [v] }, 200);
  assert(telemetry(s, 11, () => stream).path);
  s.select(v, true);
  assert.equal(
    recorderStream(ticket, s, () => stream),
    undefined,
  );
  const next = recorderRequest(s);
  v.to = "Elsewhere";
  assert.equal(
    recorderStream(next, s, () => stream),
    undefined,
  );
  assert.equal(telemetry(s, 11, () => stream).path, "");
  assert.equal(telemetry(s, 11, () => undefined).path, "");
});

test("HUD and recorder break at the same GPS jump, reject future reports and ignore retired lines", () => {
  const points = [
    { ...vehicle, line: "old", time: 7 },
    { ...vehicle, time: 8 },
    { ...vehicle, time: 9, x: 500 },
    { ...vehicle, time: 10, x: 501 },
    { ...vehicle, time: 11, speed: 999 },
  ];
  const rows = reports({ points, cursor: 4 }, 10);
  assert.deepEqual(
    rows.map((p) => p.time),
    [8, 9, 10],
  );
  const chart = speedTrace(rows, 10);
  assert.equal(chart.path.match(/M/g).length, 2);
  assert.equal(chart.path.match(/L/g).length, 1);
  assert.equal(chart.scale, 40);
});

test("inspection uses the same freshness boundary as the street without starting a held ride", () => {
  for (const [time, connected] of [[22.01, true], [9, true], [11, false]]) {
    const s = new Session();
    const pose = { ...vehicle };
    s.select(pose, true);
    const selection = s.selection;
    const ticket = recorderRequest(s);
    pose.x = 37;
    const frame = { online: true, connected, time, vehicles: [pose] };
    const displayed = s.sample(frame, 0);
    assert.equal(s.observed, undefined);
    assert.equal(displayed.x, vehicle.x);
    assert.equal(displayed.speed, null);
    assert.equal(s.track("passenger"), false);
    assert.equal(s.track("follow"), false);
    assert.equal(recorderRequest(s), undefined);
    assert.equal(recorderStream(ticket, s, assert.fail), undefined);
    assert.equal(telemetry(s, time, assert.fail).label, "Last known position");
    assert.equal(s.selection, selection);
    const fresh = { ...pose, time: 23 };
    assert.equal(s.sample({ ...frame, time: 23, connected: true, vehicles: [fresh] }, 200), fresh);
    assert.equal(s.observed, fresh);
    assert(s.track("passenger"));
  }
});
