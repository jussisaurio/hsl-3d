// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { cabinStream, exteriorStream } from "../infrastructure/fleet-stream.js";
import { lateRequest, shellRequest } from "../domain/fleet-assets.js";

function fixture(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const received = [],
    workers = [];
  let now = 0;
  return {
    received,
    workers,
    now: () => now,
    advance() {
      now += 60_000;
    },
    spawn() {
      const worker = Object.assign(new EventTarget(), {
        requests: [],
        stops: 0,
        terminate() {
          this.stops++;
        },
        postMessage(message) {
          this.requests.push(message);
        },
        send(kind, mode) {
          this.onmessage({ data: { kind, mode } });
        },
      });
      workers.push(worker);
      return worker;
    },
    receive({ mode }) {
      received.push(mode);
    },
  };
}

test("preloaded silhouettes and reordered shells have independent lifetimes", (t) => {
  const f = fixture(t);
  const worker = f.spawn();
  worker.opening = [{ kind: "opening", mode: "bus" }];
  const stream = exteriorStream({ ...f, preloaded: worker });
  assert.equal(f.workers.length, 1);
  assert.deepEqual(worker.requests, [shellRequest]);
  assert.equal(stream.waitingFor("bus"), true);
  for (const mode of [...shellRequest.modes].reverse()) {
    worker.send("shell", mode);
    worker.send("shell", mode);
    assert.equal(stream.waitingFor(mode), false);
  }
  assert.deepEqual(f.received, ["bus", ...[...shellRequest.modes].reverse()]);
  assert.equal(worker.stops, 1);
});

test("stalled exteriors unblock local rendering", (t) => {
  const f = fixture(t);
  const stream = exteriorStream(f);
  const [worker] = f.workers;
  t.mock.timers.runAll();
  assert.equal(stream.waitingFor("train"), false);
  worker.send("shell", "train");
  assert.deepEqual(f.received, []);
  assert.equal(worker.stops, 1);
});

for (const failure of ["onerror", "onmessageerror", "timeout"]) {
  test(
    "partial cabin batch retries just the missing cabin after " + failure,
    (t) => {
      const f = fixture(t);
      const prepare = cabinStream(f);
      prepare("street");
      const [worker] = f.workers;
      worker.send("shell", "tram");
      worker.send("cabin", "train");
      worker.send("cabin", "bus");
      worker.send("cabin", "bus");
      if (failure === "timeout") t.mock.timers.runAll();
      else if (failure === "onmessageerror")
        worker.dispatchEvent(new Event("messageerror"));
      else worker[failure]();
      prepare("street");
      assert.equal(f.workers.length, 1);
      f.advance();
      prepare("street");
      const retry = f.workers.at(-1);
      assert.deepEqual(retry.requests, [{ kind: "cabin", modes: ["tram"] }]);
      worker.send("cabin", "tram");
      assert.deepEqual(f.received, ["bus"]);
      retry.send("cabin", "tram");
      t.mock.timers.runAll();
      f.advance();
      prepare("street");
      assert.deepEqual(f.received, ["bus", "tram"]);
      assert.deepEqual(
        f.workers.map((w) => w.stops),
        [1, 1],
      );
    },
  );
}

test("a failed worker constructor or post does not permanently mark rail as started", (t) => {
  const f = fixture(t);
  let attempts = 0;
  const prepare = cabinStream({
    ...f,
    spawn() {
      if (!attempts++) throw Error("blocked");
      const worker = f.spawn();
      if (attempts === 2)
        worker.postMessage = () => {
          throw Error("clone");
        };
      return worker;
    },
  });
  for (let i = 0; i < 3; i++) {
    prepare("rail");
    f.advance();
  }
  f.workers.at(-1).send("cabin", "train");
  assert.deepEqual(f.received, ["train"]);
  assert.deepEqual(
    f.workers.map((w) => w.stops),
    [1, 1],
  );
});

test("adopting the Pages worker replaces the bootstrap error handler", (t) => {
  const f = fixture(t);
  const worker = f.spawn();
  let bootstrapFailures = 0;
  worker.onerror = () => bootstrapFailures++;
  worker.addEventListener("messageerror", worker.onerror);
  const stream = exteriorStream({ ...f, preloaded: worker });
  worker.dispatchEvent(new Event("messageerror"));
  assert.equal(bootstrapFailures, 0);
  assert.equal(worker.stops, 1);
  assert.equal(stream.waitingFor("bus"), false);
});

test("exterior failure retries only undelivered geometry", (t) => {
  const f = fixture(t);
  const stream = exteriorStream(f);
  const [first] = f.workers;
  for (const mode of shellRequest.modes)
    if (mode !== "cars") first.send("shell", mode);
  first.dispatchEvent(new Event("messageerror"));
  assert.equal(first.stops, 1);
  assert.equal(f.workers.length, 2);
  const retry = f.workers[1];
  assert.deepEqual(retry.requests, [
    { kind: "shell", modes: ["cars"] },
  ]);
  first.send("shell", "cars");
  first.onerror();
  assert(!f.received.includes("cars"));
  assert.equal(retry.stops, 0);
  retry.send("shell", "cars");
  assert.equal(retry.stops, 1);
  assert.deepEqual(f.received, shellRequest.modes);
});

test("persistent failure frees local fallbacks and stops at the second worker", (t) => {
  const f = fixture(t);
  const stream = exteriorStream(f);
  f.workers[0].onerror();
  assert.equal(stream.waitingFor("bus"), false);
  assert.equal(f.workers.length, 2);
  f.workers[1].onerror();
  t.mock.timers.runAll();
  assert.deepEqual(
    f.workers.map((w) => w.stops),
    [1, 1],
  );
});

test("failed cabin setup is retryable without losing a sibling delivery", (t) => {
  const f = fixture(t);
  const failures = [];
  let first = true;
  const prepare = cabinStream({
    ...f,
    receive(data) {
      if (first) {
        first = false;
        throw Error("malformed body");
      }
      f.receive(data);
    },
    onFailure: (mode, error) => failures.push([mode, error.message]),
  });
  prepare("street");
  const [worker] = f.workers;
  worker.send("cabin", "bus");
  worker.send("cabin", "bus");
  worker.send("cabin", "tram");
  assert.equal(worker.stops, 1);
  assert.deepEqual(failures, [["bus", "malformed body"]]);
  assert.deepEqual(f.received, ["tram"]);
  prepare("street");
  assert.equal(f.workers.length, 1);
  f.advance();
  prepare("street");
  const retry = f.workers.at(-1);
  assert.deepEqual(retry.requests, [{ kind: "cabin", modes: ["bus"] }]);
  retry.send("cabin", "bus");
  assert.deepEqual(f.received, ["tram", "bus"]);
});

test("late link failure cannot resubmit a sibling that is still linking", async (t) => {
  const f = fixture(t);
  const links = {},
    failures = [];
  const prepare = cabinStream({
    ...f,
    receive({ mode }) {
      const link = (links[mode] = Promise.withResolvers());
      return link.promise;
    },
    onFailure: (mode) => failures.push(mode),
  });
  prepare("street");
  const [worker] = f.workers;
  worker.send("cabin", "bus");
  worker.send("cabin", "tram");
  assert.equal(worker.stops, 1);
  f.advance();
  prepare("street");
  assert.equal(f.workers.length, 1);
  links.bus.reject(Error("link failed"));
  await Promise.resolve();
  assert.deepEqual(failures, ["bus"]);
  prepare("street");
  assert.equal(f.workers.length, 1);
  f.advance();
  prepare("street");
  const retry = f.workers.at(-1);
  assert.deepEqual(retry.requests, [{ kind: "cabin", modes: ["bus"] }]);
  retry.send("cabin", "bus");
  links.tram.resolve();
  links.bus.resolve();
  await Promise.resolve();
  f.advance();
  prepare("street");
  assert.equal(f.workers.length, 2);
});

test("a stream asks for its own parts and ends with them", (t) => {
  const f = fixture(t);
  exteriorStream(f);
  exteriorStream({ ...f, parts: lateRequest });
  const [shells, people] = f.workers;
  assert.deepEqual(people.requests, [lateRequest]);
  people.send("shell", "pedestrians");
  assert.deepEqual([shells.stops, people.stops], [0, 1]);
});

test("one inside can come alone, and the rest of its group beside it", (t) => {
  const f = fixture(t), prepare = cabinStream(f);
  prepare("street", "tram");
  prepare("street", "tram");
  assert.deepEqual(f.workers.map((w) => w.requests), [[{ kind: "cabin", modes: ["tram"] }]]);
  // Somebody boards a bus while the tram is under way.
  prepare("street", "bus");
  prepare("street");
  assert.deepEqual(f.workers[1].requests, [{ kind: "cabin", modes: ["bus"] }]);
  assert.equal(f.workers.length, 2);
  f.workers[1].send("cabin", "bus");
  f.workers[0].send("cabin", "tram");
  assert.deepEqual(f.received, ["bus", "tram"]);
  assert.deepEqual(f.workers.map((w) => w.stops), [1, 1]);
});
