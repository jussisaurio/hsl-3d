import test from "node:test";
import assert from "node:assert/strict";
import { below, cityWaits } from "../presentation/underground.js";

test("the streets wait for a ride, never for somebody on foot", () => {
  below.portal = Infinity;
  below.walk(true);
  assert(below.deep && !cityWaits());
  // The ride says every picture that nobody is aboard.
  below.deep = false;
  assert(below.deep);
  below.walk(false);
  assert(!below.deep);
  below.deep = true;
  assert(cityWaits());
  below.portal = 300;
  assert(!cityWaits());
  below.deep = false;
});

test("the crowd is drawn below ground only for somebody on foot", () => {
  const figure = {}, hall = {}, train = {};
  below.people(figure);
  below.add(hall);
  below.deep = true;
  below.show([train]);
  assert.deepEqual(below.scene.children, [hall, train]);
  below.deep = false;
  below.walk(true);
  assert.deepEqual(below.scene.children, [hall, figure]);
  below.walk(false);
  below.remove(hall);
});
