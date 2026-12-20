import assert from "node:assert/strict";
import * as T from "three";
import { readFileSync } from "node:fs";
import {
  marketLanes,
  stalls,
  obstructed,
  crossesStalls,
  clearMarketStalls,
} from "../market-layout.js";
import { market } from "../market.js";
import { memorial } from "../keisarinnankivi.js";
import { heightAt, loadTerrain } from "../terrain.js";
import { daylight } from "../lighting.js";
global.fetch = async () => new Response(readFileSync("public/terrain.bin"));
await loadTerrain();
assert.equal(stalls.length, 94);
for (const s of stalls) {
  assert.ok(heightAt(s.x, s.z) > 0);
  for (const q of stalls) {
    if (q === s) continue;
    const dx = s.x - q.x,
      dz = s.z - q.z,
      c = Math.cos(s.yaw),
      t = Math.sin(s.yaw);
    assert.ok(
      Math.max(Math.abs(dx * c - dz * t), Math.abs(dx * t + dz * c)) > 3.055,
    );
  }
}
for (const [x, z, u, v] of marketLanes) {
  for (let j = 0; j <= 800; j++)
    assert.ok(
      !obstructed(x + ((u - x) * j) / 800, z + ((v - z) * j) / 800, 2.25),
      String(x),
    );
}
assert.ok(
  crossesStalls({
    x: 750,
    z: stalls[0].z,
    length: 150,
    dx: 1,
    dz: 0,
    offset: 0,
  }),
);
// The shopper may be outside the draw budget. The crossing solver must
// already see the corrected position, while the seller stays in the stall.
{
  const {x,z}=stalls[0];
  const shopper={market:true,px:x,pz:z,ax:x+4,az:z-4};
  const seller={...shopper,seller:true};
  clearMarketStalls([shopper,seller]);
  assert.deepEqual([shopper.px,shopper.pz],[shopper.ax,shopper.az]);
  assert.deepEqual([seller.px,seller.pz],[x,z]);
}
daylight.value = true;
const scene = new T.Scene(),
  lod = market(scene),
  obelisk = memorial();
scene.add(obelisk);
scene.updateMatrixWorld();
assert.ok(lod.visible);
assert.equal(lod.levels.length, 3);
for (const { object } of lod.levels.slice(0, 2)) {
  assert.equal(object.count, 94);
  const m = new T.Matrix4();
  for (const [i, s] of stalls.entries()) {
    object.getMatrixAt(i, m);
    m.premultiply(object.matrixWorld);
    const v = new T.Vector3().applyMatrix4(m);
    assert.ok(
      v.distanceTo(new T.Vector3(s.x, heightAt(s.x, s.z), s.z)) < 0.0001,
    );
  }
}
assert.ok(
  lod.levels[1].object.geometry.index.count <
    lod.levels[0].object.geometry.index.count * 0.2,
);
scene.traverse((o) => {
  if (o.geometry) {
    for (const a of Object.values(o.geometry.attributes))
      assert.ok(a.array.every(Number.isFinite));
  }
});
assert.ok(new T.Box3().setFromObject(obelisk).getSize(new T.Vector3()).y > 12);
console.log(
  "Market layout, aisle clearance, LODs, memorial and terrain checks passed",
);

import { fronts, frontage } from "../pohjoisesplanadi.js";
const source = readFileSync("public/city/detail/17-74621-37940.bin");
const wall = new T.BufferGeometry();
wall.setAttribute(
  "position",
  new T.InterleavedBufferAttribute(
    new T.InterleavedBuffer(
      new Float32Array(source.buffer, source.byteOffset, source.byteLength / 4),
      5,
    ),
    3,
    0,
  ),
);
const shell = new T.Mesh(wall, new T.MeshBasicMaterial({ side: T.DoubleSide }));
const facade = frontage();
let tested = 0;
for (const [x, z, r, end, bays] of fronts) {
  const width = Math.hypot(r - x, end - z);
  for (const px of bays) {
    const u = px / (width * 16);
    for (const y of [7.95, 12.5, 16.3]) {
      if (bays.length === 1 && y < 9) continue;
      const ray = new T.Raycaster(
        new T.Vector3(x + (r - x) * u, y, z + (end - z) * u + 4),
        new T.Vector3(0, 0, -1),
      );
      const a = ray.intersectObject(facade)[0],
        b = ray.intersectObject(shell)[0];
      assert.ok(a && b);
      assert.equal(facade.geometry.attributes.panel.getZ(a.face.a), 3);
      assert.ok(Math.abs(b.distance - a.distance - 0.192) < 0.015);
      tested++;
    }
  }
}
assert.equal(tested, 38);
console.log(
  "Verified",
  tested,
  "recessed windows against Pohjoisesplanadi 7",
  facade.geometry.index.count / 3,
  "triangles",
);

import { bakeMarketLight } from "../market-light.js";
const map = bakeMarketLight();
assert.equal(map.length, 1280 * 512 * 2);
const sample = (x, z) =>
  2 * (Math.floor((z - 726) * 8) * 1280 + Math.floor((x - 750) * 8));
for (const s of stalls) {
  const i = sample(
    s.x + Math.sin(s.yaw) * s.front,
    s.z + Math.cos(s.yaw) * s.front,
  );
  assert.ok(map[i] > 120);
  if (s.tone === "o") assert.ok(map[i + 1] > 120);
}
assert.equal(map[sample(755, 754)], 0);
console.log("Counter occlusion and canopy bounce verified");

import { installCrowd, walkers, updateCrowd } from "../crowd.js";
const crowdScene = new T.Scene();
installCrowd(crowdScene);
const tile = { x: 0, y: 0, key: "9327-4742" };
walkers(tile, new Float32Array(0));
const eye = new T.Vector3(825, 3, 750);
const [far, near, shadows] = crowdScene.children;
const vendors = new Set(
  stalls.map((s) => [Math.fround(s.x), Math.fround(s.z)].join(",")),
);
let sellers = 0,
  shoppers = 0;
for (let frame = 0; frame < 900; frame++) {
  updateCrowd(825, 750, 95, frame / 60, eye, 1);
  assert.equal(near.count + far.count, shadows.count);
  for (let i = 0; i < shadows.count; i++) {
    const { origin } = shadows.geometry.attributes;
    const x = origin.getX(i), z = origin.getZ(i);
    const { array, stride } = shadows.stream;
    assert.ok(array.subarray(i*stride,(i+1)*stride).every(Number.isFinite));
    if (vendors.has([x, z].join(","))) sellers++;
    else {
      assert.ok(!obstructed(x, z, 1.9));
      assert.ok(Math.hypot(x - 856.37, z - 739.4) > 3.4);
      shoppers++;
    }
  }
}
assert.ok(sellers > 0 && shoppers > 0);
console.log(
  "15 seconds of walking through Kauppatori",
  sellers / 900,
  "vendors",
  shoppers / 900,
  "shoppers",
);
daylight.value = false;
updateCrowd(825, 750, 95, 16, eye);
assert.equal(shadows.count, 0);
walkers(tile);
