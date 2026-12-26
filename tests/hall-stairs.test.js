import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { floorAt, inside as hall, toLocal, toWorld, well } from "../domain/great-hall.js";
import { bottom, far, find, lifts, side, split, stairRoom, steps, street, toHall, toOwn, top, tunnel } from "../domain/hall-stairs.js";
import { addRoom, carried, deepFloor, indoorCeiling, indoorFloor } from "../domain/indoors.js";
import { cityEnds, underHall, wayDown } from "../domain/metro-way.js";
import { hallMeshes } from "../great-hall-meshes.js";
import { hallStairsMeshes } from "../presentation/hall-stairs-meshes.js";
import { tracer, tree } from "../light-rays.js";
import { wayMeshes } from "../metro-way-meshes.js";
import { hallStairsFolk } from "../simulation/hall-stairs-folk.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";
import { routes } from "./station-routes.js";

const { stairs: down, escalator: up, sinks } = routes, [lift] = lifts;
const eye = 1.7, { solid, treads, lamps, lightHeight } = hallStairsMeshes(), trace = tracer(solid, tree(solid));
const inRooms = (run) => { const away = [addRoom(hall), addRoom(wayDown), addRoom(stairRoom)]; try { run(); } finally { for (const leave of away) leave(); } };
const ground = (x, z, y) => { const deep = deepFloor(x, z, y); return deep > -Infinity ? deep : indoorFloor(x, z, y); };
// As main.js walks: the floor under the eye, then a small step where the ceiling allows it.
function walk(line, from) {
  let y = from + eye, steepest = 0;
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
    for (let k = 1; k <= n; k++) {
      const u = a[0] + (b[0] - a[0]) * k / n, w = a[1] + (b[1] - a[1]) * k / n, [x, z] = toWorld(u, w), now = ground(x, z, y) + eye;
      assert(indoorCeiling(x, z, y) >= now - 0.01, `stopped at ${u.toFixed(2)}, ${w.toFixed(2)}, ${(y - eye).toFixed(2)}`);
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
    }
  }
  return [y - eye, steepest];
}

test("one walks from the great hall to the passage and back, by the stairs and by the escalator", () => inRooms(() => {
  for (const line of [down, sinks, [...up].reverse()]) {
    const [y, step] = walk(line, street);
    assert(Math.abs(y - tunnel) < 0.01 && step < 0.13, `${y}, ${step}`);
    const [back, most] = walk([...line].reverse(), tunnel);
    assert(Math.abs(back - street) < 0.01 && most < 0.13, `${back}, ${most}`);
  }
  const carries = lifts.map(({ lanes: [{ w }] }) => carried(...toWorld(...toHall((lift.from + lift.to) / 2, w)), lift.height((lift.from + lift.to) / 2) + eye)[1]);
  assert(carries[0] > 0.5 && carries[1] < -0.5, "the western one carries south and down, the eastern one north and up");
}));

test("nobody walks under the floor of the hall, or into the well from its sides", () => inRooms(() => {
  for (const [u, w] of [[-6, -5], [6, -5], [0, -20], [-5, 0]]) assert.equal(indoorCeiling(...toWorld(u, w), tunnel + eye), -Infinity, `${u}, ${w}`);
  for (const [u, w] of [[well.west + 0.1, -6], [well.east - 0.1, -6], [1, well.south + 0.1]]) assert.equal(indoorCeiling(...toWorld(u, w), street + eye), -Infinity, `${u}, ${w}`);
  assert(indoorCeiling(...toWorld(-6, -5), street + eye) > 10);
}));

test("the drawn floor lies under every place one can stand on, with room overhead", () => {
  let asked = 0;
  for (let x = bottom + 0.02; x < top; x += 0.11) for (let z = side[0]; z < side[1]; z += 0.13) for (const y of [tunnel, street, tunnel + 1.4, tunnel + 2.8, lift.height(x)]) {
    const [u, w] = toHall(x, z), at = find(...toWorld(u, w), y + eye);
    if (!at) continue;
    const under = trace(x, at.floor + eye, z, 0, -1, 0).t - eye, over = trace(x, at.floor + eye, z, 0, 1, 0);
    assert(Math.abs(under) < 0.2, `floor ${under.toFixed(2)} off at ${x.toFixed(2)}, ${z.toFixed(2)}`);
    assert(over.tri < 0 || over.t + eye > 2.1, `ceiling ${(over.t + eye).toFixed(2)} over ${x.toFixed(2)}, ${z.toFixed(2)}`);
    asked++;
  }
  assert(asked > 5000, String(asked));
});

test("from where the city is no longer drawn, one sees steps and not the hall", () => {
  const x = -cityEnds, whole = wayMeshes().solid, wall = tracer(whole, tree(whole));
  for (const y of [1.5, 1.7]) for (let z = side[0] - 4; z <= side[1] + 4; z += 0.5) for (let to = side[0] + 0.1; to < side[1]; to += 0.4) for (let h = street + 0.02; h < street + 6; h += 0.4) {
    const d = [top + 0.3 - x, h - tunnel - y, to - z], l = Math.hypot(...d), v = d.map((c) => c / l);
    const hit = trace(x, tunnel + y, z, ...v, l).tri >= 0 || wall(z, tunnel + y, -x, v[2], v[1], -v[0], l).tri >= 0;
    assert(hit, `the hall shows from ${z.toFixed(1)}, ${y} m over the floor`);
  }
});

test("no two surfaces lie in one place, or they flicker", () => {
  const faces = ({ index, ids, position, inner = index.length }, name, place) => Array.from({ length: inner / 3 }, (_, i) => { const three = [...index.subarray(3 * i, 3 * i + 3)]; return { id: name + ids[three[0]], p: three.map((k) => place([...position.subarray(3 * k, 3 * k + 3)])) }; });
  const near = (list) => list.filter(({ p }) => p.some(([u, , w]) => u > side[0] - 1 && u < side[1] + 1 && w > -11 && w < 8));
  const mine = faces(solid, "stairs", ([x, y, z]) => { const [u, w] = toHall(x, z); return [u, y, w]; });
  for (const phase of [0, 0.45]) {
    const moving = treads.flatMap(({ way, w, half, steps: n }) => Array.from({ length: n + 2 }, (_, j) => {
      const at = (d) => lift.from - Math.max(0, Math.min(lift.from - lift.to, (j - 1 + way * phase + d) * lift.depth)), y = lift.height(at(0.5)), q = [[at(0), w - half], [at(0), w + half], [at(1), w + half], [at(1), w - half]].map(([x, z]) => { const [u, v] = toHall(x, z); return [u, y, v]; });
      return [{ id: "step", p: [q[0], q[1], q[2]] }, { id: "step", p: [q[0], q[2], q[3]] }];
    }).flat());
    const bad = sharedSurfaces([...mine, ...moving, ...near(faces(wayMeshes().solid, "way", (p) => p)), ...near(faces(hallMeshes().solid, "hall", (p) => p))]).filter(({ ids, alike }) => (alike || ids.includes("step")) && ids.some((id) => id === "step" || id.startsWith("stairs")));
    assert.deepEqual(bad.map(({ ids, area, at }) => `${ids} ${area.toFixed(3)} m2 at ${at.map((v) => v.toFixed(2))}`), []);
  }
});

test("the stairs meet the passage, and their light is baked from this shape", () => {
  assert.deepEqual([underHall.west, underHall.east], side);
  assert.equal(floorAt(-9), street);
  assert.deepEqual(toOwn(...toHall(3, 2)), [3, 2]);
  const light = JSON.parse(readFileSync("station-hall-lights.json"))["Rautatientori J way"];
  assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), light.shape, "run node bake-metro-way.js stairs");
  assert.equal(light.height, lightHeight);
  assert(lamps.length && treads.length === 2 && solid.inner / 3 < 2000);
});

test("people walk on the floor, down by the stairs and up by the escalator", () => inRooms(() => {
  const ways = new Set();
  let before;
  for (let time = 3000; time < 3400; time += 0.5) {
    const now = hallStairsFolk(time, 1, false).map((p) => [p.px, p.y, p.pz]);
    assert.equal(now.length, 12);
    for (const [i, [px, y, pz]] of now.entries()) {
      const floor = ground(px, pz, y + eye), [u, w] = toLocal(px, pz), [x, z] = toOwn(u, w);
      assert(Math.abs(floor - y) < 0.2, `${y.toFixed(2)} over ${floor.toFixed(2)} at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      if (before) assert(Math.hypot(px - before[i][0], pz - before[i][2]) < 0.85, "a jump");
      if (before && x > steps.to && x < steps.from && Math.abs(y - before[i][1]) > 0.05) ways.add((z < split ? 1 : z > far ? 3 : 2) * Math.sign(y - before[i][1]));
    }
    before = now;
  }
  assert.deepEqual([...ways].sort((p, q) => p - q), [-2, -1, 3]);
}));
