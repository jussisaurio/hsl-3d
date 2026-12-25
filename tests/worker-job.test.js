// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { workerJob } from "../infrastructure/worker-job.js";

function fixture() {
  return Object.assign(new EventTarget(), {
    posts: [],
    terminations: 0,
    postMessage(data, transfer) {
      this.posts.push(structuredClone(data, { transfer }));
    },
    terminate() {
      this.terminations++;
    },
  });
}

test("transfer happens immediately and only the first result wins", async () => {
  const worker = fixture();
  const bytes = new Uint8Array([42]);
  const result = workerJob(() => worker, bytes, [bytes.buffer]);
  assert.equal(bytes.byteLength, 0);
  assert.equal(worker.posts[0][0], 42);
  worker.onmessage({ data: 1 });
  worker.onerror(new Error("late"));
  assert.equal(await result, 1);
  assert.equal(worker.terminations, 1);
  assert.equal(worker.onmessage, null);
});

test("self-starting jobs receive no message", async () => {
  const worker = fixture();
  const result = workerJob(() => worker);
  worker.onmessage({ data: "sea" });
  assert.equal(await result, "sea");
  assert.deepEqual(worker.posts, []);
  assert.equal(worker.terminations, 1);
});

test("startup and clone failures reject into the caller's fallback", async () => {
  await assert.rejects(
    workerJob(() => {
      throw Error("blocked");
    }),
    /blocked/,
  );
  const worker = fixture();
  await assert.rejects(
    workerJob(
      () => worker,
      () => {},
    ),
    { name: "DataCloneError" },
  );
  assert.equal(worker.terminations, 1);
});

for (const failure of ["onerror", "onmessageerror", "timeout"]) {
  test(
    failure + " retires the job before pending routes can post",
    async (t) => {
      t.mock.timers.enable({ apis: ["setTimeout"] });
      const worker = fixture();
      const routes = Promise.withResolvers();
      const result = workerJob(() => worker, routes.promise);
      const late = worker.onmessage;
      if (failure === "timeout") t.mock.timers.runAll();
      else if (failure === "onmessageerror")
        worker.dispatchEvent(new Event("messageerror"));
      else worker[failure](Error(failure));
      await assert.rejects(result);
      routes.resolve([]);
      late({ data: [] });
      await Promise.resolve();
      assert.deepEqual(worker.posts, []);
      assert.equal(worker.terminations, 1);
    },
  );
}

test("deferred input can resolve or fail while the worker starts", async () => {
  const worker = fixture();
  const result = workerJob(() => worker, Promise.resolve([42]));
  await Promise.resolve();
  assert.deepEqual(worker.posts, [[42]]);
  worker.onmessage({ data: [] });
  await result;
  const failed = fixture();
  await assert.rejects(
    workerJob(() => failed, Promise.reject(Error("network"))),
    /network/,
  );
  assert.equal(failed.terminations, 1);
});

test("aborting a job retires its worker and ignores late inputs", async () => {
  const worker = fixture();
  const controller = new AbortController();
  const routes = Promise.withResolvers();
  const result = workerJob(() => worker, routes.promise, [], controller.signal);
  controller.abort();
  routes.resolve([1, 2]);
  await assert.rejects(result, { name: "AbortError" });
  assert.equal(worker.terminations, 1);
  assert.equal(worker.onmessage, null);
  assert.deepEqual(worker.posts, []);
  await assert.rejects(
    workerJob(
      () => {
        throw Error("spawned");
      },
      undefined,
      [],
      controller.signal,
    ),
    { name: "AbortError" },
  );
});
