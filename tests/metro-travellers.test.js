import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { toLocal } from "../domain/great-hall.js";
import { ends, platformRoom, survey } from "../domain/metro-hall.js";
import { layTracks, trackPoint } from "../domain/metro-line.js";
import { house, levels } from "../domain/metro-way.js";
import { createRiders } from "../simulation/metro-riders.js";
import { createTravellers } from "../simulation/metro-travellers.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const plan = survey(), room = platformRoom(plan);

// Trains on both tracks: 500 m of way in, a stop with open doors, 500 m out.
function traffic(time) {
  const list = [];
  for (const [i, span] of plan.spans.slice(0, 2).entries()) for (let n = 0; n < 12; n++) {
    const t = time - 60 - n * 170 - i * 70, stop = (span.from + span.to) / 2, stands = 34;
    if (t < 0 || t > 80 + stands) continue;
    const s = t < 40 ? 500 - 25 * t + 0.3125 * t * t : t < 40 + stands ? 0 : -0.3125 * (t - 40 - stands) ** 2;
    const open = Math.max(0, Math.min(1, Math.min((t - 42) / 2, (40 + stands - 2 - t) / 2)));
    list.push({ track: span.track, s: stop - s, v: { id: `${i}-${n}`, pace: t < 40 ? 25 - 0.625 * t : t < 40 + stands ? 0 : 5, doorsOpen: open, doorsClosing: t > 40 + stands - 7 } });
  }
  return list;
}
test("the same people get off and on, and nobody appears, vanishes or leaps", () => {
  const folk = createTravellers(plan), before = new Map(), dt = 1 / 15;
  let off = 0, on = 0, doorways = 0;
  for (let time = 0; time < 1500; time += dt) {
    const trains = traffic(time), now = new Map();
    for (const p of folk(time, 1, trains)) {
      const [u, w] = toLocal(p.px, p.pz), was = before.get(p), state = { u, w, y: p.y, doing: p.doing };
      now.set(p, state);
      assert(Number.isFinite(u + w + p.y + p.dir), p.doing);
      // Whoever rides stays within the sides of the train, far out in the tunnel as well.
      if (p.doing === "aboard") {
        const { track, s } = p.train, a = [0, 0];
        let near = Infinity;
        for (let d = -36; d <= 36; d += 0.25) { trackPoint(track, s + d, a); near = Math.min(near, Math.hypot(a[0] - p.px, a[1] - p.pz)); }
        assert(near < 1.1, `${near} m from the rails`);
      }
      if (!was) assert(time === 0 || u < ends.west - 60 || u > ends.east + 60, `appears at ${u.toFixed(1)}, ${w.toFixed(1)} after ${time.toFixed(1)} s`);
      else if (p.doing !== "aboard" && was.doing !== "aboard") assert(Math.hypot(u - was.u, w - was.w, p.y - was.y) < 0.2, `leaps ${Math.hypot(u - was.u, w - was.w)} ${was.doing} ${p.doing} ${time}`);
      else if (was.doing !== p.doing) { assert(Math.hypot(u - was.u, w - was.w) < 0.25, `leaps at the door ${was.doing} ${p.doing}`); if (p.doing === "aboard") on++; else off++; }
      if (p.y !== levels.platform || p.doing === "aboard" || p.doing === "ride") continue;
      if (u > house.west - 4.5 && w > house.north - 2 && w < house.south + 2 && u < house.west + 6) continue;
      if (room.floor(p.px, p.pz, p.y + 1.68) > -Infinity) continue;
      // Off the free floor only on the way through an open door.
      const [n, s] = plan.edges(u);
      assert(w < n + 0.5 || w > s - 0.5, `walks into something at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      if (w < n || w > s) { doorways++; assert(trains.some(({ v }) => v.doorsOpen > 0.5 && v.pace === 0), `through a shut door at ${time.toFixed(1)}`); }
    }
    for (const [p, was] of before) if (!now.has(p)) assert(was.u < ends.west - 60 || was.u > ends.east + 60, `vanishes at ${was.u.toFixed(1)}, ${was.w.toFixed(1)}`);
    before.clear();
    for (const [p, state] of now) before.set(p, state);
  }
  assert(off > 20 && on > 20 && doorways > 100, `${off} off, ${on} on`);
  console.log(`${off} got off and ${on} on in 25 minutes`);
});
test("whoever stands in the visitor's own train is always there, gets off at a hall and comes from there", () => {
  const riders = createRiders(5), folk = createTravellers(plan, 40, riders), was = new Map();
  let off = 0, on = 0, place;
  // From far out before the stop until far behind it, with others that run far away.
  for (let time = 60; time < 60 + 140; time += 1 / 15) {
    const trains = traffic(time).filter(({ v }) => v.id === "0-0").map((one) => ({ ...one, own: true }));
    if (!trains.length) continue;
    place = trains[0];
    riders.follow(place.v, () => place, undefined, false);
    const own = [...riders.people({ x: 0, z: 0 }, time, 1)];
    const all = new Set([...own, ...folk(time, 1, trains.concat(plan.spans.map(({ track, from }, i) => ({ track, s: from - 9000 + 15 * time, v: { id: `far ${i}`, pace: 15, doorsOpen: 0 } }))))]);
    for (const [p, before] of was) if (before.aboard && !all.has(p)) assert.fail("somebody vanished from the train");
    for (const p of all) {
      const before = was.get(p), aboard = p.doing === "aboard" && (own.includes(p) || p.train?.own);
      assert(p.aboard !== false, "not drawn");
      if (before?.aboard && p.doing === "walk") off++;
      if (before && !before.aboard && aboard) on++;
      if (!before && was.size && p.doing === "aboard" && p.train?.own) assert.fail("somebody appeared in the train");
      if (before) assert(Math.hypot(p.px - before.x, p.pz - before.z) < 2.6, "leaps");
      was.set(p, { aboard, x: p.px, z: p.pz });
    }
    for (const p of was.keys()) if (!all.has(p)) was.delete(p);
  }
  assert(off > 0 && on > 0 && riders.list.length > 2, `${off} off, ${on} on, ${riders.list.length} ride on`);
});
test("while the doors stay shut nobody gets on or off", () => {
  const folk = createTravellers(plan);
  for (let time = 0; time < 400; time += 0.1) for (const p of folk(time, 1, traffic(time).map((one) => ({ ...one, v: { ...one.v, doorsOpen: undefined } })))) {
    if (p.doing === "aboard") continue;
    const [u, w] = toLocal(p.px, p.pz), [n, s] = plan.edges(u);
    assert(p.y > levels.platform || w > n + 0.3 && w < s - 0.3);
  }
});
test("with the way up shut they stay on the platform and take another train", () => {
  const folk = createTravellers(plan);
  let off = 0;
  const before = new Map();
  for (let time = 0; time < 700; time += 1 / 15) for (const p of folk(time, 1, traffic(time), true)) {
    const [u, w] = toLocal(p.px, p.pz), was = before.get(p);
    if (was === "aboard" && p.doing === "walk") off++;
    before.set(p, p.doing);
    assert(p.doing !== "ride");
    if (p.y === levels.platform) assert(u < house.west - 0.5 || w < house.north || w > house.south, `in the house at ${u}, ${w}`);
  }
  assert(off > 8, String(off));
});
