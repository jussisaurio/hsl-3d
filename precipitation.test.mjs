// One of the quick checks: npm run test:contracts
import { streetStop } from "./domain/street-stop.js";
import test from "node:test";
import assert from "node:assert/strict";
import { atEye, conditions, density, precipitation } from "./precipitation.mjs";
const T = await import(process.env.THREE_PATH || "three");
const now = 1e9;
const station = { time: now, t2m: -5, ws_10min: 5, wd_10min: 90 };
const [lat, lon] = [60.17523, 24.94459];
const eye = {
  x: ((lon / 360) * 16384 + 8192 - 9327) * 1216,
  z:
    (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
      4742) *
    1216,
};
const grid = { time: now, values: new Uint16Array(128 * 128) };
grid.values[
  Math.floor(((60.7 - lat) * 128) / 0.9) * 128 +
    Math.floor(((lon - 24) * 128) / 1.8)
] = 150;
const snow = atEye(grid, station, eye, now);
test("map projection, wind from east, cold snow proxy and explicit preview", () => {
  assert.equal(snow.snow, 1);
  assert.equal(snow.rate, 1.5);
  assert.equal(snow.windX, -5);
  assert(Math.abs(snow.windZ) < 1e-10);
  assert.equal(atEye(grid, station, { ...eye, x: eye.x + 3000 }, now), null);
  assert.equal(atEye(grid, station, eye, now + 1200001), null);
  assert.equal(atEye(null, station, eye, now), null);
  const preview = atEye(null, null, eye, now, {
    rate: 3,
    t2m: 0.5,
    wd_10min: 0,
    ws_10min: 6,
  });
  assert.equal(preview.snow, 0.5);
  assert.equal(preview.source, "Preview");
  assert.equal(preview.windZ, 6);
  const stale = conditions(
    grid,
    { ...station, time: now - 1800001 },
    lat,
    lon,
    now,
  );
  assert.equal(stale.windZ, 0);
  assert.equal(stale.snow, 0);
  assert.equal(stale.hasStation, false);
});
test("camera-independent drift, bounded density, phase reset, occlusion and disposal", () => {
  const scene = new T.Scene();
  const layer = precipitation();
  scene.add(layer.mesh);
  const { material: m, geometry: g } = layer.mesh;
  assert(m.depthTest && !m.depthWrite && m.transparent && m.forceSinglePass);
  assert.equal(layer.mesh.visible, false);
  const step = (ms, o = {}, alt = 1.6) =>
    layer.update(ms, snow, 1200, 900, alt, o);
  assert(step(43000));
  const len = g.instanceCount;
  assert(len > 0 && len < 60000);
  assert.equal(g.getAttribute("seed").count, 60000);
  assert(step(44000));
  assert.equal(m.uniforms.cycle.value, 0);
  assert.equal(m.uniforms.drift.value.x, -5);
  assert(
    step(45000, { cabin: { mode: "bus", x: 1, z: 2, angle: 90 } }),
  );
  assert.equal(m.uniforms.cabinBox.value.x, 1);
  assert.equal(m.uniforms.cabinBox.value.z, 6.65);
  assert.equal(m.uniforms.cabinBox.value.w, 1.525);
  assert.equal(m.uniforms.forwardDir.value.x, 1);
  assert.equal(m.uniforms.drift.value.x, -10);
  assert(!step(46000, { cabin: true }));
  assert(!step(47000, { indoor: true }));
  assert(!step(48000, {}, 200));
  assert(!layer.update(48500, null, 1200, 900, 1.6));
  assert.equal(layer.mesh.visible, false);
  assert(step(49000));
  assert.equal(m.uniforms.cabinBox.value.z, 0);
  layer.dispose();
  layer.dispose();
  assert.equal(scene.children.length, 0);
  assert(!step(50000));
});
test("compact geometry capped and reused", () => {
  const layer = precipitation({ compact: true });
  const seed = layer.mesh.geometry.getAttribute("seed");
  for (let i = 0; i < 100; i++) {
    layer.update(i * 100, { ...snow, rate: 200 }, 390, 844, 2);
    assert.equal(layer.mesh.geometry.instanceCount, 9000);
    assert.equal(layer.mesh.geometry.getAttribute("seed"), seed);
  }
  assert.equal(density(-2), 0);
  assert.equal(density(NaN), 0);
  assert(density(0.01) < density(0.5));
  layer.dispose();
});

test("Rear tyre spray respects motion, terrain, occlusion, distance and fixed capacity", async () => {
  const { tyreSpray } = await import("./tyre-spray.mjs");
  const { carDesigns, carKind, wheelTrack } = await import("./domain/road-car.js");
  const design = carDesigns[carKind(0.5)];
  const eye = { x: 0, y: 2, z: 0 },
    view = { intersectsSphere: (s) => s.center.z > -10 };
  const wet = { windX: 3, windZ: -1 };
  const bus = { mode: "bus", x: 0, z: 0, angle: 0, speed: 13 };
  const car = {
    x: 0,
    z: 0,
    dx: 1,
    dz: 0,
    speed: 9,
    alpha: 0.5,
    shape: 0.5,
    paint: 0.3,
  };
  for (const compact of [false, true]) {
    const spray = tyreSpray(
      compact,
      (x, z) => z,
      (x) => (x > 16 ? 99 : -Infinity),
    );
    const run = (cars, buses, water = 0.8) =>
      spray.update(60001, wet, water, true, eye, { view, cars, actors: buses });
    const { geometry } = spray.mesh;
    const { patchSpeed: p, direction: d } = geometry.attributes;
    run([car], [bus]);
    assert.equal(geometry.instanceCount, 4);
    assert.equal(p.getX(0), -p.getX(1));
    assert.ok(Math.abs(Math.abs(p.getX(0)) - 1.176) < 1e-5);
    assert.ok(Math.abs(Math.abs(p.getZ(2)) - wheelTrack(design)) < 1e-5);
    assert.ok(Math.abs(p.getZ(0) - 3.86) < 1e-5);
    assert.ok(Math.abs(p.getY(0) - 3.925) < 1e-5);
    assert.equal(d.getY(0), -1);
    assert.ok(Math.abs(p.getX(2) - design.rear) < 1e-5);
    assert.equal(d.getX(2), 1);
    assert.ok(d.getW(2) < d.getW(0));
    run(
      [
        { ...car, alpha: 0 },
        { ...car, speed: 1 },
        { ...car, x: 20 },
        { ...car, z: -17 },
      ],
      [
        { ...bus, mode: "tram" },
        { ...bus, x: 120 },
        { ...bus, speed: null },
        { ...bus, speed: 0 },
      ],
    );
    assert.equal(spray.mesh.visible, false);
    run([car], [bus], 0);
    assert.equal(geometry.instanceCount, 0);
    run(Array(100).fill(car), []);
    assert.equal(geometry.instanceCount, compact ? 24 : 48);
    assert.equal(p, geometry.attributes.patchSpeed);
    spray.dispose();
  }
});

test("Rain and snow cover follows rotated shelter footprints and streamed roof cells", async () => {
  const { createShelterLife } = await import("./simulation/shelter-life.js");
  const shelters = createShelterLife();
  const layer = precipitation();
  const { texture, origin, sound } = layer.cover;
  const refresh = (now, eye, roof) => layer.cover.refresh(now, eye, roof, shelters.roofs);
  const eye = { x: -4, y: 3.7, z: 3 };
  const { data, width } = texture.image;
  const read = (x, z) =>
    data[
      Math.floor(4 * (z - origin.y)) * width + Math.floor(4 * (x - origin.x))
    ];
  const row = streetStop({
    x: 0, z: 0, angle: Math.PI / 2, mode: "bus",
    code: "H2044", name: "Test shelter", lines: "",
    shelter: { x: -4, z: 3 },
  });
  shelters.placeShelters([row], () => 2);
  let queries = 0;
  const roof = (x) => (++queries, x < -8 ? 12 : -Infinity);
  refresh(0, eye, roof);
  assert.equal(queries, 257);
  assert.equal(read(-9, 2), 12);
  assert.equal(read(-7, 2), -1000);
  assert(Math.abs(read(-4, 4.82) - 4.5835) < 0.001);
  assert.equal(read(-3, 3), -1000);
  assert.equal(read(-4, 5.5), -1000);
  const mix = (x, side = 1) => {
    const field = { rain: [0, 0], patter: [0, 0] };
    sound(
      { position: { ...eye, x }, matrixWorld: { elements: [side, 0, 0] } },
      1,
      field,
    );
    return field;
  };
  assert(mix(-4).patter[0] > mix(-1).patter[0]);
  assert(mix(-4).rain[0] < mix(-1).rain[0]);
  assert.equal(mix(8).patter[0], 0);
  assert(mix(-1).patter[1] < 0);
  assert.equal(mix(-1, -1).patter[1], -mix(-1).patter[1]);
  refresh(10, eye, roof);
  assert.equal(queries, 257);
  refresh(15, { ...eye, x: 40 }, roof);
  assert.equal(read(40, 3), -1000);
  assert.equal(mix(-4).patter[0], 0);
  refresh(20, eye, () => 9);
  assert.equal(read(-4, 3), 9);
  assert.equal(mix(-4).patter[0], 0);
  shelters.placeShelters([], () => 0);
  refresh(21, eye, roof);
  assert.equal(read(-4, 3), -1000);
  assert.equal(texture.image.data, data);
  let disposed = false;
  texture.addEventListener("dispose", () => (disposed = true));
  layer.dispose();
  assert(disposed);
});

test("spray uses the current actor and compiled tyre contacts of a pinned road vehicle", async () => {
  const { tyreSpray } = await import("./tyre-spray.mjs");
  const { compileCoach } = await import("./domain/coach.js");
  const { coachDesigns } = await import("./domain/coach-designs.js");
  const shuttle = compileCoach({
    ...coachDesigns.bus,
    width: 2.6,
    length: 13.6,
    runningGear: { ...coachDesigns.bus.runningGear, inner: -0.24, outer: 0.02 },
  });
  const spray = tyreSpray(false, () => 0, () => -Infinity, { shuttle });
  const { geometry } = spray.mesh;
  const { patchSpeed, sprayPattern, direction } = geometry.attributes;
  const vehicle = { id: "a", mode: "shuttle", x: 4, z: 1, angle: 90, speed: 10 };
  const frame = {
    view: { intersectsSphere: () => true },
    actors: [{ ...vehicle, id: "b" }, vehicle],
    filter: "tram",
  };
  const update = () => spray.update(100, {windX:0, windZ:0}, 1, true, {x:0,y:2,z:0}, frame);
  update();
  assert.equal(geometry.instanceCount, 0);
  frame.pinned = { ...vehicle, x: 10 };
  update();
  assert.equal(geometry.instanceCount, 2);
  for (const [i, side] of [-1, 1].entries()) {
    assert.equal(direction.getZ(i), side);
    assert.equal(sprayPattern.getY(i), 1);
    assert.ok(Math.abs(patchSpeed.getX(i) - (vehicle.x - shuttle.rearAxle)) < 1e-5);
    assert.ok(Math.abs(patchSpeed.getZ(i) - (vehicle.z + side * 1.19)) < 1e-5);
  }
  frame.actors = [];
  update();
  assert.equal(geometry.instanceCount, 0, "a held camera pose cannot create spray");
  spray.dispose();
});
