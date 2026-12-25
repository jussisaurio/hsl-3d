// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { footRoute, footGraph, sheetFor } from "../foot-route.js";
import { followPath } from "../simulation/trail-progress.js";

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
test("track three metres beside the line and recover when walking backwards", () => {
  const follow = followPath([
    [0, 0, 0],
    [10, 0, 0],
    [20, 0, 0],
    [30, 0, 0],
    [30, 20, 0],
  ]);
  for (let x = 0; x <= 24; x++) {
    const cue = follow(x, 3);
    assert.equal(cue.distance, 53 - x);
    assert.equal(cue.x, x + 4);
  }
  assert.equal(follow(24, 3).text, "Right in 6 m");
  assert.equal(follow(21, 3).progress, 21);
  for (let z = 3; z <= 20; z++) assert.ok(follow(27, z));
  assert.equal(follow(30, 20).text, "At stop");
});
test("a nearby parallel return leg cannot skip a crossing", () => {
  const follow = followPath([
    [0, 0, 0],
    [40, 0, 0],
    [40, 5, 1],
    [0, 5, 0],
  ]);
  for (let x = 0; x <= 15; x++) assert.equal(follow(x, 4).progress, x);
  assert.equal(follow(16, 4).x, 20);
});
test("turns are relative to the walk and estimated joins are not turns", () => {
  const follow = followPath([
    [0, 0, 0],
    [0, -20, 0],
    [-15, -20, 0],
    [-15, -24, 4],
  ]);
  assert.equal(follow(0, -10).text, "Left in 10 m");
  assert.equal(follow(-8, -20).text, "Est. walk");
});

test("Kauppatori routes through the gate, plaza and mapped tram crossing", async () => {
  const { readFileSync } = await import("node:fs");
  const { gunzipSync } = await import("node:zlib");
  const raw = gunzipSync(readFileSync("footpaths/0_0.pack"));
  const g = footGraph(
    raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length),
    0,
    0,
  );
  const path = footRoute(g, 923.7, 777.1, 736.54, 742.12);
  assert(path.some(([x, z, flag]) => x === 904.9 && z === 756.9 && flag === 4));
  assert(path.some(([x, z, flag]) => x === 737.8 && z === 764 && flag === 1));
  assert.equal(followPath(path)(923.7, 777.1).distance, 225);
});

test("reject truncated sheets, invalid edge endpoints and unknown flags", () => {
  assert.throws(() => footGraph(new ArrayBuffer(3), 0, 0), /header/);
  const bytes = Buffer.alloc(8);
  bytes.writeUInt32LE(65537);
  assert.throws(() => footGraph(bytes.buffer, 0, 0), /sheet size/);
  assert.throws(() => footGraph(new ArrayBuffer(5), 0, 0), /sheet size/);
  const points = [
    [0, 0],
    [10, 0],
  ];
  assert.throws(() => graph(points, [[2, 2, 0]]), /edge/);
  assert.throws(() => graph(points, [[0, 1, 128]]), /edge/);
  assert.equal(graph(points, [[0, 1, 3]])[0][2], 3);
});
