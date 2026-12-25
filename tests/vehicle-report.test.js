// One of the quick checks: npm run test:contracts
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

test("the cabin names the coming stop from the route tracker and lights the stop sign only for braking or open doors", () => {
  const text = [];
  const context = { fillText: (value) => text.push(value), fillRect() {}, beginPath() {}, arc() {}, fill() {} };
  const original = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  try {
    const display = cabDisplay(), { halt } = display.uniforms;
    // Closest is A, just behind. The tracker already knows that B is next.
    const path = { id: vehicle.id, stops: [[1, 0, "A"], [400, 0, "B"], [800, 0, "C"]] };
    const show = (extra, time, next = { index: 1, left: 399 }) => {
      text.length = 0;
      display.update({ ...vehicle, ...extra }, path, time, undefined, next);
      return halt.value;
    };
    assert.equal(show({}, 1), 0);
    assert(text.includes("SEURAAVA") && text.includes("B") && !text.includes("A") && !text.includes("LÄHIN"));
    // Braking for a red light far from the stop is not a stop request.
    assert.equal(show({ acceleration: -1 }, 2), 0);
    assert.equal(show({ acceleration: -1 }, 3, { index: 1, left: 90 }), 1);
    assert(text.includes("PYSÄHTYY"));
    assert.equal(show({ speed: 0, doors: 1 }, 4, { index: 2, left: 400 }), 1);
    assert.equal(show({ speed: 5 }, 5, { index: 2, left: 390 }), 0);
    // Without brake readings the falling speed tells. The tracker moves on just
    // before the bus stands at B, the sign only once B is behind.
    show({ speed: 9 }, 10, { index: 1, left: 60, past: 339 });
    assert.equal(show({ speed: 9 }, 11, { index: 1, left: 50, past: 349 }), 0);
    assert.equal(show({ speed: 7 }, 12, { index: 1, left: 40, past: 359 }), 1);
    show({ speed: 3.6 }, 14, { index: 2, left: 404, past: -4 });
    assert(text.includes("B") && text.includes("PYSÄHTYY"));
    assert.equal(show({ speed: 0 }, 40, { index: 2, left: 401, past: -1 }), 1);
    assert.equal(show({ speed: 6 }, 42, { index: 2, left: 380, past: 20 }), 0);
    assert(text.includes("C") && !text.includes("B"));
    // Ring the bell far from the stop.
    assert.equal(show({ speed: 9 }, 43, { index: 2, left: 300, requested: true }), 1);
    display.update({ ...vehicle }, path, 44);
    assert(text.includes("LÄHIN"));
    display.update(null);
    assert.equal(halt.value, 0);
  } finally {
    if (original === undefined) delete globalThis.document;
    else globalThis.document = original;
  }
});

import { cabinSway } from "../simulation/cabin-sway.js";
test("a seated rider leans outwards in a bend, back when pulling away, smoothly and within a few degrees", () => {
  const sway = cabinSway(), { lean } = sway;
  let x = 0, z = 0, angle = 0, speed = 0, now = 0, last = 0, step = 0, start, bend, stop;
  for (let i = 0; i < 60 * 36; i++) {
    const t = i / 60;
    speed = Math.max(0, speed + (t < 9 ? 1.2 : t > 22 && t < 30 ? -1.3 : 0) / 60);
    if (t > 13 && t < 17) angle += 14 / 60;
    x += Math.sin(angle * Math.PI / 180) * speed / 60;
    z -= Math.cos(angle * Math.PI / 180) * speed / 60;
    sway.update({ id: "a", x, z, angle }, (now += 1000 / 60));
    step = Math.max(step, Math.abs(lean.along - last));
    last = lean.along;
    if (t < 5) start = lean.along;
    if (t < 16) bend = lean.side;
    if (t < 27) stop = lean.along;
  }
  assert(start > 0.05 && stop < -0.05 && bend > 0.1);
  assert(bend < 0.31 && step < 0.004);
  assert(Math.abs(lean.along) < 1e-3 && Math.abs(lean.side) < 1e-3);
  // A cut to another vehicle is not a manoeuvre.
  sway.update({ id: "b", x: 900, z: 0, angle: 90 }, now + 16);
  assert.equal(lean.side + lean.along + lean.roll + lean.heave, 0);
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
