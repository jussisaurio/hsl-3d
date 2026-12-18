import test from "node:test";
import assert from "node:assert/strict";
import { footRoute, footGraph, sheetFor } from "../foot-route.js";
import { followPath } from "../trail-progress.js";

function graph(nodes, edges) {
  const bytes = Buffer.alloc(4 + 4 * nodes.length + 5 * edges.length);
  let offset = bytes.writeUInt32LE(nodes.length);
  for (const [x, z] of nodes) {
    offset = bytes.writeInt16LE(10 * x, offset);
    offset = bytes.writeInt16LE(10 * z, offset);
  }
  for (const [a, b, f = 0] of edges) {
    offset = bytes.writeUInt16LE(a, offset);
    offset = bytes.writeUInt16LE(b, offset);
    offset = bytes.writeUInt8(f, offset);
  }
  return footGraph(bytes.buffer, 0, 0);
}

test("snap to part of one long crossing without mutating the district", () => {
  const g = graph(
    [
      [0, 0],
      [100, 0],
    ],
    [[0, 1, 1]],
  );
  const path = footRoute(g, 20, 1, 60, 2);
  assert.deepEqual(path, [
    [20, 1, 0],
    [20, 0, 4],
    [60, 0, 1],
    [60, 2, 4],
  ]);
  assert.deepEqual(footRoute(g, 20, 1, 60, 2), path);
  assert.equal(footRoute(g, 20, 11, 60, 0), undefined);
  assert.equal(footRoute(g, 20, 0, 60, 13), undefined);
  assert.deepEqual(sheetFor(-1, -2432), [-1, -1]);
});
test("different OSM nodes at the same coordinates stay separate", () => {
  const g = graph(
    [
      [0, 0],
      [40, 0],
      [40, 0],
      [40, 40],
    ],
    [
      [0, 1],
      [2, 3],
    ],
  );
  assert.equal(footRoute(g, 0, 0, 40, 40), undefined);
});
test("retry around an obstruction, then decline if both ways are blocked", () => {
  const g = graph(
    [
      [0, 0],
      [80, 0],
      [0, 20],
      [80, 20],
    ],
    [
      [0, 1],
      [0, 2],
      [2, 3, 2],
      [3, 1],
    ],
  );
  const route = (avoid) => footRoute(g, 0, 0, 80, 0, avoid);
  assert.ok(!route().some((p) => p[2] === 2));
  assert.ok(route([[40, 0]]).some((p) => p[2] === 2));
  assert.equal(
    route([
      [40, 0],
      [40, 20],
    ]),
    undefined,
  );
  assert.equal(
    footRoute(
      graph(
        [
          [0, 0],
          [250, 0],
          [250, 40],
          [0, 40],
        ],
        [
          [0, 1],
          [1, 2],
          [2, 3],
        ],
      ),
      0,
      0,
      0,
      40,
    ),
    undefined,
  );
});
test("progress turns toward steps, updates crossing cue and detects leaving", () => {
  const follow = followPath([
    [0, 0, 0],
    [20, 0, 1],
    [20, 20, 2],
  ]);
  assert.equal(follow(0, 0).text, "Crossing ahead");
  assert.equal(follow(20, 0).text, "Steps ahead");
  assert.equal(follow(20, 0).z, 4);
  assert.equal(follow(20, 12).distance, 8);
  assert.equal(follow(20, 17).text, "At stop");
  assert.equal(follow(40, 18), undefined);
});
