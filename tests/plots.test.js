import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createCanvas, ImageData, Path2D } from "@napi-rs/canvas";
import { carsOf, onPaving } from "../bake-plots.js";
import { tileLayers } from "../building-survey.js";
import { tileSize } from "../domain/grid.js";
import { cover, coverScale, coverSide } from "../domain/paving-layers.js";
import { packPlots, plot, plotCars, plotGround, plotTiles } from "../domain/plots.js";
import { onPlot } from "../parked-cars.js";
import { outline } from "../yard-crowns.js";

Object.assign(globalThis, { OffscreenCanvas: function (w, h) { return createCanvas(w, h); }, ImageData, Path2D });
const { paintCover } = await import("../ground-cover.js");
const stored = (key) => new Uint8Array(readFileSync(`public/plots/${key}.bin`)).buffer;

test("ground and cars survive the packing", () => {
  const ground = Uint8Array.from({ length: coverSide ** 2 }, (_, i) => (i % coverSide > 300 && i > 90000 ? plot.hard : i % 97 === 0 ? plot.rock : plot.green));
  const { buffer } = packPlots({ ground, cars: [{ x: 1200, z: 3.5, yaw: 1 }, { x: 0.4, z: 1215, yaw: 3 }] });
  assert.deepEqual(plotGround(buffer), ground);
  const cars = plotCars(buffer);
  for (const [i, [x, z, yaw]] of [[0.4, 1215, 3], [1200, 3.5, 1]].entries())
    assert(Math.abs(cars[i].x - x) < 0.02 && Math.abs(cars[i].z - z) < 0.02 && Math.abs(cars[i].yaw - yaw) < 0.02);
  assert.throws(() => plotGround(buffer.slice(0, 40)));
});

test("a surveyed yard is asphalt and the ground around it lawn", () => {
  const at = (x, z) => Math.round(z * coverScale) * coverSide + Math.round(x * coverScale), ground = new Uint8Array(coverSide ** 2);
  for (let z = 500; z < 540; z++) for (let x = 600; x < 630; x += 0.5) ground[at(x, z)] = plot.hard;
  const { kindAt } = paintCover({}, undefined, ground).ground;
  assert.equal(kindAt(615, 520), cover.yard);
  assert.equal(kindAt(560, 520), cover.grass);
});

for (const key of plotTiles) test("the cars of " + key + " stand on open ground, clear of the street and of each other", () => {
  const cars = plotCars(stored(key)), layers = tileLayers(key), house = outline(layers.building, () => true), water = outline(layers.water, () => true);
  assert(cars.length > 100);
  const list = JSON.parse(readFileSync(`plots/${key}.json`)).cars;
  assert.equal(carsOf(key, list).filter(onPaving(key, plotGround(stored(key)))).length, cars.length);
  assert(cars.every(onPaving(key, plotGround(stored(key)))));
  for (const [i, { x, z }] of cars.entries()) {
    const k = Math.floor(z) * tileSize + Math.floor(x);
    assert(!house[k] && !water[k], `${x} ${z}`);
    for (const other of cars.slice(i + 1)) assert(Math.hypot(other.x - x, other.z - z) > 1.5, `${x} ${z}`);
  }
  // The place alone decides which car it is.
  assert.deepEqual(onPlot(cars[0]), onPlot(cars[0]));
});
