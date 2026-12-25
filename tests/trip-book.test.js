// One of the quick checks: npm run test:contracts
import { searchRows } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { readBook, souvenir } from "../trip-book.js";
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
const t = { ...souvenir(v, true, 50.9), serial: 1 };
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
import { report } from "../domain/dispatch.js";
import { dailySeed, course, locate, shuffle } from "../domain/trip-games.js";
import { fieldNotes } from "../field-notes.js";
assert.equal(dailySeed(new Date("2026-12-13T22:01:00Z")), "20261214");
assert.equal(dailySeed(new Date("2026-06-13T21:01:00Z")), "20260614");
for (let n = 0; n < 365; n++) {
  const a = course(fieldNotes, String(n));
  assert.equal(a.length, 3);
  assert.deepEqual(course(fieldNotes, String(n)), a);
}

import { inspectionRound } from "../inspection-round.js";
import { stopIndex } from "../stop-search.js";
import { readFileSync } from "node:fs";
const names = JSON.parse(readFileSync("stop-names-sv.json"));
const stops = stopIndex(searchRows(JSON.parse(readFileSync("public/stops.json"))));
let seed = 1973;
const random = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
for (let i = 0; i < 40; i++) {
  const cards = inspectionRound(stops, names, random);
  assert.equal(cards.length, 7);
  const hits = cards.filter((c) => c.match).length;
  assert(hits === 3 || hits === 4);
  const used = new Set();
  for (const { actual, printed, match } of cards) {
    assert.equal(names[actual.stop.name] === printed.sv, match);
    assert.equal(names[printed.stop.name], printed.sv);
    assert(!used.has(actual.stop.name));
    assert(!used.has(printed.stop.name));
    used.add(actual.stop.name);
    used.add(printed.stop.name);
  }
}
assert.equal(readBook({ getItem: () => '{"inspection":8}' }).signs[7], undefined);
assert.equal(readBook({ getItem: () => '{"inspection":7}' }).signs[7], 7);
