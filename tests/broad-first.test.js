import test from "node:test";
import assert from "node:assert/strict";
import { broadFirst, shownFrom, widths } from "../broad-first.js";

// Strips of one length: a wall, a wire, a post and a wall again.
const strips = [3, .02, .3, 3], position = [], index = [];
for (const [i, w] of strips.entries()) {
  position.push(0, 0, i, 9, 0, i, 9, w, i, 0, w, i);
  index.push(4 * i, 4 * i + 1, 4 * i + 2, 4 * i, 4 * i + 2, 4 * i + 3);
}
const sorted = Uint16Array.from(index), ends = broadFirst(Float32Array.from(position), sorted);

test("wide surfaces come first and nothing is lost or turned round", () => {
  const list = (from) => Array.from({ length: from.length / 3 }, (_, i) => [...from.slice(3 * i, 3 * i + 3)].join());
  assert.deepEqual(list(sorted).sort(), list(index).sort());
  assert.deepEqual([...sorted.slice(0, 12)].map((v) => v >> 2), [0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3]);
  assert.deepEqual([...ends], [12, 12, 12, 12, 18, 18, 18, 24]);
});
const shown = (list, away) => shownFrom(list, away, 757, 0, .4);
test("everything shows from close by, only what is wide from afar", () => {
  assert.equal(shown(ends, -20), 24);
  assert.equal(shown(ends, 20), 24);
  assert.equal(shown(ends, 200), 18);
  assert.equal(shown(ends, 1200), 12);
  for (let away = 0, last = Infinity; away < 5000; away += 10) {
    const now = shown(ends, away);
    assert(now <= last);
    last = now;
  }
  // A computer keeps the post twice as far as a phone.
  assert.equal(shownFrom(ends, 1200, 757, 0, .2), 18);
  // Nothing goes that is wider than 0.4 pixels.
  for (const [k, w] of widths.entries()) assert.equal(shown([1, 2, 3, 4, 5, 6, 7, 8], w * 757 / .4 - 1) > k + 1, true);
});
