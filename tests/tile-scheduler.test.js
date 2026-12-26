// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createTileScheduler } from "../infrastructure/tile-scheduler.js";
import { openingStream } from "../opening-stream.js";

function fixture({ limited = false, count = 1, consume } = {}) {
  const opening = openingStream();
  const active = new Map(),
    errors = [],
    sent = [],
    kept = [];
  let time = 0,
    moving = false;
  const scheduler = createTileScheduler({
    active,
    opening,
    settling: () => moving,
    now: () => time,
    report(entry, error) {
      errors.push([entry.key, error.message]);
    },
  });
  opening.begin(limited);
  scheduler.start(count, {
    spawn() {
      return Object.assign(new EventTarget(), {
        terminate() {},
        postMessage(input, transfer) {
          if (input.keep) return void kept.push(time);
          const data = structuredClone(input, { transfer });
          sent.push({ ...data, finish: () => this.onmessage({ data }) });
        },
      });
    },
    sample: (_, grid) => grid ?? new Float32Array(2),
    consume:
      consume ??
      ((entry) => {
        if (scheduler.wants(entry.key)) active.set(entry.key, entry);
      }),
  });
  return {
    active,
    errors,
    sent,
    kept,
    scheduler,
    tick(ms) {
      time += ms;
    },
    move(value) {
      moving = value;
    },
    plan(...keys) {
      scheduler.plan(
        keys.map(([key, range = 0]) => ({ key, range })),
        100,
      );
      scheduler.pump();
    },
  };
}

test("a stale staging failure cannot embargo a return to the same street", async () => {
  const stage = Promise.withResolvers();
  const f = fixture({
    consume: (entry) => {
      if (f.sent.length === 1) return stage.promise;
      f.active.set(entry.key, entry);
    },
  });
  f.plan(["west"]);
  const uploading = f.sent[0].finish();
  f.plan([]);
  stage.reject(Error("obsolete"));
  await uploading;
  f.plan(["west"]);
  assert.equal(f.sent.length, 2);
  await f.sent[1].finish();
  assert(f.scheduler.ready());
  assert.deepEqual(f.errors, []);
});

test("current staging errors back off without blocking other streets or boarding", async () => {
  const f = fixture({
    consume(entry) {
      if (entry.key === "west") throw Error("upload");
      f.active.set(entry.key, entry);
    },
  });
  f.plan(["west"], ["east"]);
  await f.sent[0].finish();
  assert.deepEqual(f.errors, [["west", "upload"]]);
  assert.equal(f.scheduler.pending("west"), false);
  assert.equal(f.scheduler.ready(), false);
  await f.sent[1].finish();
  // Soon at first, then more and more patiently.
  let sent = 2;
  for (const wait of [2000, 8000, 30000, 30000]) {
    f.tick(wait - 1);
    f.plan(["west"], ["east"]);
    assert.equal(f.sent.length, sent);
    f.tick(1);
    f.plan(["west"], ["east"]);
    assert(f.scheduler.pending("west"));
    await f.sent[sent++].finish();
    assert.equal(f.scheduler.pending("west"), false);
  }
});

test("opening priority follows the nearest street and discards an obsolete queue", async () => {
  const f = fixture({ count: 2, limited: true });
  f.plan(["far", 900], ["near", 40]);
  assert.deepEqual(
    f.sent.map((x) => x.key),
    ["near"],
  );
  assert(f.sent[0].opening);
  f.plan(["new"], ["next", 400]);
  assert(!f.sent[1].opening);
  await f.sent[0].finish();
  assert.deepEqual(
    f.sent.map((x) => x.key),
    ["near", "new", "next"],
  );
  assert(!f.active.has("near"));
  await Promise.all(f.sent.slice(1).map((x) => x.finish()));
  assert(f.scheduler.ready());
});

test("zoom defers distant work and a reversal reuses in-flight demand", async () => {
  const f = fixture({ count: 2 });
  f.move(true);
  f.plan(["near"], ["far", 2500]);
  assert.equal(f.sent.length, 1);
  f.plan([]);
  f.move(false);
  f.plan(["near"], ["far", 2500]);
  assert.deepEqual(
    f.sent.map((x) => x.key),
    ["near", "far"],
  );
  assert(f.scheduler.pending("near"));
  await Promise.all(f.sent.map((x) => x.finish()));
  assert(f.scheduler.ready());
  assert.equal(f.active.get("near").first, true);
  assert.equal(f.active.get("far").first, false);
});

test("the workers write what they built once, after three seconds of rest", async () => {
  const x = fixture();
  x.plan("a");
  x.tick(9000);
  x.plan("a");
  assert.deepEqual(x.kept, []);
  x.sent[0].finish();
  await new Promise(setImmediate);
  x.plan("a");
  x.move(true);
  x.tick(4000);
  x.plan("a");
  assert.deepEqual(x.kept, []);
  x.move(false);
  for (let i = 0; i < 9; i++) { x.plan("a"); x.tick(1000); }
  assert.deepEqual(x.kept, [17000]);
  x.plan("a", "b");
  x.sent[1].finish();
  await new Promise(setImmediate);
  for (let i = 0; i < 9; i++) { x.plan("a", "b"); x.tick(1000); }
  assert.equal(x.kept.length, 2);
});
