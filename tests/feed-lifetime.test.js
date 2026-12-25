// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

async function open(t, fault) {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1800000000000 });
  const workers = [];
  const doc = Object.assign(new EventTarget(), { hidden: false });
  const win = new EventTarget();
  class Source extends EventTarget {
    messages = [];
    stopped = 0;
    constructor(url) {
      super();
      this.clock = String(url).includes("clock.worker");
      if (this.clock && fault !== "clock") throw Error("No clock");
      if (!this.clock && !workers.length && fault === "startup") {
        workers.push(null);
        throw Error("Worker unavailable");
      }
      workers.push(this);
    }
    postMessage(request) {
      if (this.clock || this.failSend) throw Error("Failed to post");
      this.messages.push(request);
    }
    terminate() {
      this.stopped++;
    }
  }
  for (const [key, value] of Object.entries({
    document: doc,
    window: win,
    Worker: Source,
  })) {
    const old = Object.getOwnPropertyDescriptor(globalThis, key);
    globalThis[key] = value;
    t.after(() =>
      old
        ? Object.defineProperty(globalThis, key, old)
        : delete globalThis[key],
    );
  }
  t.mock.method(
    globalThis,
    "fetch",
    async (path) => new Response(readFileSync("public" + path)),
  );
  const feed = await import(
    "../feed.js?lifetime=" + encodeURIComponent(t.name)
  );
  await feed.connect();
  return { feed, workers, doc, win };
}

for (const fault of ["startup", "clock"])
  test(fault + " failure still publishes a playable replay", async (t) => {
    const { feed, workers } = await open(t, fault);
    const frame = feed.read(performance.now(), { x: 0, z: 0 });
    assert.equal(frame.online, false);
    assert(frame.vehicles.length > 10);
    if (fault === "startup") {
      t.mock.timers.tick(15000);
      assert(workers[1]?.onmessage);
    } else assert.equal(workers[1].stopped, 1);
  });

test("a frozen or departed page cannot reopen the fleet from visibility alone", async (t) => {
  const { workers, doc, win } = await open(t);
  const event = (host, type) => host.dispatchEvent(new Event(type));
  doc.hidden = true;
  event(doc, "visibilitychange");
  event(doc, "freeze");
  event(win, "pagehide");
  doc.hidden = false;
  event(doc, "visibilitychange");
  event(win, "pageshow");
  assert.equal(workers.length, 1);
  event(doc, "resume");
  assert.equal(workers.length, 2);
  assert.equal(workers[0].stopped, 1);
  t.mock.timers.tick(21000);
  assert.equal(workers[1].stopped, 0);
});

test("the newest radio request survives failed posts and retired workers cannot publish", async (t) => {
  const { workers, feed } = await open(t);
  const first = workers[0],
    late = first.onmessage,
    staleError = first.onerror;
  const packets = [];
  const watch = (id) =>
    feed.watchEvents({ id, mode: "bus" }, "67", (packet) =>
      packets.push(packet.status),
    );
  const drop = watch("A");
  first.failSend = true;
  const release = watch("B");
  drop();
  assert.equal(first.stopped, 1);
  assert.deepEqual(packets, ["offline"]);
  t.mock.timers.tick(15000);
  const next = workers[1];
  assert.deepEqual(
    next.messages.map((m) => m.id),
    ["B"],
  );
  const token = next.messages[0].token;
  late({ data: { token, status: "late" } });
  staleError();
  next.onmessage({ data: { token: first.messages[0].token, status: "wrong" } });
  next.onmessage({ data: { token, status: "listening" } });
  assert.deepEqual(packets, ["offline", "listening"]);
  release();
  assert.equal(next.messages.at(-1), null);
  next.dispatchEvent(new Event("messageerror"));
  assert.equal(next.stopped, 1);
  t.mock.timers.tick(15000);
  assert.deepEqual(workers[2].messages, []);
});
