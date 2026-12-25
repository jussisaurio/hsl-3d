import test from "node:test";
import assert from "node:assert/strict";
import { rank } from "../tools/replay-picture.js";

test("the whole comes first with the sum of all counts, then the dearest kind by its best round", () => {
  const one = (n) => ({ draws: n, triangles: 10 * n, corners: 30 * n, apart: 20 * n });
  const rows = rank({ wall: one(2), tree: one(1) }, { tree: [.2, .3, .9, .25], none: [.01, .01, .02, .01], all: [1.4, 1.2, 3, 1.3], wall: [2, 1, 1.1, 1.2] });
  assert.deepEqual(rows.map(({ kind }) => kind), ["all", "wall", "tree", "none"]);
  assert.deepEqual([rows[0].ms, rows[0].quarter, rows[0].draws, rows[0].corners], [1.2, 1.3, 3, 90]);
  assert.equal(rows[2].ms, .2);
});
