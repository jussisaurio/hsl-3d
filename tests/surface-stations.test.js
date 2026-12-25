import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { loadTracks, railHeight, trackPoint, tracks } from "../domain/metro-line.js";
import { edge, rise, stations, survey, walkway } from "../domain/surface-stations.js";

const oldFetch = globalThis.fetch;
globalThis.fetch = async (path) => new Response(await readFile("./public" + path));
try {
  await loadTracks();
} finally {
  globalThis.fetch = oldFetch;
}
const surveys = stations.map((station) => survey(station, tracks));

test("a train stands against the platform along its whole length", () => {
  for (const at of surveys) for (const track of tracks.slice(0, 2)) {
    const stop = track.stations.find(({ name }) => name === at.station.name);
    for (let d = -38; d <= 38; d += 2) {
      const [x, z] = trackPoint(track, stop.s + d, [0, 0]), [a, w] = at.local(x, z), left = w < 0;
      assert.ok(a > at.station.from && a < at.station.to, `${at.station.name}: carriage beyond the platform at ${a.toFixed(1)}`);
      assert.ok(Math.abs(Math.abs(w - (left ? at.left(a) : at.right(a))) - edge) < 0.03, `${at.station.name}: gap at ${a.toFixed(1)}`);
      assert.ok(Math.abs(at.level(a) - railHeight(track, stop.s + d) - rise) < 0.12, `${at.station.name}: step at ${a.toFixed(1)}`);
    }
  }
});

test("one walks from the street to the end of the platform", () => {
  for (const at of surveys) {
    const { station: { hall, to, rooms } } = at, walk = walkway(at);
    let y = hall.street;
    for (let a = hall.from - 1; a < to - 1; a += 0.1) {
      const beside = rooms.some(([p, q]) => a > p - 2 && a < q + 2);
      const [x, z] = at.world(a, beside ? 2.2 : 0), floor = walk.floor(x, z, y + 1.65);
      assert.ok(Number.isFinite(floor), `${at.station.name}: no floor at ${a.toFixed(1)}`);
      assert.ok(Math.abs(floor - y) < 0.12, `${at.station.name}: jump at ${a.toFixed(1)}`);
      assert.ok(walk.ceiling(x, z, y + 1.65) > floor + 1.7);
      y = floor;
    }
    assert.ok(Math.abs(y - at.level(to)) < 0.1);
  }
});

test("walls, rails and the room on the platform stop a walker", () => {
  for (const at of surveys) {
    const { station: { hall, rooms } } = at, walk = walkway(at);
    const free = (a, w, floor) => Number.isFinite(walk.floor(...at.world(a, w), floor + 1.65));
    for (const a of [20, 60, 120]) {
      assert.ok(!free(a, at.right(a) + 0.1, at.level(a)));
      assert.ok(!free(a, at.left(a) - 0.1, at.level(a)));
    }
    for (const [p, q, l, r] of rooms) assert.ok(!free((p + q) / 2, (l + r) / 2, at.level(p)));
    assert.ok(!free(hall.from, hall.right - 0.4, hall.street));
    assert.ok(!free(hall.to, hall.left + 0.4, at.level(hall.to)));
  }
});
