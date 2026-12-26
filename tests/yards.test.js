import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kit, footprints, solids } from "../domain/street-kit.js";
import { hedgeStep, openYards, packYards, yardLooks, yardRows } from "../domain/yards.js";
import { shrub } from "../domain/foliage-atlas.js";
import { cover } from "../domain/paving-layers.js";
import { roofCell } from "../domain/roof-grid.js";
import { localTile, tileSize } from "../domain/grid.js";
import { kitModels, lookOf, modelKey } from "../presentation/street-kit-models.js";
import { spans } from "../street-kit.js";
import { plantTrees } from "../tree-register.js";
import { surveyOf, yardKeys, yardsOf } from "../bake-yards.js";
import { tileLayers } from "../building-survey.js";
import { plotTiles } from "../domain/plots.js";
import { tileProps } from "../tile-props.js";
import { extrude } from "../buildings.js";
import { sampleTile } from "../surface.js";
import { roads } from "../road-strips.js";
import { paintCover } from "../ground-cover.js";
import { outline } from "../yard-crowns.js";
import { doorsOf } from "../garden.js";
import { recordFloats } from "../wall-layout.js";

const file = readFileSync("public/yards.bin"), stored = openYards(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
const treeRows = ({ trees }) => Array.from({ length: trees.byteLength / 6 }, (_, i) =>
  ({ x: trees.getUint16(6 * i, true) / 50, z: trees.getUint16(6 * i + 2, true) / 50, genus: trees.getUint8(6 * i + 4), size: trees.getUint8(6 * i + 5) & 7 }));

test("the yard file round trips behind the register", () => {
  const yard = {
    trees: [{ x: 900.5, z: 3, genus: 4, size: 5 }, { x: 2.5, z: 1210, genus: shrub, size: 1 }],
    pieces: [{ x: 700.02, z: 5, yaw: Math.PI / 2, kind: kit.shed, variant: 3 }, { x: 10, z: 20, yaw: 0, kind: kit.hedge, variant: 2 * 4 + 1 }],
  };
  const opened = openYards(packYards([["1-2", { trees: [], pieces: [] }], ["1-3", yard]]).buffer);
  const register = new DataView(new Uint8Array([1, 2, 3, 4, 5, 6]).buffer), { trees, pieces } = opened.tile("1-3", register);
  assert.deepEqual([...new Uint8Array(trees.buffer, 0, 6)], [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(treeRows({ trees }).slice(1), [yard.trees[1], yard.trees[0]]);
  const rows = yardRows(pieces);
  // Three segments of a hedge, then the shed.
  assert.deepEqual(rows.map(({ x, z, kind }) => [x, z, kind]), [0, 1, 2].map((i) => [10 + hedgeStep * i, 20, kit.hedge]).concat([[700.02, 5, kit.shed]]));
  assert(rows.slice(0, 3).every(({ variant }) => variant & 1));
  assert.equal(opened.tile("9-9"), undefined);
  assert.throws(() => openYards(packYards([["1-3", yard]]).buffer.slice(0, -1)));
});

test("every piece has a footprint, a reach and both models", () => {
  const models = kitModels([yardLooks]);
  for (const kind of Object.values(kit)) assert(footprints[kind] && solids[kind] && spans[kind], String(kind));
  for (const key of stored.keys()) for (const { kind, variant } of yardRows(stored.tile(key).pieces))
    for (const growth of [0, 1, 2]) for (const fine of [true, false]) assert(models.has(modelKey(kind, lookOf(kind, variant, growth), fine)), `${kind} ${variant}`);
  for (const [id, { points, count }] of models) assert(count && points.every(Number.isFinite), String(id));
});

test("only tiles without survey sheets have yards", () => {
  const keys = new Set(yardKeys());
  for (const key of stored.keys()) assert(keys.has(key), key);
});

for (const key of ["9323-4739", ...plotTiles]) test("yards keep off ways, walls and water in " + key, () => {
  const [col, row] = localTile(key), layers = tileLayers(key), props = tileProps(key), canopies = JSON.parse(readFileSync("public/canopies.json"));
  const { heights } = extrude(layers.building, key, sampleTile(0, 0, () => 0), undefined, canopies[key], props.finishes, props.ridges, props.roofs, { x: col * tileSize, z: row * tileSize, kinds: props.kinds, levels: props.levels, tops: props.heights });
  const { ground: { kindAt } } = paintCover(layers, props.soil, surveyOf(key)?.ground), { occupied } = roads(layers.transportation, props.lamps, key);
  const water = outline(layers.water, () => true), yard = stored.tile(key), ways = new Set([cover.slabs, cover.yard, cover.rows, cover.fan]);
  const mapped = new Set([kit.recycling, kit.table, kit.grill, ...(surveyOf(key) ? [kit.hedge] : [])]), beside = new Set([kit.porch, kit.rack]);
  for (const { x, z, yaw, kind } of yardRows(yard.pieces)) {
    const [hx, hz] = footprints[kind], c = Math.cos(yaw), s = Math.sin(yaw), where = `${key} ${x} ${z} ${kind}`;
    if (kind === kit.porch) continue;
    for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) {
      const u = x + a * hx * c - b * hz * s, v = z + a * hx * s + b * hz * c;
      assert(!occupied(u, v), where);
      assert(!heights[roofCell(u, v)], where);
      assert(!water[Math.floor(v) * tileSize + Math.floor(u)], where);
      // Mapped places and bicycles may stand on paving, the rest only on open ground.
      if (!mapped.has(kind) && !beside.has(kind)) assert(!ways.has(kindAt(u, v)), where);
    }
  }
  for (const { x, z } of treeRows(yard)) assert(!occupied(x, z) && !heights[roofCell(x, z)] && !water[Math.floor(z) * tileSize + Math.floor(x)], `${key} ${x} ${z}`);
  // A second bake gives the same yard.
  const fresh = openYards(packYards([[key, yardsOf(key)]]).buffer).tile(key);
  assert.deepEqual(fresh.pieces, yard.pieces);
  assert.deepEqual(new Uint8Array(fresh.trees.buffer), new Uint8Array(yard.trees.buffer));
});

test("a roof hangs only over a door that the city draws", () => {
  const canopies = JSON.parse(readFileSync("public/canopies.json"));
  // The second tile has the station house of Kulosaari, which is no block of flats.
  for (const key of ["9324-4743", "9330-4740"]) {
    const props = tileProps(key), [col, row] = localTile(key), doors = [];
    // As in tile.worker.js: the paint and so the style of a house go by its place in the city.
    const { frames } = extrude(tileLayers(key).building, key, sampleTile(0, 0, () => 0), undefined, canopies[key], props.finishes, props.ridges, props.roofs,
      { x: col * tileSize, z: row * tileSize, kinds: props.kinds, levels: props.levels, tops: props.heights });
    for (let o = 0; o < frames.length; o += recordFloats) if (frames[o + 6])
      for (const t of doorsOf(frames, o)) doors.push([frames[o] + frames[o + 4] * t + frames[o + 5] * 0.6, frames[o + 1] + frames[o + 5] * t - frames[o + 4] * 0.6]);
    const roofs = yardRows(stored.tile(key).pieces).filter(({ kind }) => kind === kit.porch);
    assert(roofs.length > 50, `${key} has ${roofs.length}`);
    const lost = roofs.filter(({ x, z }) => !doors.some(([u, v]) => Math.hypot(u - x, v - z) < 0.1)).map(({ x, z }) => `${key} ${x} ${z}`);
    assert.deepEqual(lost, []);
  }
});

test("yard trees push no other tree out", () => {
  for (const key of ["9323-4739", "9323-4742"]) {
    const { grove } = tileProps(key), { trees } = stored.tile(key), alone = plantTrees(undefined, grove), together = plantTrees(trees, grove);
    assert.equal(together.length, alone.length + 5 * trees.byteLength / 6, key);
  }
});

test("no tree of a mapped wood stands in the water", () => {
  // The reeds and woods of this shore reach a long way over the sea.
  const key = "9323-4739", layers = tileLayers(key), { grove } = tileProps(key), water = outline(layers.water, () => true, 1);
  const wet = (rows) => { let n = 0; for (let i = 0; i < rows.length; i += 5) if (rows[i] < tileSize && water[Math.floor(rows[i + 1]) * tileSize + Math.floor(rows[i])]) n++; return n; };
  assert(wet(plantTrees(undefined, grove)) > 200);
  assert.equal(wet(plantTrees(undefined, grove, undefined, undefined, undefined, undefined, undefined, layers.water)), 0);
});

test("a door lights the ground before it, and nothing once its tile has gone", async () => {
  const { lampUniforms, shops } = await import("../street-irradiance.js");
  const { doorPoints, relight } = await import("../lamp-field.js");
  const { layoutWall, styles } = await import("../wall-layout.js");
  const house = (height) => {
    const r = new Float32Array(recordFloats);
    // Along x, with its outside towards smaller z.
    r.set([100, 100, 3, 0.31, 1, 0, 24, height, 0.5, 0.5, 0.5, styles.panel]);
    layoutWall(r, 0);
    return r;
  };
  const light = (x, z) => {
    const { x: left, y: top } = lampUniforms.lampCorner.value, { data, width } = lampUniforms.lampField.value.image;
    return data[4 * (Math.floor((x - left) / 2) + width * Math.floor((z - top) / 2)) + 3];
  };
  const walls = house(12), door = 1000 + 100 + doorsOf(walls, 0)[0];
  shops.doors.set("a", { walls, x: 1000, z: 2000 });
  try {
    relight(1100, 2100, [], 0);
    assert(light(door, 2098) > 60);
    assert(light(door, 2098) > 2 * light(door, 2094));
    assert.equal(light(door, 2085), 0);
    // Two new tiles at once share the work between two frames.
    shops.doors.set("b", { walls: house(12), x: 1000, z: 2060 }).set("c", { walls: house(12), x: 1000, z: 2030 });
    relight(1100, 2100, [], 0);
    assert(shops.stale && light(door, 2158) > 60 && !light(door, 2128));
    relight(1100, 2100, [], 0);
    assert(!shops.stale && light(door, 2128) > 60);
    // A low house has no stairs to light.
    assert.equal(doorPoints({ walls: house(12), x: 0, z: 0 }).length, 2 * doorPoints({ walls: house(5), x: 0, z: 0 }).length);
  } finally { shops.doors.clear(); }
  relight(1100, 2100, [], 0);
  assert.equal(light(door, 2098), 0);
});
