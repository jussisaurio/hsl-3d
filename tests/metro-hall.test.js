import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { landing } from "../alight.js";
import { boardingOption, boardingOptions } from "../domain/boarding.js";
import { seats } from "../domain/metro-stretch.js";
import { slideEye } from "../domain/camera.js";
import { toLocal, toWorld } from "../domain/great-hall.js";
import { addRoom, deepFloor } from "../domain/indoors.js";
import { beyond, edge, ends, inHall, mouth, mouthTop, name, platformRoom, survey } from "../domain/metro-hall.js";
import { project } from "../domain/grid.js";
import { interpolate } from "../timeline.js";
import { layTracks, locate, railHeight, trackPoint, tracks } from "../domain/metro-line.js";
import { doors, doorways, house, levels, wayDown } from "../domain/metro-way.js";
import { bore, metro } from "../domain/metro.js";
import { addPlatform } from "../domain/platforms.js";
import { stations, survey as surveySurface, walkway } from "../domain/surface-stations.js";
import { tracer, tree } from "../light-rays.js";
import { hallMeshes } from "../metro-hall-meshes.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const plan = survey(), eye = 1.68, y = levels.platform + eye;

test("the hall is the mapped platform between our rails", () => {
  for (const u of [ends.west, -100, -60, ends.east]) {
    const [n, s] = plan.edges(u);
    // Our rails run up to three metres off the outline of the map, which calls its own place a guess.
    assert(Math.abs(n - 25.2) < 2.8 && Math.abs(s - 46.8) < 3.9, `${n} ${s}`);
    assert(n < house.north - 3 && s > house.south + 3);
  }
  for (const { track, from, to } of plan.spans) {
    assert(Math.abs(to - from - 134) < 1);
    const stop = track.stations.find((station) => station.name === name);
    assert(stop.s - from > 60 && to - stop.s > 60 && metro.length / 2 < 60);
    assert(Math.abs(railHeight(track, stop.s) + 1.05 - levels.platform) < 0.02);
  }
});

test("a train runs through without touching anything", () => {
  assert(edge > metro.width / 2 && beyond > bore.wall && mouth.wide > metro.width / 2 + 0.6 && mouth.wide < bore.wall - 0.2);
  assert(mouthTop(1.4) > 4.1 && mouthTop(0) < bore.crown - 0.2);
  for (let u = ends.west; u <= ends.east; u += 6) for (const rail of [plan.north(u), plan.south(u)]) assert(plan.over(u, rail) > levels.platform + 4);
});

const { solid, lightHeight, lamps } = hallMeshes(plan), trace = tracer(solid, tree(solid));
test("whoever stands on the platform has a floor, a ceiling and walls around", () => {
  const room = platformRoom(plan);
  let asked = 0;
  for (let u = ends.west + 0.7; u < ends.east; u += 2.3) for (let w = 23; w < 50; w += 1.7) {
    const [x, z] = toWorld(u, w), floor = room.floor(x, z, y);
    if (floor === -Infinity) continue;
    asked++;
    assert(inHall(plan, x, y, z));
    const down = trace(u, y, w, 0, -1, 0).t, up = trace(u, y, w, 0, 1, 0).t;
    assert(Math.abs(down - eye) < 0.02, `floor ${down} at ${u}, ${w}`);
    assert(up > 2.3 && up < 6, `ceiling ${up} at ${u}, ${w}`);
    // Nobody sees out of the rock, but through the tunnels and the doors.
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12 + 0.01, far = (house.west - u) / Math.cos(a), at = w + far * Math.sin(a);
      // Over the doors stands what belongs to the way down.
      if (far > 0 && at > house.panes[0] && at < house.panes[1] && 0.9 + eye + far * 0.75 < house.front) continue;
      const hit = trace(u, y + 0.9, w, Math.cos(a) * 0.8, 0.6, Math.sin(a) * 0.8);
      assert(hit.tri >= 0 && !hit.back, `a hole at ${u}, ${w} towards ${i}`);
    }
  }
  assert(asked > 500, String(asked));
  assert(lamps.length > 300 && solid.index.length / 3 < 20000);
});

const ground = (x, z, from) => { const deep = deepFloor(x, z, from); return deep > -Infinity ? deep : 4.189; };
function walk(line) {
  let [x, z] = toWorld(...line[0]);
  for (const corner of line.slice(1)) {
    const [a, b] = toWorld(...corner);
    for (let i = 0; i < 900; i++) {
      const d = Math.hypot(a - x, b - z), s = Math.min(0.08, d);
      if (d < 0.05) break;
      const to = [x + (a - x) * s / d, z + (b - z) * s / d], safe = slideEye({ x, y, z }, ...to, () => -Infinity, undefined, null, ground);
      [x, z] = safe ? [safe.x, safe.z] : to;
    }
  }
  return [x, z];
}
test("one walks through the doors to the train and not over the edge", () => {
  const away = [addRoom(wayDown), addRoom(platformRoom(plan))], lane = (doorways[2][0] + doorways[2][1]) / 2;
  doors.open = true;
  for (const goal of [[-120, 25], [-85, 25.4], [-40, 48], [-140, 47]]) {
    const line = [[house.west + 1.5, lane], [house.west - 3, lane], [-106, goal[1]], goal], end = walk(line), [x, z] = toWorld(...goal);
    assert(Math.hypot(end[0] - x, end[1] - z) < 0.1, `${goal}`);
  }
  const over = walk([[-120, 26], [-120, 18]]), [x, z] = toWorld(-120, plan.edges(-120)[0]);
  assert(Math.hypot(over[0] - x, over[1] - z) > 0.4 && deepFloor(...over, y) === levels.platform);
  doors.open = false;
  for (const leave of away) leave();
});

// A train that stands at a station, as the feed tells it.
function standing(track, stop) {
  const p = trackPoint(track, stop.s, [0, 0]), a = trackPoint(track, stop.s + 1, [0, 0]), b = trackPoint(track, stop.s - 1, [0, 0]);
  return { mode: "metro", line: "M1", id: "m", x: p[0], z: p[1], angle: Math.atan2(a[0] - b[0], b[1] - a[1]) * 180 / Math.PI, speed: 0, time: 80, to: track.to };
}
test("one gets on and off at every platform by the same rule", () => {
  const room = platformRoom(plan), enter = [{ name, deep: true, floor: (x, z) => room.floor(x, z, y) }], away = [addRoom(room)];
  for (const station of stations) {
    const { platform, ...way } = walkway(surveySurface(station, tracks));
    away.push(addRoom(way));
    enter.push({ name: station.name, floor: platform });
  }
  const clear = () => assert.fail("the street has no say on a platform");
  for (const track of tracks) for (const platform of enter) {
    // Behind Itäkeskus each branch has its own stations.
    if (!track.stations.some(({ name }) => name === platform.name)) continue;
    const stop = track.stations.find((s) => s.name === platform.name), v = standing(track, stop), route = () => ({ stops: [[v.x, v.z, stop.name]] });
    assert.equal(locate(v).track.name, track.name);
    const off = () => landing({ v, time: 80, vehicles: [v], rows: [], cars: [] }, { route, clear });
    assert.equal(off(), undefined);
    const gone = addPlatform(platform), spot = off();
    assert(spot && spot.stop === stop.name, `off at ${platform.name}`);
    const height = platform.floor(spot.x, spot.z), on = (from) => boardingOption(v, 80, spot.x, spot.z, [], route, from);
    assert(Math.abs(height - railHeight(track, stop.s) - 1.05) < 0.3);
    assert.equal(on(height + eye)?.station, spot.station);
    assert.equal(on(height + eye + 9), undefined, "through the ground");
    // Not across the rails, where the platforms lie on both sides of them.
    const side = v.angle * Math.PI / 180, away = Math.hypot(spot.x - v.x, spot.z - v.z), out = Math.sign((spot.x - v.x) * Math.cos(side) + (spot.z - v.z) * Math.sin(side));
    for (let d = 3; d < 12; d++) {
      const [x, z] = [v.x - out * d * Math.cos(side), v.z - out * d * Math.sin(side)];
      if (platform.floor(x, z) > -Infinity && platform.floor(v.x - out * away * Math.cos(side), v.z - out * away * Math.sin(side)) === -Infinity) assert.equal(boardingOption(v, 80, x, z, [], route, platform.floor(x, z) + eye), undefined, "across the rails");
    }
    gone();
  }
  // Where one cannot go down, a train in the rock is out of reach from the street.
  const kamppi = tracks[0].stations.find((s) => s.name === "Kamppi"), v = standing(tracks[0], kamppi);
  const above = (below) => boardingOption({ ...v, below }, 80, v.x + 4, v.z, [], () => ({ stops: [[v.x, v.z, "Kamppi"]] }), 12);
  assert(above(false) && !above(true) && !above(undefined));
  // A bus on the square is out of reach from the platform.
  const [x, z] = toWorld(-120, 30), bus = { mode: "bus", line: "1", id: "b", x: x + 2, z, angle: 0, speed: 0, time: 80 };
  const call = (from) => boardingOption(bus, 80, x, z, [], () => ({ stops: [[x, z, "Square"]] }), from);
  assert(call(5) && !call(y));
  for (const leave of away) leave();
});

test("a recorded train stands in the hall and lets one in, though its report tells a speed", () => {
  const rows = JSON.parse(readFileSync("public/replay.json")).filter(([, , id]) => id === "50-135"), first = rows[0][0];
  const points = rows.map(([time, , , line, to, lat, lon, angle, speed]) => { const at = project(lat, lon); return { time: time - first, line, to, x: at.x ?? at[0], z: at.z ?? at[1], angle, speed }; });
  const room = platformRoom(plan), away = [addRoom(room), addPlatform({ name, deep: true, floor: (x, z) => room.floor(x, z, y) })];
  const v = { id: "50-135", mode: "metro", points, pose: {} }, open = [];
  for (let time = 0; time < 100; time += 0.25) {
    const shown = interpolate(v, time, false), spot = shown && locate(shown);
    if (!spot) continue;
    const stop = spot.track.stations.find((one) => one.name === name), [x, z] = trackPoint(spot.track, stop.s, [0, 0]);
    // On the platform, two metres from the side of the train.
    const [u, w] = toLocal(x, z), foot = toWorld(u, w + (w > 36 ? -1 : 1) * (edge + 0.9));
    if (!boardingOption(shown, time, ...foot, [], () => ({ stops: [[x, z, name]] }), y)) continue;
    assert(shown.speed > 5 && Math.abs(spot.s - stop.s) < 1);
    open.push(time);
  }
  assert(open.length > 60 && open.at(-1) - open[0] === (open.length - 1) / 4, `open from ${open[0]} to ${open.at(-1)}, ${open.length} times`);
  // Its two units are one train and one offer.
  const stop = tracks.find((one) => one.name === "east").stations.find((one) => one.name === name), one = standing(tracks.find((track) => track.name === "east"), stop);
  const [u, w] = toLocal(one.x, one.z), foot = toWorld(u, w + (w > 36 ? -1 : 1) * (edge + 0.9)), route = () => ({ stops: [[one.x, one.z, name]] });
  assert.deepEqual(boardingOptions([one, { ...one, id: "other", trails: true }], 80, ...foot, [], route, undefined, y).map(({ v }) => v.id), [one.id]);
  assert(seats({ mode: "metro", surfaced: true }) && !seats({ mode: "metro", surfaced: false }) && seats({ mode: "tram" }));
  for (const leave of away) leave();
});

test("no two surfaces lie in one place, or they flicker", () => {
  const { solid } = hallMeshes(plan), all = [];
  for (let i = 0; i < solid.inner; i += 3) {
    const three = [...solid.index.subarray(i, i + 3)];
    all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) });
  }
  assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
});

test("the light map is baked from this shape", { skip: !existsSync("metro-hall-light.json") }, () => {
  const light = JSON.parse(readFileSync("metro-hall-light.json"));
  assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), light.shape, "run node bake-metro-way.js hall");
  assert.equal(light.height, lightHeight);
});
