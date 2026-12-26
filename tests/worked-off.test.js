import test from "node:test";
import assert from "node:assert/strict";
import { workedOff } from "../presentation/worked-off.js";

// A card that answers after `takes` ms, and a page that sends `sends` bytes a picture.
async function pictures({ takes, sends }, most = 200) {
  const counts = { bytes: 0 }, open = [];
  let time = 0, asked = 0;
  const queue = { onSubmittedWorkDone: () => { asked++; return new Promise((done) => open.push([time + takes(time), done])); } };
  const clear = workedOff({ queue, counts, now: () => time });
  for (let n = 1; n <= most; n++) {
    if (clear()) return { time, asked };
    counts.bytes += sends(time);
    time += 16;
    for (const one of [...open]) if (one[0] <= time) { open.splice(open.indexOf(one), 1); one[1](); }
    await new Promise(setImmediate);
  }
  return { time: Infinity, asked };
}

test("the title goes when the card has answered twice", async () => {
  const { time, asked } = await pictures({ takes: () => 10, sends: () => 60e3 });
  assert.equal(asked, 2);
  assert(time < 60, String(time));
});

test("a card that is still at it holds the title, and so does what is still being sent", async () => {
  const slow = await pictures({ takes: (at) => at < 400 ? 330 : 12, sends: () => 60e3 });
  assert(slow.time > 660 && slow.time < 760, "slow card " + slow.time);
  const sending = await pictures({ takes: () => 12, sends: (at) => at < 800 ? 3e6 : 60e3 });
  assert(sending.time >= 800 && sending.time < 880, "uploads " + sending.time);
});

test("a card that is lost holds nothing", async () => {
  const clear = workedOff({ queue: { onSubmittedWorkDone: () => Promise.reject(Error("lost")) }, counts: { bytes: 0 } });
  for (let i = 0; i < 3 && !clear(); i++) await new Promise(setImmediate);
  assert.equal(clear(), true);
});
