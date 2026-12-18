import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import pages from "../roof-pages.json" with { type: "json" };
import {
  rankRoofs,
  roofSurveyUniforms,
  updateRoofSurvey,
} from "../roof-survey.js";

const camera = new T.PerspectiveCamera(45, 1.56, 1, 1000);
camera.position.set(315, 93, 986);
camera.lookAt(542, 10, 892);
camera.updateMatrixWorld();
const resident = () =>
  roofSurveyUniforms.roofArea.value.filter((v) => v.x < 1e5).length;
const sizes = [];
const requests = [];
let released = 0;
globalThis.fetch = async (url) => {
  assert(pages.includes(url.split("/").pop().split(".")[0]));
  requests.push(url);
  return new Response(readFileSync("public" + url));
};
globalThis.createImageBitmap = async (_, options) => {
  sizes.push(options.resizeWidth);
  return {
    close() {
      released++;
    },
  };
};
for (const compact of [false, true]) {
  const capacity = compact ? 3 : 4;
  Object.defineProperty(navigator, "hardwareConcurrency", {
    value: compact ? 4 : 8,
    configurable: true,
  });
  const ranked = rankRoofs(camera, 234, compact, new Set());
  assert.equal(new Set(ranked).size, capacity);
  const start = sizes.length;
  for (let i = 0; i < 8; i++) await updateRoofSurvey(camera, 234);
  assert.equal(resident(), capacity);
  assert.deepEqual(
    sizes.slice(start),
    Array(capacity).fill(compact ? 1024 : 2048),
  );
  await updateRoofSurvey(camera, 1450);
  assert.equal(resident(), 0);
  assert.equal(released, sizes.length);
  const first = requests.length;
  for (let i = 0; i < capacity; i++) await updateRoofSurvey(camera, 234);
  assert.equal(resident(), capacity);
  assert.equal(requests.length, first);
  await updateRoofSurvey(camera, 1450);
  assert.equal(released, sizes.length);

  // A full view elsewhere must displace all of the original compressed pages.
  camera.position.x -= 1216;
  camera.updateMatrixWorld();
  for (let i = 0; i < capacity; i++) await updateRoofSurvey(camera, 234);
  assert.equal(requests.length, first + capacity);
  await updateRoofSurvey(camera, 1450);
  camera.position.x += 1216;
  camera.updateMatrixWorld();
  for (let i = 0; i < capacity; i++) await updateRoofSurvey(camera, 234);
  assert.equal(requests.length, first + capacity * 2);
  await updateRoofSurvey(camera, 1450);
  assert.equal(released, sizes.length);
}
// A camera jump during decode must not repopulate the evicted page.
const pending = updateRoofSurvey(camera, 234);
camera.position.y = 6;
await updateRoofSurvey(camera, 100);
await pending;
assert.equal(resident(), 0);
assert.equal(released, sizes.length);
assert.equal(new Set(pages).size, pages.length);
for (const key of pages) {
  const file = readFileSync("public/roofs/survey/" + key + ".webp");
  assert.equal(file.toString("ascii", 8, 16), "WEBPVP8X", key);
  assert.equal(file.readUInt32LE(4) + 8, file.length, key);
  for (const offset of [24, 27])
    assert.equal(file.readUIntLE(offset, 3) + 1, 2048, key);
}
console.log(
  pages.length,
  "roof textures checked, including streaming limits and eviction",
);
