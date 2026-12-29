import test from "node:test";
import assert from "node:assert/strict";
import { BufferAttribute, BufferGeometry, Mesh, PerspectiveCamera } from "three";
import { broadFirst, clusterReaches, shownFrom, widths } from "../broad-first.js";
import { surveyBounds } from "../survey-bounds.js";
import { clipSurvey } from "../survey-view.js";

// Strips of one length: a wall, a wire, a post and a wall again.
const strips = [3, .02, .3, 3], position = [], index = [];
for (const [i, w] of strips.entries()) {
  position.push(0, 0, i, 9, 0, i, 9, w, i, 0, w, i);
  index.push(4 * i, 4 * i + 1, 4 * i + 2, 4 * i, 4 * i + 2, 4 * i + 3);
}
const sorted = Uint16Array.from(index), ends = broadFirst(Float32Array.from(position), sorted);

test("the band includes its exact lower edge and rejects the next narrower strip", () => {
  for (const [k, width] of widths.entries()) for (const step of [-Number.EPSILON, 0, Number.EPSILON]) {
    const height = .9 * width + step;
    // The base is exactly two units long and the apex stands above its middle.
    const points = [0, 0, 0, 2, 0, 0, 1, height, 0];
    const ends = broadFirst(points, Uint32Array.of(0, 1, 2, 0, 0, 0));
    assert.equal(ends[k], step < 0 ? 0 : 3);
    assert.equal(ends.at(-1), 6);
  }
});

test("wide surfaces come first and nothing is lost or turned round", () => {
  const list = (from) => Array.from({ length: from.length / 3 }, (_, i) => [...from.slice(3 * i, 3 * i + 3)].join());
  assert.deepEqual(list(sorted).sort(), list(index).sort());
  assert.deepEqual([...sorted.slice(0, 12)].map((v) => v >> 2), [0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3]);
  assert.deepEqual([...ends], [12, 12, 12, 12, 18, 18, 18, 24]);
});
const shown = (list, away) => shownFrom(list, away, 757, 0, .4);
test("everything shows from close by, only what is wide from afar", () => {
  assert.equal(shown(ends, -20), 24);
  assert.equal(shown(ends, 20), 24);
  assert.equal(shown(ends, 200), 18);
  assert.equal(shown(ends, 1200), 12);
  for (let away = 0, last = Infinity; away < 5000; away += 10) {
    const now = shown(ends, away);
    assert(now <= last);
    last = now;
  }
  // A computer keeps the post twice as far as a phone.
  assert.equal(shownFrom(ends, 1200, 757, 0, .2), 18);
  // Nothing goes that is wider than 0.4 pixels.
  for (const [k, w] of widths.entries()) assert.equal(shown([1, 2, 3, 4, 5, 6, 7, 8], w * 757 / .4 - 1) > k + 1, true);
});

test("in a long mesh thin parts go where they are far and stay where they are near", () => {
  // Two walls, one near and one 400 m on, each with a bar of 10 cm. Whole clusters of 32.
  const position = [], index = [], wide = 32, put = (z, w) => { const n = position.length / 3; position.push(0, 0, z, 9, 0, z, 9, w, z); index.push(n, n + 1, n + 2); };
  for (const w of [9, .1]) for (const z of [-10, -400]) for (let i = 0; i < wide; i++) put(z, w);
  const places = Float32Array.from(position), list = Uint16Array.from(index), ends = broadFirst(places, list), boxes = surveyBounds(places, 3, list), g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(places, 3));
  g.setIndex(new BufferAttribute(list, 1));
  const mesh = new Mesh(g), eye = new PerspectiveCamera(60, 1, .1, 1000), ranges = [];
  clipSurvey(mesh, boxes, undefined, true);
  mesh.reaches = clusterReaches(new Float32Array(4), ends, 757, .12, .6);
  assert.deepEqual([...mesh.reaches].map((v) => v === Infinity), [true, true, false, false]);
  const look = () => {
    ranges.length = 0;
    mesh.onBeforeRender({ extensions: { get: () => ({ multiDrawElementsWEBGL: (_, counts, a, type, starts, b, n) => { for (let i = 0; i < n; i++) ranges.push([starts[a + i] / 2 / 96, counts[b + i] / 96]); } }) } }, null, eye, g, {});
    ranges.push([g.drawRange.start / 96, g.drawRange.count / 96]);
    mesh.onAfterRender({ getContext: () => ({}), info: { update() {} } }, null, eye, g, {});
    return ranges.reduce((n, [, count]) => n + count, 0);
  };
  assert.equal(look(), 3, "all but the far bars");
  mesh.reaches = undefined;
  assert.equal(look(), 4);
});
