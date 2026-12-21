import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { workerSource } from "../infrastructure/pages-manifest.js";

const scope = "https://example.test/hsl-3d/";
const opening = "assets/map-A1A1A1A1.js";
const old = "assets/ride-B2B2B2B2.js";
const photo = "data/002ad9e3ba125833f97de25b.webp";
const source = workerSource(
  { paths: [opening, photo], retained: [old], bootstrap: [opening] },
  readFileSync(new URL("../pages-sw.js", import.meta.url), "utf8"),
);

// Execute the same classic worker that Pages emits. Wait for every
// lifetime promise separately from the response going to the client.
function worker() {
  const handlers = {},
    entries = new Map(),
    requests = [],
    faults = new Set();
  let claims = 0,
    opens = 0;
  function check(name) {
    if (faults.has(name)) throw Error(name);
  }
  const key = (request) => request.url ?? request;
  const cache = {
    async keys() {
      check("keys");
      return [...entries.keys()].map((url) => new Request(url));
    },
    async match(request) {
      check("match");
      return entries.get(key(request))?.clone();
    },
    async put(request, response) {
      check("put");
      entries.set(key(request), response);
    },
    async delete(request) {
      check(key(request));
      return entries.delete(key(request));
    },
  };
  const globals = {
    self: {
      registration: { scope },
      clients: {
        async claim() {
          claims++;
          check("claim");
        },
      },
      addEventListener(type, handle) {
        (handlers[type] ??= []).push(handle);
      },
    },
    caches: {
      async open() {
        opens++;
        check("open");
        return cache;
      },
    },
    async fetch(input, options) {
      const request = new Request(input, options);
      requests.push(request);
      check("network");
      return new Response("network", {
        status: faults.has("missing") ? 404 : 200,
      });
    },
    URL,
    Request,
    AbortSignal,
  };
  function send(type, props = {}) {
    const work = [];
    let response;
    const event = {
      ...props,
      waitUntil(task) {
        work.push(task);
      },
      respondWith(reply) {
        response = reply;
      },
    };
    for (const handle of handlers[type]) handle(event);
    return { response, done: Promise.all(work) };
  }
  return {
    entries,
    requests,
    faults,
    get claims() {
      return claims;
    },
    get opens() {
      return opens;
    },
    start() {
      runInNewContext(source, globals);
      return send("activate").done;
    },
    message(data) {
      return send("message", { data }).done;
    },
    load(path, options) {
      return send("fetch", { request: new Request(scope + path, options) });
    },
  };
}

test("unavailable CacheStorage cannot break activation or trap a retained module on the network", async () => {
  const w = worker();
  w.faults.add("open");
  await w.start();
  assert.equal(w.claims, 1);
  await w.message({ type: "retain-opening" });
  assert.equal(w.requests.length, 0);
  const first = w.load(old);
  assert.equal(await (await first.response).text(), "network");
  await first.done;
  w.faults.clear();
  const next = w.load(old);
  await next.done;
  assert(w.entries.has(scope + old));
  w.faults.add("network");
  const cached = w.load(old);
  assert.equal(await (await cached.response).text(), "network");
  await cached.done;
  assert.equal(w.requests.length, 2);
});

test("parallel misses share one failed open and retry with a fresh handle", async () => {
  const w = worker();
  await w.start();
  w.faults.add("match");
  await w.load(photo).done;
  w.faults.clear();
  w.faults.add("open");
  const reads = [w.load(photo), w.load(old)];
  for (const read of reads) {
    assert.equal((await read.response).status, 200);
    await read.done;
  }
  assert.equal(w.opens, 2);
  w.faults.clear();
  await Promise.all([w.load(photo).done, w.load(old).done]);
  assert.equal(w.opens, 3);
  assert.equal(w.entries.size, 2);
});

test("cleanup tolerates storage faults while retaining active and previous assets", async () => {
  for (const fault of ["keys", scope + "expired-a"]) {
    const w = worker();
    w.faults.add(fault);
    for (const path of [opening, old, "expired-a", "expired-b"])
      w.entries.set(scope + path, new Response(path));
    await w.start();
    assert(w.entries.has(scope + old));
    assert(w.entries.has(scope + opening));
    if (fault !== "keys") assert(!w.entries.has(scope + "expired-b"));
  }
  const broken = worker();
  broken.faults.add("claim");
  await assert.rejects(broken.start(), /claim/);
});

test("cache lookup and quota errors preserve the network response and real failures", async () => {
  const w = worker();
  await w.start();
  for (const fault of ["match", "put", "missing"]) {
    w.entries.clear();
    w.faults.add(fault);
    const read = w.load(photo);
    assert.equal((await read.response).status, fault === "missing" ? 404 : 200);
    await read.done;
    if (fault !== "match") assert.equal(w.entries.size, 0);
    w.faults.clear();
  }
  w.faults.add("network");
  const read = w.load(old);
  await assert.rejects(read.response, /network/);
  await read.done;
});

test("only immutable whole GETs enter the cache and opening retention uses HTTP hits only", async () => {
  const w = worker();
  await w.start();
  for (const path of ["index.html", "sw.js", "api/journey", old + "?x"])
    assert.equal(w.load(path).response, undefined);
  assert.equal(
    w.load(photo, { headers: { range: "bytes=0-8" } }).response,
    undefined,
  );
  assert.equal(w.load(photo, { method: "POST" }).response, undefined);
  await w.message({ type: "retain-opening" });
  assert.deepEqual(
    w.requests.map((r) => [r.url, r.cache]),
    [[scope + opening, "only-if-cached"]],
  );
  await w.message({
    type: "warm-photo",
    url: "https://elsewhere.test/photo.webp",
  });
  await w.message({ type: "warm-photo", url: old });
  await Promise.all(
    [1, 2].map(() => w.message({ type: "warm-photo", url: photo })),
  );
  assert.equal(w.requests.length, 2);
  assert(w.entries.has(scope + photo));
});
