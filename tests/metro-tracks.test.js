import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { loadTracks, trackPoint, tracks, way, wayAt } from "../domain/metro-line.js";
import { metroTracks, reachOf, sectionGeometry, sections } from "../metro-tracks.js";
import { tunnel, tube } from "../metro-tunnel.js";
import { loadTerrain } from "../terrain.js";

const oldFetch = globalThis.fetch;
globalThis.fetch = async (path) => new Response(await readFile("./public" + path));
try {
  await loadTerrain();
  await loadTracks(fetch);
} finally {
  globalThis.fetch = oldFetch;
}
function laid(options) {
  const steps = metroTracks(options);
  for (;;) {
    const { done, value } = steps.next();
    if (done) return value;
  }
}
const parts = sections(), triangles = (g) => (g.index ?? g.attributes.position).count / 3;

test("every piece of rail in the open is in one section, and no two sections share one", () => {
  const seen = new Set();
  for (const { runs } of parts) for (const { track, from, to } of runs) for (let s = from; s < to; s += 10) {
    const [x, z] = trackPoint(track, s, []), key = [Math.round(x), Math.round(z)].join();
    assert(!seen.has(key), `twice at ${key}`);
    seen.add(key);
  }
  for (const track of tracks) for (let s = 20; s < track.length - 30; s += 10) {
    if (wayAt(track, s) === way.tunnel) continue;
    const [x, z] = trackPoint(track, s, []);
    assert(parts.some(({ runs }) => runs.some((run) => { for (let q = run.from; q <= run.to; q += 10) { const [u, w] = trackPoint(run.track, q, []); if (Math.hypot(u - x, w - z) < 7.5) return true; } })), `no rails at ${x | 0}, ${z | 0}`);
  }
});

test("rails cost nothing far away and little from above", () => {
  const { group, look, mouths } = laid({ phone: true }), standing = (eye) => {
    look(eye);
    const shown = [...group.children, ...mouths.group.children].filter(({ visible }) => visible);
    return { draws: shown.length, triangles: shown.reduce((sum, { geometry }) => sum + triangles(geometry), 0) };
  };
  assert.deepEqual(standing({ x: -5000, y: 500, z: 0 }), { draws: 0, triangles: 0 });
  assert.deepEqual(standing({ x: 0, y: 700, z: 0 }), { draws: 0, triangles: 0 });
  let most = { triangles: 0, draws: 0 }, street = { triangles: 0, draws: 0 };
  for (const { spine } of parts) {
    const [x, y, z] = spine[spine.length >> 1];
    const high = standing({ x, y: 700, z });
    // One section a picture is made, so look a few times.
    for (let i = 0; i < 4; i++) look({ x, y: y + 2, z });
    const low = standing({ x, y: y + 2, z });
    for (const [kept, now] of [[most, high], [street, low]]) for (const k in now) kept[k] = Math.max(kept[k], now[k]);
  }
  console.log("phone, all directions: from above", most, "at the street", street);
  assert(most.triangles < 6000, `${most.triangles} from above`);
  assert(street.triangles < 14000, `${street.triangles} at the street`);
});

test("near and far forms of a section lie in the same place", () => {
  for (const part of parts) {
    const [far, near] = [0, 2].map((detail) => sectionGeometry(part, detail).boundingSphere);
    assert(far.center.distanceTo(near.center) < 8 && Math.abs(far.radius - near.radius) < 8);
  }
  assert(reachOf(true).see < reachOf(false).see);
});

test("the plain tunnel has the length of the full one", () => {
  const ends = (g) => { g.computeBoundingBox(); return [g.boundingBox.min.z, g.boundingBox.max.z]; };
  assert.deepEqual(ends(tube(260, 4, true)), ends(tube(260)));
  assert(triangles(tube(260, 4, true)) < triangles(tube(260)) / 6);
  const shared = tube(40);
  assert.equal(tunnel(40, shared).mesh.geometry, shared);
});
