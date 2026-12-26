import assert from "node:assert/strict";
import test from "node:test";
import { carModel } from "../car-model.js";
import { indexVehicle, unpackVehicle } from "../fleet-buffers.js";
import { largeParts } from "../large-parts.js";
import { bodiesAreFar, farBody } from "../presentation/far-bodies.js";
import { model } from "../vehicle-model.js";

const box = ({ position }, list) => [0, 1, 2].map((e) => {
  const all = Array.from(list, (i) => position.array[(position.data?.stride ?? 3) * i + (position.offset ?? 0) + e]);
  return [Math.min(...all), Math.max(...all)];
});

test("a car of a few pixels has fourteen triangles and the outline of the others", () => {
  const speck = indexVehicle(carModel(4)), far = indexVehicle(carModel(3));
  assert.equal(speck.index.count / 3, 14);
  assert.deepEqual(Object.keys(speck.attributes), Object.keys(far.attributes));
  const [a, b] = [speck, far].map((g) => box(g.attributes, g.index.array));
  for (const e of [0, 1, 2]) for (const k of [0, 1]) assert(Math.abs(a[e][k] - b[e][k]) < 0.3, `${e} ${k}: ${a[e][k]} and ${b[e][k]}`);
});

test("vehicles from high above keep their outline and lose what is small", () => {
  for (const mode of ["bus", "tram", "train", "ferry"]) {
    const g = indexVehicle(model(mode, false)), less = largeParts(g.attributes, g.index.array);
    assert(less.length > 0 && less.length % 3 === 0 && less.length <= g.index.count);
    if (mode !== "ferry") assert(less.length < 0.62 * g.index.count, `${mode}: ${less.length / 3} of ${g.index.count / 3}`);
    const [a, b] = [less, g.index.array].map((list) => box(g.attributes, list));
    for (const e of [0, 2]) assert(Math.abs(a[e][1] - b[e][1]) < 0.7, `${mode} ${e}`);
  }
});

test("only a phone changes the bodies, and it changes them back", () => {
  assert(!bodiesAreFar(5000, 757, false) && !bodiesAreFar(300, 757, true) && bodiesAreFar(720, 757, true));
  const geometry = indexVehicle(model("tram", false)), mesh = { geometry };
  farBody(mesh, true);
  assert.notEqual(mesh.geometry, geometry);
  assert.equal(mesh.geometry.attributes.position, geometry.attributes.position);
  farBody(mesh, true);
  farBody(mesh, false);
  assert.equal(mesh.geometry, geometry);
});

test("the short list of a vehicle survives that its corners leave the page", () => {
  const { index, attributes } = indexVehicle(model("bus", false)), large = largeParts(attributes, index.array);
  const parts = Object.fromEntries(Object.entries(attributes).map(([name, { array, itemSize }]) => [name, { array, itemSize }]));
  const geometry = unpackVehicle({ index: index.array, attributes: parts, bounds: [0, 0, 0, 9], large }), mesh = { geometry };
  for (const part of [geometry.index, ...Object.values(geometry.attributes)]) part.onUploadCallback();
  assert(geometry.attributes.position.array.length < attributes.position.array.length);
  farBody(mesh, true);
  assert.deepEqual(mesh.geometry.index.array, large);
});
