import assert from "node:assert/strict";
import { markerArt, placeOffset, markerOverlap } from "../markers.js";
let state = 7;
const random = () =>
  (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32;
const point = () => ({
  x: random() * 900,
  y: random() * 700,
  w: 18 + random() * 15,
});
const pins = Array.from({ length: 50 }, point),
  places = Array.from({ length: 7 }, point),
  dots = Array.from({ length: 1000 }, point);
for (let i = 0; i < 500; i++) {
  const { x, y, w } = point();
  const count = (dy) =>
    dots.filter((a) => Math.abs(a.x - x) < 55 && Math.abs(a.y - y - dy) < 12)
      .length;
  const expected = [0, -18, 18, -34, 34].reduce((best, dy) =>
    count(dy) < count(best) ? dy : best,
  );
  assert.equal(placeOffset({ x, y }, dots), expected);
  for (const wide of [true, false]) {
    assert.equal(
      markerOverlap(places, pins, x, y, w, wide),
      places.some(
        (a) => Math.abs(a.x - x) < w + 52 && Math.abs(a.y - y) < 24,
      ) ||
        pins.some(
          (a) =>
            Math.abs(a.x - x) < w + a.w + (wide ? 62 : 16) &&
            Math.abs(a.y - y) < (wide ? 85 : 51),
        ),
    );
  }
}

const painted = [], drawn = [];
globalThis.document = {
  createElement() {
    return {getContext: () => ({
      setTransform() {},
      strokeText() {},
      fillText(name) { painted.push(name); },
    })};
  },
};
const art = markerArt();
for (const x of [140, 140.25]) {
  art.district({ drawImage: (...args) => drawn.push(args) }, x, 80, "KAMPPI");
}
assert.deepEqual(painted, ["KAMPPI"]);
assert.equal(drawn[0][0], drawn[1][0]);
assert.equal(drawn[1][1] - drawn[0][1], .25);
for (const x of [90, 90.5]) {
  art.city({ drawImage: (...args) => drawn.push(args) }, x, 80, "LEPPÄVAARA");
}
assert.deepEqual(painted, ["KAMPPI","LEPPÄVAARA"]);
assert.equal(drawn[2][0], drawn[3][0]);
assert.equal(drawn[3][1] - drawn[2][1], .5);
delete globalThis.document;
