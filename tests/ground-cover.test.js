import test from "node:test";
import assert from "node:assert/strict";
import { createCanvas, Path2D, ImageData } from "@napi-rs/canvas";
import { cover, coverSide, tones } from "../domain/paving-layers.js";
import { tileSize } from "../domain/grid.js";

globalThis.OffscreenCanvas = function (w, h) { return createCanvas(w, h); };
globalThis.Path2D = Path2D;
globalThis.ImageData = ImageData;
const { paintCover } = await import("../ground-cover.js");

const box = (x, y, w, h) =>
  [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]].map(([x, y]) => ({ x, y }));
function layer(...rows) {
  const features = rows.map(([type, properties, ...rings]) => ({
    type, properties, extent: tileSize, loadGeometry: () => rings.map((r) => r.map((p) => ({ ...p }))),
  }));
  return { length: features.length, feature: (i) => features[i] };
}
const road = (x) => [{ x, y: 0 }, { x, y: tileSize }];
// Four wings round a yard, on a street with a pavement and a setback.
const layers = {
  building: layer(
    [3, {}, box(320, 300, 60, 12)], [3, {}, box(320, 348, 60, 12)],
    [3, {}, box(320, 300, 12, 60)], [3, {}, box(368, 300, 12, 60)]),
  landcover: layer([3, { class: "grass" }, box(600, 200, 100, 100)]),
  transportation: layer(
    [2, { class: "secondary" }, road(304)],
    [2, { class: "motorway" }, road(1000)],
    [3, { class: "path", subclass: "pedestrian" }, box(600, 500, 60, 60)],
    [2, { class: "service" }, [{ x: 560, y: 530 }, { x: 700, y: 530 }]],
    [2, { class: "path", subclass: "footway" }, [{ x: 600, y: 230 }, { x: 700, y: 230 }]],
    [2, { class: "path", subclass: "footway" }, [{ x: 317, y: 200 }, { x: 317, y: 400 }]],
    // A divided street with a tramway in the middle and a mapped square
    // beside it, set back from the nominal edge of the carriageway.
    [2, { class: "primary" }, road(800)], [2, { class: "primary" }, road(824)],
    [2, { class: "transit", subclass: "tram" }, road(810.5)], [2, { class: "transit", subclass: "tram" }, road(813.6)],
    [3, { class: "path", subclass: "pedestrian" }, box(833.5, 700, 50, 50)]),
};
const { cover: map, picture, ground } = paintCover(layers);
const index = (x, y) => Math.floor((y * coverSide) / tileSize) * coverSide + Math.floor((x * coverSide) / tileSize);
function at(x, y) {
  const v = map[index(x, y)];
  assert(v & 1, "a painted texel is marked as real");
  return ((v >> 15) & 1) | ((v >> 9) & 2) | ((v >> 3) & 4);
}

test("streets, squares and lawns get their mapped surfaces", () => {
  assert.equal(at(304, 330), cover.yard);
  assert.equal(at(311, 330), cover.slabs);
  assert.equal(at(650, 250), cover.grass);
  assert.equal(at(650, 230), cover.yard, "a footway crosses the lawn");
  assert.equal(at(1010, 600), cover.yard, "no pavement beside a motorway");
  assert.equal(at(630, 540), cover.fan);
  assert.equal(at(630, 530), cover.fan, "a drive does not cut through a square");
});

test("a divided street has no pavement in the middle and setts fill the tram reservation", () => {
  assert.equal(at(832, 725), cover.slabs, "a pavement joins the square behind it");
  assert.equal(at(836, 725), cover.fan);
  assert.equal(at(832, 600), cover.slabs, "an ordinary pavement elsewhere");
  for (const x of [810.5, 812, 813.6]) assert.equal(at(x, 600), cover.rows);
  assert.notEqual(at(807.3, 600), cover.slabs, "no pavement beside the tracks");
  assert.equal(ground.raised(836, 725), true);
  for (const x of [800, 812]) assert.equal(ground.raised(x, 725), false);
  assert.equal(ground.raised(832, 725), true);
  assert.equal(ground.paved(812, 725), true);
  assert.equal(ground.raised(-3, 5), undefined);
});

test("a pavement reaches the houses and an enclosed yard is surfaced", () => {
  for (let x = 311; x < 319; x++) assert.equal(at(x, 330), cover.slabs);
  const yard = new Set();
  for (let x = 336; x < 365; x += 4) for (let y = 316; y < 345; y += 4) yard.add(at(x, y));
  assert(yard.size <= 2, "one surface, with a lawn at most");
  assert.equal(at(850, 850), cover.yard, "open land without a record stays plain");
});

test("the distant picture shows the colour of each class", () => {
  for (const [x, y] of [[304, 330], [650, 250], [630, 540], [850, 850]])
    for (let i = 0; i < 3; i++)
      assert(Math.abs(picture.data[4 * index(x, y) + i] / 255 - tones[at(x, y)][i]) < 0.01);
});
