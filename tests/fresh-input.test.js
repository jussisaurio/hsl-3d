import test from "node:test";
import assert from "node:assert/strict";
import { freshInput } from "../presentation/fresh-input.js";

function fixture() {
  const host = new EventTarget();
  let now = 1000;
  const behind = freshInput({ host, clock: () => now });
  return {
    // One refresh. Wheel events wait `age` before the page hears of them.
    step(age, ms = 1000 / 60) {
      now += ms;
      if (age !== undefined) {
        const e = new Event("wheel");
        Object.defineProperty(e, "timeStamp", { value: now - age });
        host.dispatchEvent(e);
      }
      return behind(now);
    },
  };
}
const run = (f, count, age, ms) => Array.from({ length: count }, (_, i) => f.step(age?.(i), ms)).filter(Boolean).length;

test("ordinary scrolling never loses a frame", () => {
  const f = fixture();
  assert.equal(run(f, 600, (i) => 14 + (i % 4) * 5), 0);
  assert.equal(run(f, 60), 0);
});

test("scrolls that arrive a refresh late cost one frame, once", () => {
  const f = fixture();
  run(f, 20, () => 22);
  assert.equal(run(f, 39, (i) => 33 + (i % 3) * 5), 0);
  assert.equal(run(f, 1, () => 33), 1);
  assert.equal(run(f, 300, () => 22), 0);
  // The next long frame is dealt with again.
  assert.equal(run(f, 45, () => 38), 1);
});

test("it steps in as soon as the map rests, where nobody sees it", () => {
  const f = fixture();
  assert.equal(run(f, 8, () => 38), 0);
  assert.equal(run(f, 2), 0);
  assert.equal(f.step(), true);
  assert.equal(run(f, 60), 0);
});

test("a wait it cannot shorten does not cost a frame every second", () => {
  const f = fixture();
  assert(run(f, 60 * 60, () => 45) <= 6);
});

test("the limit follows the refresh rate of the screen", () => {
  const f = fixture();
  run(f, 20, () => 9, 1000 / 120);
  assert.equal(run(f, 45, () => 19, 1000 / 120), 1);
  const slow = fixture();
  assert.equal(run(slow, 200, () => 45, 1000 / 30), 0);
});
