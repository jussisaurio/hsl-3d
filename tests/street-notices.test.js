import { views, pulseView } from "../domain/pulse-view.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  decode,
  visible,
  snapshot,
  read,
  sources,
  streets,
} from "../street-notices.js";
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
    2,
    at,
  );
  assert.equal(value.rows.length, 1);
  assert.equal(value.rows[0].lines.length, 2);
  assert.equal(visible(value.rows, core, at).length, 1);
  assert.equal(visible(value.rows, core, at + 1000).length, 0);
  assert.match(value.rows[0].detail, /Temporary arrangement/);
  assert.equal(decode(collection([permit("Tuleva")]), 2, at).rows.length, 0);
  assert.throws(() => decode(collection([]), 2, at + 1800001));
});
test("Bulletins preserve separate road sections, reject lane-only and scheduled work as explicit road closures", () => {
  const rows = decode(collection([report()]), 0, at).rows;
  assert.equal(rows[0].lines.length, 2);
  assert.match(rows[0].detail, /^Closure notice/);
  assert.equal(visible(rows, core, at - 1).length, 0);
  assert.equal(visible(rows, core, at).length, 1);
  assert.equal(visible(rows, core, at + 60000).length, 0);
  assert.equal(
    visible(rows, pulseView({ x: 8000, z: 2000, span: 8400 }), at).length,
    0,
  );
  assert.doesNotMatch(
    decode(collection([report("Ajokaista suljettu liikenteeltä")]), 0, at)
      .rows[0].detail,
    /Closure/,
  );
  assert.match(
    decode(collection([report()]), 1, at).rows[0].detail,
    /^Works window/,
  );
});
test("Unusable coordinates, dates and broken feeds do not introduce fabricated map points", () => {
  const p = report();
  p.geometry.coordinates = [[[60.17, 24.94]], [site, null]];
  assert.equal(decode(collection([p]), 0, at).rows.length, 0);
  const b = report();
  delete b.properties.announcements[0].timeAndDuration.endTime;
  assert.equal(decode(collection([b]), 0, at).rows.length, 0);
  assert.throws(() => decode({}, 0, at));
  assert.ok(decode({ ...collection([]), numberMatched: 8 }, 2, at).partial);
});
test("Independent HTTP failures, cooldown, map selection, camera target and expiry", async (t) => {
  const now = Date.now() - 1;
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    if (url === sources[1]) return new Response(null, { status: 429 });
    return Response.json(
      collection(url === sources[0] ? [report(undefined, now)] : [], now),
    );
  });
  const { signal } = new AbortController();
  for (let n = 0; n < 2; n++)
    await Promise.all(sources.map((_, i) => read(i, signal)));
  assert.equal(fetch.mock.callCount(), 3);
  assert.deepEqual(snapshot(Date.now()).missing, ["works"]);
  assert.equal(snapshot(Date.now() + 180001).rows.length, 0);
  const elements = new Map(),
    el = (k) => {
      if (!elements.has(k)) elements.set(k, {});
      return elements.get(k);
    };
  const ctx = new Proxy({}, { get: (target, k) => target[k] ?? (() => {}) });
  let camera;
  const layer = streets({
    el,
    control: el,
    signal,
    api: { view: (...coords) => (camera = coords) },
    refresh: () => layer.draw(ctx, core, Date.now(), true),
  });
  layer.draw(ctx, core, Date.now(), true);
  assert.equal(el(".notice-name").textContent, "Tie 103");
  const [x, z] = snapshot(Date.now()).rows[0].lines[1][0];
  layer.tap((x * 600) / core.span + 300, (z * 600) / core.span + 200);
  layer.visit();
  assert.deepEqual(camera.slice(0, 2), [x, z]);
  layer.draw(ctx, core, Date.now() + 70000, false);
  assert.equal(el("visit").disabled, true);
});
