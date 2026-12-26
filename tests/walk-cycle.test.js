import { angleCount, ball, heel, stanceShare } from "../domain/pedestrian-rig.js";
import { shoe } from "./tread.js";
import { bodies } from "./bodies.js";
import { updateCrowd } from "../tools/crowd-fixture.js";
import { walkers } from "../street-population.js";
import { entryAt } from "../domain/station-entrances.js";
import assert from "node:assert/strict";
import * as T from "three";
import { readFile } from "node:fs/promises";
import { heightAt, loadTerrain } from "../terrain.js";
import { locate, pose, steer, strideOf } from "../simulation/walk-cycle.js";
import { footways } from "../footways.js";
import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";

let slip = 0, sunk = 0, clearance = Infinity, bounce = [Infinity, -Infinity];
for (const p of [{ speed: 1.3 }, { speed: 1.7, hair: 0.3 }, { speed: 0.9, hair: 0.9 }]) {
  p.walk = Math.sqrt(Math.min(1, p.speed / 1.3));
  const planted = [];
  for (let i = 0; i < 1000; i++) {
    p.phase = i / 1000;
    const out = { angles: new Float32Array(angleCount) };
    pose(p, out);
    bounce = [Math.min(bounce[0], out.lift), Math.max(bounce[1], out.lift)];
    for (let k = 0; k < 2; k++) {
      const { knee, pitch, heel: rear, ball: front } = shoe(out, k), t = (p.phase + 0.5 * k) % 1;
      assert(knee >= 0 && knee < 1.3);
      if (t <= stanceShare) {
        // The part of the sole that carries stays where it was put down.
        const [z, y] = pitch > 0 ? [front[0] - ball, front[1]] : [rear[0] + heel, rear[1]];
        planted.push(z + t * strideOf(p) * p.walk);
        sunk = Math.max(sunk, Math.abs(y));
      } else clearance = Math.min(clearance, Math.max(rear[1], front[1]), Math.min(rear[1], front[1]) + 0.01);
    }
  }
  slip = Math.max(slip, Math.max(...planted) - Math.min(...planted));
}
console.log("Slip", slip, "sunk", sunk, "clearance", clearance, "hips", bounce);
assert(slip < 0.002 && sunk < 0.002 && clearance > 0.01);
assert(bounce[1] - bounce[0] < 0.055, "The hips bounce");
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
const near = scene.getObjectByName("near"), shadows = scene.getObjectByName("shadow");
const tile = { x: 0, y: 0 };
walkers(tile, footways(null, "9327-4742"));
const people = Array.from({ length: 64 }, () => new T.Vector3());
let min = Infinity,
  peak = 0;
for (let frame = 0; frame < 900; frame++) {
  updateCrowd(141, 405, 30, frame / 60, eye, 1);
  assert.equal(bodies(scene), shadows.count);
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

// Somebody who stands still rests on one leg, bends the other and changes over,
// with both soles on the ground. The hips lean over the leg that is straight.
{
  const out = { angles: new Float32Array(angleCount) }, seen = [0, 0];
  for (let time = 0; time < 70; time += 0.25) {
    out.time = time;
    pose({ phase: 0.3, walk: 0, rested: 1, skin: 0.4 }, out);
    const [a, b] = [out.angles[1], out.angles[4]];
    assert(Math.min(a, b) < 0.2, "Never crouch");
    for (let k = 0; k < 2; k++) {
      const { pitch, heel: rear, ball: front } = shoe(out, k);
      assert(Math.abs(pitch > 0 ? front[1] : rear[1]) < 0.002);
    }
    if (Math.abs(a - b) < 0.3) continue;
    // Leg 0 is on the side of positive x.
    assert.equal(b > a, Math.sin(time * 0.76 * 0.24 + 0.4 * 61) > 0);
    seen[+(b > a)]++;
  }
  assert(seen[0] > 40 && seen[1] > 40, String(seen));
}
