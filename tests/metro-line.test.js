import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { hasBody } from "../domain/fleet-assets.js";
import { portal, railHeight, raised, stations, surfacePose, trackPoint, tracks } from "../domain/metro-line.js";
import { train } from "../domain/train.js";
import { advanceCall, stationCall } from "../simulation/station-call.js";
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
      assert(Math.abs(x - stations[i].x) < 2);
      assert(s > 100 && s < track.length - 100);
    }
  assert(raised(2500) && raised(4340) && !raised(3000) && !raised(2700, 2740));
});

test("a train whose reports fall silent stops at the platform, then rejoins them", () => {
  const [track] = tracks, stop = track.stops[1];
  const call = stationCall(), step = 1 / 30;
  // 16 m/s until 62 m short, 35 s of silence, then a report 65 m past.
  const reported = (t) => t < 20 ? stop - 62 - 16 * (20 - t) : t < 55 ? stop - 62
    : t < 58 ? stop - 62 + (127 * (t - 55)) / 3 : stop + 65 + 14 * (t - 58);
  let last, speed = 16, waited = 0;
  for (let t = 0; t < 120; t += step) {
    const s = advanceCall(call, track, reported(t), 16, t);
    if (last !== undefined) {
      const now = (s - last) / step;
      assert(now >= -1e-6, "never backwards");
      assert(Math.abs(now - speed) < 3.5 * step + 0.05, `jerk at ${t.toFixed(1)}`);
      speed = now;
    }
    if (Math.abs(s - stop) < 0.5 && speed < 0.05) waited += step;
    last = s;
  }
  assert(waited > 15, `waited ${waited}`);
  assert(Math.abs(last - reported(120)) < 3);
});

test("a train first seen in silence already stands at the platform", () => {
  const [track] = tracks, stop = track.stops[0], call = stationCall();
  advanceCall(call, track, stop - 60, 12, 0);
  assert.equal(advanceCall(call, track, stop - 60, 12, 0.03), stop);
  // Away from a station silence moves nothing.
  const other = stationCall();
  advanceCall(other, track, stop + 600, 0, 0);
  assert(Math.abs(advanceCall(other, track, stop + 600, 0, 0.03) - stop - 600) < 0.01);
});
