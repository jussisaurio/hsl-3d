import assert from "node:assert/strict";
import test from "node:test";
import { cover, coverScale, coverSide } from "../domain/paving-layers.js";
import { beds, edgeNear, packEdge, reach } from "../domain/leaf-drift.js";
import { seasonAt } from "../domain/season.js";

// A tile painted by a rule from metres to a ground class.
function painted(kindAt) {
  const map = new Uint16Array(coverSide * coverSide);
  for (let v = 0; v < coverSide; v++)
    for (let u = 0; u < coverSide; u++) {
      const kind = kindAt(u / coverScale, v / coverScale);
      map[v * coverSide + u] = (kind & 1 ? 0xf800 : 0) | (kind & 2 ? 0x7e0 : 0) | (kind & 4 ? 0x3e : 0) | 1;
    }
  return map;
}

test("a tree on the pavement finds the kerb", () => {
  // Pavement up to 100 m, then a street of 8 m and pavement again.
  const map = painted((x) => (x > 100 && x < 108 ? cover.yard : cover.slabs));
  const edge = edgeNear(map, 97.6, 200);
  assert.equal(edge.turn, 0);
  // The map has a texel for every 0.8 m, and the ground is drawn from it too.
  assert(Math.abs(edge.distance - 2.4) < 1 / coverScale, `${edge.distance} m`);
  assert.equal(edge.here, beds.paving);
  assert.equal(edge.beyond, beds.road);
  assert.equal(edge.swept, false);
  // From the other pavement it lies the other way.
  assert.equal(edgeNear(map, 110, 200).turn, 8);
});

test("only a main street is swept", () => {
  const map = painted((x) => (x > 100 && x < 118 ? cover.yard : cover.slabs));
  assert.equal(edgeNear(map, 98, 200).swept, true);
});

test("a tree far from any edge has none", () => {
  const map = painted(() => cover.grass);
  const edge = edgeNear(map, 300, 300);
  assert.equal(edge.distance, reach);
  assert.equal(edge.here, edge.beyond);
});

test("the edge survives the 32-bit float it travels in", () => {
  const packed = packEdge({ turn: 15, distance: 6.3, here: 2, beyond: 2, swept: true });
  const value = 1 + 2 * 31 + 0.5 + 64 * packed;
  assert.equal(Math.fround(value), value);
  const bits = Math.trunc(value), lie = bits >> 6;
  assert.deepEqual([bits & 1, bits >> 1 & 31, lie & 15, lie >> 4 & 63, lie >> 10 & 3, lie >> 12 & 3, lie >> 14 & 1], [1, 31, 15, 63, 2, 2, 1]);
});

test("benches keep their leaves only in autumn", async () => {
  const { leavesLie } = await import("../presentation/street-kit-models.js");
  const at = (month, day) => leavesLie(seasonAt(Date.UTC(2026, month - 1, day)));
  for (const [month, day] of [[1, 15], [5, 15], [7, 10], [9, 10], [11, 20], [12, 24]]) assert.equal(at(month, day), false, `${month} ${day}`);
  for (const [month, day] of [[10, 8], [10, 20]]) assert.equal(at(month, day), true, `${month} ${day}`);
});
