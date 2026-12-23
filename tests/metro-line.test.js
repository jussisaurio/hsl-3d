import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { hasBody } from "../domain/fleet-assets.js";
import { portal, railHeight, surfacePose, trackPoint, tracks } from "../domain/metro-line.js";
import { train } from "../domain/train.js";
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
