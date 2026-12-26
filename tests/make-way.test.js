import assert from "node:assert/strict";
import test from "node:test";
import { toWorld } from "../domain/great-hall.js";
import { addRoom, deepFloor } from "../domain/indoors.js";
import { levels, wayDown } from "../domain/metro-way.js";
import { exitRooms, ring } from "../domain/station-tunnel.js";
import { createMakeWay } from "../simulation/make-way.js";
import { pedestrian } from "../simulation/pedestrian-state.js";
import { armFolk, cityFolk, tunnelFolk } from "../simulation/tunnel-folk.js";

// A corridor along z, 2.5 m of it free. Everybody is put where the clock says before each step.
const corridor = { box: [-9, 9, -99, 99], deep: true, floor: (x) => (Math.abs(x) <= 1.25 ? 0 : -Infinity), ceiling: (x) => (Math.abs(x) <= 1.25 ? 2.5 : -Infinity) };
const walks = (x, z, v) => (t) => [x, z + v * t, v], stands = (x, z) => () => [x, z, 0];
function meet(ways, visitor, each = () => {}) {
  const leave = addRoom(corridor), makeWay = createMakeWay();
  const people = ways.map(() => pedestrian({ locked: true, ground: 0, size: 1, skin: 0.3, hair: 0.4, attendance: 0 })), seen = { visitor: 9, other: 9, fastest: 0, right: 0, gaze: 0 };
  let before, old = people.map(() => [0, 0]);
  try {
    for (let i = 0; i < 1500; i++) {
      const t = i / 60;
      people.forEach((p, k) => { const [x, z, v] = ways[k](t); Object.assign(p, { px: x, ax: x, pz: z, az: z, vx: 0, vz: v, dir: v < 0 ? Math.PI : 0, walk: v ? 1 : 0, rested: v ? 0 : 1, gaze: 0, y: 0 }); each(p, t); });
      const [x, z] = visitor(t), at = { px: x, pz: z, y: 0, vx: before ? (x - before[0]) * 60 : 0, vz: before ? (z - before[1]) * 60 : 0 };
      before = [x, z];
      makeWay([people], at, 100 + t);
      old = people.map((p, k) => {
        const aside = [p.px - p.ax, p.pz - p.az];
        seen.visitor = Math.min(seen.visitor, Math.hypot(p.px - x, p.pz - z));
        for (let j = 0; j < k; j++) seen.other = Math.min(seen.other, Math.hypot(p.px - people[j].px, p.pz - people[j].pz));
        seen.fastest = Math.max(seen.fastest, 60 * Math.hypot(aside[0] - old[k][0], aside[1] - old[k][1]));
        if (Math.abs(aside[0]) > Math.abs(seen.right)) seen.right = -aside[0] * (p.vz < 0 ? -1 : 1);
        seen.gaze = Math.max(seen.gaze, Math.abs(p.gaze));
        assert(Math.abs(p.px) < 1.26, "into the wall");
        return aside;
      });
    }
  } finally { leave(); }
  seen.left = Math.max(...old.map((p) => Math.hypot(...p)));
  return seen;
}

test("who comes towards the visitor passes him on the right in good time, and goes back to his way", () => {
  const met = meet([walks(0, -9, 1.3)], (t) => [0, 9 - 1.7 * t]);
  assert(met.visitor > 0.9 && met.fastest < 1.3 && met.right > 0.9 && met.left === 0, JSON.stringify(met));
});
test("a wall on the right sends him to the left", () => {
  const met = meet([walks(-1.1, -9, 1.3)], (t) => [-1.1, 9 - 1.7 * t]);
  assert(met.visitor > 0.9 && met.right < -0.9 && met.left === 0, JSON.stringify(met));
});
test("who stands lets the visitor pass and looks at him, also one who runs", () => {
  for (const v of [1.7, 5]) {
    const met = meet([(t) => [0, 0, 0]], (t) => [0.05, 12 - v * t]);
    assert(met.visitor > 0.8 && met.gaze > 0.3 && met.left === 0, v + JSON.stringify(met));
  }
});
test("two who meet near him pass each other, and who stands is walked round", () => {
  const met = meet([walks(0, -6, 1.3), walks(0, 6, -1.3)], () => [-1, 2]), round = meet([walks(0, -6, 1.3), stands(0.1, 0)], () => [-1, 3]);
  assert(met.other > 0.6 && met.visitor > 0.7 && met.left === 0, JSON.stringify(met));
  assert(round.other > 0.6 && round.left === 0, JSON.stringify(round));
});
test("at a stop they step back from the kerb and not over it", () => {
  const makeWay = createMakeWay(), p = pedestrian({ locked: true, size: 1, skin: 0.3, hair: 0.4, attendance: 0 });
  p.watch = { row: { x: 0, z: 0 }, c: 1, s: 0 };
  let least = 9, aside = 0;
  for (let i = 0; i < 900; i++) {
    Object.assign(p, { px: 1, ax: 1, pz: 0.3, az: 0.3 });
    const x = -8 + 1.7 * i / 60;
    makeWay([undefined, [p]], { px: x, pz: 0.4, y: 0, vx: 1.7, vz: 0 }, i / 60);
    assert(p.pz > -0.01);
    least = Math.min(least, Math.hypot(p.px - x, p.pz - 0.4)); aside = Math.max(aside, p.pz - 0.3);
  }
  assert(least > 0.8 && aside > 0.8, `${least} ${aside}`);
  assert.equal(p.pz, 0.3);
});
test("on an escalator and far from the visitor nobody leaves his place", () => {
  assert.equal(meet([walks(0, -9, 1.3)], (t) => [0, 9 - 1.7 * t], (p) => { p.still = true; }).fastest, 0);
  assert.equal(meet([walks(0, -9, 1.3), walks(0, 9, -1.3)], () => [0, 60]).fastest, 0);
});

test("nobody at Rautatientori walks through the visitor or off the floor", () => {
  const away = [wayDown, ring, ...exitRooms].map(addRoom), makeWay = createMakeWay(), folk = [tunnelFolk(), armFolk(), cityFolk()];
  const line = [[-14, 31], [-14.2, 51.2], [-3, 51.2], [-3, 61.6], [33, 61.6], [-3, 61.6], [-3, 51.2], [-60, 51.2], [-70.4, 51], [-70.4, 20], [-66, 19.4], [-24, 19.4], [-19, 22], [-14, 31]];
  let time = 5000, nearest = 9, plain = 9, met = 0, before;
  try {
    for (let lap = 0; lap < 2; lap++) for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.7 * 30);
      for (let k = 0; k < n; k++) {
        time += 1 / 30;
        const [x, z] = toWorld(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n), people = folk.flatMap((one) => one(time, 1));
        makeWay([people], { px: x, pz: z, y: levels.deck, vx: before ? (x - before[0]) * 30 : 0, vz: before ? (z - before[1]) * 30 : 0 }, time);
        before = [x, z];
        for (const p of people) {
          if (Math.abs(p.y - levels.deck) > 1) continue;
          const d = Math.hypot(p.px - x, p.pz - z);
          nearest = Math.min(nearest, d); plain = Math.min(plain, Math.hypot(p.ax - x, p.az - z));
          if (d < 2) met++;
          if (p.px !== p.ax && d < 3) assert(deepFloor(p.px, p.pz, p.y + 1.6) > -9 || deepFloor(p.ax, p.az, p.y + 1.6) === -Infinity, "off the floor");
        }
      }
    }
  } finally { for (const leave of away) leave(); }
  assert(met > 500 && plain < 0.2 && nearest > 0.5, `${met} near, ${plain.toFixed(2)} before and ${nearest.toFixed(2)} now`);
});
