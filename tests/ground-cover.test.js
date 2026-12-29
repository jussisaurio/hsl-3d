import test from "node:test";
import assert from "node:assert/strict";
import { createCanvas, Path2D, ImageData } from "@napi-rs/canvas";
import { cover, coverSide, tones } from "../domain/paving-layers.js";
import { tileSize } from "../domain/grid.js";
import { packSoil, soil, soilSide, unpackSoil } from "../domain/soil.js";
import { readTopic } from "../tile-props.js";

globalThis.OffscreenCanvas = function (w, h) { return createCanvas(w, h); };
globalThis.Path2D = Path2D;
globalThis.ImageData = ImageData;
const { paintCover } = await import("../ground-cover.js");
const { bareWalls, paveQuays, quayDepth } = await import("../bake-soil.js");

const box = (x, y, w, h) =>
  [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]].map(([x, y]) => ({ x, y }));
function layer(...rows) {
  const features = rows.map(([type, properties, ...rings]) => ({
    type, properties, extent: tileSize, loadGeometry: () => rings.map((r) => r.map((p) => ({ ...p }))),
  }));
  return { length: features.length, feature: (i) => features[i] };
}
const road = (x) => [{ x, y: 0 }, { x, y: tileSize }];
test("the plan and final paint share decoded roads within one tile only", () => {
  let reads = 0;
  const transportation = {
    length: 1,
    feature: () => ({
      type: 2, extent: tileSize, properties: { class: "secondary" },
      loadGeometry() { reads++; return [road(300)]; },
    }),
  };
  const plots = new Uint8Array(coverSide ** 2);
  for (let tile = 1; tile <= 2; tile++) {
    const { ground } = paintCover({ transportation }, undefined, plots);
    assert.equal(reads, tile);
    assert.equal(ground.kindAt(300, 500), cover.yard);
    assert.equal(ground.kindAt(900, 500), cover.grass);
  }
});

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

test("parking on a square stands on its stones and specks are swept", () => {
  const sliver = [[640.5, 508.2], [641.6, 508.2], [644.9, 520.9], [641, 519.7], [640.5, 508.2]].map(([x, y]) => ({ x, y }));
  const aisle = [2, { class: "service", service: "parking_aisle" }, [{ x: 610, y: 550 }, { x: 650, y: 550 }], [{ x: 700, y: 550 }, { x: 760, y: 550 }]];
  const transportation = layer(
    [3, { class: "path", subclass: "pedestrian" }, box(600, 500, 60, 45)],
    [3, { class: "path", subclass: "pedestrian" }, box(600, 555, 60, 45)], aisle);
  const { cover: map, ground } = paintCover({ ...layers, transportation, landcover: layer([3, { class: "grass" }, box(620, 520, 2, 2)], [3, { class: "grass" }, sliver]) });
  const kind = (x, y) => { const v = map[index(x, y)]; return ((v >> 15) & 1) | ((v >> 9) & 2) | ((v >> 3) & 4); };
  assert.deepEqual([...ground.aisles], [2 * 65536], "the aisle outside keeps its asphalt");
  for (const y of [546, 550, 554]) assert.equal(kind(630, y), cover.fan, "no gap in the square");
  assert.equal(kind(730, 550), cover.yard);
  for (let x = 636; x < 649; x++) for (let y = 505; y < 525; y++) assert.equal(kind(x, y), cover.fan, "a bed too narrow to show leaves no asphalt");
  assert.equal(kind(621, 521), cover.fan, "a bed too small to show leaves no dark patch");
});

test("the distant picture shows the colour of each class", () => {
  for (const [x, y] of [[304, 330], [650, 250], [630, 540], [850, 850]])
    for (let i = 0; i < 3; i++)
      assert(Math.abs(picture.data[4 * index(x, y) + i] / 255 - tones[at(x, y)][i]) < 0.01);
});

test("soil keeps its cells through the packing", () => {
  const cells = Uint8Array.from({ length: soilSide ** 2 }, (_, i) => (i % 97 < 60 ? soil.lawn : i % 97 < 80 ? soil.setts : i % 5 ? soil.hard : soil.sand));
  assert.deepEqual(unpackSoil(packSoil(cells)), cells);
  assert.throws(() => unpackSoil("AAA"), /Mismatched soil/);
  const baked = readTopic("soil");
  assert.equal(Object.keys(baked).length, 56);
  for (const text of Object.values(baked)) unpackSoil(text);
});

test("photographed ground fills what the map leaves open and nothing else", () => {
  const read = (cover) => (x, y) => { const v = cover[index(x, y)]; return ((v >> 15) & 1) | ((v >> 9) & 2) | ((v >> 3) & 4); };
  const all = (kind) => read(paintCover(layers, packSoil(new Uint8Array(soilSide ** 2).fill(kind))).cover);
  const lawn = all(soil.lawn), sand = all(soil.sand), hard = all(soil.hard);
  assert.equal(all(soil.setts)(900, 950), cover.rows);
  assert.equal(lawn(900, 950), cover.grass);
  assert.equal(sand(900, 950), cover.gravel);
  assert.equal(hard(900, 950), cover.yard);
  assert.equal(lawn(350, 330), cover.grass, "a yard is what the photograph shows");
  assert.notEqual(hard(350, 330), cover.grass, "no lawn is guessed where none is seen");
  for (const [x, y] of [[304, 330], [311, 330], [630, 540], [1000, 600], [650, 230]]) for (const kind of [lawn, sand, hard]) assert.equal(kind(x, y), at(x, y));
  for (let x = 317; x < 319; x++) assert.equal(sand(x, 330), cover.slabs, "a pavement still reaches the houses");
});

test("without a photograph only residential land turns green", () => {
  const homes = { ...layers, landuse: layer([3, { class: "residential" }, box(840, 900, 100, 100)], [3, { class: "industrial" }, box(1040, 900, 100, 100)]) };
  const { cover: map } = paintCover(homes), kind = (x, y) => { const v = map[index(x, y)]; return ((v >> 15) & 1) | ((v >> 9) & 2) | ((v >> 3) & 4); };
  assert.equal(kind(890, 950), cover.grass);
  assert.equal(kind(1090, 950), cover.yard);
  assert.equal(kind(700, 950), cover.yard);
});

test("the asphalt of a road that stops ends where the road does", () => {
  // Across a lawn, and a side road that begins at another road.
  const { ground } = paintCover({
    landcover: layer([3, { class: "grass" }, box(200, 200, 300, 300)]),
    transportation: layer(
      [2, { class: "service" }, [{ x: 250, y: 300 }, { x: 350, y: 300 }]],
      [2, { class: "service" }, [{ x: 350, y: 400 }, { x: 420, y: 400 }]],
      [2, { class: "service" }, [{ x: 350, y: 400 }, { x: 350, y: 470 }]],
      // One that goes on in a tunnel, and one that meets a road between its points.
      [2, { class: "service" }, [{ x: 250, y: 240 }, { x: 300, y: 240 }]],
      [2, { class: "service", brunnel: "tunnel" }, [{ x: 300, y: 240 }, { x: 340, y: 240 }]],
      [2, { class: "service" }, [{ x: 300, y: 260 }, { x: 300, y: 300 }]]),
  });
  assert.equal(ground.kindAt(301.6, 240), cover.grass, "the mouth of a tunnel");
  assert.equal(ground.kindAt(300, 298), cover.yard, "a side road reaches the road");
  for (const x of [255, 300, 345]) assert.equal(ground.kindAt(x, 300), cover.yard);
  for (const x of [248.4, 351.6]) assert.equal(ground.kindAt(x, 300), cover.grass, "a round end beyond the road " + x);
  assert.equal(ground.kindAt(348.6, 399), cover.yard, "the joint of two roads stays round");
});

test("ballast fills a rail yard up to its deck, not the land beside it", () => {
  const rail = (x, y, h, more) => [2, { class: "rail", subclass: "rail", ...more }, [{ x, y }, { x, y: y + h }]];
  const { ground, cover: painted } = paintCover({
    transportation: layer(
      rail(400, 300, 200), rail(408, 306, 194), rail(416, 300, 200), rail(700, 300, 200),
      rail(400, 200, 100, { brunnel: "tunnel" }), rail(416, 200, 100, { brunnel: "tunnel" }),
      rail(900, 200, 300, { brunnel: "tunnel" }),
      [2, { class: "path", subclass: "platform", surface: "unpaved" }, [{ x: 404, y: 350 }, { x: 404, y: 370 }]]),
  }, packSoil(new Uint8Array(soilSide * soilSide).fill(soil.sand)));
  for (const [x, y] of [[404, 400], [404, 360], [412, 303], [400, 292]]) {
    assert.equal(ground.kindAt(x, y), cover.ballast, `${x} ${y}`);
    // The painted map says the same as the plan.
    const v = painted[index(x, y)];
    assert.equal(((v >> 15) & 1) | ((v >> 9) & 2) | ((v >> 3) & 4), cover.ballast, `${x} ${y} painted`);
  }
  for (const [x, y] of [[393, 400], [424, 400], [704, 400], [400, 270], [900, 350]]) assert.notEqual(ground.kindAt(x, y), cover.ballast, `${x} ${y}`);
});

test("the paving of a square goes on to the door of a station", () => {
  const way = (subclass, ...points) => [2, { class: "path", subclass, surface: "paved" }, points.map(([x, y]) => ({ x, y }))];
  const { cover: map } = paintCover({
    landuse: layer([3, { class: "railway" }, box(300, 100, 200, 100)]),
    transportation: layer(
      [3, { class: "path", subclass: "pedestrian" }, box(300, 200, 200, 60)],
      way("footway", [350, 203], [350, 160]), way("cycleway", [400, 203], [400, 160]), way("footway", [450, 180], [450, 120])),
  });
  const kind = (x, y) => { const v = map[index(x, y)]; return ((v >> 15) & 1) | ((v >> 9) & 2) | ((v >> 3) & 4); };
  assert.equal(kind(350, 180), cover.slabs);
  assert.equal(kind(400, 180), cover.yard, "a cycleway keeps its asphalt");
  assert.equal(kind(450, 150), cover.yard, "and so does a way along the tracks");
  assert.equal(kind(330, 150), cover.ballast);
});

test("no sand on a quay", () => {
  const sand = new Uint8Array(soilSide * soilSide).fill(soil.sand), metres = tileSize / soilSide;
  const paved = paveQuays(sand, "9327-4742", [[1, [[600, 0], [600, tileSize]]]]);
  const at = (x) => paved[100 * soilSide + Math.floor(x / metres)];
  assert.equal(at(600 - quayDepth / 2), soil.setts);
  assert.equal(at(600 + quayDepth / 2), soil.setts);
  assert.equal(at(600 - quayDepth - 10), soil.sand);
  assert.deepEqual(paveQuays(sand, "9327-4742", [...bareWalls].map((id) => [id, [[600, 0], [600, tileSize]]])), sand, "bare ground stays");
  // Such as the one before the Palace.
  const cells = unpackSoil(readTopic("soil")["9327-4742"]);
  for (const [x, z] of [[775, 1000], [810, 1012], [760, 1040]]) assert.notEqual(cells[Math.floor(z / metres) * soilSide + Math.floor(x / metres)], soil.sand, `${x} ${z}`);
});

test("the edge of a pavement crosses from one tile to the next without a step", () => {
  // A street that leaves the first tile in the south and enters the second in
  // the north, not quite along the grid.
  const slope = 0.21, from = 300.3;
  const part = (z) => ({ ...layers, landuse: layer(), building: layer(), road: undefined, transportation: layer([2, { class: "minor" },
    [-40, tileSize + 40].map((y) => ({ x: from + slope * (y + z), y }))]) });
  const grass = packSoil(new Uint8Array(soilSide ** 2).fill(soil.lawn));
  const scale = (coverSide - 1) / tileSize;
  // The eastern edge of the pavement, read as the shader does.
  const edge = (map, x0, z) => {
    const green = (x) => {
      const u = x * scale, w = z * scale, i = Math.floor(u), j = Math.min(coverSide - 2, Math.floor(w)), a = u - i, b = w - j;
      const at = (i, j) => ((map[j * coverSide + i] >> 6) & 31) / 31;
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
    for (let x = x0 + 14; x > x0; x -= 0.02) if (Math.abs(green(x) - green(x0 + 14)) > 0.5) return x;
  };
  const north = paintCover(part(0), grass).cover, south = paintCover(part(tileSize), grass).cover;
  const x = from + slope * tileSize;
  const a = edge(north, x, tileSize), b = edge(south, x, 0);
  assert(a && b, "both tiles have the edge");
  assert(Math.abs(a - b) < 0.15, `${a} against ${b}`);
});
