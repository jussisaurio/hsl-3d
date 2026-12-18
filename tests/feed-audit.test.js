import { test } from "node:test";
import assert from "node:assert/strict";
import { journeyRouter } from "../journey-api.js";
import { headway } from "../pulse-data.js";
import { marineSnapshot } from "../ais-feed.js";
import { observations } from "../weather-state.mjs";
import { stationCache } from "../station-cache.mjs";
import { apiPost } from "../api-client.js";
import { readFileSync } from "node:fs";
const start = Date.parse("2026-12-18T10:00:00Z");
test("Concurrent stop readers share a single upstream response, also through failure and clock changes", async (t) => {
  let time = start;
  t.mock.method(Date, "now", () => time);
  let hit = 0;
  t.mock.method(globalThis, "fetch", async (_, opts) => {
    const i = ++hit;
    assert.deepEqual(JSON.parse(opts.body).variables, { id: "HSL:1234567" });
    await new Promise((resolve) => setImmediate(resolve));
    if (i === 1) return new Response(null, { status: 429 });
    return Response.json({
      data: { stop: { code: "H1234", stoptimesWithoutPatterns: [] } },
    });
  });
  const router = journeyRouter("fixture");
  const send = () =>
    router(["1234567"], (status, data) => ({ status, data }), true);
  for (const status of [429, 200]) {
    const replies = await Promise.all([send(), send(), send()]);
    assert.equal(replies[0].status, status);
    assert.deepEqual(replies[0], replies[1]);
    assert.deepEqual(replies[1], replies[2]);
  }
  assert.equal(hit, 2);
  assert.equal((await send()).data.time, start);
  time -= 3600000;
  assert.equal((await send()).data.time, time);
  assert.equal(hit, 3);
});
test("A stop board expires at 90 seconds and permits only small positive clock error", () => {
  const vehicle = { to: "Pasila", line: "67" };
  const board = {
    rows: [1, 2].map((n) => ({ ...vehicle, at: start / 1000 + n * 60 })),
  };
  for (const [delta, ok] of [
    [-90000, false],
    [-89999, true],
    [10000, true],
    [10001, false],
  ]) {
    assert.equal(
      Boolean(headway({ ...board, time: start + delta }, vehicle, start)),
      ok,
    );
  }
});
test("A cancelled weather read can resume after a short cooldown without leaving future readings pinned", () => {
  const sent = [],
    workers = [],
    shared = stationCache();
  let now = start;
  const feed = observations(
    () => {
      const w = {
        postMessage(q) {
          sent.push(q.key);
        },
        terminate() {},
      };
      workers.push(w);
      return w;
    },
    () => now,
    shared,
  );
  feed.due();
  feed.pause();
  now += 14999;
  feed.due();
  assert.equal(sent.length, 2);
  now++;
  feed.due();
  assert.equal(sent.length, 4);
  for (const key of ["grid", "station"])
    workers[1].onmessage({ data: { key, value: { time: now } } });
  now -= 3600000;
  feed.due();
  assert.equal(sent.length, 6);
  assert.equal(shared.read(now), null);
  workers[1].onmessage({ data: { key: "station", value: { time: now } } });
  assert.equal(shared.read(now).time, now);
});
test("AIS discovery latency does not skip the next poll and future snapshots are never reused", async (t) => {
  let now = start,
    calls = 0;
  t.mock.method(Date, "now", () => now);
  t.mock.method(globalThis, "fetch", async () => {
    calls++;
    now += 3000;
    return Response.json({ features: [] });
  });
  const signal = new AbortController().signal;
  const original = await marineSnapshot(signal);
  now = start + 59000;
  assert.equal(await marineSnapshot(signal), original);
  now = start + 60000;
  assert.notEqual(await marineSnapshot(signal), original);
  assert.equal(calls, 2);
  now = start;
  assert.equal(await marineSnapshot(signal), null);
});
test("API client suppresses credentials and referrers, and actor receives only a fixed path and body", async (t) => {
  globalThis.location = new URL("https://example.org/hsl-3d/?stop=1234567");
  t.after(() => delete globalThis.location);
  const file = new URL("../journey-worker.js", import.meta.url);
  const js = readFileSync(file, "utf8")
    .replace(
      'import { DurableObject } from "cloudflare:workers";',
      "class DurableObject {}",
    )
    .replaceAll(
      /from "(\.\/[^"]+)"/g,
      (_, s) => 'from "' + new URL(s, file).href + '"',
    );
  const { default: worker } = await import(
    "data:text/javascript;base64," + Buffer.from(js).toString("base64")
  );
  const env = {
    JOURNEY_ORIGIN: location.origin,
    JOURNEYS: {
      getByName: () => ({
        fetch: async (url, options) => {
          assert.equal(url, "https://internal/api/departures");
          assert.equal(options.headers, undefined);
          assert.equal(await new Response(options.body).text(), "1234567");
          return Response.json({ rows: [] });
        },
      }),
    },
  };
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    return worker.fetch(
      new Request(url, {
        ...options,
        headers: {
          ...options.headers,
          Origin: location.origin,
          Cookie: "private",
        },
      }),
      env,
    );
  });
  assert.deepEqual(
    await apiPost(
      "https://api.example.org/api/departures?private=1",
      1234567,
      new AbortController().signal,
    ),
    { rows: [] },
  );
});
