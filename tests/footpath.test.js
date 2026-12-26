import test from "node:test";
import assert from "node:assert/strict";
import { angleCount } from "../domain/pedestrian-rig.js";
import { toLocal } from "../domain/great-hall.js";
import { doors, flights, levels, stair } from "../domain/metro-way.js";
import { readFile } from "node:fs/promises";
import { loadTracks, tracks } from "../domain/metro-line.js";
import { stations, survey } from "../domain/surface-stations.js";
import { createMetroFolk } from "../simulation/metro-folk.js";
import { platformFolk } from "../simulation/platform-folk.js";
import { rideLasts, rideStep } from "../simulation/footpath.js";
import { pose } from "../simulation/walk-cycle.js";
import { shoe, tread } from "./tread.js";
await loadTracks(async (path) => new Response(await readFile("./public" + path)));

// Pictures do not come evenly. Now and then one takes three times as long.
function* pictures(from, to) {
  for (let time = from, i = 0; time < to; i++) { yield time; time += i % 7 === 3 ? 0.05 : i % 5 ? 1 / 60 : 0.022; }
}
// The steps as metro-way-shader.js draws them. `j` counts them, each is level.
const drawn = (f, way, time, j) => {
  const s = j + 0.5 + way * (time / f.seconds % 1);
  return { u: f.from - s * f.depth, y: f.height(f.from - s * f.depth) };
};

test("whoever rides an escalator keeps to one step and rises exactly with it", () => {
  for (const f of flights) for (const { way } of f.lanes.filter(({ way }) => way)) for (let n = 0; n < 40; n++) {
    const begun = 7000 + n * 1.37, lasts = rideLasts(f), at = {};
    let before, last;
    for (const time of pictures(begun, begun + lasts)) {
      const since = time - begun;
      rideStep(f, way, since, begun, at);
      if (before) {
        const dt = time - last;
        assert(Math.abs(at.y - before.y) <= f.speed * dt * Math.tan(Math.PI / 6) + 1e-6, `the height jumps by ${at.y - before.y}`);
        assert(Math.abs(at.u - before.u) < (f.speed + 1) * dt, "a jump along the way");
        assert((before.u - at.u) * way > -1e-9, "backwards");
      }
      if (since > 0.6 && since < lasts - 0.6) {
        const near = Math.round((f.from - at.u) / f.depth - 0.5 - way * (time / f.seconds % 1)), step = drawn(f, way, time, near);
        assert(Math.abs(step.u - at.u) < 1e-3 && Math.abs(step.y - at.y) < 1e-3, "not on the middle of a step");
      }
      before = { ...at }; last = time;
    }
    // Between the walk before and the walk after nothing jumps either.
    const [first, end] = way > 0 ? [f.from + 0.1, f.to - 0.1] : [f.to - 0.1, f.from + 0.1];
    assert(Math.abs(rideStep(f, way, 0, begun, at).u - first) < 1e-6 && Math.abs(rideStep(f, way, lasts, begun, at).u - end) < 1e-6);
  }
});

// Follows people over their stairs. `floor` is what is drawn under a point.
function follow(folk, seconds, onStair, floor) {
  const old = new Map(), out = { angles: new Float32Array(angleCount) }, seen = { stairs: 0, planted: 0 };
  const worst = { rise: 0, jerk: 0, sole: 0, slip: 0 };
  let last;
  for (const time of pictures(9000, 9000 + seconds)) {
    const dt = time - last;
    for (const [i, p] of folk(time).entries()) {
      const b = old.get(i), here = onStair(p), now = { y: p.y, up: b && (p.y - b.y) / dt, feet: [], here };
      if (here && p.walk === 1) {
        seen.stairs++;
        pose(p, out);
        for (const side of [0, 1]) {
          const [x, z, down] = tread(p, out, side);
          if (!down) continue;
          const { pitch, heel, ball } = shoe(out, side), y = p.y + p.size * (pitch > 0 ? ball : heel)[1], ground = floor(x, z, p.y);
          seen.planted++;
          worst.sole = Math.max(worst.sole, Math.abs(y - ground));
          now.feet[side] = [x, z, y];
          const was = b?.feet[side];
          if (was && Math.hypot(was[0] - x, was[1] - z) < 0.2) worst.slip = Math.max(worst.slip, Math.hypot(was[0] - x, was[1] - z), Math.abs(was[2] - y));
        }
      }
      if (b && (here || b.here)) {
        worst.rise = Math.max(worst.rise, Math.abs(now.up));
        if (b.up !== undefined) worst.jerk = Math.max(worst.jerk, Math.abs(now.up - b.up));
      }
      old.set(i, now);
    }
    last = time;
  }
  return { ...worst, ...seen };
}
function judge(name, found) {
  console.log(name, JSON.stringify(found));
  assert(found.stairs > 500 && found.planted > 500, "nobody on a stair");
  assert(found.rise < 0.45, "the body goes up or down in jumps");
  assert(found.jerk < 0.12, "the body starts or stops at once");
  assert(found.sole < 0.015, "a foot is not on its step");
  assert(found.slip < 0.02, "a foot slides while it stands");
}

test("on the stair under the station square the body rises smoothly and each foot stands on a step", () => {
  doors.open = true;
  const folk = createMetroFolk(), at = (x, z) => toLocal(x, z);
  judge("Asematunneli", follow((time) => folk(time, 1), 600,
    (p) => { const [u, w] = at(p.px, p.pz); return u > stair.west && w > stair.from - 0.3 && w < stair.from + stair.steps * stair.tread + 0.3; },
    (x, z) => {
      const t = Math.min(stair.steps, Math.max(0, Math.ceil((at(x, z)[1] - stair.from) / stair.tread)));
      return levels.tunnel - (levels.tunnel - levels.deck) * t / stair.steps;
    }));
  doors.open = false;
});

test("and on every stair and escalator of the stations above ground", () => {
  for (const station of stations) {
    const place = survey(station, tracks), folk = platformFolk(place, 7), { flights, belt } = place.plan;
    // Where escalators run both ways nobody takes a stair. There nobody may rise faster than his step.
    const riding = belt?.flight.lanes.length > 1;
    let rides = 0;
    const on = ([a, w], y, more) => flights.find(({ along: [p, q], w: [l, r], low, high }) => a > Math.min(p, q) - more && a < Math.max(p, q) + more && w > l && w < r && y > low - 0.3 && y < high + 0.3);
    const found = follow((time) => folk(null, time, 1), 900,
      (p) => { const flight = on(place.local(p.px, p.pz), p.y, 0.3); if (flight?.belt) rides++; return flight; },
      (x, z, y) => {
        const here = place.local(x, z), flight = on(here, y, 0.6);
        if (!flight) return y;
        const { along: [p, q], low, high } = flight, count = Math.round((high - low) / 0.165), i = Math.floor((here[0] - p) / (q - p) * count);
        return low + (high - low) * Math.min(count, Math.max(0, i + 1)) / count;
      });
    if (!riding) judge(station.name, found);
    else assert(rides > 500 && found.rise < belt.flight.speed * Math.tan(Math.PI / 6) + 1e-6, `${station.name}: ${rides} rides, ${JSON.stringify(found)}`);
  }
});
