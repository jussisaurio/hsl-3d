import test from "node:test";
import assert from "node:assert/strict";
import { appendFootway } from "../domain/footway.js";
import { meeting, packStrolls, unpackStrolls } from "../simulation/stroll.js";
import { createFootTraffic, prepareWalkers } from "../simulation/foot-traffic.js";
import { stationTile } from "../domain/grid.js";
import { footways } from "../footways.js";

const lanes = (...rows) => {
  const packed = [];
  for (const [x, z, u, v, density = 3, raise = 0] of rows) appendFootway(packed, x, z, u, v, density, raise);
  return new Float32Array(packed);
};
const tile = { x: 0, y: 0, key: "none" };
const block = lanes([100, 100, 180, 100], [180, 100, 180, 160], [180, 160, 100, 160], [100, 160, 100, 100]);

test("two lanes meet where they cross, or where they come closest", () => {
  const lane = (x, z, dx, dz, length) => ({ x, z, dx, dz, length });
  assert.deepEqual(meeting(lane(0, 0, 1, 0, 10), lane(4, -5, 0, 1, 10)), [4, 5, 0]);
  assert.deepEqual(meeting(lane(0, 0, 1, 0, 10), lane(12, 0, 1, 0, 10)), [10, 0, 2]);
});

test("round a block the walkers never turn back, a lane on its own has no route", () => {
  for (const routes of unpackStrolls(packStrolls(block), 0, 0)) {
    assert(routes.length > 0);
    for (const { closed, legs, total } of routes) {
      assert(closed && total > 250);
      legs.forEach((leg, i) => {
        const next = legs[(i + 1) % legs.length];
        assert(Math.hypot(leg.x + leg.dx * leg.length - next.x, leg.z + leg.dz * leg.length - next.z) < 0.31, "The way has a gap");
        assert(leg.dx * next.dx + leg.dz * next.dz > -0.21, "A corner turns back");
      });
    }
  }
  assert.deepEqual(unpackStrolls(packStrolls(lanes([0, 0, 60, 0])), 0, 0), [[]]);
  // A platform is no part of the street below it.
  assert.deepEqual(unpackStrolls(packStrolls(lanes([0, 0, 60, 0], [30, -30, 30, 30, 3, 0.55])), 0, 0), [[], []]);
});

test("nobody leaps at a corner, and nobody turns on the spot where a way goes round", () => {
  const traffic = createFootTraffic();
  traffic.walkers(tile, block, prepareWalkers(tile, block));
  const was = new Map();
  let steps = 0;
  for (let f = 0; f < 30 * 240; f++)
    for (const p of traffic.sample(140, 130, 90, 1000 + f / 30, true, 1)) {
      const o = was.get(p);
      if (o?.f === f - 1) {
        const step = Math.hypot(p.ax - o.x, p.az - o.z) * 30;
        assert(step < 2.6 * p.speed, `${step} m/s at ${p.ax}, ${p.az}`);
        const turn = Math.abs(Math.atan2(Math.sin(p.yaw - o.yaw), Math.cos(p.yaw - o.yaw)));
        assert(turn < 0.12, "Whirls round at a corner: " + turn);
        assert(p.walk > 0.3 || p.rest, "Stands still without a reason");
        steps++;
      }
      was.set(p, { f, x: p.ax, z: p.az, yaw: p.yaw });
    }
  assert(steps > 10000);
});

test("in front of the station few walk back the way they came", () => {
  const traffic = createFootTraffic(), here = { x: 0, y: 0, key: stationTile }, paths = footways(null, stationTile);
  traffic.walkers(here, paths, prepareWalkers(here, paths));
  const was = new Map();
  let turns = 0, people = 0, frames = 0;
  for (let f = 0; f < 15 * 180; f++, frames++)
    for (const p of traffic.sample(125, 405, 45, 1000 + f / 15, true, 1)) {
      people++;
      const o = was.get(p) ?? was.set(p, { dir: p.dir, sum: 0 }).get(p);
      const d = Math.atan2(Math.sin(p.dir - o.dir), Math.cos(p.dir - o.dir));
      const before = Math.abs(o.sum);
      o.sum = Math.abs(d) > 0.005 ? o.sum + d : 0;
      if (before <= 2.7 && Math.abs(o.sum) > 2.7) turns++;
      o.dir = p.dir;
    }
  const each = turns / 3 / (people / frames);
  console.log(`${turns} turns in three minutes among ${(people / frames).toFixed(0)} people`);
  // It was 0.57 a minute for each when everybody paced one lane.
  assert(each < 0.3, "Turns a minute for each: " + each);
});
