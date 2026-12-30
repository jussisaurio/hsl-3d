import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import test from "node:test";
import { areaReach, population, trafficAreas } from "../application/traffic-areas.js";
import { streetTraffic, trafficRadius } from "../application/street-traffic.js";
import { areaPath, awayFrom, boundsOf, packTour, unpackTour } from "../domain/traffic-area.js";
import { makeCars } from "../simulation/traffic-routes.js";

const read = (path) => JSON.parse(readFileSync(new URL("../public" + path, import.meta.url)));
const index = read("/traffic.json");
const settle = () => new Promise((resolve) => setTimeout(resolve));
const loadArea = (key) => {
  const rows = read(areaPath(key)).map(unpackTour);
  return { rows, cars: makeCars(rows) };
};

test("a tour is stored in steps and comes back the same", () => {
  const tour = [3, [33597, -13106, 33610, -13090, 33500, -13000], 4, [[12, 3]], [], [[1, 5, 1]]];
  assert.deepEqual(unpackTour(packTour(tour)), tour);
  assert.deepEqual(boundsOf([tour]), [3350, 3361, -1311, -1300]);
  assert.equal(awayFrom([0, 10, 0, 10], 13, 14), 5);
  assert.equal(awayFrom([0, 10, 0, 10], 5, 5), 0);
});

test("every area has its file, its true bounds and tours that close", () => {
  const files = readdirSync(new URL("../public/traffic", import.meta.url));
  assert.equal(files.length, Object.keys(index).length);
  for (const [key, bounds] of Object.entries(index)) {
    assert(existsSync(new URL("../public" + areaPath(key), import.meta.url)), key);
    const tours = read(areaPath(key)).map(unpackTour);
    assert.deepEqual(boundsOf(tours), bounds);
    for (const [, xy, cars] of tours)
      assert(xy.every(Number.isFinite) && xy.length > 20 && cars > 0 && xy[0] === xy.at(-2) && xy[1] === xy.at(-1), key);
    assert(statSync(new URL("../public" + areaPath(key), import.meta.url)).size < 80000, key);
  }
});

test("the first focus shift reuses the initial population without an extra area load", async () => {
  const edge = areaReach.load + areaReach.step / 2;
  const calls = [], seen = [];
  const visit = trafficAreas({ home: [0, 10, 0, 10], edge: [edge, edge + 10, 0, 10] },
    async keys => { calls.push(keys); return keys.map(() => ({ rows: [], cars: [] })); },
    areas => seen.push(areas));
  visit(0, 0);
  await settle();
  visit(areaReach.step, 0);
  await settle();
  assert.deepEqual(calls, [["home", "edge"]]);
  assert.equal(seen.length, 1);
});

test("an area is there before its cars can be seen, and leaves far away", async () => {
  assert(areaReach.load - areaReach.step > trafficRadius(Infinity) + 100);
  const seen = [], visit = trafficAreas(index, async (keys) => keys.map(loadArea), (areas) => seen.push(areas));
  for (const [x, z] of [[170, 430], [900, -900], [2600, -1500], [170, 430]]) {
    visit(x, z);
    await settle();
    const rows = new Set(seen.at(-1).map((area) => area.cars.length));
    const wanted = Object.entries(index).filter(([, b]) => awayFrom(b, x, z) < areaReach.load);
    const kept = Object.entries(index).filter(([, b]) => awayFrom(b, x, z) <= areaReach.drop);
    assert(rows.size && seen.at(-1).length >= wanted.length && seen.at(-1).length <= kept.length);
  }
  const last = seen.at(-1);
  visit(20000, 20000);
  assert.equal(seen.at(-1).length, 0);
  assert.notEqual(seen.at(-1), last);
});

test("an area that failed is asked for again, one that left is not published", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const tick = async () => { for (let i = 0; i < 5; i++) await null; };
  const boxes = { a: [0, 10, 0, 10] };
  let fail = true, asked = 0, open;
  const published = [];
  const visit = trafficAreas(boxes, () => {
    asked++;
    return fail ? Promise.reject(Error("offline")) : new Promise((resolve) => { open = () => resolve([{ rows: [], cars: [] }]); });
  }, (areas) => published.push(areas));
  visit(0, 0); await tick(); visit(0, 0); await tick();
  assert.equal(asked, 1);
  t.mock.timers.tick(areaReach.retry);
  fail = false;
  visit(0, 0); await tick();
  assert.equal(asked, 2);
  assert.equal(published.length, 0);
  visit(9000, 0);
  open(); await tick();
  assert.deepEqual(published, [[]]);
});

test("a place without traffic says so at once, and cars are found on the way to town", async () => {
  const seen = [], visit = trafficAreas(index, async (keys) => keys.map(loadArea), (areas) => seen.push(areas));
  // Viikki: no area within reach.
  visit(4037, -6064);
  assert.deepEqual(seen, [[]]);
  visit(4300, -6064);
  assert.equal(seen.length, 1);
  const sample = streetTraffic(population([])), platform = { clock: 10, vehicles: [] };
  // Known to be empty, so people may step up to a bus. From afar nothing is known.
  assert.deepEqual(sample({ x: 4037, z: -6064, range: 20 }, platform, [], 0), []);
  assert.equal(sample({ x: 4037, z: -6064, range: 1e5 }, platform, [], 0), undefined);
  visit(170, 430);
  await settle();
  sample.populate(population(seen.at(-1).map((area) => area.cars)));
  platform.clock += 1 / 60;
  assert(sample({ x: 170, z: 430, range: 20 }, platform, [], { level: 1, taxis: 1 }).length > 20);
});

test("cars that stay drive on when areas come and go", () => {
  const lanes = [0, 40, 80].map((z) => makeCars([[2, [0, z * 10, 6000, z * 10]]]));
  const sample = streetTraffic(population(lanes.slice(0, 2)));
  const hour = { level: 0.5, taxis: 0.5 }, street = { x: 300, z: 40, range: 100 };
  const step = (i) => sample(street, { clock: 10 + i / 60, vehicles: [] }, [], hour);
  for (let i = 0; i < 120; i++) step(i);
  const before = new Map(lanes[1].map((c) => [c, { t: c.t, alpha: c.alpha, speed: c.speed }]));
  sample.populate(population(lanes.slice(1)));
  const actors = step(120);
  for (const [c, was] of before) {
    assert(Math.abs(c.t - was.t) < 0.4 && Math.abs(c.alpha - was.alpha) < 0.05 && Math.abs(c.speed - was.speed) < 0.3);
  }
  assert(actors.every((c, i) => !lanes[0].includes(c) && (!i || c.id > actors[i - 1].id)));
  // Whoever is new keeps to the hour from the first moment.
  assert(lanes[2].every((c) => c.away === c.rank >= 0.5) && lanes[2].some((c) => c.away));
  assert(lanes[2].every((c) => c.alpha < 0.1), "New cars fade in");
});
