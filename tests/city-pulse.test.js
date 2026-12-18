import { test } from "node:test";
import assert from "node:assert/strict";
import { createCanvas, Path2D, loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
import {
  summary,
  views,
  match,
  nearest,
  headway,
  timing,
  active,
  trace,
} from "../pulse-data.js";
import { background, tails, markers } from "../pulse-map.js";

const v = {
  id: "4-33",
  mode: "tram",
  line: "4",
  to: "Katajanokka",
  time: 100,
  x: 0,
  z: 0,
  delay: -122,
  speed: 5,
};
test("local telemetry counts exclude future, stale and outside vehicles and missing delays", () => {
  const vehicles = [
    v,
    { ...v, id: "b", mode: "bus", speed: 0, delay: null },
    { ...v, id: "x", x: -5000 },
    { ...v, id: "stale", time: 89 },
    { ...v, time: 101 },
  ];
  const stats = summary({ vehicles, time: 100 }, views.core);
  assert.equal(stats.rows.length, 2);
  assert.equal(stats.timed, 1);
  assert.equal(stats.late, 1);
  assert.equal(stats.moving, 1);
  assert.equal(
    summary({ vehicles, time: 100 }, views.core, "bus").rows.length,
    1,
  );
  assert.equal(active(v, 110, views.core), true);
  assert.equal(active(v, 110.01, views.core), false);
  assert.equal(nearest([v], views.core, 300, 200), v);
  assert.equal(nearest([v], views.core, 20, 20), undefined);
  assert.ok(match({ ...v }, v));
  assert.ok(!match({ ...v, to: "Töölö" }, v));
  assert.deepEqual(
    [-120, 119, 120, null].map((delay) => timing({ delay })),
    ["late", "near", "early", "unknown"],
  );
});
test("trails never bridge holes, jumps, a new destination or later replay points", () => {
  for (const bad of [
    { to: "Töölö" },
    { time: 65 },
    { x: 5000 },
    { line: "8" },
  ]) {
    const points = [
      { ...v, time: 97, ...bad },
      { ...v, time: 99, x: 6 },
      v,
      { ...v, time: 101 },
    ];
    const log = [];
    trace(
      {
        moveTo: (x, z) => log.push(["M", x, z]),
        lineTo: (x, z) => log.push(["L", x, z]),
      },
      { points, cursor: 3 },
      v,
      100,
    );
    assert.deepEqual(log, [
      ["M", 0, 0],
      ["L", 6, 0],
    ]);
  }
});
test("next stop headways use fresh, noncancelled same-line same-terminus board entries, preserving provenance", () => {
  const a = {
    line: "4",
    to: "Katajanokka via Keskusta",
    live: true,
    at: 110,
    tripId: "HSL:a",
    routeId: "HSL:1004",
  };
  const b = { ...a, at: 410, tripId: "HSL:b" };
  const data = {
    time: 98000,
    rows: [
      { ...a, cancelled: true, at: 101 },
      { ...a, at: 99 },
      { ...a, line: "4T", at: 102 },
      { ...a, to: "Katajanokan terminaali", at: 105 },
      b,
      a,
    ],
  };
  assert.deepEqual(headway(data, v, 100000), {
    from: 110,
    to: 410,
    seconds: 300,
    source: "Predicted",
  });
  b.live = false;
  assert.equal(headway(data, v, 100000).source, "Mixed estimate & timetable");
  a.live = false;
  assert.equal(headway(data, v, 100000).source, "Scheduled");
  assert.equal(headway(data, v, 111000), undefined);
  assert.equal(headway({ ...data, time: 5 }, v, 100000), undefined);
  b.routeId = "HSL:1004T";
  assert.equal(headway(data, v, 100000), undefined);
});
test("local projected map and focus markers line up in both palettes", async () => {
  const img = await loadImage(
    fileURLToPath(new URL("../pulse-map.webp", import.meta.url)),
  );
  assert.deepEqual([img.width, img.height], [1600, 1280]);
  const canvas = createCanvas(600, 400),
    ctx = canvas.getContext("2d");
  for (const view of Object.values(views)) {
    for (const delays of [false, true]) {
      background(ctx, img, view, false, [v]);
      tails(
        ctx,
        [v],
        view,
        { online: false, time: 100 },
        () => ({ cursor: 1, points: [{ ...v, time: 98, x: 10 }, v] }),
        delays,
        Path2D,
      );
      markers(ctx, [v], view, v, delays, 0, false);
      const x = Math.round(300 - (600 * view[0]) / view[2]),
        z = Math.round(200 - (600 * view[1]) / view[2]);
      const rgba = ctx.getImageData(x, z, 1, 1).data;
      assert.equal(rgba[3], 255);
      assert.equal(rgba[0] > rgba[1], delays);
    }
  }
});

import {
  highlights,
  marineLabel,
  temperatureLabel,
} from "../pulse-insights.js";
import { marineSnapshot } from "../ais-feed.js";

test("report shortcuts ignore unknown timing and speed and use the selected scope", () => {
  const values = [
    { ...v, speed: null, delay: -5 },
    { ...v, speed: 0.9, delay: null },
  ];
  assert.deepEqual(highlights(values), { express: undefined, late: undefined });
  const slow = { ...v, speed: 4, delay: -222 };
  const vehicles = [
    ...values,
    v,
    slow,
    { ...v, speed: 55, delay: -800, x: -6000 },
  ];
  const { rows } = summary({ vehicles, time: 100 }, views.core);
  assert.deepEqual(highlights(rows), { express: v, late: slow });
});

test("weather and harbour snapshots expire on wall clock even in replay", () => {
  const reading = { time: 1000000, t2m: 0 };
  assert.equal(temperatureLabel(reading, 1000000), "0.0 °C");
  assert.equal(temperatureLabel(reading, 999999), null);
  assert.equal(temperatureLabel(reading, 2800001), null);
  assert.equal(temperatureLabel({ time: 1000000 }, 1000000), null);
  const snapshot = {
    at: 1000,
    rows: [
      { time: 900, speed: 5 },
      { time: 890, speed: 0 },
    ],
  };
  assert.equal(marineLabel(snapshot, 1000), "2 fresh AIS reports");
  assert.equal(marineLabel(snapshot, 1021), "1 fresh AIS report");
  assert.equal(marineLabel(snapshot, 1090), null);
  assert.equal(
    marineLabel({ at: 1000, rows: [] }, 1010),
    "No fresh AIS reports",
  );
});

test("harbour discovery respects a shared cooldown, handles abort, and reuses a snapshot", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 2000000 });
  let requests = 0;
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    requests++;
    opts.signal.throwIfAborted();
    assert.equal(opts.credentials, "omit");
    return { ok: true, json: async () => ({ features: [] }) };
  });
  const abort = new AbortController();
  abort.abort();
  await assert.rejects(marineSnapshot(abort.signal));
  const ok = new AbortController();
  assert.equal(await marineSnapshot(ok.signal), null);
  t.mock.timers.tick(3000);
  const data = await marineSnapshot(ok.signal);
  assert.deepEqual(data.rows, []);
  t.mock.timers.tick(59000);
  assert.equal(await marineSnapshot(ok.signal), data);
  assert.equal(requests, 2);
  t.mock.timers.tick(1000);
  assert.notEqual(await marineSnapshot(ok.signal), data);
  assert.equal(requests, 3);
});

import {
  activity,
  available,
  freeze,
  cycle,
  kind,
  instruments,
} from "../pulse-activity.js";
test("activity snapshots never read ahead or mutate the live cursor", () => {
  const points = [
    { ...v, time: 80, doors: 0 },
    { ...v, time: 99, doors: 0 },
    { ...v, time: 100, doors: 1, speed: 0 },
    { ...v, time: 101, doors: 0, speed: 0 },
  ];
  const stream = { points, cursor: 2 },
    history = () => stream;
  const state = { vehicles: [v], time: 100.75 };
  assert.equal(available(state, history), 1);
  assert.equal(
    available(state, () => ({ points: [{ time: 60 }] })),
    0,
  );
  const clip = freeze(state, history);
  assert.equal(clip.streams[0].points.length, 3);
  const inspect = (offset, mode = "") =>
    activity(state, history, views.city, mode, clip, offset);
  assert.equal(inspect(0).groups.open[0].opened, 100);
  assert.equal(inspect(1).rows[0].doors, 0);
  assert.equal(inspect(16).rows.length, 0);
  assert.equal(inspect(20).rows[0].time, 80);
  assert.equal(inspect(0, "bus").rows.length, 0);
  points.splice(0, points.length);
  assert.equal(inspect(0).rows.length, 1);
  assert.equal(stream.cursor, 2);
  assert.equal(activity(state, history, views.city, "").rows.length, 0);
});
test("no opening ring on first sight, long gap, changed route, or movement", () => {
  const p = { ...v, doors: 1, speed: 0 };
  for (const previous of [
    null,
    { time: 95 },
    { line: "8", time: 99 },
    { time: 99, to: "Depot" },
    { time: 99, doors: null },
    { time: 99, doors: 1 },
  ]) {
    const points = previous ? [{ ...p, doors: 0, ...previous }, p] : [p];
    const stats = activity(
      { time: 100, vehicles: [v] },
      () => ({ points }),
      views.core,
      "",
    );
    assert.equal(stats.groups.open[0].opened, null);
  }
  assert.equal(
    activity(
      { time: 100, vehicles: [v] },
      () => ({
        points: [
          { ...p, time: 99, doors: 0 },
          { ...p, speed: 6 },
        ],
      }),
      views.core,
      "",
    ).groups.open[0].opened,
    null,
  );
});
test("reported activity has mutually exclusive counts and cycle selection", () => {
  assert.equal(kind({ ...v, doors: 1, acceleration: -1 }), "open");
  assert.equal(kind({ ...v, acceleration: -0.65 }), "down");
  assert.equal(kind({ ...v, acceleration: -0.65, speed: 0.1 }), "other");
  assert.equal(kind({ ...v, acceleration: 0.65 }), "up");
  assert.equal(kind({ ...v, acceleration: null }), "other");
  assert.equal(instruments(v), "No instrument data");
  const other = { ...v, id: "other" };
  assert.equal(cycle([v, other], v), other);
  assert.equal(cycle([v, other], other), v);
});

import { closePairs, distances, drawGap } from "../pulse-pairs.js";
test("Close pairs require simultaneous recent reports on the same line and destination", () => {
  const a = { ...v, id: "a" },
    b = { ...v, id: "b" };
  const points = (id) => ({
    points: [
      { ...v, time: 84, x: 0, z: id === "a" ? 0 : 555 },
      { ...v, time: 99, x: 0, z: id === "a" ? 0 : 310, nextStop: 44 },
      { ...v, time: id === "a" ? 100 : 101, x: 0, z: 1000 },
    ],
  });
  const now = 100;
  const [pair] = closePairs([a, b], points, now);
  assert.equal(pair.time, 99);
  assert.equal(pair.metres, 310);
  assert.equal(pair.stop, true);
  assert.equal(drawGap(createCanvas(440, 80), pair), "245 m closer in 15 s");
  assert.deepEqual(closePairs([a, b], points, 103), []);
  for (const other of [
    { id: "a" },
    { mode: "train" },
    { mode: "bus" },
    { to: "Pasila" },
    { line: "8" },
  ]) {
    assert.deepEqual(closePairs([a, { ...b, ...other }], points, now), []);
  }
  assert.deepEqual(
    closePairs([a, b], (id) => ({ points: points(id).points.slice(-1) }), 100),
    [],
  );
});
test("A pinned pair can separate. Do not join traces across destination changes or include future fixes", () => {
  const rows = [
    { ...v, id: "a" },
    { ...v, id: "b" },
  ];
  let d = 750;
  const history = (id) => ({
    points: [1, 70, 95, 98, 100, 102].map((time) => ({
      ...v,
      time,
      to: time === 95 ? "B" : v.to,
      x: 0,
      z: id === "a" ? 0 : d,
      nextStop: id === "a" ? 44 : 55,
    })),
  });
  const [pair] = closePairs(rows, history, 100);
  assert.equal(pair.stop, false);
  assert.deepEqual(
    distances(pair).map((p) => p.time),
    [98, 100],
  );
  d = 810;
  assert.equal(closePairs(rows, history, 100).length, 0);
  assert.equal(closePairs(rows, history, 100, pair.id)[0].metres, 810);
});
