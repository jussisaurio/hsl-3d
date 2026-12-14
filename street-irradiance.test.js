import { lampUniforms, relight } from "./street-irradiance.js";
import assert from "node:assert/strict";
function sample(x, z) {
  const { x: left, y: top } = lampUniforms.lampCorner.value;
  const { data, width } = lampUniforms.lampField.value.image;
  const i =
    (Math.floor((x - left) / 2) + width * Math.floor((z - top) / 2)) * 4;
  return Array.from(data.subarray(i, i + 4));
}
const pts = [-71, 14, 145, 1120, 34, -791];
relight(-77, 132, pts, 2);
assert.deepEqual(sample(-71, 145), [64, 64, 24, 128]);
assert.deepEqual(sample(-51, 145), [0, 0, 0, 0]);
const west = sample(-77, 145),
  east = sample(-65, 145);
assert(west[0] > west[1] && east[0] < east[1] && east[3] === west[3]);
assert(west[3] < 128 && west[3] > 45);
relight(11.9, 113.1, pts, 2);
assert.deepEqual(sample(-77, 145), west);
relight(-77, 132, [-73, 14, 145, -69, 14, 145], 2);
const pair = sample(-71, 145);
assert(pair[3] > 180 && pair[0] === pair[1]);
relight(-77, 132, pts, 0);
assert.deepEqual(sample(-71, 145), [0, 0, 0, 0]);
console.log(
  "Lamp direction, elevation, attenuation, overlap, recentering and removal passed",
);
