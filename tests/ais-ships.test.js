import { test } from "node:test";
import assert from "node:assert/strict";
import { hullGeometry } from "../ais-hull.js";
import { shipClass, nearFerry, shipFix, shipPose } from "../ais-motion.js";
const meta = {
  mmsi: 230713000,
  name: "VIKING CINDERELLA",
  a: 23,
  b: 166,
  c: 17,
  d: 17,
  length: 189,
  width: 34,
  type: 60,
};
const fix = {
  time: 1,
  lat: 0,
  lon: 0,
  course: 0,
  heading: 0,
  speed: 5,
  status: 0,
};
const project = (lat, lon) => [lon, -lat];
test("large ferry, cargo, tanker, tug, launch, sailing and utility profiles have bounded LOD geometry", () => {
  for (const kind of [
    "ropax",
    "coaster",
    "cabin",
    "covered",
    "boat",
    "pilot",
    "fast",
    "liner",
    "cargo",
    "tanker",
    "tug",
    "launch",
    "sail",
    "utility",
  ]) {
    let previous = 0;
    for (const near of [false, true]) {
      const {
        length,
        beam,
        positions: p,
        finish: f,
        indices: k,
      } = hullGeometry(kind, near);
      assert(p.every(Number.isFinite));
      assert.equal(p.length / 3, f.length / 4);
      assert(k.length > previous && k.length < 9000);
      previous = k.length;
      const x = p.filter((_, i) => i % 3 === 0),
        y = p.filter((_, i) => i % 3 === 1),
        z = p.filter((_, i) => i % 3 === 2);
      assert(Math.max(...x) <= beam * 0.51 && Math.min(...x) >= -beam * 0.51);
      assert(Math.min(...y) < 0 && Math.max(...y) > (kind.startsWith("c") && length < 10 ? 2 : 3));
      assert.equal(Math.max(...z), length * 0.5);
      assert.equal(Math.min(...z), -length * 0.5);
      for (let i = 0; i < k.length; i += 3) {
        const a = k[i] * 3,
          b = k[i + 1] * 3,
          c = k[i + 2] * 3;
        const ux = p[b] - p[a],
          uy = p[b + 1] - p[a + 1],
          uz = p[b + 2] - p[a + 2];
        const vx = p[c] - p[a],
          vy = p[c + 1] - p[a + 1],
          vz = p[c + 2] - p[a + 2];
        assert(
          Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) >
            1e-8,
          kind + " degenerate geometry",
        );
      }
    }
  }
});
test("reject missing dimensions, unreliable orientation, and duplicate ferries", () => {
  assert.equal(shipClass(meta), "ropax");
  for (const [type, length, width, kind] of [
    [60, 294, 32, "liner"], [60, 30, 8, "boat"], [70, 160, 25, "cargo"], [70, 89, 13, "coaster"], [80, 140, 22, "tanker"],
    [40, 42, 11, "fast"], [50, 15, 5, "pilot"], [52, 28, 10, "tug"], [36, 14, 4, "sail"], [37, 12, 4, "launch"], [90, 98, 24, "utility"],
  ]) assert.equal(shipClass({ ...meta, name: "", type, length, width }), kind);
  assert.equal(shipClass(meta, 230985490), undefined);
  assert.equal(shipClass({ ...meta, width: null }), undefined);
  for (const name of [
    "TOR",
    "SUOMENLINNA II",
    "SUOKKI",
    "EHRENSVAERD",
    "Ehrensvärd",
  ])
    assert.equal(shipClass({ ...meta, name }), undefined);
  const t = { meta };
  shipFix(t, { ...fix, speed: 0, heading: null }, project);
  assert.equal(shipPose(t, 1), false);
  assert(nearFerry({ x: 1, z: 2, length: 31 }, [{ x: 20, z: 15 }]));
  assert(!nearFerry({ x: 1, z: 2, length: 190 }, [{ x: 20, z: 15 }]));
});
test("GPS antenna translation, bounded dead reckoning and heading wrap", () => {
  const t = { meta };
  shipFix(t, fix, project);
  assert(shipPose(t, 1));
  assert.equal(t.z, 71.5);
  assert.equal(t.x, 0);
  shipPose(t, 12);
  assert.equal(t.z, 31.5);
  assert.equal(t.speed, 0);
  shipFix(t, { ...fix, time: 12, heading: 359, lat: 38 }, project);
  shipPose(t, 12);
  assert.equal(t.z, 31.5);
  assert.equal(t.angle, 0);
  shipPose(t, 13);
  assert(Math.abs(t.angle - 359.25) < 0.001);
  shipPose(t, 14);
  assert.equal(t.angle, 359);
  const p = { meta: { ...meta, c: 10, d: 24 } };
  shipFix(p, { ...fix, heading: 90 }, project);
  shipPose(p, 1);
  assert.equal(p.x, -71.5);
  assert(Math.abs(p.z - 7) < 1e-6);
});
test("shared batches reflect on layer 2, change LOD, expire and dispose", async () => {
  const { Scene, PerspectiveCamera } = await import("three");
  const { createShips } = await import("../ais-ships.js");
  const scene = new Scene(),
    camera = new PerspectiveCamera();
  const fleet = createShips(scene, project);
  for (let i = 0; i < 2; i++) {
    const mmsi = meta.mmsi + i;
    fleet.onLocation({ ...fix, mmsi, lon: i * 70 });
    fleet.onMetadata({ ...meta, mmsi });
  }
  fleet.update(camera, [], 1);
  const group = scene.children[0];
  const hulls = group.children.filter((x) => x.layers.isEnabled(2));
  assert.equal(hulls.length, 1);
  assert.equal(hulls[0].count, 2);
  assert(hulls[0].instanceMatrix.array.every(Number.isFinite));
  camera.position.set(0, 2000, 0);
  fleet.update(camera, [], 2);
  assert(!hulls[0].visible);
  assert.equal(
    group.children.filter((x) => x.visible && x.layers.isEnabled(2)).length,
    1,
  );
  fleet.update(camera, [], 150);
  assert.equal(fleet.tracks.size, 0);
  assert(!group.children.some((x) => x.visible));
  fleet.dispose();
  assert.equal(scene.children.length, 0);
});
