import test from "node:test";
import assert from "node:assert/strict";
import { createCanvas, ImageData, Path2D } from "@napi-rs/canvas";
import { extrude } from "../buildings.js";
import { tileKeys, tileLayers } from "../building-survey.js";
import { buildingRegister, wallOutlook } from "../building-register.js";
import { tileProps } from "../tile-props.js";
import { cover } from "../domain/paving-layers.js";
import { strip, stripStride, stripType, stripWidth } from "../domain/street-strips.js";
import { tileSize } from "../domain/grid.js";
import { bedWidth, doorsOf, farthest, gardens, pathHalf } from "../garden.js";
import { layoutWall, recordFloats, styles } from "../wall-layout.js";

Object.assign(globalThis, { OffscreenCanvas: function (w, h) { return createCanvas(w, h); }, ImageData, Path2D });
const { paintCover } = await import("../ground-cover.js");

function wall(width, height, style = "panel", seed = 0.31, lift = 0) {
  const r = new Float32Array(recordFloats);
  r.set([100, 100, 0, seed, 1, 0, width, height, 0.5, 0.5, 0.5, styles[style]]);
  layoutWall(r, 0, lift);
  return r;
}

test("a door gets a way to the paving ahead and a wall a bed of gravel", () => {
  // The wall runs along x, its outside is towards smaller z. Paving lies 12 m away.
  const at = (x, z) => (z > 100 ? -1 : z > 88 ? cover.grass : cover.slabs), records = wall(24, 9);
  const doors = doorsOf(records, 0);
  assert(doors.length > 0);
  const { strips, paths } = gardens([[records, 0, 0]], at);
  assert.equal(paths.length, 4 * doors.length);
  assert(Math.abs(paths[3] - 88) < 0.8);
  const beds = [], ways = [];
  for (let i = 0; i < strips.length; i += stripStride) {
    assert.equal(stripType(strips[i + 5]), strip.garden);
    (stripWidth(strips[i + 5]) === bedWidth ? beds : ways).push(i);
  }
  assert.equal(beds.length, 1);
  assert.equal(ways.length, doors.length);
  // Outside the wall, not under the floor.
  assert(Math.min(...[0, 1, 2].map((k) => strips[beds[0] + 6 * k + 2])) < 100 - bedWidth + 0.01);
});

test("no bed without a lawn, no way through a house, none for a wall on a roof", () => {
  const records = wall(24, 9);
  assert.equal(gardens([[records, 0, 0]], () => cover.slabs).strips.length, 0);
  const blocked = gardens([[records, 0, 0]], (x, z) => (z > 100 || z < 92 ? -1 : cover.grass));
  assert.equal(blocked.paths.length, 0);
  assert.equal(gardens([[wall(24, 9, "panel", 0.31, 6), 0, 0]], () => cover.grass).strips.length, 0);
});

test("the ways of all bundled tiles end on paving and cross no house", () => {
  const flat = { x: 0, z: 0 };
  let ways = 0, beds = 0;
  for (const key of tileKeys()) {
    const layers = tileLayers(key), props = tileProps(key);
    const { kindAt } = paintCover(layers, props.soil).ground, houseAt = buildingRegister(layers.building, props.finishes, props.kinds, props.heights);
    const { frames } = extrude(layers.building, key, undefined, undefined, undefined, props.finishes, props.ridges, props.roofs,
      { ...flat, kinds: props.kinds, levels: props.levels, tops: props.heights, outlook: (heights) => wallOutlook(layers.transportation, heights, houseAt) });
    const { strips, paths } = gardens([[frames, 0, 0]], kindAt);
    for (let i = 0; i < paths.length; i += 4) {
      const [x, z, u, w] = paths.slice(i, i + 4), d = Math.hypot(u - x, w - z);
      assert(d <= farthest);
      assert.notEqual(kindAt(u, w), cover.grass);
      for (let t = 3; t < d; t += 0.5) assert.notEqual(kindAt(x + (u - x) * t / d, z + (w - z) * t / d), -1, `${key} ${x},${z}`);
      assert(Math.max(x, z, u, w) < tileSize + 40);
    }
    ways += paths.length / 4;
    for (let i = 5; i < strips.length; i += stripStride) if (stripWidth(strips[i]) < pathHalf) beds++;
  }
  console.log({ ways, beds });
  assert(ways > 1000 && beds > 5000 && beds < 50000);
});
