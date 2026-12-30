import test from "node:test";
import assert from "node:assert/strict";
import { streamWheel, wheelSummary } from "../tools/wheel-stream.js";

const size = { width: 1440, height: 900 };

test("a delayed browser cannot throttle the sender, even with host timer jitter", async () => {
  let time = 0;
  const calls = [];
  const cdp = { send(name, event) {
    return new Promise(done => calls.push({ name, event, done }));
  } };
  const result = streamWheel(cdp, size, 90, {
    clock: () => time, wait: async ms => { time += ms + (calls.length % 3); },
  });
  await new Promise(setImmediate);
  assert.equal(calls.length, 90, "all events dispatched before the first acknowledgement");
  for (const { name, event, done } of calls.reverse()) {
    assert.equal(name, "Input.dispatchMouseEvent");
    assert.deepEqual(event, { type: "mouseWheel", x: 720, y: 450, modifiers: 2, deltaX: 0, deltaY: event.deltaY });
    assert.ok(event.deltaY < 0);
    done();
  }
  const { sent } = await result;
  assert.ok(Math.abs(sent.reduce((sum, [, dy]) => sum + dy, 0) + 1000) < 1e-6);
  assert.ok(sent.every(([t, , ack], i) => Math.abs(t - i * 1000 / 90) < 3 && ack >= t));
});

test("input failures propagate to the caller", async () => {
  const cdp = { send: async () => { throw Error("disconnected"); } };
  await assert.rejects(streamWheel(cdp, size, 90, { clock: () => 0, wait: async () => {} }), /disconnected/);
});

test("coalesced wheels use their actual timestamps and the next callback that drew", () => {
  const seen = {
    wheelStream: { hz: 90, sent: [[0, -250, 32], [11, -250, 32], [22, -500, 60]] },
    wheels: [[101, 112, -250, true], [122, 129, -250, true]],
    open: 100, draws: [0, 33.3, 50, 66.7, 83.3],
    callbacks: [
      [100, 103, 105, 2000], [116.7, 117, 118, 2000], [133.3, 135, 140, 1800],
      [150, 152, 156, 100], [166.7, 168, 170, 100], [183.3, 185, 190, 13],
    ],
  };
  assert.deepEqual(wheelSummary(seen), {
    wheelHz: 90, wheelSent: 3, wheelReceived: 2, wheelDelta: -500,
    sendSpan: 22, sendGapMax: 11, ackTail: 38, wheelSpan: 17,
    wheelAge95: 11, wheelDraw95: 39, wheelHeld: 1,
  });
  assert.throws(() => wheelSummary({ ...seen, draws: [0] }), /No canvas draw/);
  assert.throws(() => wheelSummary({ ...seen, wheels: [] }), /Missing or invalid/);
});
