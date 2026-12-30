import test from "node:test";
import assert from "node:assert/strict";

test("scenery starts once the blocks and most pipelines are there, while the title still waits", async () => {
  const { warmup, prepareScenery, reportWarmup } = await import("../presentation/warmup-state.js?cold");
  const events = [];
  warmup.preparing.then(() => events.push("preparing"));
  warmup.opened.then(() => events.push("opened"));
  const first = warmup.follow(() => events.push("first"));
  const second = warmup.follow(() => events.push("second"));
  prepareScenery(0, 0, () => true);
  prepareScenery(69, 100, () => true);
  prepareScenery(70, 100, () => false);
  assert.equal(warmup.preparingScenery, false);
  await new Promise(setImmediate);
  assert.deepEqual(events, []);

  prepareScenery(70, 100, () => true);
  assert.equal(warmup.preparingScenery, true);
  await Promise.all([first, second]);
  assert.deepEqual(events, ["preparing", "first", "second"]);
  assert.equal(warmup.ready, false);
  assert.equal(warmup.complete, false);
  assert.equal(warmup.following, true);

  reportWarmup(100, 100, true);
  await warmup.opened;
  assert.deepEqual(events, ["preparing", "first", "second", "opened"]);
});

test("going straight to ready releases preparation and queued work without a progress report", async () => {
  const { warmup, reportWarmup } = await import("../presentation/warmup-state.js?skipped");
  const events = [];
  warmup.preparing.then(() => events.push("preparing"));
  warmup.opened.then(() => events.push("opened"));
  const job = warmup.follow(() => events.push("work"));
  reportWarmup(0, 0, true);
  await job;
  assert.deepEqual(events, ["preparing", "opened", "work"]);
});
