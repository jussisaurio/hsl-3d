import { bodies, updateCrowd } from "../tools/crowd-fixture.js";
import { showMoment } from "../shown-moment.js";
import { walkers } from "../street-population.js";
import assert from "node:assert/strict";
import * as T from "three";
import { readFileSync } from "node:fs";
import { kauppatori, survey } from "../domain/kauppatori.js";
import { compileMarket } from "../domain/market.js";
import { clearFootprints, footprintBlocked } from "../domain/footprints.js";
import { marketGround } from "../presentation/market-ground.js";
import { createHash } from "node:crypto";
const { lanes: marketLanes, stalls, obstructed, crossesStalls } = kauppatori;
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
// A diagonal crossing can enter and leave the clearance box between samples.
const west = stalls.reduce((a, b) => a.x < b.x ? a : b);
const corner = {
  x: west.x - 2.55, z: west.z - 2.24, length: 0.5,
  dx: Math.SQRT1_2, dz: -Math.SQRT1_2, offset: 0,
};
assert(crossesStalls(corner));
assert(!crossesStalls({ ...corner, z: corner.z - 0.02 }));
daylight.value = true;
const scene = new T.Scene(),
  lod = market(scene),
  obelisk = memorial();
scene.add(obelisk);
scene.updateMatrixWorld();
assert.ok(lod.visible);
// The shopper may be outside the draw budget. The crossing solver must
// already see the corrected position, while the seller stays in the stall.
for (const { x, z } of stalls) {
  // Between two rows is no way.
  if (obstructed(x + 0.2, z + 2.3)) continue;
  const shopper = { market: true, length: 10, dx: 1, dz: 0, raise: 0, px: x + 0.2, pz: z + 1 };
  const seller = { ...shopper, px: x, pz: z, seller: true, locked: true };
  clearFootprints([shopper, seller]);
  assert(Math.hypot(shopper.px - x, shopper.pz - z) > 1.4);
  assert.deepEqual([seller.px, seller.pz], [x, z]);
  assert(footprintBlocked(x, z));
}
for (const [x, z, u, v] of marketLanes)
  for (let j = 0; j <= 800; j++) assert(!footprintBlocked(x + ((u - x) * j) / 800, z + ((v - z) * j) / 800));
assert.equal(lod.levels.length, 3);
const [stands, roofs] = lod.levels.map(({ object }) => object);
assert.equal(stands.children.length, 2);
for (const objects of [stands.children, [roofs]]) {
  assert.equal(objects.reduce((sum, { count }) => sum + count, 0), 94);
  const m = new T.Matrix4();
  const next = new Map(objects.map((object) => [object, 0]));
  for (const s of stalls) {
    const object = objects.length > 1 ? objects[Number(s.canopy.goods === "textiles")] : roofs, i = next.get(object);
    next.set(object, i + 1);
    assert.equal(object.geometry.attributes.textiles.getX(i), Number(s.canopy.goods === "textiles"));
    object.getMatrixAt(i, m);
    m.premultiply(object.matrixWorld);
    const v = new T.Vector3().applyMatrix4(m);
    assert.ok(
      v.distanceTo(new T.Vector3(s.x, heightAt(s.x, s.z), s.z)) < 0.0001,
    );
  }
}
assert.ok(
  stands.children.every(({ geometry }) => roofs.geometry.index.count < geometry.index.count * 0.2),
);
// What the shader would collapse for a seller is not in the shape, and all else is.
for (const { geometry: { attributes: { detail, position }, index } } of stands.children) {
  const kinds = new Set(Array.from(index.array, (i) => detail.getZ(i))), textiles = !kinds.has(6);
  for (const i of index.array) {
    const kind = detail.getZ(i);
    if (!textiles) assert(kind < 16);
    else assert(!(kind >= 5 && kind <= 11));
  }
  assert.equal(kinds.has(19), textiles);
  // The canvas is flat from its peak to its edge: ten strips a side cover it once.
  let area = 0;
  for (let i = 0; i < index.count; i += 3) if (detail.getZ(index.getX(i)) === 0) {
    const [a, b, c] = [0, 1, 2].map((k) => index.getX(i + k));
    area += Math.abs((position.getX(b) - position.getX(a)) * (position.getZ(c) - position.getZ(a)) - (position.getX(c) - position.getX(a)) * (position.getZ(b) - position.getZ(a))) / 2;
  }
  assert(Math.abs(area - 3.012 ** 2) < 0.001, String(area));
}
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
const baked = bakeMarketLight(kauppatori);
const map = baked.values;
assert.equal(createHash("sha256").update(map).digest("hex"),
  "0ba2efd7270f5e97aa75ece1c0a89b84d8e4f829bec0c6b09d2db67c6f58fbe0");
assert.equal(map.length, 1280 * 512 * 2);
const sample = (x, z) =>
  2 * (Math.floor((z - 726) * 8) * 1280 + Math.floor((x - 750) * 8));
for (const s of stalls) {
  const i = sample(
    s.x + Math.sin(s.yaw) * s.front,
    s.z + Math.cos(s.yaw) * s.front,
  );
  assert.ok(map[i] > 120);
  if (s.canopy.goods === "produce") assert.ok(map[i + 1] > 120);
}
assert.equal(map[sample(755, 754)], 0);
console.log("Counter occlusion and canopy bounce verified");

import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";
const crowdScene = new T.Scene();
installCrowd(crowdScene)(person(true), person());
const tile = { x: 0, y: 0, key: kauppatori.tile };
walkers(tile, new Float32Array(0));
const eye = new T.Vector3(825, 3, 750);
showMoment(Date.parse("2026-06-24T09:00Z"));
const near = crowdScene.getObjectByName("near"), shadows = crowdScene.getObjectByName("shadow");
const vendors = new Set(
  stalls.map((s) => [Math.fround(s.x), Math.fround(s.z)].join(",")),
);
let sellers = 0,
  shoppers = 0;
for (let frame = 0; frame < 900; frame++) {
  updateCrowd(825, 750, 95, frame / 60, eye, 1);
  assert.equal(bodies(crowdScene), shadows.count);
  for (let i = 0; i < shadows.count; i++) {
    const { origin } = shadows.geometry.attributes;
    const x = origin.getX(i), z = origin.getZ(i);
    const { array, stride } = shadows.stream;
    assert.ok(array.subarray(i*stride,(i+1)*stride).every(Number.isFinite));
    if (vendors.has([x, z].join(","))) sellers++;
    else {
      // Half a stall and the radius of a walker, less what the turned rows take away.
      assert.ok(!obstructed(x, z, 1.6));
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
// The market shuts by the clock, not by the lamps.
showMoment(Date.parse("2026-06-24T22:20Z"));
updateCrowd(825, 750, 95, 16, eye);
assert.equal(shadows.count, 0);
walkers(tile);

// A second crop with different origin, pitch, signs and light density.
{
  const alternate = {
    ...survey, yaw: 0, pitchX: 4,
    crop: { x: -300, z: 50, pixelsWide: 200, pixelsHigh: 100, metresPerPixel: 0.2 },
    groups: [[100, 50, "ow", "north"]],
    apron: { x: -280, z: 60, patches: [[0, 0, 15, 8]] },
    lanes: [[-297, 55, -265, 55, 5, 0]],
  };
  const site = compileMarket(alternate);
  assert.notEqual(site.tile, kauppatori.tile);
  assert.deepEqual(site.stalls.map(s => [s.x, s.z, s.heading]), [
    [-282, 60, Math.PI], [-278, 60, Math.PI],
  ]);
  assert(site.obstructed(-282, 60));
  assert(site.crossesStalls({ x: -295, z: 55, dx: 1, dz: 0, length: 20, offset: -5 }));
  const packet = bakeMarketLight(site, 4);
  const surface = marketGround(structuredClone(packet, { transfer: [packet.values.buffer] }));
  assert.equal(packet.values.byteLength, 0);
  assert.deepEqual(surface.uniforms.marketFrame.value, [-300, 50, 40, 20]);
  assert.equal(surface.defines.MARKET_PATCHES, 1);
  const { width, height, data } = surface.light.image;
  assert.deepEqual([width, height], [160, 80]);
  assert(data[2 * (36 * width + 72)] > 120);
  surface.light.dispose();
  assert.throws(() => compileMarket({ ...alternate, groups: [[100, 50, "?"]] }), /design/);
  assert.throws(() => compileMarket({ ...alternate, groups: [[500, 50, "c"]] }), /outside/);
}
