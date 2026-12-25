// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { journeyApi } from "../journey-api.js";
import * as contract from "../api-contract.js";
import { worker, JourneyGate } from "./worker-fixture.js";
import { boundedJSON } from "../backend/request.js";
import { operations } from "../backend/digitransit.js";
import { apiPost, refreshApp, recoverApp } from "../api-client.js";

const origin = "https://example.org";
function local(key = "fixture") {
  const serve = journeyApi(key, origin);
  return async (url, body, site = origin, method = "POST") => {
    const req = Object.assign([JSON.stringify(body)], {
      url,
      method,
      headers: { origin: site, "content-type": "application/json" },
    });
    const result = { headers: {} };
    await serve(req, {
      setHeader(name, value) {
        result.headers[name] = value;
      },
      writeHead(status) {
        result.status = status;
      },
      end(text) {
        result.body = JSON.parse(text);
      },
    });
    return result;
  };
}

test("unregistered and Worker-only paths cannot fall through to a journey query", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({}),
  );
  const send = local();
  for (const path of [
    "/api/retired",
    "/api/counts",
    "/api/journey/",
    "/api/constructor",
  ]) {
    assert.equal((await send(path, [60, 24, 60, 25])).status, 404);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("configured planner URLs resolve siblings without forwarding query data or fragments", () => {
  for (const endpoint of [
    "/proxy/api/journey/",
    "https://example.org/proxy/api/journey?private=1#stop",
  ]) {
    for (const name of ["journey", "alerts", "departures"]) {
      const url = contract.transitURL(
        endpoint,
        name,
        origin + "/hsl/?view=seat",
      );
      assert.equal(
        url.href,
        origin + "/proxy/api/" + name + "?api=" + contract.apiVersion,
      );
      assert.equal(
        contract.transitOperation(url.pathname.slice("/proxy".length)),
        name,
      );
    }
  }
  assert.throws(() => contract.transitURL("/api/journey", "counts", origin));
  assert.throws(() =>
    contract.transitURL("/api/journey", "constructor", origin),
  );
  assert.throws(() => contract.transitURL("/api/bogus", "alerts", origin));
});

test("the Node transport negotiates versions before reading input", async () => {
  const send = local();
  for (const path of ["/api/alerts", "/api/departures", "/api/journey"]) {
    assert.equal((await send(path, null, "https://other.invalid")).status, 403);
    const preflight = await send(path, null, origin, "OPTIONS");
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers["Access-Control-Allow-Origin"], origin);
    assert.equal(
      (await send(path + "?api=2", null)).body.error,
      "update_server",
    );
    assert.equal(
      (await send(path + "?api=00", null)).body.error,
      "invalid_version",
    );
  }
});

test("the public operation list and upstream adapters agree", () => {
  assert.deepEqual(
    Object.keys(operations).sort(),
    Object.keys(contract.transitPaths).sort(),
  );
});

test("byte limits and UTF-8 decoding are independent of stream chunk boundaries", async () => {
  const bytes = new TextEncoder().encode('"ää"');
  for (let split = 0; split <= bytes.length; split++) {
    const chunks = [bytes.slice(0, split), bytes.slice(split)];
    assert.deepEqual(await boundedJSON(chunks, 6), { value: "ää" });
    assert.deepEqual(await boundedJSON(chunks, 5), { status: 413 });
  }
  assert.deepEqual(await boundedJSON([Uint8Array.of(34, 255, 34)], 6), {
    status: 400,
  });
});

test("analytics permissions, version checks and privacy survive Worker dispatch", async () => {
  const sent = [];
  const env = {
    JOURNEY_ORIGIN: origin,
    COUNTS_READ_KEY: "test",
    COUNTS: {
      getByName: (name) => ({
        fetch(url, init) {
          sent.push({ name, url, init });
          return new Response(null, { status: 204 });
        },
      }),
    },
  };
  const submit = (body, extra = {}, api = 1) =>
    worker.fetch(
      new Request("https://worker.invalid/api/counts?api=" + api, {
        method: "POST",
        headers: {
          Origin: origin,
          "CF-Connecting-IP": "192.0.2.1",
          Cookie: "private",
          ...extra,
        },
        body: JSON.stringify(body),
      }),
      env,
    );
  for (const header of ["DNT", "Sec-GPC"])
    assert.equal((await submit(["loads"], { [header]: "1" })).status, 204);
  assert.equal(
    (await submit(["loads"], { Origin: "https://other.invalid" })).status,
    403,
  );
  assert.equal(
    (await submit(["loads"], { "Content-Type": "text/plaintext" })).status,
    400,
  );
  assert.equal((await submit(["loads"], {}, 999)).status, 409);
  assert.equal((await submit(["H0070"])).status, 400);
  assert.equal((await submit("ä".repeat(1024))).status, 413);
  const read = (headers) =>
    worker.fetch(
      new Request("https://worker.invalid/api/counts?visits", { headers }),
      env,
    );
  assert.equal((await read({ Origin: origin })).status, 403);
  assert.equal(sent.length, 0);
  assert.equal((await submit(["loads"])).status, 204);
  assert.equal((await submit(["walk"])).status, 204);
  assert.deepEqual(sent[0].init.headers, { "X-Count-Address": "192.0.2.1" });
  assert.deepEqual(sent[1].init.headers, {});
  assert.equal((await read({ Authorization: "Bearer test" })).status, 204);
  assert.deepEqual(sent[2], {
    name: "daily",
    url: "https://internal/?visits",
    init: undefined,
  });
});

test("retired routes negotiate before rejection and cannot reach the upstream adapter", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({}),
  );
  const gate = new JourneyGate({}, { DIGITRANSIT_KEY: "test" });
  const call = (api) =>
    new Request("https://worker.invalid/api/retired?api=" + api, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: "[60,24,60,25]",
    });
  assert.equal(
    (await worker.fetch(call(999), { JOURNEY_ORIGIN: origin })).status,
    409,
  );
  assert.equal(
    (await worker.fetch(call(1), { JOURNEY_ORIGIN: origin })).status,
    404,
  );
  assert.equal((await gate.fetch(call(1))).status, 404);
  assert.equal(fetch.mock.callCount(), 0);
});

test("deployment skew supports one intentional refresh and consumes private recovery data once", async (t) => {
  const storage = new Map();
  let target;
  globalThis.location = {
    href: origin + "/hsl/",
    replace(url) {
      target = url;
    },
  };
  globalThis.history = {
    replaceState(_, __, url) {
      assert.equal(url.href, location.href);
    },
  };
  globalThis.sessionStorage = {
    setItem: (key, value) => storage.set(key, value),
    getItem: (key) => storage.get(key),
    removeItem: (key) => storage.delete(key),
  };
  t.after(() => {
    delete globalThis.location;
    delete globalThis.history;
    delete globalThis.sessionStorage;
  });
  const min = contract.apiVersion + 1;
  let conflict = { error: "update_client", min };
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(conflict, { status: 409 }),
  );
  const coords = [60.123, 24.456, 60.234, 24.567];
  const send = () =>
    apiPost("/api/journey", "journey", coords, new AbortController().signal);
  await assert.rejects(send(), { message: "update_client", minimum: min });
  assert.equal(target, undefined);
  refreshApp("journey", min, coords);
  assert.deepEqual([...target.searchParams.keys()], ["appUpdate"]);
  const token = target.searchParams.get("appUpdate");
  const record = recoverApp(token);
  assert.equal(record.ready, false);
  assert.deepEqual(record.data, coords);
  assert.equal(recoverApp(token), undefined);
  assert.equal(storage.size, 0);
  conflict = { error: "update_server", max: 0 };
  await assert.rejects(send(), /update_server/);
});

test("preflight permits a retired client to read the version conflict", async () => {
  const request = new Request("https://worker.invalid/api/retired?api=999", {
    method: "OPTIONS",
    headers: { Origin: origin },
  });
  const result = await worker.fetch(request, { JOURNEY_ORIGIN: origin });
  assert.equal(result.status, 204);
  assert.equal(result.headers.get("Access-Control-Allow-Origin"), origin);
});

test("malformed request targets cannot reject the standalone server handler", async () => {
  assert.equal((await local()("//", null)).status, 400);
});

test("a failed upstream request frees capacity and never populates the board cache", async (t) => {
  let time = Date.now();
  t.mock.method(Date, "now", () => time);
  const pending = [];
  t.mock.method(
    globalThis,
    "fetch",
    () => new Promise((resolve) => pending.push(resolve)),
  );
  const send = local();
  const post = (id) => send("/api/departures", id);
  const first = [post(1000000), post(1000001), post(1000002)];
  await new Promise((resolve) => setImmediate(resolve));
  time += 1000;
  first.push(post(1000003));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(pending.length, 4);
  assert.equal((await post(1000004)).status, 429);
  pending.forEach((resolve) => resolve(new Response(null, { status: 500 })));
  assert.deepEqual(
    (await Promise.all(first)).map((r) => r.status),
    [502, 502, 502, 502],
  );
  const next = post(1000000);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(pending.length, 5);
  pending.at(-1)(
    Response.json({
      data: { stop: { code: "H1234", stoptimesWithoutPatterns: [] } },
    }),
  );
  assert.equal((await next).status, 200);
  assert.equal((await post(1000000)).status, 200);
  assert.equal(pending.length, 5);
});
