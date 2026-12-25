import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { extrude } from "../buildings.js";
import { compileLayers } from "../compile-layers.js";
import { localTile, stationTile, tileSize } from "../domain/grid.js";
import { litFront, openKinds, shopKind, shopKinds, signText } from "../domain/shop-kinds.js";
import { mappedPlaces, placeShops } from "../shop-places.js";
import { readSheet } from "../survey-sheet.js";
import { tileLayers } from "../tile-layers.js";
import { groundWalls, wallFrames } from "../wall-frames.js";
import { shopBays } from "../wall-layout.js";
import { recordFloats, shopStep, withShops } from "../wall-record.js";

const read = (path) => readFileSync(new URL("../public/" + path, import.meta.url));
const source = read("tiles/" + stationTile + ".pbf"), layers = new VectorTile(new PbfReader(source)).layers;
const named = new Set();
for (let i = 0; i < layers.poi.length; i++) named.add(layers.poi.feature(i).properties.name);
const [column, row] = localTile(stationTile);
const parts = [0, 1].map((i) => {
  const b = read(`city/${stationTile}-${i}.bin`);
  const sheet = readSheet(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), stationTile, stationTile + "-" + i);
  return { ...sheet, ...wallFrames(sheet) };
});
for (const part of parts) groundWalls(part, () => 5);
const built = extrude(layers.building, stationTile, null, new Uint8Array(read("city/" + stationTile + ".mask")));
const tables = () => [...parts.map((p) => [p.records.slice(), -column * tileSize, -row * tileSize]), [built.frames.slice(), 0, 0]];

test("every shop bay stands beside a shop on the map", () => {
  const places = mappedPlaces(layers.poi), sets = tables();
  const { cells, signs } = placeShops(places, sets, layers.transportation, built.heights);
  let shops = 0, lit = 0;
  for (const [records, ox, oz] of sets) {
    const table = withShops(records, cells), taken = new Set();
    for (let o = 0; o < records.length; o += recordFloats)
      shopBays(table, o, (col, kind, part, count) => {
        if (kind === litFront) {
          // Lit glass on a busy square has no name, and the map has shops around it.
          const first = Math.floor(table[o + 11] / shopStep) - 1, all = new Float32Array(table.buffer), u = (col + 0.5) * table[o + 17];
          assert.equal(all[4 * (first + col) + 1], -1);
          assert(places.filter((p) => Math.hypot(p.x - ox - table[o] - table[o + 4] * u, p.z - oz - table[o + 1] - table[o + 5] * u) < 110 + table[o + 6]).length >= 8);
          lit++;
          return;
        }
        const r = table, margin = (r[o + 6] - r[o + 16] * r[o + 17]) / 2, u = margin + (col - part + count / 2) * r[o + 17];
        const x = ox + r[o] + r[o + 4] * u, z = oz + r[o + 1] + r[o + 5] * u;
        const near = places.some((p) => p.kind === kind && Math.hypot(p.x - x, p.z - z) < 7 + (count / 2 + 2.5) * r[o + 17]);
        assert(near, "a shop without a place at " + [x, z]);
        assert(!taken.has(o + ":" + col));
        taken.add(o + ":" + col);
        if (!part) shops++;
      });
  }
  assert(shops > 100, String(shops));
  assert(lit > 60 && lit < 1200, String(lit));
  assert(signs.length > 80);
  for (const text of signs) assert([...named].some((name) => name?.includes(text) || (name && signText(name) === text)), text);
});

test("a wall without a place gets no shop", () => {
  const sets = tables(), before = sets.map(([r]) => r.slice());
  assert.equal(placeShops([], sets, layers.transportation, built.heights).cells.length, 0);
  for (const [i, [r]] of sets.entries()) assert.deepEqual(r, before[i]);
});

test("offices, upper floors, tunnels and nameless places have no shop window", () => {
  const cafe = { class: "cafe", subclass: "cafe", name: "Café" };
  assert.equal(shopKind(cafe), shopKinds.cafe);
  assert(!Object.values(shopKinds).includes(litFront));
  assert.equal(shopKind({ ...cafe, level: 0 }), shopKinds.cafe);
  for (const change of [{ level: 2 }, { level: "-1" }, { layer: -1 }, { indoor: 1 }, { name: undefined }, { class: "office", subclass: "company" }, { class: "shop", subclass: "mall" }])
    assert.equal(shopKind({ ...cafe, ...change }), 0, JSON.stringify(change));
});

test("signs shorten a name or leave it out", () => {
  assert.equal(signText("Holmasto Oy"), "Holmasto");
  assert.equal(signText("Ravintola Bronda (Esplanadi)"), "Ravintola Bronda");
  assert.equal(signText("Suomalainen Kirjakauppa, Aleksanterinkatu"), "");
  assert.equal(signText("Kulttuuritalo – Sturenkatu 4 Helsinki"), "Kulttuuritalo");
});

test("bars stay open past midnight and shops do not", () => {
  const isOpen = (kind, hour) => Boolean((openKinds(hour) >> shopKinds[kind]) & 1);
  assert(isOpen("bar", 1) && isOpen("bar", 22) && !isOpen("bar", 9));
  assert(isOpen("clothes", 12) && !isOpen("clothes", 21) && !isOpen("cafe", 3));
});

test("a packed tile keeps the shops and drops every other place", () => {
  const packed = tileLayers(compileLayers(source)), kept = mappedPlaces(packed.poi);
  assert(packed.poi.length < layers.poi.length / 4);
  assert.deepEqual(kept.map(({ sign, kind }) => [sign, kind]), mappedPlaces(layers.poi).map(({ sign, kind }) => [sign, kind]));
});
