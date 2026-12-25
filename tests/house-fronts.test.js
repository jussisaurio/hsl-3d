import assert from "node:assert/strict";
import test from "node:test";
import { buildingRegister, outlook, wallOutlook } from "../building-register.js";
import { alphabet, facade } from "../building-style.js";
import { rendered } from "../house-paint.js";
import { houseStyle } from "../wall-dress.js";
import { layoutWall, recordFloats, styles, unpack } from "../wall-layout.js";
import { roofArea, roofCells } from "../domain/roof-grid.js";
import { roofStep, tileSize } from "../domain/grid.js";

// Two houses side by side along a street in the north, a wing behind them
// across a courtyard.
const plots = [[100, 100, 130, 115], [130, 100, 160, 115], [60, 140, 200, 152]];
const ring = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d], [a, b]].map(([x, y]) => ({ x, y }));
const layer = { length: 3, feature: (i) => ({ id: i, extent: tileSize, properties: { render_height: 20 }, loadGeometry: () => [ring(plots[i])] }) };
const roads = { length: 1, feature: () => ({ extent: tileSize, properties: { class: "minor" }, loadGeometry: () => [[{ x: 40, y: 88 }, { x: 220, y: 88 }]] }) };
const heights = new Uint8Array(roofArea);
for (const [a, b, c, d] of plots)
  for (let z = b; z < d; z += 1) for (let x = a; x < c; x += 1) heights[Math.floor(z / roofStep) * roofCells + Math.floor(x / roofStep)] = 20;
const find = buildingRegister(layer, alphabet[facade.ornate] + alphabet[facade.classic] + alphabet[facade.brick]);

test("a place finds the mapped house on it", () => {
  assert.equal(find(110, 110).finish.family, facade.ornate);
  assert.equal(find(140, 110).id, 1);
  assert.equal(find(140, 130), undefined);
});

test("a wall knows the street, the courtyard and the neighbour", () => {
  const look = wallOutlook(roads, heights, find);
  assert.equal(look(100, 100, 1, 0, 30, 20), outlook.street);
  assert.equal(look(130, 115, -1, 0, 30, 20), outlook.yard);
  assert.equal(look(130, 100, 0, 1, 15, 22), outlook.party);
  assert.equal(look(130, 100, 0, 1, 15, 45), outlook.yard, "a tower far above its neighbour keeps its windows");
});

test("courtyards are plainer than the street and party walls are blind", () => {
  const plan = (style, seed, seen) => {
    const r = new Float32Array(recordFloats);
    r.set([0, 0, 0, seed, 1, 0, 26, 21, .8, .6, .4, style]);
    layoutWall(r, 0, 0, true, seen);
    return r;
  };
  for (const style of [styles.classic, styles.empire, styles.jugend, styles.granite, styles.stucco])
    for (let i = 0; i < 60; i++) {
      const seed = (i * 0.61803) % 1, front = plan(style, seed, outlook.street), yard = plan(style, seed, outlook.yard);
      for (const part of ["arcade", "quoins", "pilasters", "rough", "surround"]) assert.equal(unpack(yard[22], part), 0);
      assert(yard[18] > 0 && yard[18] < front[18], "it keeps windows, a little smaller");
      assert.equal(yard[14], front[14], "the storeys meet round the corner");
      assert.equal(plan(style, seed, outlook.party)[11], styles.blank);
    }
});

test("the register decides the tradition and the quarter its manner", () => {
  const at = (family, x, z, height, variation = 3) => [...Array(40)].map((_, i) => houseStyle({ family, variation }, x, z, height, i / 40));
  const only = (kinds, allowed) => assert(kinds.every((k) => allowed.map((n) => styles[n]).includes(k)), kinds.join());
  only(at(facade.ornate, 1607, 835, 22), ["jugend", "classic"]);
  only(at(facade.ornate, 1607, 835, 22, 0), ["granite"]);
  only(at(facade.ornate, 749, 535, 11), ["empire", "classic"]);
  only(at(facade.plaster, -1160, -1079, 18), ["funkis", "stucco"]);
  only(at(facade.modernBrick, -1326, 2100, 25), ["modern"]);
  // The register calls rendered brick by the name of brick.
  only(at(facade.brick, 1607, 835, 22, rendered), ["jugend", "classic"]);
  only(at(facade.brick, 1607, 835, 22, 1), ["brick"]);
});
