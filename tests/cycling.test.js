import { trafficRoutes } from "../tools/traffic-files.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { bicycle, cycleFinish, scooter } from "../cycle-model.js";
import { bike, seats } from "../domain/cycle-rig.js";
import { props } from "../domain/street-life.js";
import { poseWalker } from "../simulation/walk-cycle.js";
import { cycleStand, rack, rackFrame, rackRoom, scooterGroup } from "../domain/parking.js";
import { hipHeight, legs, shin, thigh } from "../domain/pedestrian-rig.js";
import { atKerb, groundOf } from "../parked-cars.js";
import { scootersAt, seatRider } from "../street-cycles.js";
import { createCyclists, cycling, makeCyclists, onPath } from "../simulation/cyclists.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";
import { makeCars } from "../simulation/traffic-routes.js";

const read = async (name) => JSON.parse(await readFile(new URL("../public/" + name, import.meta.url)));

// Separation of two oriented boxes, negative where they overlap.
function between(a, b) {
  const x = b.x - a.x, z = b.z - a.z, c = Math.abs(a.c * b.c + a.s * b.s), s = Math.abs(a.c * b.s - a.s * b.c);
  const [p, q] = [a.boxes[0], b.boxes[0]];
  return Math.max(
    Math.abs(x * a.c + z * a.s) - p.halfLength - c * q.halfLength - s * q.halfDepth,
    Math.abs(x * a.s - z * a.c) - p.halfDepth - s * q.halfLength - c * q.halfDepth,
    Math.abs(x * b.c + z * b.s) - q.halfLength - c * p.halfLength - s * p.halfDepth,
    Math.abs(x * b.s - z * b.c) - q.halfDepth - s * p.halfLength - c * p.halfDepth,
  );
}

test("bicycles, cars and vans at the kerb keep clear of each other", async () => {
  // The frame of a rack holds the drawn bicycles, however they lean.
  const { position, part } = bicycle().attributes;
  let long = 0, wide = 0;
  for (let i = 0; i < position.count; i++) {
    if (part.getX(i) === cycleFinish.stand) continue;
    for (const jitter of [-0.5, 0.5]) for (const turn of [-0.05, 0.05]) {
      const x0 = position.getX(i) - position.getY(i) * 0.06, z0 = position.getZ(i);
      const x = x0 * Math.cos(turn) - z0 * Math.sin(turn), z = z0 * Math.cos(turn) + x0 * Math.sin(turn) + jitter * cycleStand.jitter;
      // Turned by a quarter and the slant, as cycles.js places it.
      const a = Math.PI / 2 + rack.slant;
      wide = Math.max(wide, Math.abs(x * Math.cos(a) + z * Math.sin(a)));
      long = Math.max(long, Math.abs(-x * Math.sin(a) + z * Math.cos(a)));
    }
  }
  assert(long + ((rack.stands - 1) / 2) * rack.pitch <= rackFrame.halfLength + 0.08, "Length " + long);
  assert(wide <= rackFrame.halfDepth + 0.08, "Depth " + wide);

  const cells = new Map(), all = [];
  for (const row of await read("parking.json"))
    for (const car of atKerb(row)) {
      const frame = groundOf(car);
      all.push({ car, frame });
      const k = Math.floor(car.x / 14) + "," + Math.floor(car.z / 14);
      cells.has(k) ? cells.get(k).push(all.at(-1)) : cells.set(k, [all.at(-1)]);
    }
  const count = (test) => all.filter(({ car }) => test(car)).length;
  assert(count((c) => c.bikes) > 500 && count((c) => c.hazard) > 100 && count((c) => c.waiting) > 100);
  for (const a of all) {
    const i = Math.floor(a.car.x / 14), j = Math.floor(a.car.z / 14);
    for (let u = i - 1; u <= i + 1; u++) for (let v = j - 1; v <= j + 1; v++)
      for (const b of cells.get(u + "," + v) ?? []) {
        if (a === b) continue;
        const gap = between(a.frame, b.frame), need = a.car.bikes || b.car.bikes ? rackRoom - 0.05 : 0.15;
        assert(gap > need, `${gap} m at ${a.car.x}, ${a.car.z}`);
      }
  }
});

// Where the sole of a posed leg ends up over the ground, in metres.
function soleOf(p, out, side) {
  const leg = legs[side], hip = out.angles[leg.hip], bend = hip + out.angles[leg.knee], tilt = bend + out.angles[leg.ankle];
  const y = hipHeight + out.lift - 0.018 - thigh * Math.cos(hip) - shin * Math.cos(bend);
  const z = -thigh * Math.sin(hip) - shin * Math.sin(bend);
  return { y: (y - 0.078) * p.size, z: z * p.size, tilt };
}
test("riders are figures of the street, with their feet on the pedals or the deck", () => {
  for (const kick of [false, true]) {
    const r = { px: 3, pz: 4, dx: 0.6, dz: 0.8, lean: 0.1, steer: 0.2, alpha: 1, look: 0.37, pace: 5, phase: 0, scooter: kick, matrix: null, body: null };
    const p = seatRider(r), out = { angles: new Float32Array(6), lift: 0 };
    assert.equal(p.prop, kick ? props.scooter : props.bicycle);
    assert.equal(seatRider(r), p, "One body for the whole ride");
    assert(p.size > 0.9 && Math.abs(Math.atan2(r.dx, r.dz) - p.dir) < 1e-9);
    for (const size of [0.94, 1.03]) for (r.phase = 0; r.phase < 1; r.phase += 0.02) {
      p.size = size;
      poseWalker(p, out);
      for (const side of [0, 1]) {
        const { y, z, tilt } = soleOf(p, out, side), a = 2 * Math.PI * (r.phase + side / 2);
        assert(out.angles[legs[side].knee] >= 0 && Math.abs(tilt) < 0.45);
        if (kick) {
          assert(Math.abs(y - seats.scooter.deck) < 0.004);
          continue;
        }
        const pedal = bike.crank[0] + cycling.crank * Math.cos(a), under = z + seats.bicycle.hip[1] + 0.09;
        assert(y > pedal - 0.01 && y < pedal + 0.06, `${r.phase} ${y - pedal}`);
        assert(Math.abs(under - bike.crank[1] - cycling.crank * Math.sin(a)) < 0.01);
      }
    }
  }
  const [near, far, kick] = [bicycle(), bicycle(false), scooter()].map((g) => g.attributes.position.count / 3);
  assert(near < 1300 && far < 220 && kick < 900);
});

const straight = [0, 0, 1500, 0];
const world = { x: 60, z: 0, radius: 200, dt: 1 / 30, now: 0, cars: [], vehicles: [], people: [], snow: false };
const only = (steps, patch) => {
  const paths = makeCyclists([steps]);
  paths[0].riders.length = 1;
  Object.assign(paths[0].riders[0], { start: 5, pace: 5, hardy: true, scooter: false }, patch);
  return { paths, rider: paths[0].riders[0], step: createCyclists(paths) };
};

test("riders pedal at the pace of the road, coast to a stop and lean into bends", () => {
  const { rider, step } = only(straight);
  step(world);
  const from = rider.t, phase = rider.phase;
  let turns = 0, last = phase;
  for (let i = 0; i < 150; i++) {
    step(world);
    turns += (rider.phase - last + 1) % 1;
    last = rider.phase;
  }
  assert(Math.abs(turns * cycling.development - (rider.t - from)) < 1.5);
  // Somebody stands in the way: slow down, feet still, no collision.
  const p = { px: rider.px + 22, pz: 0, raise: 0 };
  for (let i = 0; i < 105; i++) step({ ...world, people: [p] });
  assert(rider.speed < 4 || Math.abs(rider.shift) > 0.3);
  for (let i = 0; i < 300; i++) {
    step({ ...world, people: [p] });
    assert(Math.hypot(rider.px - p.px, rider.pz - p.pz) > 0.5);
  }
  assert(rider.px > p.px + 3, "Past the walker");
  // A bend to the driver's left of +Z is towards +X, and so is the lean.
  const bend = only([0, 0, 0, 200, 60, 80, 80, 60, 200, 0], { start: 18 });
  let lean = 0;
  for (let i = 0; i < 120; i++) {
    bend.step({ ...world, x: 0, z: 30 });
    lean = Math.min(lean, bend.rider.lean) || lean;
  }
  assert(lean < -0.02 || Math.max(lean, bend.rider.lean) > 0.02);
});

test("fewer people ride in snow, nobody on a scooter", async () => {
  const { paths } = await read("cycling.json"), at = { ...world, x: 170, z: 430, now: 50 };
  const dry = createCyclists(makeCyclists(paths))(at).slice(), snowy = createCyclists(makeCyclists(paths))({ ...at, snow: true }).slice();
  assert(dry.length > 8 && snowy.length > 0 && snowy.length < dry.length * 0.6, `${dry.length} ${snowy.length}`);
  assert(dry.some((r) => r.scooter) && !snowy.some((r) => r.scooter));
  assert.deepEqual(dry, createCyclists(makeCyclists(paths))(at), "The same street at the same time");
});

test("cyclists and cars share the real streets without touching", async () => {
  const { paths } = await read("cycling.json"), routes = trafficRoutes();
  let met = 0, still = 0, all = 0;
  for (const [x, z] of [[170, 430], [900, -900], [-300, 300]]) {
    const ride = createCyclists(makeCyclists(paths)), cars = makeCars(routes), drive = createTrafficSolver();
    let actors = [];
    for (let i = 0; i < 30 * 100; i++) {
      const now = i / 30, frame = { x, z, dt: 1 / 30, now, vehicles: [] };
      const riders = ride({ ...frame, radius: 240, cars: actors, people: [], snow: false });
      actors = drive(cars, { ...frame, radius: 600, people: riders }, actors);
      if (i < 200) continue;
      for (const r of riders) {
        all++;
        still += r.speed < 0.3;
        for (const c of actors) {
          const u = r.px - c.x, v = r.pz - c.z;
          if (u * u + v * v > 100) continue;
          met++;
          assert(c.alpha < 0.3 || Math.abs(u * c.dx + v * c.dz) > c.half + 0.2 || Math.abs(u * c.dz - v * c.dx) > 1.15, `${x} ${i} ${c.id}`);
        }
      }
    }
  }
  assert(met > 500, "They do meet " + met);
  assert(still / all < 0.05);
});

test("riders look at what is near and ride as if they had looked at everybody", async () => {
  const { paths } = await read("cycling.json");
  let seed = 11, riders = 0, slowed = 0;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, either = (reach) => (random() * 2 - 1) * reach;
  // Everybody, and from the last to the first, so that no order can hide a difference.
  const everybody = () => {
    const all = [];
    return { lay() { all.length = 0; }, add: (i) => { all.unshift(i); }, near: () => all };
  };
  const state = ({ t, speed, shift, lean, alpha, stuck, live }) => [t, speed, shift, lean, alpha, stuck, live];
  for (let round = 0; round < 24; round++) {
    const x = either(2500), z = either(2500), few = round % 2;
    const quick = makeCyclists(paths), whole = makeCyclists(paths), step = createCyclists(quick), slow = createCyclists(whole, everybody);
    // Cars and people on the ways themselves, for most places of a square are empty.
    const near = quick.filter((path) => path.minX < x + 260 && path.maxX > x - 260 && path.minZ < z + 260 && path.maxZ > z - 260);
    if (!near.length) continue;
    const spot = (off) => {
      const path = near[Math.floor(random() * near.length)], at = onPath(path, random() * path.length, {});
      return [at.x + either(off), at.z + either(off)];
    };
    const vehicles = Array.from({ length: few ? 12 : 500 }, (_, i) => {
      const [a, b] = i % 3 ? [either(12000), either(12000)] : spot(12);
      return { x: a, z: b, mode: ["bus", "tram", "metro", "ferry", "train"][i % 5], angle: random() * 360, speed: random() * 14 };
    });
    const cars = Array.from({ length: few ? 8 : 300 }, () => {
      const [a, b] = spot(8), turn = random() * 7;
      return { x: a, z: b, dx: Math.sin(turn), dz: Math.cos(turn), speed: random() * 12, half: 2 + 4 * random(), alpha: random() * 1.5 };
    });
    const people = Array.from({ length: few ? 6 : 400 }, () => {
      const [px, pz] = spot(2);
      return { px, pz, raise: random() < 0.1 ? 1 : 0 };
    });
    for (let i = 0; i < 90; i++) {
      const frame = { x: x + i / 3, z, radius: 250, dt: 1 / 30, now: 900 + i / 30, cars, vehicles, people, snow: false };
      const a = step(frame), b = slow(frame);
      assert.deepEqual(a.map(state), b.map(state), `${round} ${i}`);
      riders += a.length;
      slowed += a.filter((r) => r.speed < r.pace - 0.5).length;
      for (const c of cars) { c.x += c.dx * c.speed / 30; c.z += c.dz * c.speed / 30; }
    }
  }
  assert(riders > 5000 && slowed > 1000, `${riders} ${slowed}`);
});

test("a corner of a path is rounded and riders go the same way along it", () => {
  const [path] = makeCyclists([[0, 0, 200, 0, 0, 200]]);
  for (let t = 2; t < path.length - 2; t += 0.5) {
    const a = onPath(path, t, {}), b = onPath(path, t + 0.5, {});
    assert(a.dx * b.dx + a.dz * b.dz > 0.85 && (b.x - a.x) * a.dx + (b.z - a.z) * a.dz > 0);
  }
});

test("shared scooters stand in groups on the pavement", async () => {
  const { scooters } = await read("cycling.json");
  assert(scooters.length > 100);
  for (const row of scooters) {
    const group = scootersAt(row);
    assert(group.length >= 3 && group.length <= 6);
    assert.deepEqual(group, scootersAt(row));
    for (let i = 1; i < group.length; i++)
      assert(Math.hypot(group[i].x - group[i - 1].x, group[i].z - group[i - 1].z) > scooterGroup.pitch - 0.2);
  }
});

test("no shader input of the fleet hides a function of the shared light", async () => {
  const { InstancedMesh } = await import("three"), { litSource } = await import("../lit-shader.js");
  const { cycles } = await import("../cycles.js");
  const meshes = [], group = { add: (mesh) => meshes.push(mesh) };
  cycles(group);
  assert(meshes.every((mesh) => mesh instanceof InstancedMesh) && meshes.length === 3);
  for (const { material } of new Set(meshes)) for (const stage of ["vertex", "fragment"]) {
    const source = litSource(material[stage + "Shader"], stage);
    const functions = new Set([...source.matchAll(/^\s*(?:void|float|bool|vec[234])\s+(\w+)\s*\(/gm)].map((m) => m[1]));
    const inputs = [...source.matchAll(/\b(?:varying|uniform|attribute)\s+\w+\s+([^;]+);/g)]
      .flatMap((m) => m[1].split(",")).map((name) => name.trim().replace(/\[.*/, ""));
    assert(functions.size && inputs.length);
    assert.deepEqual(inputs.filter((name) => functions.has(name)), []);
  }
});

test("scooters stand clear of benches, planters and bicycle racks", async () => {
  const { footprints, unpackKit } = await import("../domain/street-kit.js"), { localTile, tileSize } = await import("../domain/grid.js");
  const bytes = await readFile(new URL("../public/street-kit.bin", import.meta.url));
  const cells = new Map(), key = (x, z) => Math.floor(x / 20) + "," + Math.floor(z / 20);
  for (const [name, rows] of unpackKit(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)).pieces) {
    const [i, j] = localTile(name);
    for (const { x, z, yaw, kind } of rows) {
      const [halfLength, halfDepth] = footprints[kind];
      const piece = { x: i * tileSize + x, z: j * tileSize + z, c: Math.cos(yaw), s: Math.sin(yaw), boxes: [{ halfLength, halfDepth }] };
      const k = key(piece.x, piece.z);
      if (cells.has(k)) cells.get(k).push(piece);
      else cells.set(k, [piece]);
    }
  }
  let checked = 0;
  for (const row of (await read("cycling.json")).scooters)
    for (const { x, z, dx, dz } of scootersAt(row)) {
      const body = { x, z, c: dx, s: dz, boxes: [{ halfLength: scooterGroup.halfLength, halfDepth: 0.22 }] };
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++)
        for (const piece of cells.get(key(x + a * 20, z + b * 20)) ?? []) {
          checked++;
          assert(between(body, piece) > 0, `${x} ${z}`);
        }
    }
  assert(checked > 500);
});

test("preparing bicycle paths never starts riders or reuses stale traffic", () => {
  // At x=0 the second path is just outside the active path list. A small
  // shift before entry must not inherit the usual 30 m reuse threshold.
  const paths = [straight, [2450, 0, 1500, 0], [10000, 0, 1500, 0]];
  const car = { x: 65, z: 0, dx: 1, dz: 0, speed: 0, half: 3, alpha: 1 };
  const prepare = { ...world, x: 0, preparing: true, people: [{ px: 6, pz: 0 }], cars: [car] };
  for (const [slices, start] of [[1, 1000], [2, 0], [3, 10]]) {
    const pathsA = makeCyclists(paths), pathsB = makeCyclists(paths);
    const staged = createCyclists(pathsA), direct = createCyclists(pathsB);
    for (let i = 0; i < slices; i++) assert.equal(staged(prepare), undefined);
    assert.deepEqual(pathsA, pathsB);
    for (const [i, x] of [start, start + 25, 1000, 60, 300, 10].entries()) {
      const frame = { ...world, x, now: 10 + i, snow: i === 3, cars: i ? [car] : [] };
      assert.deepEqual(staged(frame), direct(frame));
      assert.deepEqual(pathsA, pathsB);
      assert.equal(staged(prepare), undefined);
      assert.deepEqual(pathsA, pathsB);
    }
    assert(pathsA[2].riders.every(r => !r.live));
  }
});
