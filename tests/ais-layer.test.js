import { createShips } from "../ais-ships.js";
import test from "node:test";
import assert from "node:assert/strict";
import { Scene, PerspectiveCamera } from "three";
import { reports, link } from "../ais-trail.js";
import { marineMap } from "../marine-map.js";
import { harbourLayer } from "../harbour-layer.js";

test("Closing Harbour watch retains the same hull and stream until explicit off", () => {
  const scene = new Scene(),
    camera = new PerspectiveCamera(),
    doc = new EventTarget();
  let callbacks,
    starts = 0,
    stops = 0;
  const create = (scene, project) =>
    harbourLayer(scene, project, doc, (handlers) => {
      callbacks = handlers;
      starts++;
      return () => stops++;
    });
  const sea = marineMap(
    scene,
    camera,
    () => [0, 0],
    () => {},
  );
  const first = sea.enable(create),
    mmsi = 230000001;
  callbacks.onMetadata({
    mmsi,
    a: 96,
    b: 96,
    c: 16,
    d: 16,
    length: 192,
    width: 32,
    type: 60,
    name: "TEST LAIVA",
  });
  callbacks.onLocation({
    mmsi,
    time: Date.now() / 1000 - 1,
    heading: 175,
    speed: 2,
    course: 175,
    lat: 60.16,
    lon: 24.96,
  });
  const draw = (now) => sea.update(now, [], false, false, 0, 0);
  draw(0);
  const hull = scene.children[0].children.find(
    (m) => m.isInstancedMesh && m.visible && m.count,
  );
  assert.ok(hull);
  first.panel = false;
  draw(1000);
  draw(61000);
  assert.equal(hull.parent?.parent, scene);
  assert.equal(hull.visible, true);
  assert.equal(hull.count, 1);
  assert.equal(sea.enable(create), first);
  assert.equal(starts, 1);
  assert.equal(stops, 0);
  doc.hidden = true;
  doc.dispatchEvent(new Event("visibilitychange"));
  assert.equal(stops, 1);
  doc.hidden = false;
  doc.dispatchEvent(new Event("visibilitychange"));
  assert.equal(starts, 2);
  const track = first.ships.tracks.get(mmsi);
  callbacks.onLocation({ ...track.fix, time: track.fix.time + 0.5 });
  const fixes = reports(track, Date.now() / 1000);
  assert.equal(fixes.length, 2);
  assert(!link(...fixes), "No connection across a hidden tab");
  sea.off();
  assert.equal(scene.children.length, 0);
  assert.equal(stops, 2);
  doc.dispatchEvent(new Event("visibilitychange"));
  assert.equal(starts, 2);
});
test("Live marine traffic streams near the harbour without a menu and releases after leaving", async () => {
  let loaded = 0,
    draws = 0,
    disposed = 0;
  const sea = marineMap(
    null,
    null,
    () => [0, 0],
    () => {},
    async () => {
      loaded++;
      return {
        harbourLayer: () => ({
          update: () => draws++,
          dispose: () => disposed++,
        }),
      };
    },
  );
  const draw = (now, x, online = true) =>
    sea.update(now, [], online, false, x, 0);
  draw(0, 0);
  draw(7000, 0, false);
  draw(8000, 20000);
  assert.equal(loaded, 0);
  draw(9000, 0);
  await new Promise((resolve) => setImmediate(resolve));
  draw(10000, 0);
  assert.equal(loaded, 1);
  assert.equal(draws, 1);
  draw(11000, 10000);
  draw(22000, 0);
  draw(44000, 10000);
  assert.equal(disposed, 0);
  draw(75000, 10000);
  assert.equal(disposed, 1);
});

test("Turning ships off while the map lazy-loads cannot start a second feed", async () => {
  let complete,
    starts = 0;
  const create = () => {
    starts++;
    return { dispose() {}, update() {} };
  };
  const sea = marineMap(
    null,
    null,
    () => [0, 0],
    () => {},
    () =>
      new Promise((resolve) => {
        complete = resolve;
      }),
  );
  sea.update(8000, [], true, false, 0, 0);
  sea.enable(create);
  sea.off();
  complete({ harbourLayer: create });
  await new Promise((resolve) => setImmediate(resolve));
  sea.update(9000, [], true, false, 0, 0);
  assert.equal(starts, 1);
});

import { shipCamera } from "../ship-camera.js";
test("Vessel camera stays on the selected hull only across continuous positions", () => {
  const vessel = {
    x: 20,
    z: 0,
    visible: true,
    meta: { name: "Test" },
    length: 100,
    fix: { mmsi: 42, time: Date.now() / 1000, speed: 5 },
  };
  const tracks = new Map([[42, vessel]]);
  let removed = false;
  const doc = {
    createElement: () => ({
      append() {},
      remove() {
        removed = true;
      },
    }),
    querySelector: () => ({ append() {} }),
  };
  const view = shipCamera(vessel, tracks, () => {}, doc);
  assert.equal(view.update(0), true);
  for (let i = 0; i < 100; i++) {
    vessel.x += 2;
    assert.equal(view.update(i * 100), true);
  }
  tracks.set(42, { ...vessel });
  assert.equal(view.update(10500), false);
  tracks.set(42, vessel);
  vessel.visible = false;
  assert.equal(view.update(11000), false);
  vessel.visible = true;
  vessel.z += 160;
  assert.equal(view.update(12000), false);
  view.dispose();
  assert.ok(removed);
});

test("Ship taps select the nearest drawn hull, respect occlusion and drop stale instances", () => {
  const ships = createShips(new Scene(), (lat, lon) => [lon, lat]);
  const camera = new PerspectiveCamera(55, 1, 0.1, 3000);
  camera.position.set(0, 8, 340);
  camera.lookAt(0, 8, 0);
  camera.updateMatrixWorld();
  const report = (mmsi, lat, time) => {
    ships.onMetadata({
      mmsi,
      a: 96,
      b: 96,
      c: 16,
      d: 16,
      length: 192,
      width: 32,
      type: 60,
      name: "TEST",
    });
    ships.onLocation({
      mmsi,
      time,
      lat,
      lon: 0,
      heading: 90,
      speed: 0,
      course: 90,
    });
  };
  report(230000001, 0, 1000);
  report(230000002, 100, 1000);
  ships.update(camera, [], 1001);
  assert.equal(ships.pick(camera, 0, 0)?.fix.mmsi, 230000002);
  assert.equal(
    ships.pick(camera, 0, 0, () => true),
    undefined,
  );
  assert.equal(ships.pick(camera, 0, 1), undefined);
  report(230000001, 0, 2000);
  ships.update(camera, [], 2001);
  assert.equal(ships.pick(camera, 0, 0)?.fix.mmsi, 230000001);
  ships.update(camera, [], 3000);
  assert.equal(ships.pick(camera, 0, 0), undefined);
  ships.dispose();
});
