import { test } from "node:test";
import assert from "node:assert/strict";
import { journeyApi } from "../journey-api.js";
test("fixed routing backend filters input and limits upstream requests", async (t) => {
  const origin = "https://jussisaurio.github.io";
  const serve = journeyApi("test-only", origin);
  const upstream = t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.equal(url, "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1");
    assert.equal(opts.headers["digitransit-subscription-key"], "test-only");
    assert.match(JSON.parse(opts.body).query, /planConnection/);
    return Response.json({
      data: { planConnection: { edges: [{ node: { duration: 60 } }] } },
    });
  });
  async function send(data, site = origin, method = "POST") {
    const req = Object.assign([JSON.stringify(data)], {
      method,
      headers: { origin: site, "content-type": "application/json" },
    });
    let status;
    await serve(req, {
      setHeader() {},
      writeHead(s) {
        status = s;
      },
      end(s) {
        if (status === 200) assert.deepEqual(JSON.parse(s), [{ duration: 60 }]);
      },
    });
    return status;
  }
  const route = [60.17, 24.94, 60.2, 24.96];
  assert.equal(await send(route, origin, "OPTIONS"), 204);
  assert.equal(await send(route, "https://other.invalid"), 403);
  assert.equal(await send({ query: "{routes{id}}" }), 400);
  assert.equal(await send([1, 2, 3, 4]), 400);
  assert.equal(await send("x".repeat(300)), 413);
  assert.equal(upstream.mock.callCount(), 0);
  for (let i = 0; i < 5; i++) assert.equal(await send(route), 200);
  assert.equal(await send(route), 429);
  assert.equal(upstream.mock.callCount(), 5);
});
import { incompatible } from "../api-contract.js";
test("support overlapping deployments, distinguish stale clients from stale servers", () => {
  const range = { min: 2, max: 3 };
  assert.equal(incompatible("2", range), null);
  assert.equal(incompatible("3", range), null);
  for (const version of [null, "1"])
    assert.deepEqual(incompatible(version, range), {
      error: "update_client",
      min: 2,
    });
  assert.deepEqual(incompatible("4", range), {
    error: "update_server",
    max: 3,
  });
  assert.equal(incompatible("x", range).error, "invalid_version");
});
