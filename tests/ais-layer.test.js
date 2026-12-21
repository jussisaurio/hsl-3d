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

import { ferryLink } from "../simulation/ferry-link.js";
import { deckHeading, sailing } from "../simulation/ferry-motion.js";

test("terminal handover requires matching ferry and fresh, plausible reports", () => {
  const id = 230985490;
  const track = { gpsX: 0, gpsZ: 10 };
  const tracks = new Map([[id, track]]);
  const link = ferryLink(tracks, (lat) =>
    lat > 60.16 ? [0, 0] : [1000, 1000],
  );
  const stream = { points: [] };
  function report(time, x = 0) {
    stream.hfp = { time, x, z: 10, line: "19", to: "Kauppatori" };
    stream.points.push(stream.hfp);
    track.fix = { time, heading: 355, speed: 1 };
    return link(stream, time + 2);
  }
  report(100);
  track.fix = { time: 104, heading: 355, speed: 1 };
  assert.equal(link(stream, 106), undefined);
  report(110);
  const next = (track.fix = { time: 114, heading: 355, speed: 1 });
  assert.equal(link(stream, 114), undefined);
  assert.equal(link(stream, 116), undefined);
  assert.equal(link(stream, 118), next);
  stream.hfp.to = "Suomenlinna, päälait";
  assert.equal(link(stream, 119), undefined);
  stream.hfp.to = "Kauppatori";
  assert.equal(link(stream, 127), undefined);
  track.fix = { ...next, time: 128, speed: null };
  assert.equal(link(stream, 130), undefined);
  track.fix = { ...next, time: 130, heading: null };
  assert.equal(link(stream, 132), undefined);
  track.fix = { ...next, time: 132 };
  track.gpsX = 75;
  assert.equal(link(stream, 134), undefined);
  track.gpsX = 0;
  track.interrupted = true;
  assert.equal(link(stream, 135), undefined);
  track.interrupted = false;
  report(136, 20);
  track.fix = { ...next, time: 139 };
  assert.equal(link(stream, 141), undefined);
  report(142);
  report(146);
  track.fix = { ...next, time: 190 };
  assert.equal(link(stream, 192), undefined);
});
test("operating end changes at rest without spinning the deck or reversing prediction", () => {
  const a = { line: "19", angle: 357, time: 90, x: 10, z: 5, speed: 0 };
  const b = { ...a, time: 100, angle: 177 };
  deckHeading(b, a);
  assert.equal(b.angle, 357);
  assert.equal(b.reverse, true);
  const c = { ...a, time: 110, angle: 180, speed: 2 };
  deckHeading(c, b);
  assert.equal(c.angle, 0);
  const pose = { ...c };
  sailing(pose, null, c, 113, c);
  assert.equal(pose.z, 11);
  const d = { ...a, time: 112, angle: 180, speed: 2 };
  deckHeading(d, a);
  assert.equal(d.angle, 180);
});

test("a terminal cannot identify an ambiguous hull by insertion order", () => {
  for (const reversed of [true, false]) {
    const candidates = [
      [230985490, { gpsX: 0, gpsZ: 0 }],
      [230000001, { gpsX: 1, gpsZ: 0, meta: { name: "SUOKKI" } }],
    ];
    const tracks = new Map(reversed ? candidates.reverse() : candidates);
    const link = ferryLink(tracks, () => [0, 0]);
    const stream = { points: [] };
    for (const time of [100, 105, 110]) {
      for (const t of tracks.values()) t.fix = { time, heading: 90, speed: 0 };
      if (time !== 110) {
        stream.hfp = { time, line: "19", to: "Kauppatori", x: 0, z: 0 };
        stream.points.push(stream.hfp);
      }
      assert.equal(link(stream, time + 3), undefined);
    }
  }
});

test("unknown speeds cannot establish a stationary change of operating end", () => {
  const previous = { line: "19", angle: 90, speed: null, x: 2, z: 3, time: 100 };
  const next = { ...previous, time: 104, angle: 270 };
  deckHeading(next, previous);
  assert.equal(next.angle, 270);
});

test("returning to a tab requires fresh agreement even if AIS recovered before the next frame", () => {
  const doc = new EventTarget();
  const layer = harbourLayer(new Scene(), () => [0, 0], doc, () => () => {});
  const track = { gpsX: 0, gpsZ: 0 };
  layer.ships.tracks.set(230985490, track);
  const stream = { points: [] };
  const sample = layer.ferry;
  function report(time) {
    stream.hfp = { time, x: 0, z: 0, line: "19", to: "Kauppatori" };
    stream.points.push(stream.hfp);
    track.fix = { time, heading: 90, speed: 0 };
    sample(stream, time);
  }
  report(100);
  report(105);
  doc.hidden = true;
  doc.dispatchEvent(new Event("visibilitychange"));
  doc.hidden = false;
  doc.dispatchEvent(new Event("visibilitychange"));
  track.interrupted = false;
  track.fix = { time: 114, heading: 90, speed: 0 };
  assert.equal(sample(stream, 114), undefined);
  report(115);
  report(120);
  track.fix = { time: 129, heading: 90, speed: 0 };
  assert.equal(sample(stream, 129), track.fix);
  layer.ships.tracks.set(230985490, { ...track });
  assert.equal(sample(stream, 130), undefined);
  layer.dispose();
});
