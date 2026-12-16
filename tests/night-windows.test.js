import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { nightRoom } from "../night-room.js";
import { daylight } from "../lighting.js";
import {
  nightWindows,
  updateNightWindows,
  disposeNightWindows,
} from "../night-windows.js";

const tile = (key) => read("public/city/night/" + key + ".bin");
let total = 0;
for (const key of Object.keys(JSON.parse(read("public/city/index.json")))) {
  const records = new Float32Array(Uint8Array.from(tile(key)).buffer);
  if (!records.length) {
    assert(["9327-4744", "9329-4745"].includes(key)); // No confidently matched windows on these islands.
    continue;
  }
  const mesh = nightWindows(records);
  assert.equal(mesh.geometry.instanceCount, records.length / 8);
  assert.equal(mesh.material.depthTest, true);
  assert.equal(mesh.material.depthWrite, false);
  assert.equal(mesh.layers.mask, 5);
  for (let i = 0; i < records.length; i += 8) {
    const [x, y, z, theta, w, h, energy, tone] = records.subarray(i, i + 8);
    assert(mesh.geometry.boundingSphere.containsPoint(new T.Vector3(x, y, z)));
    assert(Math.abs(theta) <= Math.PI && w > 0 && w < 4 && h > 0 && h < 5);
    assert(energy > 0 && energy < 1 && tone >= 0 && tone <= 1);
    assert.deepEqual([energy, tone], nightRoom(x, y, z).map(Math.fround));
    total++;
  }
  mesh.geometry.dispose();
  mesh.material.dispose();
}
assert(total > 33000);
assert.throws(() => nightWindows(new Float32Array(7)));

const entry = { key: "9327-4742", group: new T.Group() };
const fetch = global.fetch;
let loads = 0;
global.fetch = async (url) => {
  loads++;
  assert.equal(url, "/city/night/9327-4742.bin");
  return new Response(tile(entry.key));
};
const settle = () => new Promise(setImmediate);
try {
  // Exercise runtime dispatch after assetFetch's module evaluation turn.
  await Promise.resolve();
  daylight.value = true;
  updateNightWindows(entry);
  assert.equal(loads, 0);
  daylight.value = false;
  updateNightWindows(entry);
  updateNightWindows(entry);
  assert.equal(loads, 1);
  disposeNightWindows(entry);
  await settle();
  assert.equal(entry.group.children.length, 0);
  updateNightWindows(entry);
  await settle();
  assert.equal(entry.group.children.length, 1);
  assert(entry.nightWindows.visible);
  daylight.value = true;
  updateNightWindows(entry);
  assert(!entry.nightWindows.visible);
  daylight.value = false;
  updateNightWindows(entry);
  assert(entry.nightWindows.visible);
  assert.equal(loads, 2);
  let disposed = 0;
  for (const item of [entry.nightWindows.geometry, entry.nightWindows.material])
    item.addEventListener("dispose", () => disposed++);
  disposeNightWindows(entry);
  assert.equal(disposed, 2);
  assert.equal(entry.group.children.length, 0);
} finally {
  global.fetch = fetch;
}
console.log(
  total,
  "distant lights match street room colours, loading and eviction verified",
);
