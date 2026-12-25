import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { hasBody } from "../domain/fleet-assets.js";
import { portal, railHeight, raised, stations, surfacePose, trackPoint, tracks } from "../domain/metro-line.js";
import { train } from "../domain/train.js";
import { interpolate } from "../timeline.js";
import { drive, fleetOf, pose as drawn, recording } from "../tools/glide-check.js";
import { heightAt, loadTerrain } from "../terrain.js";

const oldFetch = globalThis.fetch;
globalThis.fetch = async (path) => new Response(await readFile("./public" + path));
try {
  await loadTerrain();
} finally {
  globalThis.fetch = oldFetch;
}
const report = (track, s) => {
  const [x, z] = trackPoint(track, s, []), [u, w] = trackPoint(track, s + 1, []);
  return { mode: "metro", x, z, angle: (Math.atan2(u - x, z - w) * 180 / Math.PI + 360) % 360 };
};
const pose = () => ({ offsets: [], grades: [] });

test("surface rails clear the terrain and stay within a metro's gradient", () => {
  for (const track of tracks) {
    let last;
    for (let s = 0; s < track.length; s += 10) {
      const [x, z] = trackPoint(track, s, []), y = railHeight(x);
      if (x < portal + 20) continue;
      if (last !== undefined) assert(Math.abs(y - last) < 0.5, `step at ${x}`);
      last = y;
      assert(y > heightAt(x, z) - 0.25, `buried at ${x}`);
    }
  }
});

test("a surface report gets the track of its own direction and is not moved", () => {
  for (const [i, track] of tracks.entries()) {
    const v = report(track, 900), before = { ...v }, out = pose();
    v.x += 3;
    before.x += 3;
    assert(surfacePose(v, out));
    assert.deepEqual(v, before);
    assert(Math.hypot(out.x - v.x, out.z - v.z) < 5);
    // The body faces along the reported heading, -Z forward.
    const h = (v.angle * Math.PI) / 180;
    assert(-Math.sin(out.yaw) * Math.sin(h) + Math.cos(out.yaw) * Math.cos(h) > 0.98, "track " + i);
    assert.equal(out.offsets.length, train.rail.stations.length);
    assert([...out.offsets, ...out.grades].every((q) => Number.isFinite(q) && Math.abs(q) < 5));
  }
});

test("underground and distant metros stay map marks", () => {
  assert(!hasBody("metro"));
  for (const v of [{ x: 231, z: 434, angle: 90 }, { x: 1405, z: -1653, angle: 90 }, { x: 7846, z: -4099, angle: 90 }, { x: 2500, z: -900, angle: 80 }])
    assert.equal(surfacePose(v, pose()), false);
});

test("station stops lie on both tracks and bridges cover the water", () => {
  for (const track of tracks)
    for (const [i, s] of track.stops.entries()) {
      const [x] = trackPoint(track, s, []);
      assert(Math.abs(x - stations[i]) < 2);
      assert(s > 100 && s < track.length - 100);
    }
  assert(raised(2500) && raised(4340) && !raised(3000) && !raised(2700, 2740));
});

// Reports of a train on the surface: passes fixed points every fifty metres,
// and the feed repeats the last one every three seconds.
function reports(track, places) {
  const points = [];
  for (let t = 0, k = 0; t < places.at(-1).time + 3; t += 3) {
    while (k + 1 < places.length && places[k + 1].time <= t) k++;
    const [x, z] = trackPoint(track, places[k].s, []), [u, w] = trackPoint(track, places[k].s + 2, []);
    points.push({ time: t, x, z, angle: (Math.atan2(u - x, z - w) * 180) / Math.PI, speed: places[k].speed, line: "M1", to: "East" });
  }
  return { id: "m", mode: "metro", pose: {}, points };
}

test("a train whose reports fall silent stands at the platform", () => {
  const [track] = tracks, stop = track.stops[1], places = [];
  for (let k = 0; k < 10; k++) places.push({ time: 3 * k, s: stop - 512 + 50 * k, speed: [16.5, 16.5, 16.5, 16.5, 16.5, 16.5, 16.5, 16, 15, 13][k] });
  // The next one comes past the platform, still with the speed of the start.
  places.push({ time: 65, s: stop + 65, speed: 2.7 });
  for (let k = 1; k < 9; k++) places.push({ time: 65 + 3.6 * k, s: stop + 65 + 50 * k, speed: 14 });
  const v = reports(track, places);
  let waited = 0, last;
  for (let t = 0; t < 92; t += 1 / 30) {
    const { x, z } = interpolate(v, t, false), [a, b] = trackPoint(track, stop, []);
    if (last && Math.hypot(x - last[0], z - last[1]) < 1e-4 && Math.hypot(x - a, z - b) < 0.5) waited += 1 / 30;
    last = [x, z];
  }
  assert(waited > 15 && waited < 40, `waited ${waited}`);
});

test("no metro of the recording steps, slides or brakes harder than a train can", () => {
  let pictures = 0, stood = 0;
  for (const v of fleetOf(recording()).values()) {
    if (v.mode !== "metro") continue;
    const run = drive(v, { look: drawn });
    pictures += run.frames;
    for (const f of run.faults) assert(f.gain < 3 / 60 && f.jump < 0.01 && f.aside < 0.01 && f.back < 1e-3 && f.turn < 1, `${v.id} at ${f.time.toFixed(2)}: ${JSON.stringify(f)}`);
    // Where a report came, it passes within a few seconds.
    const seen = new Set();
    v.points.forEach(({ knot, time }, i) => {
      if (!i || !knot || seen.has(knot) || knot === v.points[0].knot) return;
      seen.add(knot);
      stood += !!knot.stand;
      assert(knot.time < time + 8 && knot.time > v.points[i - 1].time - 8, `${v.id} passes ${(knot.time - time).toFixed(1)} s off its report`);
    });
  }
  assert(pictures > 1.5e5 && stood > 12, `${pictures} pictures, ${stood} stops`);
});
