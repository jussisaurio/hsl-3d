import assert from "node:assert/strict";
import { readBook, locate, shuffle, souvenir, report } from "../trip-book.js";
const v = {
  id: "42",
  mode: "bus",
  line: "23",
  x: 0,
  z: 100,
  to: "Pasila",
  time: 50,
  speed: 5,
  delay: 0,
};
const t = souvenir(v, true, 50.9, 1);
v.speed = 18;
assert.equal(t.speed, 5);
assert.equal(t.time, 50);
assert.deepEqual(
  readBook({ getItem: () => JSON.stringify({ tickets: [null, t, {}] }) })
    .tickets,
  [t],
);
assert.deepEqual(
  readBook({
    getItem: () => {
      throw Error();
    },
  }).tickets,
  [],
);
assert.deepEqual(locate([450, 800], 0.5, 0.5), { metres: 0, points: 1000 });
assert.equal(locate([450, 800], 0.5, 0.6).metres, 520);
const input = [1, 2, 3];
assert.deepEqual(
  shuffle(input, () => 0),
  [2, 3, 1],
);
assert.deepEqual(input, [1, 2, 3]);
const cards = report(
  [
    v,
    { ...v, id: "43", speed: 2, x: 12 },
    { ...v, id: "stale", time: 0, speed: 80 },
  ],
  50,
);
assert.equal(cards[0].v.id, "42");
assert.ok(cards.some((c) => c.title.includes("Same line")));
assert.equal(report([v], 99).length, 0);
import { dailySeed, course } from "../trip-book.js";
import { fieldNotes } from "../field-notes.js";
assert.equal(dailySeed(new Date("2026-12-13T22:01:00Z")), "20261214");
assert.equal(dailySeed(new Date("2026-06-13T21:01:00Z")), "20260614");
for (let n = 0; n < 365; n++) {
  const a = course(fieldNotes, String(n));
  assert.equal(a.length, 3);
  assert.deepEqual(course(fieldNotes, String(n)), a);
}
