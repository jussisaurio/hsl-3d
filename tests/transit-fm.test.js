import { score, tracks } from "../transit-fm.js";
import assert from "node:assert/strict";
const fleet = tracks.map(([mode], i) => ({
  mode,
  id: "v" + i,
  time: 100,
  line: "7",
  speed: 12,
}));
const initial = score(fleet, 105);
for (const [i, p] of initial.entries()) {
  assert.equal(p.id, fleet[i].id);
  assert.equal(p.speed, 43);
  assert.equal(new Set(p.steps).size, p.steps.length);
  assert.ok(p.steps.every((n) => n < 8 && n >= 0));
}
assert.deepEqual(
  score([...fleet, { ...fleet[0], id: "other" }], 105, initial),
  initial,
);
assert.ok(score(fleet, 115).every((p) => !p.steps.length));
fleet[0].speed = 0;
assert.ok(score(fleet, 106, initial)[0].steps.length < initial[0].steps.length);
assert.equal(score(fleet, 106)[0].steps.length, 0);
