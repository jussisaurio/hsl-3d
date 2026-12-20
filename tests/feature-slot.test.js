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
