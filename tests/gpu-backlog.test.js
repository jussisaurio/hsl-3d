// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { backlog } from "../gpu/backlog.js";

// A card that works on one picture after the other, asked at every refresh.
async function play(work, { refresh = 1000 / 60, seconds = 5 } = {}) {
  let now = 0, free = 0, drawn = 0, longest = 0;
  const line = backlog({ clock: () => now }), open = [];
  for (; now < seconds * 1000; now += refresh) {
    while (open.length && open[0].end <= now) open.shift().resolve();
    await new Promise(setImmediate);
    if (line.behind()) continue;
    drawn++;
    free = Math.max(free, now) + work;
    longest = Math.max(longest, free - now);
    const picture = { end: free };
    line.sent(new Promise((resolve) => { picture.resolve = resolve; }));
    open.push(picture);
  }
  return { rate: drawn / seconds, longest };
}

test("a card that keeps up is never held back", async () => {
  for (const work of [2, 8, 14, 16]) assert.equal(Math.round((await play(work)).rate), 60, work + " ms");
  assert.equal(Math.round((await play(7, { refresh: 1000 / 120 })).rate), 120);
});

test("a slow card gets as many pictures as it can finish, and no queue", async () => {
  for (const work of [25, 37, 60]) {
    const { rate, longest } = await play(work);
    assert.ok(rate > 0.93 * 1000 / work && rate < 1.05 * 1000 / work + 1, `${work} ms: ${rate} a second`);
    assert.ok(longest < 50 + 2.5 * work, `${work} ms: done after ${longest}`);
  }
});

test("one long picture alone holds nothing back, and a lost answer is forgotten", async () => {
  let now = 0;
  const line = backlog({ clock: () => now });
  line.sent(new Promise(() => {}));
  now = 500;
  assert.equal(line.behind(), false);
  line.sent(new Promise(() => {}));
  assert.equal(line.behind(), true);
  now = 4600;
  assert.equal(line.behind(), false);
  line.sent(Promise.reject(Error("lost")));
  await new Promise(setImmediate);
  now = 4700;
  assert.equal(line.behind(), false);
});
