import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { crossingPlan, crossingRoom, crossings, wide } from "../domain/crossings.js";
import { addRoom, deepFloor } from "../domain/indoors.js";
import { platformRoom } from "../domain/metro-hall.js";
import { layTracks } from "../domain/metro-line.js";
import { stationPlan } from "../domain/station-halls.js";
import { crossingMeshes } from "../crossing-meshes.js";
import { tracer, tree } from "../light-rays.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const eye = 1.68, lights = JSON.parse(readFileSync("station-hall-lights.json"));
for (const station of Object.keys(crossings)) {
  const plan = crossingPlan(station), { long, ends } = plan, { solid, lamps } = crossingMeshes(plan);
  test(`${station}: one walks from platform to platform`, () => {
    const away = [addRoom(crossingRoom(plan)), ...plan.halls.map((key) => addRoom(platformRoom(stationPlan(key))))];
    // From the middle of one platform to that of the other, and back.
    for (const line of [[-2.5, long + 2.5], [long + 2.5, -2.5]]) {
      let [x, z] = plan.toWorld(line[0], 0), y = deepFloor(x, z, plan.height(line[0]) + eye) + eye;
      assert(y > -Infinity, "no floor at the start");
      for (let i = 0; ; i++) {
        const [a] = plan.toLocal(x, z), to = Math.sign(line[1] - line[0]) * 0.08;
        if ((line[1] - a) / to < 1) break;
        assert(i < 900, `stuck at ${a}`);
        const next = plan.toWorld(a + to, 0), safe = slideEye({ x, y, z }, ...next, () => 30, undefined, null, (u, w, from) => deepFloor(u, w, from));
        [x, z] = safe ? [safe.x, safe.z] : next;
        const now = deepFloor(x, z, y) + eye;
        assert(Math.abs(now - y) < 0.05, `a step at ${a}`);
        y = now;
      }
      assert(Math.abs(y - eye - plan.height(line[1])) < 0.02);
    }
    for (const leave of away) leave();
  });
  test(`${station}: the doors face each other`, () => {
    for (const [i, { corners, half }] of ends.entries()) for (const [k, [a, b]] of corners.entries()) assert(Math.abs(b - (k ? half : -half)) < 0.12 && Math.abs(a - (i ? long - 0.2 : 0.2)) < 0.15, `${a} ${b}`);
    assert(long > 25 && long < 40);
  });
  test(`${station}: nobody sees out of the rock, and no two surfaces share a place`, () => {
    const trace = tracer(solid, tree(solid));
    for (let a = 0.4; a < long - 0.3; a += 0.9) for (const b of [-1.2, 0, 1.2]) {
      const y = plan.height(a) + eye;
      assert(Math.abs(trace(a, y, b, 0, -1, 0).t - eye) < 0.03, `floor at ${a}`);
      for (let i = 0; i < 48; i++) {
        const t = i * Math.PI / 24 + 0.01, rise = [0, 0.5, -0.4][i % 3], flat = Math.hypot(1, rise), hit = trace(a, y, b, Math.cos(t) / flat, rise / flat, Math.sin(t) / flat);
        const end = Math.cos(t) > 0 ? long - 0.2 : 0.2, over = b + (end - a) * Math.tan(t);
        if (hit.tri < 0 && Math.abs(over) < ends[0].half + 0.12) continue;
        // Up the long escalators, where that way is built.
        const { side, stairs } = plan, up = a + (side * wide - b) / Math.tan(t);
        if (hit.tri < 0 && stairs.open && Math.sin(t) * side > 0 && Math.abs(up - stairs.a) < stairs.half + 0.01) continue;
        assert(hit.tri >= 0 && !hit.back && Math.abs(b) < wide, `a hole at ${a}, ${b} towards ${i}`);
      }
    }
    const all = [];
    for (let i = 0; i < solid.index.length; i += 3) { const three = [...solid.index.subarray(i, i + 3)]; all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) }); }
    assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
    assert(lamps.length > 20 && solid.index.length / 3 < 3000, `${solid.index.length / 3}`);
  });
  test(`${station}: the light map is baked from this shape`, () => {
    assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), lights[station + " crossing"]?.shape, `run node bake-metro-way.js crossing-${plan.file}`);
  });
}
