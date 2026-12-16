import { test } from "node:test";
import assert from "node:assert/strict";
import { openingStream } from "../opening-stream.js";

function track(stream) {
  const events = [];
  stream.imagery.then(() => events.push("imagery"));
  stream.ready.then(() => events.push("tiles"));
  return events;
}

test("first survey releases imagery before adjacent blocks", async () => {
  const stream = openingStream();
  const events = track(stream);
  stream.begin(true);
  assert(stream.allow("centre"));
  stream.focus("centre");
  assert(!stream.allow("west"));
  await Promise.resolve();
  assert.deepEqual(events, []);
  stream.downloaded();
  await Promise.resolve();
  assert.deepEqual(events, ["imagery"]);
  assert(!stream.allow("west"));
  stream.release();
  assert(stream.allow("west"));
  await Promise.resolve();
  assert.deepEqual(events, ["imagery", "tiles"]);
});

test("camera changes, including leaving 3D, release both queues", async () => {
  for (const key of ["west", undefined]) {
    const stream = openingStream();
    const events = track(stream);
    stream.begin(true);
    stream.allow("centre");
    stream.focus(key);
    stream.release();
    stream.downloaded();
    await Promise.resolve();
    assert.deepEqual(events, ["imagery", "tiles"]);
    assert(stream.allow("other"));
  }
});

test("failed, stalled and unrestricted openings cannot strand requests", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  for (const mode of ["failure", "timeout", "unrestricted"]) {
    const stream = openingStream();
    const events = track(stream);
    stream.begin(mode !== "unrestricted");
    if (mode === "timeout") {
      t.mock.timers.tick(2999);
      assert(stream.pending);
      t.mock.timers.tick(1);
    }
    if (mode === "failure") stream.release();
    await Promise.resolve();
    assert(!stream.pending);
    assert.deepEqual(events, ["imagery", "tiles"]);
  }
});

test("a slow active survey keeps priority until progress stops", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const stream = openingStream();
  const events = track(stream);
  stream.begin(true);
  assert(stream.allow("centre"));
  for (let i = 0; i < 8; i++) {
    t.mock.timers.tick(1500);
    stream.progress();
    assert(!stream.allow("west"));
  }
  await Promise.resolve();
  assert.deepEqual(events, []);
  t.mock.timers.tick(3000);
  await Promise.resolve();
  assert.deepEqual(events, ["imagery", "tiles"]);
  stream.progress();
  assert(stream.allow("west"));
});
