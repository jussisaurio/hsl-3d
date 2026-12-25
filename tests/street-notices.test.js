// One of the quick checks: npm run test:contracts
import { views, pulseView } from "../domain/pulse-view.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  decode,
  sources,
  fetchStreetSource,
} from "../infrastructure/street-sources.js";
import { createStreetFeed } from "../application/street-feed.js";
import { visible, pickStreetNotice } from "../domain/street-notices.js";
import { streets, describe } from "../street-notices.js";
const settle = () => new Promise((resolve) => setImmediate(resolve));
const at = Date.parse("2026-12-18T21:59:59Z");
const core = views.core;
const site = [24.94, 60.17];
function collection(features, now = at) {
  return {
    features,
    type: "FeatureCollection",
    timeStamp: new Date(now).toISOString(),
    dataUpdatedTime: new Date(now - 86400000).toISOString(),
  };
}
function permit(status = "Käynnissä") {
  return {
    geometry: {
      type: "MultiPolygon",
      coordinates: [[[site, [24.94, 60.173], [24.945, 60.173], site]]],
    },
    properties: {
      hakemustunnus: "LJ26",
      status,
      osoite: "Helsinki",
      liikennejarjestely_alkaa: "2026-12-18",
      liikennejarjestely_paattyy: "2026-12-18",
    },
  };
}
function report(feature = "Tie on suljettu liikenteeltä", now = at) {
  return {
    geometry: {
      type: "MultiLineString",
      coordinates: [
        [site, [24.941, 60.17]],
        [
          [24.942, 60.17],
          [24.943, 60.17],
        ],
      ],
    },
    properties: {
      situationId: "A",
      announcements: [
        {
          language: "fi",
          title: "Tie 103",
          features: [{ name: feature }],
          timeAndDuration: {
            startTime: new Date(now).toISOString(),
            endTime: new Date(now + 60000).toISOString(),
          },
        },
      ],
    },
  };
}
test("Municipal polygons count once per permit and expire after Helsinki midnight", () => {
  const value = decode(
    collection([permit(), permit(), permit("Tuleva")]),
    sources.permits,
    at,
  );
  assert.equal(value.rows.length, 1);
  assert.equal(value.rows[0].lines.length, 2);
  assert.equal(visible(value.rows, core, at).length, 1);
  assert.equal(visible(value.rows, core, at + 1000).length, 0);
  assert.match(describe(value.rows[0]), /Temporary arrangement/);
  assert.equal(
    decode(collection([permit("Tuleva")]), sources.permits, at).rows.length,
    0,
  );
  assert.throws(() => decode(collection([]), sources.permits, at + 1800001));
});
test("Bulletins preserve separate road sections, reject lane-only and scheduled work as explicit road closures", () => {
  const rows = decode(collection([report()]), sources.alerts, at).rows;
  assert.equal(rows[0].lines.length, 2);
  assert.match(describe(rows[0]), /^Closure notice/);
  assert.equal(visible(rows, core, at - 1).length, 0);
  assert.equal(visible(rows, core, at).length, 1);
  assert.equal(visible(rows, core, at + 60000).length, 0);
  assert.equal(
    visible(rows, pulseView({ x: 8000, z: 2000, span: 8400 }), at).length,
    0,
  );
  assert.doesNotMatch(
    describe(
      decode(
        collection([report("Ajokaista suljettu liikenteeltä")]),
        sources.alerts,
        at,
      ).rows[0],
    ),
    /Closure/,
  );
  assert.match(
    describe(decode(collection([report()]), sources.works, at).rows[0]),
    /^Works window/,
  );
});
test("Unusable coordinates, dates and broken feeds do not introduce fabricated map points", () => {
  const p = report();
  p.geometry.coordinates = [[[60.17, 24.94]], [site, null]];
  assert.equal(decode(collection([p]), sources.alerts, at).rows.length, 0);
  const b = report();
  delete b.properties.announcements[0].timeAndDuration.endTime;
  assert.equal(decode(collection([b]), sources.alerts, at).rows.length, 0);
  assert.throws(() => decode({}, sources.alerts, at));
  assert.ok(
    decode({ ...collection([]), numberMatched: 8 }, sources.permits, at)
      .partial,
  );
});
test("Independent HTTP failures, cooldown, map selection, camera target and expiry", async (t) => {
  const now = Date.now() - 1;
  const road = report(undefined, now);
  road.geometry.coordinates.push([
    [24.91, 60.18],
    [24.99, 60.18],
  ]);
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    if (url === sources.works.url) return new Response(null, { status: 429 });
    return Response.json(
      collection(url === sources.alerts.url ? [road] : [], now),
    );
  });
  const { signal } = new AbortController();
  const reports = createStreetFeed({
    sources: Object.values(sources).reverse(),
    request: fetchStreetSource,
  });
  const { snapshot } = reports;
  for (let n = 0; n < 2; n++) {
    reports.update(signal, () => {});
    await settle();
  }
  assert.equal(fetch.mock.callCount(), 3);
  assert.deepEqual(snapshot(Date.now()).missing, ["works"]);
  assert.equal(snapshot(Date.now() + 180001).rows.length, 0);
  const elements = new Map(),
    el = (k) => {
      if (!elements.has(k)) elements.set(k, {});
      return elements.get(k);
    };
  Object.assign(el(".notice-counts"), {
    ownerDocument: { createElement: () => ({ style: {} }) },
    replaceChildren(...children) {
      this.children = children;
    },
  });
  const ctx = new Proxy({}, { get: (target, k) => target[k] ?? (() => {}) });
  let camera;
  const layer = streets({
    el,
    reports,
    control: el,
    signal,
    api: { view: (...coords) => (camera = coords) },
    refresh: () => layer.draw(ctx, core, Date.now(), true),
  });
  layer.draw(ctx, core, Date.now(), true);
  assert.equal(el(".notice-name").textContent, "Tie 103");
  assert.deepEqual(
    el(".notice-counts").children.map((node) => node.textContent),
    ["1 alert", "— work sites", "0 permits"],
  );
  const [x, z] = snapshot(Date.now()).rows[0].lines[1][0];
  layer.tap((x * 600) / core.span + 300, (z * 600) / core.span + 200);
  layer.visit();
  assert.deepEqual(camera.slice(0, 2), [x, z]);
  const [a, b] = snapshot(Date.now()).rows[0].lines[2];
  const mid = (a[0] + b[0]) / 2;
  layer.tap(core.screenX(mid), core.screenY(a[1]));
  layer.visit();
  assert.ok(
    Math.abs(camera[0] - mid) < 0.001,
    "the middle of a long road segment is selectable",
  );
  layer.draw(ctx, core, Date.now() + 70000, false);
  assert.equal(el("visit").disabled, true);
});
test("an HTTP cache hit cannot give a traffic bulletin another full lifetime", async (t) => {
  const now = Date.now() + 3600000;
  t.mock.method(Date, "now", () => now);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(collection([report(undefined, now)], now), {
      headers: { Age: "179" },
    }),
  );
  const { snapshot, update } = createStreetFeed({
    sources: [sources.alerts],
    request: fetchStreetSource,
  });
  update(new AbortController().signal, () => {});
  await settle();
  assert.equal(snapshot(now).rows.length, 1);
  assert.equal(snapshot(now + 2000).rows.length, 0);
});

test("street picking never bridges disconnected lines or fills polygon interiors", () => {
  const view = pulseView({ x: 0, z: 0, span: 600 });
  const rows = [
    {
      lines: [
        [
          [-150, 0],
          [-100, 0],
        ],
        [
          [100, 0],
          [150, 0],
        ],
      ],
    },
  ];
  assert.equal(pickStreetNotice(rows, view, 300, 200), undefined);
  assert.deepEqual(pickStreetNotice(rows, view, 425, 207).anchor, [125, 0]);
  const ring = [
    [-80, -80],
    [80, -80],
    [80, 80],
    [-80, 80],
    [-80, -80],
  ];
  assert.equal(
    pickStreetNotice([{ lines: [ring] }], view, 300, 200),
    undefined,
  );
});

test("permit windows reject normalized invalid dates and end before start", () => {
  for (const date of ["2026-02-31", "2026-12-19"]) {
    const row = permit();
    row.properties.liikennejarjestely_alkaa = date;
    assert.deepEqual(decode(collection([row]), sources.permits, at).rows, []);
  }
});

test("a retired request cannot replace a reopened layer or delay a later refresh", async () => {
  let now = at,
    paints = 0;
  const jobs = [];
  const feed = createStreetFeed({
    sources: [sources.alerts],
    now: () => now,
    request(source, signal) {
      const job = Promise.withResolvers();
      jobs.push({ ...job, signal });
      return job.promise;
    },
  });
  const first = new AbortController(),
    second = new AbortController();
  const refresh = () => paints++;
  feed.update(first.signal, refresh);
  first.abort();
  feed.update(second.signal, refresh);
  feed.update(second.signal, refresh);
  assert.equal(jobs.length, 2);
  assert(jobs[0].signal.aborted);
  jobs[1].resolve({ rows: ["current"], published: at, expires: at + 180000 });
  await settle();
  jobs[0].resolve({ rows: ["retired"], published: at, expires: at + 200000 });
  await settle();
  assert.equal(paints, 1);
  assert.deepEqual(feed.snapshot(now).rows, ["current"]);
  now += 120000;
  feed.update(second.signal, refresh);
  jobs[2].resolve({
    rows: ["older"],
    published: at - 1,
    expires: now + 180000,
  });
  await settle();
  assert.deepEqual(feed.snapshot(now).rows, ["current"]);
  assert.deepEqual(feed.snapshot(at + 180000).missing, ["alerts"]);
});

test("permits cannot outlive their generation timestamp, and server retry dates are honored", async (t) => {
  const now = () => at;
  const signal = new AbortController().signal;
  const response = t.mock.method(globalThis, "fetch", async () =>
    Response.json(collection([permit()], at - 1799000)),
  );
  const value = await fetchStreetSource(sources.permits, signal, now);
  assert.equal(value.expires, at + 1000);
  response.mock.mockImplementation(
    async () =>
      new Response(null, {
        status: 429,
        headers: { "Retry-After": new Date(at + 600000).toUTCString() },
      }),
  );
  assert.deepEqual(await fetchStreetSource(sources.works, signal, now), {
    retryMs: 600000,
  });
});
