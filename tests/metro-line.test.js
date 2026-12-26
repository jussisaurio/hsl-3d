import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { hasBody } from "../domain/fleet-assets.js";
import { bodyPose, loadTracks, locate, railHeight, surfacePose, trackPoint, tracks, way, wayAt } from "../domain/metro-line.js";
import { stations as openStations } from "../domain/surface-stations.js";
import { train } from "../domain/train.js";
import { interpolate } from "../timeline.js";
import { drive, fleetOf, pose as drawn, recording } from "../tools/glide-check.js";
import { heightAt, loadTerrain } from "../terrain.js";

const oldFetch = globalThis.fetch;
globalThis.fetch = async (path) => new Response(await readFile("./public" + path));
try {
  await loadTerrain();
  await loadTracks(fetch);
} finally {
  globalThis.fetch = oldFetch;
}
const report = (track, s) => {
  const [x, z] = trackPoint(track, s, []), [u, w] = trackPoint(track, s + 1, []);
  return { mode: "metro", x, z, angle: (Math.atan2(u - x, z - w) * 180 / Math.PI + 360) % 360 };
};
const pose = () => ({ offsets: [], grades: [] });
const { covered } = JSON.parse(await readFile("./metro-surface.json"));
// From the western mouth to the platforms of Itäkeskus the line lies just under our ground.
const shallow = (track, s) => Math.abs(track.stations.find(({ name }) => name === "Itäkeskus").s - s) < 260;
// At these the street beside the eastern hall lies over the tracks, which the map has as covered.
const halls = ["Myllypuro", "Kontula", "Mellunmäki", "Vuosaari"];
const underHall = (track, s) => track.stations.some(({ name, from, to }) => halls.includes(name) && s > from - 95 && s < to + 95);
const street = (x) => covered.some(([a, b]) => x > a && x < b);

const all = (track, step, visit) => { for (let s = 0; s <= track.length; s += step) visit(s, wayAt(track, s)); };

test("the rails lie on the ground outdoors, in the rock below it, and nowhere too steep", () => {
  for (const track of tracks) {
    let last, steepest = 0;
    all(track, 10, (s, kind) => {
      const [x, z] = trackPoint(track, s, []), y = railHeight(track, s), ground = heightAt(x, z);
      if (last !== undefined) steepest = Math.max(steepest, Math.abs(y - last) / 10);
      last = y;
      const mouth = Math.min(...track.mouths.map((m) => Math.abs(m.s - s)));
      if (kind !== way.tunnel) assert(y > ground - 0.25 || mouth < 24 || underHall(track, s), `buried at ${s}`);
      // The crown of the tunnel is 5 m above the rails. At Herttoniemi the street
      // lies right over the trains, which are 3.7 m high.
      else if (mouth > (street(x) ? 40 : x > 5400 ? 72 : 60) && ground > 0.8 && !shallow(track, s)) assert(y < ground - (street(x) ? 3.9 : 4.4), `the tunnel comes out at ${s}: ${y} below ${ground}`);
    });
    assert(steepest < 0.05, `${track.name} climbs ${steepest}`);
  }
});

test("a report gets the track of its own direction and is not moved", () => {
  for (const track of tracks) for (const s of [3000, 12000, 21500, 24000, 27000].map((d) => track.name === "east" ? d : track.length - d)) {
    const v = report(track, s), before = { ...v }, out = pose();
    v.x += 3;
    before.x += 3;
    assert(surfacePose(v, out), `${track.name} ${s}`);
    assert.deepEqual(v, before);
    assert(Math.hypot(out.x - v.x, out.z - v.z) < 5);
    // The body faces along the reported heading, -Z forward.
    const h = (v.angle * Math.PI) / 180;
    assert(-Math.sin(out.yaw) * Math.sin(h) + Math.cos(out.yaw) * Math.cos(h) > 0.98);
    assert.equal(out.offsets.length, train.rail.stations.length);
    assert([...out.offsets, ...out.grades].every((q) => Number.isFinite(q) && Math.abs(q) < 5));
  }
});

test("a train keeps its track where the services share their rails, and finds its place from the last one", () => {
  const [track] = tracks, v = report(track, 15000), first = { ...locate(v) };
  for (const other of tracks.filter((t) => t.name === track.name))
    assert.equal(locate({ ...v, to: "Nowhere" }, other).track, other);
  const near = locate(v, first.track, 14960);
  assert.equal(near.track, first.track);
  assert(Math.abs(near.s - first.s) < 1e-6);
});

test("only a metro on the rails has a body, and that as far as both ends", () => {
  assert(!hasBody("metro"));
  assert.equal(surfacePose({ x: 2500, z: -900, angle: 80 }, pose()), false);
  for (const name of ["Vuosaari", "Mellunmäki"]) for (const track of tracks) {
    const stop = track.stations.find((station) => station.name === name);
    if (stop) assert(surfacePose(report(track, stop.s), pose()), name);
  }
});

test("every station has its stop on a straight piece beside its platform", () => {
  for (const track of tracks) {
    assert(track.stations.length >= 26, `${track.stations.length} stations`);
    for (const { name, s, side, from, to } of track.stations) {
      assert(from < s && s < to && Math.abs(side) === 1, name);
      const out = bodyPose(track, s, pose());
      assert(out.offsets.every((q) => Math.abs(q) < 1.6), `${name} bends ${out.offsets}`);
    }
  }
});

test("no tunnel walls stand outside the windows at a built station in the open", () => {
  let seen = 0;
  for (const track of tracks) for (const { name, from, to } of track.stations) {
    if (!openStations.some((o) => o.name === name)) continue;
    seen++;
    for (let s = from; s <= to; s += 4) assert([way.ground, way.raised].includes(wayAt(track, s)), `${name} at ${s}`);
  }
  assert(seen >= 12, `${seen} platforms`);
});

test("bridges cover the water and the tunnel ends in the hill of Sörnäinen", () => {
  for (const track of tracks) {
    const kindAt = (x) => { let kind; all(track, 8, (s, k) => { if (Math.abs(trackPoint(track, s, [])[0] - x) < 6) kind ??= k; }); return kind; };
    assert.equal(kindAt(2500), way.raised);
    assert.equal(kindAt(4340), way.raised);
    assert.equal(kindAt(3000), way.ground);
    const doors = track.mouths.map((m) => trackPoint(track, m.s, [])[0]);
    assert(doors.some((x) => x > 1500 && x < 1550), String(doors));
  }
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
  const [track] = tracks, stop = track.stations.find(({ name }) => name === "Kulosaari").s, places = [];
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
