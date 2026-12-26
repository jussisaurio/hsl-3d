import assert from "node:assert/strict";
import { test } from "node:test";
import { senate, senateGLSL } from "../presentation/senate-paving.js";
import { keyAt } from "../domain/grid.js";

const { middle, offset, field, east, south, columns, rows, band, square } = senate;
const at = ([x, z]) => { const a = x - middle[0], b = z - middle[1]; return [(a * east[0] + b * east[1] + offset[0]) / field[0], (a * south[0] + b * south[1] + offset[1]) / field[1]]; };

test("the bands lie where the orthophoto of 2025 shows them", () => {
  // Outer crossings read by eye from the picture, tenths of a metre from 660, 465.
  for (const [pixel, crossing] of [[[219, 467], [-17, -8]], [[1321, 900], [18, 8]]]) {
    const found = at([660 + pixel[0] / 10, 465 + pixel[1] / 10]);
    found.forEach((v, i) => assert(Math.abs(v - crossing[i]) * 3 < 0.4, `${found} is not ${crossing}`));
  }
});

test("the plan is one of metres on the station tile", () => {
  for (const way of [east, south]) assert(Math.abs(Math.hypot(...way) - 1) < 1e-3);
  assert(Math.abs(east[0] * south[0] + east[1] * south[1]) < 0.01, "the bands cross at right angles");
  assert(band < square && square < field[0]);
  for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
    const u = columns[i] * field[0], v = rows[j] * field[1];
    assert.equal(keyAt(middle[0] + u * east[0] + v * south[0], middle[1] + u * east[1] + v * south[1]), "9327-4742");
  }
});

test("the setts of the square come without a read of their own", () => {
  assert.doesNotMatch(senateGLSL, /texture|material\(|detail\(/);
  assert.match(senateGLSL, /g\.x>-17\.06&&g\.x<18\.06/);
});
