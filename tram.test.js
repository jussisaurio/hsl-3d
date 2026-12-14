import assert from "node:assert/strict";
import { prepareRails, tramTile, alignTram, alignRailway } from "./tram.js";
const tile = { key: "9327-4742", x: 0, y: 0 };
const track = [20, 10, 20, 40, 20, 40, 20, 60, 20, 60, 28, 76, 28, 76, 40, 88];
const graph = prepareRails(tile, track);
assert.equal(alignTram({x:22,z:36,angle:5}), undefined);
tramTile(tile, null, null, graph);
const v = { x: 22, z: 36, angle: 5 };
assert.deepEqual(alignTram(v), { x: 20, z: 36 });
assert.equal(v.angle, 0);
assert.deepEqual(v.hinges, [0, 0]);
const curve = { x: 20, z: 58, angle: 180 };
assert.ok(alignTram(curve));
assert.ok(curve.hinges[0] > 0.25 && curve.hinges[1] < 0);
const reverse = { x: 20, z: 58, angle: 0 };
alignTram(reverse);
assert.ok(Math.abs(reverse.hinges[1] - curve.hinges[0]) < 1e-6);
assert.equal(alignTram({ x: 10, z: 36, angle: 180 }), undefined);
assert.equal(alignTram({ x: 20, z: 36, angle: 90 }), undefined);
tramTile(tile);
assert.equal(alignTram(v), undefined);

// Tracks beyond a cell boundary still match, including tiles west and
// north of the origin. A tie must respect the source segment order.
for (const offset of [0, -1]) {
  const tile = {
    x: offset,
    y: offset,
    key: 9327 + offset + "-" + (4742 + offset),
  };
  const o = offset * 1216;
  const rails = [26, 0, 26, 1216, 38, 0, 38, 1216];
  tramTile(tile, rails, [23, 0, 23, 1216]);
  for (const z of [1, 32, 63.95, 608, 1215]) {
    const point = { x: o + 32, z: o + z, angle: 0 };
    assert.equal(alignTram({ ...point }).x, o + 26);
    assert.equal(alignTram({ ...point }, { x: o + 38, z: o + z }).x, o + 38);
    assert.equal(alignRailway({ ...point }).x, o + 23);
    assert.equal(alignRailway({ ...point, x: o + 32.0001 }), undefined);
  }
  tramTile(tile);
  assert.equal(alignTram({ x: o + 26, z: o + 35, angle: 0 }), undefined);
}
