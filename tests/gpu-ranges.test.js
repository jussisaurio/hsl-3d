import test from "node:test";
import assert from "node:assert/strict";
import { lasting } from "../gpu/ranges.js";

const pairs = (list) => Array.from({ length: list.length / 2 }, (_, i) => [list[i * 2], list[i * 2 + 1]]);

test("the pieces are the same triangles in the same order", () => {
  for (const [first, count] of [[0, 3], [0, 9e5], [1533, 6], [3000, 123456], [1536, 1536], [7 * 3, 3 * 100003]]) {
    let at = first;
    for (const [from, size] of pairs(lasting([first, count]))) {
      assert.equal(from, at);
      assert(size > 0 && size % 3 === 0);
      at += size;
    }
    assert.equal(at, first + count);
  }
  assert.deepEqual(lasting([0, 30, 60, 30]), [0, 30, 60, 30]);
  assert.deepEqual(lasting([1, 30000]), [1, 30000], "no triangle is cut in two");
});

test("while the camera moves, hardly any index is in a range that was not there before", () => {
  const seen = new Set();
  let fresh = 0, all = 0, most = 0;
  for (let picture = 0; picture < 400; picture++) {
    const ranges = lasting([picture * 6, 3e6, 3.9e6 + picture * 30, 9e5]);
    most = Math.max(most, ranges.length / 2);
    for (const [from, size] of pairs(ranges)) {
      if (picture > 40) { all += size; if (!seen.has(from + "," + size)) fresh += size; }
      seen.add(from + "," + size);
    }
  }
  assert(fresh / all < .03, `${fresh / all}`);
  assert(most < 60, `${most} draws`);
});
