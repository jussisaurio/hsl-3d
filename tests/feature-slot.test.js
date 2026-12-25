// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createFeatureSlot } from "../application/feature-slot.js";

test("stale success and failure cannot replace a newer instance of the same panel", async () => {
  for (const fail of [true, false]) {
    const feature = createFeatureSlot();
    const pending = Promise.withResolvers();
    const old = feature.open(() => pending.promise, assert.fail, assert.fail);
    await feature.open(
      () => "latest",
      (name) => ({ name }),
      assert.fail,
    );
    if (fail) pending.reject(Error("late"));
    else pending.resolve("old");
    await old;
    assert.equal(feature.active.name, "latest");
  }
});

test("clearing destroys the previous occupant before loading and allows retry", async () => {
  const feature = createFeatureSlot();
  const events = [];
  feature.replace(() => ({ dispose: () => events.push("disposed") }));
  await feature.open(
    () => {
      assert.equal(feature.active, undefined);
      throw Error("load");
    },
    assert.fail,
    (error) => events.push(error.message),
  );
  await feature.open(
    () => "ready",
    (state) => ({
      frame: () => events.push(state),
      dispose: () => events.push("closed"),
    }),
    assert.fail,
  );
  feature.active.frame();
  feature.clear();
  feature.clear();
  assert.equal(feature.active, undefined);
  assert.deepEqual(events, ["disposed", "load", "ready", "closed"]);
});

test("synchronous navigation while mounting disposes the superseded feature", async () => {
  const feature = createFeatureSlot();
  let disposed = 0;
  await feature.open(
    () => "first",
    () => {
      feature.replace(() => ({ name: "second" }));
      return {
        dispose() {
          disposed++;
        },
      };
    },
    assert.fail,
  );
  assert.equal(disposed, 1);
  assert.equal(feature.active.name, "second");
});

test("navigation from a disposer wins over the replacement that triggered it", async () => {
  for (const asyncOpen of [false, true]) {
    const feature = createFeatureSlot();
    feature.replace(() => ({
      dispose: () => feature.replace(() => ({ name: "newest" })),
    }));
    if (asyncOpen) await feature.open(assert.fail, assert.fail, assert.fail);
    else feature.replace(assert.fail);
    assert.equal(feature.active.name, "newest");
  }
});

test("one lifetime covers loading, mounted work and disposal", async () => {
  const feature = createFeatureSlot();
  const events = [];
  const old = feature.signal;
  await feature.open(
    (signal) => {
      assert(old.aborted);
      signal.addEventListener("abort", () => events.push("aborted"));
      return signal;
    },
    (original, signal) => {
      assert.equal(original, signal);
      assert.equal(signal, feature.signal);
      return { dispose: () => events.push("disposed") };
    },
    assert.fail,
  );
  assert(!feature.signal.aborted);
  feature.clear();
  feature.clear();
  assert.deepEqual(events, ["aborted", "disposed"]);
});

test("cancelling an intermediate import prevents the second load", async () => {
  const feature = createFeatureSlot();
  const gate = Promise.withResolvers();
  let started = false,
    lifetime;
  const opening = feature.open(
    async (signal) => {
      lifetime = signal;
      await gate.promise;
      if (!signal.aborted) started = true;
    },
    assert.fail,
    assert.fail,
  );
  feature.clear();
  assert(lifetime.aborted);
  gate.resolve();
  await opening;
  assert(!started);
});
