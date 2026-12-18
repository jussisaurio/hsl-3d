import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Exercise the deployed entry point, stubbing only the Cloudflare base
// class. No live calls, credentials or Durable Object storage.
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
const { default: worker, JourneyGate } = await import(
  "data:text/javascript;base64," + Buffer.from(js).toString("base64")
);
test("Worker preflight, version gate, privacy and one shared HSL request", async (t) => {
  const site = "https://jussisaurio.github.io";
  const actor = new JourneyGate({}, { DIGITRANSIT_KEY: "fixture" });
  let outer = 0;
  const env = {
    JOURNEY_ORIGIN: site,
    JOURNEYS: {
      getByName(name) {
        assert.equal(name, "hsl");
        return {
          fetch(url, init) {
            outer++;
            assert.equal(url, "https://internal/api/alerts");
            assert.equal(init.headers, undefined);
            return actor.fetch(new Request(url, { ...init, duplex: "half" }));
          },
        };
      },
    },
  };
  const upstream = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1");
    assert.deepEqual(Object.keys(options.headers).sort(), [
      "Content-Type",
      "digitransit-subscription-key",
    ]);
    assert.equal(options.redirect, "manual");
    assert.deepEqual(Object.keys(JSON.parse(options.body)), ["query"]);
    return Response.json({ data: { alerts: [] } });
  });
  const call = (origin = site, method = "POST", api = 1, body = '"fi"') =>
    worker.fetch(
      new Request(
        "https://example.net/api/alerts?api=" + api + "&stop=1234567",
        {
          method,
          headers: {
            Origin: origin,
            "Content-Type": "application/json",
            "CF-Connecting-IP": "192.0.2.1",
            Cookie: "private=fixture",
          },
          body: method === "POST" ? body : undefined,
        },
      ),
      env,
    );
  for (const origin of [
    "https://other.invalid",
    "https://jussisaurio.github.io.other.invalid",
    "null",
    "",
  ]) {
    for (const method of ["POST", "OPTIONS"]) {
      const res = await call(origin, method);
      assert.equal(res.status, 403);
      assert.equal(res.headers.has("access-control-allow-origin"), false);
    }
  }
  const preflight = await call(site, "OPTIONS");
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), site);
  assert.equal(preflight.headers.get("access-control-allow-methods"), "POST");
  assert.equal((await call(site, "GET")).status, 400);
  assert.equal((await call(site, "POST", 99)).status, 409);
  assert.equal(outer, 0);
  assert.equal((await call(site, "POST", 1, '{"stop":1234567}')).status, 400);
  assert.equal(upstream.mock.callCount(), 0);
  const a = await call(),
    b = await call(site, "POST", 1, '"sv"');
  for (const res of [a, b]) {
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("access-control-allow-origin"), site);
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.deepEqual((await res.json()).rows, []);
  }
  assert.equal(upstream.mock.callCount(), 1);
});
