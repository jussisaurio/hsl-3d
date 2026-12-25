// One of the quick checks: npm run test:contracts
import { createFootTraffic } from "../simulation/foot-traffic.js";
import { appendFootway } from "../domain/footway.js";
import { tileKey } from "../domain/grid.js";
import { decodeStops } from "../street-stop-codec.js";
import { createStreetPlatform } from "../application/street-platform.js";
import { coachDesigns } from "../domain/coach-designs.js";
import { createCrowdDrawList } from "../crowd-draw.js";
import { publishFootprints } from "../domain/footprints.js";
import { createDoorMotion } from "../simulation/bus-door-motion.js";
import { coaches, compileCoach } from "../domain/coach.js";
import { locate, steer } from "../simulation/walk-cycle.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { pedestrian } from "../simulation/pedestrian-state.js";
import {
  stableOpening,
  candidate,
  advance,
  transfers,
} from "../simulation/bus-transfer.js";
const door = coaches.bus.doors.at(-1);
// Something slim in the way, where p stands or beside it.
const post = (x, z) => publishFootprints("post", () => [{ x, z, c: 1, s: 0, boxes: [{ x: 0, z: 0, halfLength: 0.1, halfDepth: 0.1 }] }]);

const select = createCrowdDrawList();
function frame(update, actors, eye, world) {
  update.begin(world);
  update.step(actors, world, () => world.sidewalks);
  return select(actors, world.capacity ?? Infinity, world.filter, eye).map(row => row.actor);
}
function fixture() {
  const v = {
    mode: "bus",
    id: "a",
    x: 0,
    z: 0,
    angle: 0,
    doors: 1,
    line: "67",
    speed: 0,
    time: 10,
  };
  const stream = {
    id: v.id, mode: v.mode, pose: v,
    cursor: 0,
    points: [10, 11, 12, 13].map((time) => ({ ...v, time })),
  };
  const world = {
    time: 10,
    clock: 1,
    online: true,
    open: [v],
    vehicles: [v],
    history: () => stream,
    stops: decodeStops([[3, -2, -Math.PI / 2, 0, "H1234", "Test", "67 69"]]),
    cars: [],
    closed: () => false,
    height: () => 0,
  };
  const p = pedestrian({
    x: 2.55,
    z: 0,
    length: 8,
    dx: 0,
    dz: 1,
    px: 2.55,
    pz: door - 0.54,
    phase: 0.5,
    size: 0.94,
  });
  p.vz = 1;
  p.dt = 0.016;
  p.time = 1;
  p.walk = 1;
  return { v, stream, world, p };
}
test("a real stationary open-door interval must cover the whole transfer", () => {
  const { v, stream } = fixture();
  assert.ok(stableOpening(v, stream, 10.1));
  assert.ok(!stableOpening(v, stream, 11.8));
  for (const patch of [
    { speed: 0.4 },
    { speed: null },
    { doors: 0 },
    { doors: null },
    { angle: 15 },
    { time: 14 },
    { time: NaN },
    { angle: NaN },
    { z: undefined },
    { x: 4 },
    { line: "68" },
  ]) {
    const rows = structuredClone(stream.points);
    Object.assign(rows[1], patch);
    assert.ok(!stableOpening(v, { ...stream, points: rows }, 10));
  }
  // Fixes wander while it stands, and the drawn bus stands at the kerb.
  const rows = structuredClone(stream.points);
  rows.forEach((p, i) => { p.x += i % 2 ? 0.5 : -0.5; });
  v.x += 1.8;
  v.pace = 0;
  assert.ok(stableOpening(v, { ...stream, points: rows }, 10));
  v.pace = 0.3;
  assert.ok(!stableOpening(v, { ...stream, points: rows }, 10));
});
test("a full street batch keeps nearby riders and drops them when the line changes", () => {
  const { world, p, v } = fixture();
  const update = transfers();
  const eye = { x: 0, z: 0 };
  world.capacity = 2;
  const near = { distance: 0.1, px: 0, pz: 0 };
  const far = { distance: 100, px: 10, pz: 0 };
  let list = [p, far];
  list = frame(update, list, eye, world);
  const rider = list[0];
  assert.notEqual(rider, p);
  world.time += 2;
  list = [near, far];
  list = frame(update, list, eye, world);
  assert.deepEqual(list, [near, rider]);
  v.line = "68";
  list = [near];
  list = frame(update, list, eye, world);
  assert.deepEqual(list, [near]);
});
test("reject unsafe approaches, obstacles, opposite platforms and cars entering corridor", () => {
  const { v, world, p } = fixture();
  assert.ok(candidate(v, [p], world));
  for (const patch of [
    { stops: [] },
    { stops: decodeStops([[3, 0, Math.PI / 2, 0, "H", "Test", "67"]]) },
    { stops: decodeStops([[3, 0, -Math.PI / 2, 0, "H", "Test", "167"]]) },
    { stops: decodeStops([[2, door, -Math.PI / 2, 0, "H", "Test", "67"]]) },
    { stops: decodeStops([[3, -2, -Math.PI / 2, 2, "H", "Test", "67", 2.4, door]]) },
    { cars: undefined },
    { closed: (x) => x > 1 && x < 2 },
    { cars: [{ x: 3, z: -2, dx: 0, dz: 1, half: 2.5, speed: 0 }] },
    { cars: [{ x: 2, z: -12, dx: 0, dz: 1, half: 2, speed: 9 }] },
    { vehicles: [v, { ...v, x: 3 }] },
  ])
    assert.equal(
      candidate(v, [p], { ...world, ...patch }),
      undefined,
      JSON.stringify(patch),
    );
  post(p.px - 0.5, p.pz);
  assert.equal(candidate(v, [p], world), undefined);
  publishFootprints("post");
  assert.ok(candidate(v, [p], world));
  for (const patch of [
    { px: 4 },
    { px: -2.3 },
    { dx: 1, dz: 0 },
    { locked: true },
    { route: {} },
    { dt: 0 },
    { size: 1.1 },
  ]) {
    assert.equal(candidate(v, [{ ...p, ...patch }], world), undefined);
  }
  // The tallest at a stop get in, with a woollen hat of three centimetres.
  const { floor, lintel } = coaches.bus.entrance;
  assert(1.042 * (1.802 + 0.03) < lintel - floor);
  assert.ok(candidate(v, [{ ...p, size: 1.042 }], world));
});
test("continuous pose, sill and travel in both bays without spawning extra people", () => {
  for (const bay of coaches.bus.doors) {
    const { v, world, p } = fixture();
    p.pz = bay - 0.34;
    const r = candidate(v, [p], world);
    const q = advance(r, world);
    assert.equal(q.px, p.px);
    assert.equal(q.pz, p.pz);
    assert.equal(q.phase, p.phase);
    for (let i = 1; i <= 100; i++) {
      const { px, pz, y } = q;
      world.time = 10 + i / 60;
      advance(r, world);
      assert.ok(Math.hypot(q.px - px, q.pz - pz, q.y - y) < 0.085);
      if (q.px < 1.6) {
        assert.ok(Math.abs(q.pz - bay) < 0.005);
        assert.ok(q.y > 0.64);
      }
    }
    assert.equal(q.walk, 0);
    v.angle = 90;
    v.x = 5;
    v.z = 7;
    advance(r, world);
    assert.ok(Math.abs(q.px - (5 - bay)) < 1e-6);
    assert.ok(Math.abs(q.pz - 7.68) < 1e-6);
  }
  const { world, p } = fixture();
  const update = transfers();
  const eye = { x: 0, z: 0 };
  for (let i = 0; i < 200; i++) {
    let list = update.used.has(p) ? [] : [p];
    world.time = 10 + i / 60;
    list = frame(update, list, eye, world);
    assert.equal(list.length, 1);
    assert.notEqual(list[0], p);
  }
  world.online = false;
  let list = [p];
  list = frame(update, list, eye, world);
  assert.deepEqual(list, [p]);
});

function nextStop() {
  const { world, v, stream, p } = fixture(),
    update = transfers();
  const eye = { x: 0, z: 0 };
  let list = [p];
  list = frame(update, list, eye, world);
  const body = list[0];
  world.time = 12;
  frame(update, [], eye, world);
  v.x = eye.x = 60;
  v.time = world.time = 80;
  stream.points = [80, 81, 82, 83].map((time) => ({ ...v, time }));
  world.stops = decodeStops([[63, -2, -Math.PI / 2, 0, "H1235", "Next", "67"]]);
  const lane = {
    x: 62.5,
    z: -5,
    dx: 0,
    dz: 1,
    length: 18,
    raise: 0,
    corridor: { retired: false },
  };
  world.sidewalks = [lane];
  const walker = pedestrian({
    ...lane,
    px: 62.5,
    pz: 9,
    speed: 1.2,
  });
  return { world, stream, eye, lane, walker, body, update, v };
}
test("a rider gets off at a later opening and walks on the new street's own clock", () => {
  const { world, eye, walker, body, update } = nextStop();
  let before;
  for (let i = 0; i <= 99; i++) {
    world.time = 80 + i / 60;
    world.clock = 21546 + i / 60;
    let list = [walker];
    list = frame(update, list, eye, world);
    assert.equal(list.length, 2);
    assert.equal(list[0], body);
    if (before)
      assert.ok(
        Math.hypot(
          body.px - before.px,
          body.pz - before.pz,
          body.y - before.y,
        ) < 0.076,
      );
    if (body.px < 61.6) assert.ok(body.y > 0.64);
    before = { ...body };
  }
  assert.deepEqual(update.released, [body]);
  assert.equal(body.locked, false);
  assert.equal(body.vehicleId, undefined);
  assert.equal(body.vehicleMode, undefined);
  assert.equal(body.ground, 1);
  assert.equal(body.px, 62.5);
  assert.ok(Math.abs(body.pz - door) < 1e-8);
  assert.equal(body.y, 0);
  for (let i = 1; i <= 60; i++) {
    locate(body, world.clock + i / 60);
    steer([body]);
    assert.ok(Math.abs(body.pz - door - (1.16 * i) / 60) < 1e-8);
  }
  const after = [walker, body];
  frame(update, after, eye, world);
  assert.equal(after.length, 2);
  world.online = false;
  frame(update, [], eye, world);
  assert.equal(update.released.length, 0);
});
test("no alighting at the same stop, through a closing door, into cars or without a clear walking route", () => {
  for (const block of [
    ({ world }) => (world.stops[0].code = "H1234"),
    ({ stream }) => (stream.points[2].doors = 0),
    ({ lane }) => (lane.x = 65),
    ({ walker }) => {
      walker.pz = door + 1.6;
      walker.vz = -1.2;
    },
    ({ lane }) => (lane.length = 4),
    ({ lane }) => (lane.raise = 1),
    ({ lane }) => (lane.corridor.retired = true),
    ({ world }) => (world.sidewalks = []),
    ({ world }) => (world.cars = [{ x: 62.4, z: -10, dx: 0, dz: 1, speed: 6 }]),
    () => post(62.5, door),
    ({ world }) => (world.stops[0].mode = "tram"),
    ({ world }) => (world.closed = () => true),
  ]) {
    const fixture = nextStop();
    block(fixture);
    const { world, eye, walker, body, update } = fixture;
    frame(update, [walker], eye, world);
    world.time += 2;
    frame(update, [walker], eye, world);
    assert.equal(body.px, 60.68, String(block));
    assert.equal(update.released.length, 0);
    publishFootprints("post");
  }
});
test("an interrupted display cannot drag a landed rider off the kerb", () => {
  const { world, v, eye, walker, body, update } = nextStop();
  frame(update, [walker], eye, world);
  v.x += 12;
  world.time += 3;
  frame(update, [walker], eye, world);
  assert.equal(body.px, 62.5);
  assert.ok(Math.abs(body.pz - door) < 1e-8);
  assert.equal(update.released[0], body);
});

test("boarding follows a relocated door in the coach layout", () => {
  const {p,v,world}=fixture();
  const busLayout=compileCoach({...coachDesigns.bus,sections:[{doors:[0,6],axleInset:2.54}]});
  world.busLayout=busLayout;
  assert.equal(candidate(v,[p],world),undefined);
  p.pz=busLayout.doors.at(-1)-.4;
  assert.equal(candidate(v,[p],world)?.bay,busLayout.doors.at(-1));
});

test("door simulation advances before rendering and returns only fully open buses", () => {
  const { v } = fixture();
  const tram = { ...v, mode: "tram" };
  const doors = createDoorMotion();
  v.doors = 0;
  assert.deepEqual(doors.sample([v, tram], 0), []);
  assert.equal(doors.value(tram), 1);
  v.doors = 1;
  for (const t of [0.3, 0.6, 0.9]) {
    assert.deepEqual(doors.sample([v], t), []);
    assert(doors.value(v) > 0 && doors.value(v) < 1);
  }
  assert.deepEqual(doors.sample([v], 1.2), [v]);
  v.doors = 0;
  assert.deepEqual(doors.sample([v], 1.3), []);
});

test("filter, camera, missing local sample and a zero draw budget preserve a single rider", () => {
  const { world, v, p, stream } = fixture();
  const update = transfers();
  const eye = { x: 0, z: 0 };
  const actors = [p];
  world.filter = "tram";
  assert.deepEqual(frame(update, actors, eye, world), []);
  const [rider] = actors;
  assert.notEqual(rider, p);
  assert.equal(rider.vehicleMode, "bus");
  assert.equal(rider.vehicleId, v.id);
  assert.equal(select(actors, 1, "tram", eye, v)[0].actor, rider);
  assert.equal(select(actors, 1, "tram", eye, {...v,id:"other"}).length, 0);
  world.filter = "";
  world.capacity = 0;
  world.time += 0.8;
  const mid = [];
  assert.deepEqual(frame(update, mid, eye, world), []);
  assert.equal(mid[0], rider);
  assert(rider.px < p.px);
  world.open = [];
  world.vehicles = [];
  world.time = 35;
  stream.points.push({ ...v, time: 35 });
  assert.deepEqual(frame(update, [], eye, world), []);
  assert(update.used.has(p));
  world.capacity = 1;
  v.time = 35;
  world.vehicles.push(v);
  assert.equal(frame(update, [], { x: 500, z: 0 }, world)[0], rider);
  assert.equal(frame(update, [], eye, world)[0], rider);
  v.to = "Another service";
  assert.deepEqual(frame(update, [], eye, world), []);
  assert(!update.used.has(p));
});

test("leaving live mode resets claimed walkers before the next crowd collection", () => {
  const { world, p } = fixture();
  const update = transfers();
  frame(update, [p], { x: 0, z: 0 }, world);
  assert(update.used.has(p));
  world.online = false;
  update.begin(world);
  assert(!update.used.has(p));
});

test("a landed passenger belongs to the destination sidewalk until it unloads", () => {
  const { world, eye, walker, lane, body, update } = nextStop();
  frame(update, [walker], eye, world);
  world.time += 2;
  frame(update, [walker], eye, world);
  assert.deepEqual(update.released, [body]);
  assert.equal(body.vehicleMode, undefined);
  lane.corridor.retired = true;
  update.begin(world);
  assert.deepEqual(update.released, []);
});

test("street transfer loading retries without changing door state or reviving an old feed", async () => {
  const { world, v } = fixture();
  const live = { online: true, time: world.time, actors: [v] };
  const replay = { ...live, online: false };
  let requests = 0;
  const platform = createStreetPlatform(world, async () => {
    if (++requests === 1) throw Error("offline");
    return { transfers };
  });
  const flush = () => new Promise(setImmediate);
  platform.sample(replay, 0, 10, world.stops);
  platform.sample(live, 1, 2000, world.stops);
  assert.equal(requests, 0);
  platform.sample(live, 2, 10, world.stops);
  platform.sample(live, 3, 10, world.stops);
  await flush();
  platform.sample(live, 4, 10, world.stops);
  assert.equal(requests, 1);
  assert.equal(platform.doors.value(v), 1);
  platform.sample(live, 70, 10, world.stops);
  await flush();
  assert.equal(requests, 2);
  platform.sample(replay, 71, Infinity, []);
  assert.equal(platform.online, false);
  assert.deepEqual(platform.open, []);
  assert.equal(platform.doors.value(v), 0);
  assert.equal(platform.transfers.released.length, 0);
});

test("street traffic sees a grounded walker without changing the audiovisual crowd", () => {
  let peopleSeen;
  const platform = createStreetPlatform({
    height: () => 10,
    sampleCars(_street, _platform, people) {
      peopleSeen = people;
      return [];
    },
  });
  const crowd = Object.freeze([{ px: 1, pz: 2 }]);
  function step(clock, x, y = 11.7, range = 50) {
    platform.sample({ actors: [], online: false }, clock, range, []);
    if (Number.isFinite(range)) {
      platform.resolve({ actors: crowd, range, radius: 100 }, x == null ? null : { x, y, z: 3 }, 0);
      return peopleSeen;
    }
  }
  const people = step(1, 0);
  assert.equal(people.length, 2);
  assert.equal(people[0], crowd[0]);
  const walker = people.find(p => p.player);
  assert.equal(walker.vx, 0);
  assert.equal(step(1.125, 0.5), people);
  assert.equal(walker.vx, 4);
  step(1.25, 30);
  assert.equal(walker.vx, 0, "jump");
  assert.equal(step(1.3, 30, 16), crowd, "elevated walkway");
  step(1.375, 30.5);
  assert.equal(walker.vx, 0, "back on street");
  assert.equal(step(1.4, null), crowd, "left Walk");
  platform.cars = [{}];
  step(1.5, 31, 11.7, Infinity);
  assert.equal(platform.cars, undefined);
  step(1.55, 31);
  assert.equal(walker.vx, 0);
});

test("door motion cannot cross a missing sample or a reassigned service", () => {
  const { v } = fixture();
  const doors = createDoorMotion();
  assert.deepEqual(doors.sample([v], 0), [v]);
  doors.sample([], 0.1);
  assert.equal(doors.value(v), 0);
  v.doors = 0;
  doors.sample([v], 0.2);
  assert.equal(doors.value(v), 0);
  v.doors = 1;
  doors.sample([v], 0.3);
  assert(doors.value(v) > 0);
  v.to = "Another trip";
  v.doors = 0;
  doors.sample([v], 0.4);
  assert.equal(doors.value(v), 0);
});

test("street motion advances with no draws and rebases across gaps, feed changes and reused vehicle IDs", () => {
  const platform = createStreetPlatform({});
  const hidden = createStreetPlatform({});
  const v = {
    id: "6-1101",
    mode: "bus",
    line: "67",
    to: "A",
    angle: 0,
    x: 0,
    z: 0,
    time: 0,
  };
  const feed = { actors: [v], online: true };
  for (let i = 0; i < 15; i++) {
    v.z -= 0.15;
    v.angle += 0.8;
    v.time = i * 0.05;
    for (const p of [platform, hidden]) p.sample(feed, v.time, 100, []);
    const shown = platform.wheels.value(v);
    const before = shown.angle;
    assert.equal(platform.wheels.value(v).angle, before);
  }
  const moving = platform.wheels.value(v);
  assert.equal(moving.number, "1101");
  assert(Math.abs(moving.steer) > 0.01);
  assert(Math.abs(moving.angle) > 1);
  assert.deepEqual(hidden.wheels.value(v), moving);
  const previous = moving.angle;
  platform.sample({ ...feed, actors: [] }, 0.75, 100, []);
  v.z -= 0.5;
  platform.sample(feed, 0.8, 100, []);
  assert.equal(moving.angle, previous);
  assert.equal(moving.steer, 0);
  v.z -= 0.5;
  feed.online = false;
  platform.sample(feed, 0.85, 100, []);
  assert.equal(moving.angle, previous);
  v.time -= 30;
  v.z -= 0.5;
  platform.sample(feed, 0.9, 100, []);
  assert.equal(moving.angle, previous);
  v.to = "B";
  platform.sample(feed, 0.95, 100, []);
  const fresh = platform.wheels.value(v);
  assert.equal(fresh.angle, 0);
  assert.equal(fresh.seed, moving.seed);
  assert.equal(fresh.steer, 0);
  v.mode = "tram";
  platform.sample(feed, 1, 100, []);
  v.angle += 3;
  v.z -= 0.25;
  platform.sample(feed, 1.05, 100, []);
  assert.equal(platform.wheels.value(v).steer, 0);
});

test("passengers never cross an open doorway using another service's buffered reports", () => {
  for (const patch of [{ to: "Depot" }, { routeId: "night" }, { time: 10 }]) {
    const { v, stream, p, world } = fixture();
    v.routeId = "day";
    for (const point of stream.points) point.routeId = "day";
    Object.assign(stream.points[1], patch);
    const update = transfers();
    frame(update, [p], { x: 0, z: 0 }, world);
    assert(!update.used.has(p), JSON.stringify(patch));
  }
});

test("future or mismatched reports cannot start a crossing", () => {
  const { v, stream } = fixture();
  assert.equal(stableOpening(v, stream, 9.9), false);
  assert.equal(stableOpening(v, { ...stream, cursor: 1 }, 11), false);
  assert.equal(stableOpening(v, { ...stream, id: "another" }, 10), false);
});

test("door animation rebases across replay seeks and changes of feed", () => {
  const { v } = fixture();
  const platform = createStreetPlatform({});
  const feed = { actors: [v], online: true, time: v.time };
  platform.sample(feed, 0, 10, []);
  assert.equal(platform.doors.value(v), 1);
  v.doors = 0;
  platform.sample({ ...feed, online: false }, 0.1, 10, []);
  assert.equal(platform.doors.value(v), 0);
  v.time = 1;
  v.doors = 1;
  platform.sample({ ...feed, online: false, time: 1 }, 0.2, 10, []);
  assert.equal(platform.doors.value(v), 1);
  v.to = "Reassigned";
  assert.equal(platform.doors.value(v), 0);
});

test("boarding lands on the actual rotated floor of a wider coach", async () => {
  const { Euler, Vector3 } = await import("three");
  const { coachGrade } = await import("../domain/coach-grade.js");
  const { bodyLift } = await import("../domain/vehicle-datum.js");
  const { v, p, world } = fixture();
  const width = 2.85;
  const floor = 0.695;
  world.busLayout = compileCoach({ ...coachDesigns.bus, width, floor });
  world.height = (x, z) => 0.12 * x - 0.09 * z;
  const r = candidate(v, [p], world);
  assert.ok(r);
  world.time += 2;
  for (const heading of [0, 37, 135]) {
    v.angle = heading;
    const yaw = (-heading * Math.PI) / 180;
    const { level, slope, bank } = coachGrade(
      v,
      yaw,
      world.busLayout.length,
      world.height,
      0,
    );
    const foot = new Vector3(width / 2 - 0.595, floor, r.bay).applyEuler(
      new Euler(slope, yaw, bank, "YXZ"),
    );
    const q = advance(r, world);
    assert.ok(
      Math.hypot(
        q.px - foot.x,
        q.pz - foot.z,
        q.y - level - bodyLift - foot.y,
      ) < 1e-6,
    );
  }
});

test("a wider flank excludes a walker too close to the moving leaves", () => {
  const { v, p, world } = fixture();
  p.px = 2.1;
  p.pz = door;
  assert.ok(candidate(v, [p], world));
  world.busLayout = compileCoach({ ...coachDesigns.bus, width: 2.85 });
  assert.equal(candidate(v, [p], world), undefined);
});

test("retiring the landing during an exit keeps the passenger aboard until a new path is available", () => {
  const { world, eye, update, body, lane } = nextStop();
  frame(update, [], eye, world);
  world.time = 80.4;
  frame(update, [], eye, world);
  assert.ok(body.px > 60.68);
  lane.corridor.retired = true;
  world.time = 80.7;
  frame(update, [], eye, world);
  assert.equal(body.px, 60.68);
  assert.equal(body.vehicleId, "a");
  const corridor = { retired: false };
  world.sidewalks = [{ ...lane, corridor }];
  world.time = 81;
  frame(update, [], eye, world);
  world.time = 83;
  frame(update, [], eye, world);
  assert.equal(body.vehicleId, undefined);
  assert.equal(body.corridor, corridor);
  assert.deepEqual(update.released, [body]);
});

test("an empty mapped sidewalk supports alighting without a passing pedestrian", () => {
  const { world, update, body } = nextStop();
  let cars = [];
  const platform = createStreetPlatform({ ...world, sampleCars: () => cars });
  platform.transfers = update;
  const traffic = createFootTraffic();
  const tile = { x: 0, y: 0, key: tileKey(0, 0) };
  const paths = [];
  appendFootway(paths, 62.5, 0, 62.5, 18, 0, 0);
  const group = traffic.walkers(tile, new Float32Array(paths));
  traffic.sample(60, 0, 100, 80, true, 1);
  assert.equal(group.people.filter((p) => !p.market).length, 0);
  function sample(time) {
    platform.sample({ time, online: true, actors: world.vehicles }, time, 30, world.stops);
    const actors = traffic.sample(60, 0, 100, time, true, 1, platform);
    const crowd = { x: 60, z: 0, range: 30, radius: 100, actors, nearbySidewalks: traffic.nearbySidewalks };
    assert.equal(platform.resolve(crowd, null, 0), cars);
    return actors;
  }
  // The old view was clear. Traffic in the new view must block the first
  // attempt, then a clear reading must allow an immediate retry.
  platform.cars = [];
  cars = [{ x: 62.4, z: -10, dx: 0, dz: 1, speed: 6 }];
  assert.deepEqual(sample(80), [body]);
  sample(80.4);
  assert.equal(body.px, 60.68);
  cars = [];
  sample(80.7);
  assert.deepEqual(sample(82.4), [body]);
  assert.equal(body.vehicleId, undefined);
  assert.equal(body.corridor, group.corridor);
  assert.deepEqual(update.released, [body]);
  assert.equal(sample(82.5).length, 1);
  traffic.walkers(tile);
  assert.equal(sample(82.6).length, 0);
});
