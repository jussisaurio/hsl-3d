import assert from "node:assert/strict";
import { nearbyPhotos } from "../pages-client.js";
assert.deepEqual(nearbyPhotos(600, 600, 1370), [
  "/ortho/pages/9327-4742-5.webp",
  "/ortho/pages/9327-4742-9.webp",
]);
assert.deepEqual(nearbyPhotos(600, 600, 80), []);
assert.deepEqual(nearbyPhotos(105, 400, 80), []);
assert.deepEqual(nearbyPhotos(-120, -400, 80), []);
assert.deepEqual(nearbyPhotos(600, -100, 1300), [
  "/ortho/pages/9327-4741-13.webp",
  "/ortho/pages/9327-4741-14.webp",
]);
assert.deepEqual(nearbyPhotos(-1, 150, 1300), [
  "/ortho/pages/9326-4742-3.webp",
  "/ortho/pages/9327-4742-0.webp",
]);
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
assert.deepEqual(nearbyPhotos(885, -3403, 1200), [
  "/ortho/pages/9327-4739-2.webp",
  "/ortho/pages/9327-4739-3.webp",
]);
