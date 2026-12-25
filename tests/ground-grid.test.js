// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { groundPack, coreGround } from "../ground-grid.js";
assert.equal(groundPack(0, 0), coreGround);
assert.equal(groundPack(2, 3), coreGround);
assert.equal(groundPack(0, -3), "/east-ground.pack");
assert.equal(groundPack(-4, 3), "/west-ground.pack");
for (const [x, z] of [
  [-5, 0],
  [4, 0],
  [0, -4],
  [0, 4],
])
  assert.equal(groundPack(x, z), undefined);
