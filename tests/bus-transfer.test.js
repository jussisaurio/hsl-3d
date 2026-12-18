import { test } from "node:test";
import assert from "node:assert/strict";
import { pedestrian } from "../pedestrian-state.js";
import {
  stableOpening,
  candidate,
  advance,
  transfers,
} from "../bus-transfer.js";
const door = 12.34 / 9;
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
    pose: v,
    cursor: 0,
    points: [10, 11, 12, 13].map((time) => ({ ...v, time })),
  };
  const world = {
    time: 10,
    clock: 1,
    live: true,
    open: [v],
    vehicles: [v],
    history: () => stream,
    stops: [[3, -2, -Math.PI / 2, 0, "H1234", "Test", "67 69"]],
    cars: [],
    obstacles: () => [],
    roof: () => -Infinity,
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
    { angle: 3 },
    { time: 14 },
    { time: NaN },
    { angle: NaN },
    { z: undefined },
    { x: 0.2 },
    { line: "68" },
  ]) {
    const rows = structuredClone(stream.points);
    Object.assign(rows[1], patch);
    assert.ok(!stableOpening(v, { ...stream, points: rows }, 10));
  }
});
test("a full street batch keeps nearby riders and drops them when the line changes", () => {
  const { world, p, v } = fixture();
  const update = transfers();
  const eye = {x: 0, z: 0};
  world.capacity = 2;
  const near = { distance: 0.1, px: 0, pz: 0 };
  const far = { distance: 100, px: 10, pz: 0 };
  let list = [p, far];
  update(list, eye, world);
  const rider = list[0];
  assert.notEqual(rider, p);
  world.time += 2;
  list = [near, far];
  update(list, eye, world);
  assert.deepEqual(list, [near, rider]);
  v.line = "68";
  list = [near];
  update(list, eye, world);
  assert.deepEqual(list, [near]);
});
test("reject unsafe approaches, obstacles, opposite platforms and cars entering corridor", () => {
  const { v, world, p } = fixture();
  assert.ok(candidate(v, [p], world));
  for (const patch of [
    { stops: [] },
    { stops: [[3, 0, Math.PI / 2, 0, "H", "", "67"]] },
    { stops: [[3, 0, -Math.PI / 2, 0, "H", "", "167"]] },
    { stops: [[2, door, -Math.PI / 2, 0, "H", "", "67"]] },
    { stops: [[3, -2, -Math.PI / 2, 2, "H", "", "67", 2.4, door]] },
    { cars: undefined },
    { roof: (x) => (x > 1 && x < 2 ? 5 : -Infinity) },
    { obstacles: () => [-0.5, 0, 0.1] },
    { cars: [{ x: 3, z: -2, dx: 0, dz: 1, half: 2.5, speed: 0 }] },
    { cars: [{ x: 2, z: -12, dx: 0, dz: 1, half: 2, speed: 9 }] },
    { vehicles: [v, { ...v, x: 3 }] },
  ])
    assert.equal(
      candidate(v, [p], { ...world, ...patch }),
      undefined,
      JSON.stringify(patch),
    );
  for (const patch of [
    { px: 4 },
    { px: -2.3 },
    { dx: 1, dz: 0 },
    { locked: true },
    { route: {} },
    { dt: 0 },
    { size: 1.04 },
  ]) {
    assert.equal(candidate(v, [{ ...p, ...patch }], world), undefined);
  }
});
test("continuous pose, sill and travel in both bays without spawning extra people", () => {
  for (const bay of [door, -4 * door]) {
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
    const list = update.used.has(p) ? [] : [p];
    world.time = 10 + i / 60;
    update(list, eye, world);
    assert.equal(list.length, 1);
    assert.notEqual(list[0], p);
  }
  world.live = false;
  const list = [p];
  update(list, eye, world);
  assert.deepEqual(list, [p]);
});
