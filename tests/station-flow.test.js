// One of the quick checks: npm run test:contracts
import "../tools/in-turn.js";
import { updateCrowd } from "../tools/crowd-fixture.js";
import { stationTile } from "../domain/grid.js";
import { walkers } from "../street-population.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { loadTerrain, heightAt } from "../terrain.js";
import { commuters, sampleCommuter, commuterRoute } from "../station-flow.js";
import { entryGeometry } from "../entry-geometry.js";
import {
  entryDistance,
  portals,
  entrances,
  forecourtRoutes,
  entrance,
  belt,
} from "../domain/station-entrances.js";
import {
  reflectCommuter,
  treadPhase,
  syncSteps,
  reflections,
} from "../subway-entry.js";
import { steer } from "../simulation/walk-cycle.js";
const original = globalThis.fetch;
try {
  globalThis.fetch = async () =>
    new Response(await readFile("public/terrain.bin"));
  await loadTerrain();
} finally {
  globalThis.fetch = original;
}
// The underground passage must not break through the paving beyond
// the end of each pavilion, including where the terrain slopes away.
for (const p of portals) {
  const { solid, behind } = entryGeometry(p);
  const s = Math.sin(p.yaw),
    c = Math.cos(p.yaw);
  for (const { attributes: { position } } of [solid, behind]) for (let i = 0; i < position.count; i++) {
    const u = position.getX(i),
      v = position.getZ(i);
    if (v >= -9.8) continue;
    const worldY = heightAt(p.x, p.z) + 0.01 + position.getY(i);
    const pavement = heightAt(p.x + c * u + s * v, p.z - s * u + c * v);
    assert(worldY < pavement - 0.05, p.code + " underground mesh above grade");
  }
}
// Reverse the registry, move the short loop across the old reflection
// boundary and change the width. The belt, handrail and reflection travel together.
{
  const K = entrance({ ...entrances.K, x: 168, width: 5.42 });
  const sites = { L: entrances.L, K };
  for (const spec of forecourtRoutes) {
    const path = commuterRoute(spec, sites);
    assert.equal(path.origin.code, spec.from);
    assert.equal(path.destination, K);
  }
  const short = forecourtRoutes.find((spec) => spec.from === "K");
  const rider = commuters([[1, 0, 0]])[0];
  rider.route = commuterRoute(short, sites);
  const time = (rider.offset + 5) * belt.seconds;
  syncSteps(time);
  assert(sampleCommuter(rider, time));
  assert.equal(rider.entrance, K);
  reflectCommuter(rider);
  assert.equal(reflections.K.occupants.value, 1);
  assert.equal(reflections.L.occupants.value, 0);
  assert(Math.abs(reflections.K.riders.value[0] - (1.145 - 0.435)) < 1e-5);
  assert.throws(() => commuterRoute({ ...short, to: "L" }, sites));
  assert.throws(() => entrance({ ...K, split: K.width }));
}
const people = commuters([1]);
let worst = 0,
  clearance = Infinity,
  closest = Infinity,
  speed = 0,
  gap = Infinity,
  issue;
let rides = 0;
for (let frame = 0; frame < 10000; frame++) {
  const time = frame / 60;
  syncSteps(time);
  const visible = people.filter((p) => sampleCommuter(p, time));
  steer(visible);
  for (const [i, p] of visible.entries()) {
    const { px: x, pz: z } = p;
    if (!p.locked) clearance = Math.min(clearance, entryDistance(x, z));
    if (p.dt) {
      const v = Math.hypot(x - p.lastX, z - p.lastZ, p.y - p.prevY) * 60;
      if (v > speed) {
        speed = v;
        issue = [time, x, z, p.y, p.lastX, p.lastZ, p.prevY];
      }
    }
    p.prevY = p.y;
    for (let j = 0; j < i; j++) {
      const q = visible[j];
      const dist = Math.hypot(q.px - x, q.pz - z, q.y - p.y);
      if (p.y < 1) gap = Math.min(gap, dist);
      else closest = Math.min(closest, dist);
    }
    if (!p.riding) continue;
    rides++;
    const portal = p.entrance;
    assert.equal(portal.code, x < 140 ? "K" : "L");
    const c = Math.cos(portal.yaw),
      s = Math.sin(portal.yaw);
    const a = x - portal.x,
      b = z - portal.z;
    const lateral = a * c - b * s;
    const dir = portal.code === "K" && lateral > 0 ? 1 : -1;
    const centre = -a * s - b * c + dir * 0.05 * p.size;
    const phase = treadPhase.value * dir;
    const index = Math.round((centre - 1.61) / 0.38 - phase) + phase;
    const contact =
      heightAt(portal.x, portal.z) + 0.01 + 0.069 - (index * 3.863) / 20;
    worst = Math.max(
      worst,
      Math.abs(centre - 1.61 - index * 0.38),
      Math.abs(contact - p.y),
    );
    if (Math.abs(p.grip[0]) > 0.999) {
      const handX = lateral - dir * p.grip[1] * p.size;
      const handD = -a * s - b * c + dir * p.grip[3] * p.size;
      const railHeight =
        heightAt(portal.x, portal.z) +
        0.01 -
        0.978 +
        0.055 +
        (5.508 - handD) * 0.5;
      assert(
        Math.abs(Math.abs(handX) - (portal.code === "K" ? 0.149 : 0.959)) <
          0.0001,
      );
      assert(Math.abs(p.y + p.grip[2] * p.size - 0.034 - railHeight) < 0.0001);
    }
    assert.equal(p.walk, 0);
  }
}
console.log({ worst, rides, clearance, closest, gap, speed });
assert(worst < 1e-5 && rides > 30000);
assert(
  clearance > 1.3 && closest > 0.61 && gap > 0.54 && speed < 2.2,
  JSON.stringify(issue),
);
import * as T from "three";
import { footways } from "../footways.js";
import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";
const scene = new T.Scene(),
  eye = new T.Vector3(110, 6, 400);
installCrowd(scene)(person(true), person());
const far = scene.getObjectByName("far");
const near = scene.getObjectByName("near");
const shadows = scene.getObjectByName("shadow");
const tile = { x: 0, y: 0, key: stationTile };
const group=walkers(tile, footways(null, stationTile));
const v = new T.Vector3();
let minimum = Infinity,
  touch = 0,
  peak = 0,
  collision;
for (let frame = 0; frame < 10000; frame++) {
  updateCrowd(141, 405, 30, frame / 60, eye, 1);
  assert.equal(near.count + far.count + scene.getObjectByName("afar").count, shadows.count);
  assert.equal(
    reflections.K.occupants.value + reflections.L.occupants.value,
    // The first people come over several pictures. Until then nobody rides.
    (group.riders ?? []).filter((p) => p.riding && p.time === frame / 60).length,
  );
  peak = Math.max(peak, near.count);
  for (let i = 0; i < near.count; i++) {
    v.fromBufferAttribute(near.geometry.attributes.origin, i);
    if (Math.abs(near.geometry.attributes.grip.getX(i)) > 0.99) touch++;
    for (const p of group.riders ?? []) {
      if (
        p.time !== frame / 60 ||
        p.y < 3 ||
        (Math.abs(v.x - p.px) < 0.00002 && Math.abs(v.z - p.pz) < 0.00002)
      )
        continue;
      const dist = Math.hypot(v.x - p.px, v.y - p.y, v.z - p.pz);
      if (dist < minimum) {
        minimum = dist;
        collision = [frame, i, v.toArray(), p.px, p.y, p.pz];
      }
    }
  }
}
assert(minimum > 0.57, JSON.stringify(collision));
assert(peak < 64 && touch > 18000);
console.log({ minimum, peak, touch });
walkers(tile);
updateCrowd(141, 405, 30, 170, eye);
assert.equal(shadows.count, 0);
