import test from "node:test";
import assert from "node:assert/strict";
import { streetGlow } from "../domain/street-glow.js";
import { roofArea, roofCells, roofCell, roofStep } from "../domain/roof-grid.js";

const at = (map, x, z) => map[2 * roofCell(x, z) + 1];
test("lamps light the street, and a house keeps its courtyard dark", () => {
  const heights = new Uint8Array(roofArea), shadow = new Uint8Array(roofArea).fill(9);
  // A lamp at 100,100 and a house from x 108 to 116.
  for (let z = 60; z < 140; z += roofStep) for (let x = 108; x < 116; x += roofStep) heights[roofCell(x, z)] = 18;
  const map = streetGlow(shadow, heights, [100, 100, 0]);
  assert.equal(map.length, roofCells * roofCells * 2);
  assert.equal(map[0], 9);
  assert.ok(at(map, 106, 100) > 60);
  assert.equal(at(map, 119, 100), 0);
  assert.ok(at(map, 81, 100) > 0);
  assert.equal(at(map, 60, 100), 0);
  assert.ok(at(map, 106, 100) > at(map, 88, 100));
});
