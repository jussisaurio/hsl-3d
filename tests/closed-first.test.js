import test from "node:test";
import assert from "node:assert/strict";
import { closedFirst, hasHoles } from "../closed-first.js";

let id = 0;
const item = (name, renderOrder = 0, material = {}, z = 0) => ({ name, groupOrder: 0, renderOrder, material: { id: ++id, ...material }, materialVariant: 0, z, id });
const holes = { fragmentShader: "void main(){if(a<.5)discard;}" }, names = (list) => list.sort(closedFirst).map(({ name }) => name).join(" ");

test("what has holes comes after houses and ground, and before the streets", () => {
  assert.equal(names([item("street", 1, holes), item("car", 0, holes), item("ground", .5), item("tree", 0, { alphaToCoverage: true }), item("wall"), item("lines", 1.5)]), "wall ground car tree street lines");
});
test("a place of its own stays, with holes or without", () => {
  assert.equal(names([item("wall"), item("cabin", -4, holes), item("pane", -2)]), "cabin pane wall");
});
test("one material stays together, the nearest first", () => {
  const brick = { id: 1 }, tin = { id: 2 }, of = (name, material, z) => ({ ...item(name, 0, {}, z), material });
  assert.equal(names([of("far brick", brick, 9), of("tin", tin, 1), of("near brick", brick, 2)]), "near brick far brick tin");
});
test("a word in a name is no hole", () => {
  assert.equal(hasHoles({ fragmentShader: "float discarded=1.;" }), false);
  assert.equal(hasHoles({}), false);
});
