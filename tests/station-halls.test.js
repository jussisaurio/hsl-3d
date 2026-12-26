import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { landing } from "../alight.js";
import { boardingOption, servedStop } from "../domain/boarding.js";
import { addRoom } from "../domain/indoors.js";
import { platformSide } from "../domain/metro-doors.js";
import { inHall, mouth, platformRoom } from "../domain/metro-hall.js";
import { layTracks, railHeight, trackPoint, tracks } from "../domain/metro-line.js";
import { levels } from "../domain/metro-way.js";
import { metro } from "../domain/metro.js";
import { addPlatform, platformOf } from "../domain/platforms.js";
import { stationHalls, stationPlan } from "../domain/station-halls.js";
import { tracer, tree } from "../light-rays.js";
import { hallMeshes } from "../metro-hall-meshes.js";
import { createTravellers } from "../simulation/metro-travellers.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const mapped = JSON.parse(readFileSync("metro-stations.json")).platforms, lights = JSON.parse(readFileSync("station-hall-lights.json"));
const foot = levels.platform, eye = 1.68;

for (const key of Object.keys(stationHalls)) {
  const plan = stationPlan(key), { name, lane } = plan, { ends, level } = plan, room = platformRoom(plan), y = level + eye, { solid, lightHeight, lamps } = hallMeshes(plan);
  test(`${key}: the platform is the mapped one, beside our rails`, () => {
    let near = 0;
    const gaps = [Infinity, Infinity];
    for (const { points } of mapped[name]) for (const point of points) {
      // Of two halls each has its own line, mapped along the middle of the platform.
      if (lane !== undefined) {
        const [u, w] = plan.toLocal(...point), [n, s] = plan.edges(u);
        if (Math.abs(w) > 15) continue;
        assert(++near && u > ends.west - 1 && u < ends.east + 1 && w > n && w < s, `${u}, ${w} between ${n} and ${s}`);
        continue;
      }
      const [u, w] = plan.toLocal(...point), sides = plan.decks.flatMap((deck) => deck(u));
      // How far the mapped platform reaches past ours, where an entry says so.
      const { west: past = 0, side: aside = 0 } = plan.past ?? {};
      assert(u > ends.west - 0.6 - past && u < ends.east + 0.6, `${u} along`);
      // The outlines of the stations under the street go round their stairs too.
      if (plan.low) assert(plan.decks.some((deck) => { const [n, s] = deck(u); return w > n - 1.7 && w < s + 1.7; }), `${w} off the platform`);
      // The map draws it narrower than its tracks allow, and round the house on it.
      else if (plan.within) { assert(w > sides[0] - aside && w < sides[1] + aside, `${w} off the platform`); sides.forEach((side, i) => { gaps[i] = Math.min(gaps[i], Math.abs(w - side)); }); }
      else assert(Math.min(...sides.map((side) => Math.abs(w - side))) < (plan.off ?? 0.35), `edge ${w} beside ${sides}`);
    }
    if (plan.within) assert(gaps.every((gap) => gap < plan.within), `${gaps}`);
    if (lane !== undefined) assert(near > 1);
    for (const { track, from, to } of plan.spans) {
      const stop = track.stations.find((station) => station.name === name);
      // The whole train stands in the hall. Where the mapped platform goes on under a room
      // over the track, at least every door of it does.
      const least = plan.past?.west ? Math.max(...metro.cars.flatMap(({ doors }) => doors.map(({ hi }) => hi))) : 38;
      assert(Math.abs(to - from - ends.east + ends.west) < 1 && stop.s - from > least && to - stop.s > least, `${stop.s - from} and ${to - stop.s}, not ${least}`);
      for (const s of [from, stop.s, to]) assert(Math.abs(railHeight(track, s) + 1.05 - level) < 0.02);
      // So its doors open, on the side of the platform.
      assert.equal(platformSide(track, stop.s), 0);
      assert.equal(platformSide(track, stop.s, [plan]), Math.sign(stop.side));
    }
    assert(plan.edge > metro.width / 2 && mouth.wide > metro.width / 2 + 0.6);
  });
  test(`${key}: nobody sees out of the rock`, () => {
    const trace = tracer(solid, tree(solid));
    let asked = 0;
    for (let u = ends.west + 0.7; u < ends.east; u += 2.3) for (let w = -9; w < Math.max(10, plan.walls(0)[1]); w += 1.3) {
      const [x, z] = plan.toWorld(u, w);
      if (room.floor(x, z, y) === -Infinity) continue;
      asked++;
      assert(inHall(plan, x, y, z) && room.floor(x, z, y) === level);
      assert(Math.abs(trace(u, foot + eye, w, 0, -1, 0).t - eye) < 0.02, `floor at ${u}, ${w}`);
      const up = trace(u, foot + eye, w, 0, 1, 0).t;
      assert(up > (plan.cave ? 1.2 : lane === undefined && !plan.low ? 2 : 1.3) && up < Math.max(6, plan.vault.spring + plan.vault.rise - eye + 0.15), `ceiling ${up} at ${u}, ${w}`);
      for (let i = 0; i < 48; i++) {
        const a = i * Math.PI / 24 + 0.01, rise = [0, 0.6, -0.2][i % 3], flat = Math.hypot(1, rise), hit = trace(u, foot + eye, w, Math.cos(a) / flat, rise / flat, Math.sin(a) / flat);
        // On the level one looks into the tunnels.
        const end = Math.cos(a) > 0 ? ends.east : ends.west, over = w + (end - u) * Math.tan(a), [n, s] = [plan.north, plan.south].map((rail) => rail ? rail(end) : Infinity);
        if (Math.min(Math.abs(over - n), Math.abs(over - s)) < mouth.wide && hit.tri < 0) continue;
        // Through the open doors of a way up one sees the way, which is another model.
        if (plan.openings.some((one) => { const home = plan.houses[one.of ?? 0], at = { "house west": home?.west, "house east": home?.east, west: ends.west, east: ends.east }[one.at], t = (at - u) / Math.cos(a); return one.way && t > 0 && Math.abs(w + t * Math.sin(a) - one.w) < one.half + 0.05 && (hit.tri < 0 || hit.t > t * flat - 0.3); })) continue;
        // And through the door in the long wall the corridor to the other platform.
        const wall = lane === undefined ? NaN : plan.walls(u)[lane], beyond = u + (wall - w) / Math.tan(a);
        if ((wall - w) * Math.sin(a) > 0 && (hit.tri < 0 || hit.back) && plan.openings.some((one) => one.way && Math.abs(beyond - one.u) < one.half + 0.1)) continue;
        assert(hit.tri >= 0 && !hit.back, `a hole at ${u}, ${w} towards ${i}`);
      }
    }
    assert(asked > 100 && lamps.length > 100 && solid.index.length / 3 < (plan.cave ? 18000 : 15000), `${asked}, ${solid.index.length / 3}`);
  });
  test(`${key}: no two surfaces lie in one place, or they flicker`, () => {
    const all = [];
    for (let i = 0; i < solid.inner; i += 3) {
      const three = [...solid.index.subarray(i, i + 3)];
      all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) });
    }
    assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
  });
  test(`${key}: one gets off onto the platform and on again`, () => {
    const away = [addRoom(room), addPlatform({ name, deep: true, floor: (x, z) => room.floor(x, z, y) })];
    for (const { track } of plan.spans) {
      const stop = track.stations.find((one) => one.name === name), p = trackPoint(track, stop.s, [0, 0]), a = trackPoint(track, stop.s + 1, [0, 0]);
      const v = { mode: "metro", line: "M1", id: "m", x: p[0], z: p[1], angle: Math.atan2(a[0] - p[0], p[1] - a[1]) * 180 / Math.PI, speed: 0, time: 80, to: track.to };
      const pole = trackPoint(track, stop.pole, [0, 0]), route = () => ({ stops: [[...pole, name]] });
      const spot = landing({ v, time: 80, vehicles: [v], rows: [], cars: [] }, { route, clear: () => assert.fail("the street has no say") });
      assert.equal(spot?.stop, name);
      assert.equal(room.floor(spot.x, spot.z, y), level);
      assert.equal(boardingOption(v, 80, spot.x, spot.z, [], route, y)?.station, spot.station);
    }
    for (const leave of away) leave();
  });
  test(`${key}: people get off and on, and nobody walks into anything`, () => {
    const folk = createTravellers(plan, plan.folk[1]), before = new Map();
    let off = 0, on = 0;
    for (let time = 0; time < 900; time += 1 / 15) {
      const trains = [];
      for (const [i, span] of plan.spans.filter((span, i, all) => all.findIndex(({ lane }) => lane === span.lane) === i).entries()) {
        const t = (time + i * 80) % 170, stands = 24, s = t < 40 ? 500 - 25 * t + 0.3125 * t * t : t < 40 + stands ? 0 : -0.3125 * (t - 40 - stands) ** 2;
        if (t > 104) continue;
        trains.push({ track: span.track, s: (span.from + span.to) / 2 - s, v: { id: `${i}-${Math.floor((time + i * 80) / 170)}`, pace: t < 40 ? 25 - 0.625 * t : t < 40 + stands ? 0 : 5, doorsOpen: Math.max(0, Math.min(1, (t - 41) / 1.5, (62.8 - t) / 1.5)), doorsClosing: t > 58.9 } });
      }
      for (const p of folk(time, 1, trains)) {
        const [u, w] = plan.toLocal(p.px, p.pz), was = before.get(p);
        if (was?.doing === "aboard" && p.doing === "walk") off++;
        if (was && was.doing !== "aboard" && p.doing === "aboard") on++;
        if (was && was.time > time - 0.1 && was.doing !== "aboard" && p.doing !== "aboard") assert(Math.hypot(u - was.u, w - was.w) < 0.2, "leaps");
        before.set(p, { doing: p.doing, u, w, time });
        if (p.doing === "aboard") continue;
        assert.equal(p.y, level);
        if (plan.decks.some((deck) => { const [n, s] = deck(u); return w > n + 0.5 && w < s - 0.5; })) assert(room.floor(p.px, p.pz, y) > -Infinity, `walks into something at ${u.toFixed(1)}, ${w.toFixed(1)}`);
        else assert(trains.some(({ v }) => v.doorsOpen > 0.5), "over the edge");
      }
    }
    assert(off > 5 && on > 5, `${off} off, ${on} on`);
    console.log(`${key}: ${off} got off and ${on} on in 15 minutes`);
  });
  test(`${key}: the light map is baked from this shape`, () => {
    assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), lights[key].shape, `run node bake-metro-way.js ${plan.file}`);
    assert.equal(lights[key].height, lightHeight);
  });
}

test("a metro finds the station that it stands at on our rails, however far the pole is", () => {
  // The published points lie up to 157 m off. Nothing of the route is asked.
  const none = () => ({ stops: [] }), at = (track, s) => {
    const p = trackPoint(track, s, [0, 0]), q = trackPoint(track, s + 1, [0, 0]);
    return { mode: "metro", line: "M1", id: "m", x: p[0], z: p[1], angle: Math.atan2(q[0] - p[0], p[1] - q[1]) * 180 / Math.PI, to: track.to };
  };
  for (const track of tracks) for (const { name, s } of track.stations.slice(1, -1)) {
    assert.equal(servedStop(at(track, s), [], none)?.label, name);
    assert.equal(servedStop(at(track, s + 60), [], none), undefined);
  }
});
test("a station with a hall for each way has both platforms under its name", () => {
  const plans = ["Sörnäinen east", "Sörnäinen west"].map((key) => stationPlan(key));
  const leave = plans.map((plan) => { const room = platformRoom(plan); return addPlatform({ name: plan.name, deep: true, floor: (x, z) => room.floor(x, z, plan.level + eye) }); });
  for (const plan of plans) assert.equal(platformOf("Sörnäinen").floor(...plan.toWorld(5, 0)), plan.level);
  leave[0]();
  assert.equal(platformOf("Sörnäinen").floor(...plans[0].toWorld(5, 0)), -Infinity);
  assert.equal(platformOf("Sörnäinen").floor(...plans[1].toWorld(5, 0)), plans[1].level);
  leave[1]();
  assert.equal(platformOf("Sörnäinen"), undefined);
});
test("across the tracks of Itäkeskus nobody gets in, wherever the report lies", () => {
  const plan = stationPlan("Itäkeskus"), room = platformRoom(plan), leave = [addRoom(room), addPlatform({ name: plan.name, deep: true, floor: (x, z) => room.floor(x, z, plan.level + eye) })];
  const y = plan.level + eye, may = (track, u, w, off) => {
    const stop = track.stations.find((one) => one.name === plan.name), p = trackPoint(track, stop.s, [0, 0]), q = trackPoint(track, stop.s + 1, [0, 0]), dx = q[0] - p[0], dz = q[1] - p[1];
    const v = { mode: "metro", line: "M1", id: "m", x: p[0] - dz * off, z: p[1] + dx * off, angle: Math.atan2(dx, -dz) * 180 / Math.PI, speed: 0, time: 80, to: track.to };
    return !!boardingOption(v, 80, ...plan.toWorld(u, w), [], () => ({ stops: [] }), y);
  };
  for (const off of [-4, -2, 0, 2, 4]) {
    assert(may(tracks[0], 5, 11, off) && !may(tracks[0], 5, 1, off), `to the east, ${off}`);
    assert(may(tracks[1], 5, -5, off), `to the west, ${off}`);
  }
  for (const undo of leave) undo();
});
