import test from "node:test";
import assert from "node:assert/strict";
import { tally } from "../tools/pass-times.js";

test("Passes that overlap on the card are not counted twice", () => {
  const one = (target, from, to, draws = 1) => ({ target, draws, from, to });
  const { busy, rows } = tally([[one("sun", 0, 1), one("city", .5, 3, 40), one("canvas", 3.5, 4)], [one("city", 0, 2.5, 42), one("canvas", 2, 3)]]);
  const row = Object.fromEntries(rows.map((r) => [r.name, r]));
  assert.equal(row.city.ms, 2.25);
  assert.equal(row.city.draws, 41);
  assert.equal(row.canvas.mean, .5);
  assert.equal(row.sun.share, .5, "the sun map is not drawn in every picture");
  assert.equal(row.sun.mean, .5);
  assert.equal(busy, 3.25);
});

test("Two passes into the same target stay two", () => {
  const { rows } = tally([[{ target: "half", draws: 1, from: 0, to: 1 }, { target: "half", draws: 1, from: 1, to: 3 }]]);
  assert.deepEqual(rows.map((r) => [r.name, r.ms]), [["half #2", 2], ["half", 1]]);
});
