import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { crossingPlan, crossingRoom, find as findCrossing } from "../domain/crossings.js";
import { find as findDeep, wayRoom as deepRoom } from "../domain/deep-ways.js";
import { addRoom, carried, deepFloor, indoorCeiling } from "../domain/indoors.js";
import { layTracks } from "../domain/metro-line.js";
import { nearEntrance } from "../domain/metro-stretch.js";
import { find as findShort, wayRoom } from "../domain/short-ways.js";
import { across, exitC, frame, levels, plan, site, sornainen } from "../domain/sornainen-way.js";
import { waysUp } from "../domain/ways-up.js";
import { tracer, tree } from "../light-rays.js";
import { deepWayMeshes } from "../presentation/deep-way-meshes.js";
import { shortWayMeshes } from "../short-way-meshes.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";
import { faced } from "./faced.js";
import { ready } from "../bake-solids.js";
import { heightAt } from "../terrain.js";

await ready();
layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const crossing = crossingPlan("Sörnäinen"), eye = 1.68, [door] = waysUp["Sörnäinen"].doors, lane = -0.45, stair = -1.95;
const street = door.at(0, -3.5), sill = door.at(0, 1), [head, foot] = [13.1, -1].map((x) => (z) => frame.spot(x, z));
const between = [[113.8, 49], [110, 45], [109, 40], [111.2, 33.9], [109, 28], [106.8, 25.5], [99.1, 12.8], [97, 9.2], [93, 8.4], [56, 0.6], [51.5, 0]];
const below = [[14.5, 0], [8, 0], [3, 0], [0, 0]];
const routes = {
  down: [street, sill, head(stair), foot(stair), ...between, [51.5, -1.75], [14.5, -1.75], ...below],
  up: [...below.toReversed(), [51.5, 0], ...between.toReversed(), foot(lane), head(lane), sill, street],
};
const inRooms = (run) => { const away = [deepRoom(sornainen, plan), wayRoom(exitC, frame), crossingRoom(crossing)].map(addRoom); try { return run(); } finally { for (const leave of away) leave(); } };
function walk(line, start) {
  let y = start + eye, steepest = 0;
  const seen = [];
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
    for (let k = 1; k <= n; k++) {
      const [u, w] = a.map((v, j) => v + (b[j] - v) * k / n), [x, z] = plan.toWorld(u, w), deep = deepFloor(x, z, y), now = (deep > -Infinity ? deep : levels.street) + eye;
      assert(deep > -Infinity || i === 1 || i === line.length - 1, `nothing holds ${[u, w, y - eye].map((v) => v.toFixed(2))} on the way to ${b.map((v) => v.toFixed(1))}`);
      assert(deep === -Infinity || indoorCeiling(x, z, y) >= now - 0.01, `the head hits at ${[u, w, y - eye].map((v) => v.toFixed(2))}`);
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
      seen.push([u, w, y - eye]);
    }
  }
  return { end: y - eye, steepest, seen };
}
test("one walks from exit C to the corridor between the platforms of Sörnäinen, and up again", () => inRooms(() => {
  const down = walk(routes.down, levels.street), up = walk(routes.up, levels.platform);
  assert(Math.abs(down.end - levels.platform) < 0.02 && down.steepest < 0.2, `${down.end}, a step of ${down.steepest}`);
  assert(Math.abs(up.end - levels.street) < 0.02 && up.steepest < 0.2, `${up.end}, a step of ${up.steepest}`);
}));
test("it lies where the rails put it, and its door in the circle that brings it", () => {
  const [x, z] = crossing.toWorld(across, 0), [a, b] = plan.toWorld(10, 0), [along, side] = crossing.toLocal(a, b), [p, q] = plan.toWorld(...door.at(0, 0));
  assert(Math.hypot(site.x - x, site.z - z) < 0.01 && Math.abs(along - across) < 0.01 && Math.abs(side - 10) < 0.01 && Math.abs(crossing.height(across) - levels.platform) < 0.01);
  assert(nearEntrance(p, q, levels.street + eye));
  // The mapped door, turned into these metres.
  assert(Math.hypot(...door.at(0, 0).map((v, i) => v - [119.8, across + 44.7][i])) < 2.6, String(door.at(0, 0)));
  assert(Math.abs(heightAt(...plan.toWorld(...door.at(0, -1))) - levels.street) < 0.12, String(heightAt(...plan.toWorld(...door.at(0, -1)))));
});
test("the long escalators have thirty degrees, one runs down and two run up", () => inRooms(() => {
  const [{ flight: f }] = sornainen.shafts, ways = f.lanes.map(({ w }) => { const u = (f.from + f.to) / 2, [x, z] = plan.toWorld(u, w), [a, b] = carried(x, z, f.height(u) + eye); return Math.sign(plan.toLocal(x + a, z + b)[0] - u); });
  assert(f.flat > 0.6 && Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01);
  assert.deepEqual(ways, [-1, 1, 1]);
  assert(exitC.wells[0].own.flight.flat > 0.6);
}));
const long = deepWayMeshes(sornainen), short = shortWayMeshes(exitC);
test("it stays a metre under the street", () => {
  const { position } = long.solid;
  for (let i = 0; i < position.length; i += 9) assert(position[i + 1] < heightAt(...plan.toWorld(position[i], position[i + 2])) - 1, [...position.subarray(i, i + 3)].join());
});
// Both meshes in the metres of the way, and a lid over what the corridor closes.
const triangles = [];
for (const [{ solid }, place] of [[long, (u, w) => [u, w]], [short, frame.spot]]) for (const i of solid.index) { const [x, y, z] = solid.position.subarray(3 * i, 3 * i + 3), [u, w] = place(x, z); triangles.push(u, y, w); }
const world = { position: Float32Array.from(triangles), index: Uint32Array.from({ length: triangles.length / 3 }, (_, i) => i) }, trace = tracer(world, tree(world));
test("there is a floor under every step and nobody looks out", () => {
  const seen = inRooms(() => [...walk(routes.down, levels.street).seen, ...walk(routes.up, levels.platform).seen]), out = [];
  let asked = 0;
  for (const [k, [u, w, y]] of seen.entries()) {
    const [x, z] = frame.inside([u, w]);
    // Not in the door, and not in the corridor.
    if (k % 3 || u < 3 || door.from(u, w)[0] < 0.6 && x > 9) continue;
    const under = trace(u + 0.003, y + eye, w + 0.002, 0, -1, 0, 9);
    // The steps of escalators are drawn apart.
    if (Math.abs(under.t - eye) > 0.32 || under.tri < 0) out.push(`floor ${under.t.toFixed(2)} at ${[u, w, y].map((v) => v.toFixed(1))}`);
    for (let i = 0; i < 40; i++) {
      const a = i * Math.PI / 20 + 0.03, rise = [0, 0.5, -0.3, 0.15][i % 4], l = Math.hypot(1, rise), d = [Math.cos(a) / l, rise / l, Math.sin(a) / l], hit = trace(u, y + eye, w, ...d, 200), at = [u, y + eye, w].map((v, n) => v + (hit.tri < 0 ? 9 : hit.t) * d[n]);
      // Through the door, or into the corridor.
      if (at[0] < 2.7 || door.from(at[0], at[2])[0] < 0.42 && at[1] > levels.street) continue;
      asked++;
      if (hit.tri < 0 && d[0] < 0 && (() => { const t = (2.6 - u) / d[0]; return Math.abs(w + t * d[2]) < 2.9 && Math.abs(y + eye + t * d[1] + 1.7) < 1.3; })()) continue;
      // The thin rails under the vault that hold the lamps have one side.
      if (hit.back && (faced(long.solid, at, d) || at[0] < 50 && Math.abs(Math.abs(at[2]) - 2.4) < 0.09)) continue;
      if (hit.tri < 0 || hit.back) out.push(`${hit.tri < 0 ? "nothing" : "a back"} at ${at.map((v) => v.toFixed(2))} from ${[u, w, y].map((v) => v.toFixed(1))}, x ${x.toFixed(1)} z ${z.toFixed(1)}`);
    }
  }
  assert(asked > 5000 && !out.length, `${out.length} of ${asked}: ${out.slice(0, 12).join("; ")}`);
});
test("no two surfaces lie in one place, and it costs little", () => {
  const faces = ({ index, ids, position }, name, place) => Array.from({ length: index.length / 3 }, (_, i) => { const three = [...index.subarray(3 * i, 3 * i + 3)]; return { id: name + ids[three[0]], p: three.map((k) => { const [x, y, z] = position.subarray(3 * k, 3 * k + 3), [u, w] = place(x, z); return [u, y, w]; }) }; });
  const all = [...faces(long.solid, "way ", (u, w) => [u, w]), ...faces(short.solid, "C ", frame.spot)];
  assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
  const count = [long, short].reduce((sum, { solid }) => sum + solid.index.length / 3, 0);
  assert(count < 9000, String(count));
});
test("only past the door is somebody inside, and no hall is asked on the way", () => {
  const [x, z] = plan.toWorld(...door.at(0, -2)), [a, b] = plan.toWorld(...door.at(0, 0.8));
  assert(!findShort(exitC, frame, x, z, levels.street + eye).inside && findShort(exitC, frame, a, b, levels.street + eye).inside);
  const [p, q] = plan.toWorld(20, 0);
  assert(findDeep(sornainen, plan, p, q, levels.platform + 1.47 + eye)?.inside && !findCrossing(crossing, p, q, levels.platform + eye));
});
test("the light was baked for these surfaces", () => {
  const lights = JSON.parse(readFileSync("station-hall-lights.json"));
  for (const [name, { solid }] of [["Sörnäinen way", long], ["Sörnäinen C way", short]]) assert.equal(lights[name]?.shape, createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), name);
});
