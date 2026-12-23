import { angleCount } from "../domain/pedestrian-rig.js";
import { updateCrowd } from "../tools/crowd-fixture.js";
import { walkers } from "../street-population.js";
import { entryAt } from "../domain/station-entrances.js";
import assert from "node:assert/strict";
import * as T from "three";
import { readFile } from "node:fs/promises";
import { heightAt, loadTerrain } from "../terrain.js";
import { locate, pose, steer } from "../simulation/walk-cycle.js";
import { footways } from "../footways.js";
import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";

// Reconstruct ankle positions from exactly the angles sent to the GPU.
let maxError = 0,
  clearance = 0;
for (let i = 0; i < 1000; i++) {
  const p = { phase: i / 1000, walk: 1 };
  const out = { angles: new Float32Array(angleCount) };
  pose(p, out);
  for (let k = 0; k < 2; k++) {
    const [hip, knee, shoe] = out.angles.subarray(3 * k, 3 * k + 3);
    const pitch = hip + knee + shoe,
      t = (p.phase + 0.5 * k) % 1;
    const sole =
      0.948 +
      out.lift -
      0.441 * Math.cos(hip) -
      0.411 * Math.cos(hip + knee) -
      0.078 * Math.cos(pitch) -
      (pitch > 0 ? 0.2 : -0.099) * Math.sin(pitch);
    const z = -0.441 * Math.sin(hip) - 0.411 * Math.sin(hip + knee);
    assert(knee >= 0 && knee < 1.6);
    if (t <= 0.53)
      maxError = Math.max(
        maxError,
        Math.abs(sole - 0.018),
        Math.abs(z - (0.265 - t) * 1.27),
      );
    else clearance = Math.max(clearance, sole - 0.018);
  }
}
console.log("Maximum stance error", maxError, "swing clearance", clearance);
assert(maxError < 0.01 && clearance > 0.055);
const make = (x, z, dx, dz) => ({
  x,
  z,
  dx,
  dz,
  yaw: Math.atan2(dx, dz),
  length: 25,
  size: 1,
  offset: 0,
  raise: 0,
  speed: 1.26,
  start: 0,
});
for (const pair of [
  [make(-5, 0, 1, 0), make(5, 0, -1, 0)],
  [make(0, 5, 0, -1), make(-5, 0, 1, 0)],
]) {
  for (let f = 0; f < 520; f++) {
    for (const p of pair) locate(p, f / 60);
    steer(pair);
    const [a, b] = pair;
    assert(Math.hypot(a.px - b.px, a.pz - b.pz) > 0.66);
    for (const p of pair)
      assert(Math.hypot(p.px - p.lastX, p.pz - p.lastZ) < 0.045);
  }
}
const originalFetch = globalThis.fetch;
try {
  globalThis.fetch = async () =>
    new Response(await readFile("public/terrain.bin"));
  await loadTerrain();
} finally {
  globalThis.fetch = originalFetch;
}
assert.ok(heightAt(141, 405) > 1);
let graded = 0;
const scene = new T.Scene(),
  eye = new T.Vector3(111, 2, 408);
installCrowd(scene)(person(true), person());
const [far, near, shadows] = scene.children;
const tile = { x: 0, y: 0 };
walkers(tile, footways(null, "9327-4742"));
const people = Array.from({ length: 64 }, () => new T.Vector3());
let min = Infinity,
  peak = 0;
for (let frame = 0; frame < 900; frame++) {
  updateCrowd(141, 405, 30, frame / 60, eye, 1);
  assert.equal(near.count + far.count, shadows.count);
  peak = Math.max(peak, near.count);
  for (let i = 0; i < near.count; i++) {
    const p = people[i].fromBufferAttribute(near.geometry.attributes.origin, i);
    assert(!entryAt(p.x, p.z, 0.32), JSON.stringify(p));
    if (frame % 30 === 0) {
      const slope = near.geometry.attributes.grade;
      const gx = heightAt(p.x + 0.5, p.z) - heightAt(p.x - 0.5, p.z);
      const gz = heightAt(p.x, p.z + 0.5) - heightAt(p.x, p.z - 0.5);
      assert(Math.abs(slope.getX(i) - gx) < 0.0001);
      assert(Math.abs(slope.getY(i) - gz) < 0.0001);
      if (Math.hypot(gx, gz) > 0.003) graded++;
      assert(Math.abs(p.y - heightAt(p.x, p.z) - 0.002) < 0.0001);
    }
    for (let j = 0; j < i; j++) min = Math.min(min, p.distanceTo(people[j]));
  }
}
console.log("Forecourt walkers", peak, "minimum separation", min);
assert(graded > 0);
assert(peak >= 15 && min > 0.48);
walkers(tile);
updateCrowd(141, 405, 30, 16, eye);
assert.equal(shadows.count, 0);
