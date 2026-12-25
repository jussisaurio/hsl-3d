import test from "node:test";
import assert from "node:assert/strict";
import { openAhead } from "../gpu/ahead.js";

function bench(options) {
  const workers = [];
  const ahead = openAhead({ lanes: 2, wish: ["a"], spawn() { const w = { sent: [], postMessage(m) { this.sent.push(m); }, terminate() { this.ended = true; } }; workers.push(w); return w; }, ...options });
  return { ahead, workers };
}

test("each worker takes a pipeline before one gets a second", async () => {
  const { ahead, workers } = bench();
  const first = ahead.build({ vertex: "1" });
  ahead.build({ vertex: "2" }); ahead.build({ vertex: "3" });
  assert.equal(workers.length, 2);
  assert.deepEqual(workers.map((w) => w.sent.map((m) => m.vertex)), [["1", "3"], ["2"]]);
  assert.deepEqual(workers[0].sent[0].wish, ["a"]);
  workers[0].onmessage({ data: { id: workers[0].sent[0].id } });
  await first;
});

test("a pipeline that fails in the worker is left to the page", async () => {
  const { ahead, workers } = bench(), job = ahead.build({ vertex: "1" });
  workers[0].onmessage({ data: { id: workers[0].sent[0].id, fault: "no card" } });
  await job;
});

test("without its workers the page goes on alone", async () => {
  const { ahead, workers } = bench(), jobs = [ahead.build({}), ahead.build({})];
  workers[1].onerror();
  await Promise.all(jobs);
  assert(workers.every((w) => w.ended));
  await ahead.build({});
  assert.equal(workers.length, 2);
  const none = bench({ spawn() { throw Error("not allowed"); } });
  await none.ahead.build({});
});
