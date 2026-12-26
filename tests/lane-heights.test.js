import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { addDecks } from "../deck-height.js";
import { roadCar } from "../domain/road-car.js";
import { layFloor } from "../floor-grid.js";
import { laneHeights } from "../lane-heights.js";
import { makeCars, samplePose } from "../simulation/traffic-routes.js";
import { groundVersion, loadTerrain, roadAlong, useDecks } from "../terrain.js";
import { trafficRoutes } from "../tools/traffic-files.js";

globalThis.fetch = async (path) => new Response(await readFile("public" + path));
await loadTerrain();
useDecks(addDecks(JSON.parse(await readFile("public/decks.json"))));
const long = roadCar.supportLength / 2, side = roadCar.supportWidth / 2;
const cars = makeCars(trafficRoutes()).filter((car, i) => i % 7 === 0);

test("a car stands on the heights of its lane as on the road itself", () => {
  const off = [], leans = [];
  for (const car of cars) {
    if (car.t < long || car.t > car.length - long || !samplePose(car, car.x, car.z, Infinity)) continue;
    const road = roadAlong(car.dx, car.dz), lane = laneHeights(car.samples, long, side);
    off.push(Math.abs((lane.front(car.t) + lane.rear(car.t) - road(car.x + long * car.dx, car.z + long * car.dz) - road(car.x - long * car.dx, car.z - long * car.dz)) / 2));
    leans.push(Math.abs(lane.bank(car.t) - road(car.x + side * car.dz, car.z - side * car.dx) + road(car.x - side * car.dz, car.z + side * car.dx)));
  }
  off.sort((a, b) => a - b);
  leans.sort((a, b) => a - b);
  const at = (list, share) => list[Math.floor(share * (list.length - 1))];
  assert(off.length > 700);
  assert(at(off, 0.99) < 0.03 && at(off, 1) < 0.15);
  assert(at(leans, 0.99) < 0.03);
});

test("a lane is asked for again when more of the city arrives", () => {
  const [car] = cars, before = groundVersion();
  samplePose(car, car.x, car.z, Infinity);
  const lane = laneHeights(car.samples, long, side), height = lane.front(car.t), s = 60, y = height + 5;
  // A floor above the lane, in the cells of the grid.
  const x = car.x, z = car.z, keys = [];
  for (let i = Math.floor((x - s) / 8); i <= Math.floor((x + s) / 8); i++) for (let j = Math.floor((z - s) / 8); j <= Math.floor((z + s) / 8); j++) keys.push((i + 32768) * 65536 + j + 32768);
  const xyz = Float32Array.of(x - 3 * s, y, z - 3 * s, x + 6 * s, y, z - 3 * s, x - 3 * s, y, z + 6 * s);
  layFloor("test", { xyz, corners: Uint16Array.of(0, 1, 2), keys: Float64Array.from(keys), starts: Uint32Array.from({ length: keys.length + 1 }, (_, i) => i), list: new Uint16Array(keys.length) });
  assert(groundVersion() !== before);
  assert(Math.abs(laneHeights(car.samples, long, side).front(car.t) - y) < 0.01);
  layFloor("test");
  assert.equal(laneHeights(car.samples, long, side).front(car.t), height);
});
