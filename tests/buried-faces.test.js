import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry } from "three";
import { buriedFaces } from "../buried-faces.js";
import { straighten } from "../platforms.js";

const box = (x, y, z, w, h, d, angle = 0, tilt = 0) => ({ x, y, z, w, h, d, angle, tilt });

test("a side goes only if one other box holds all of it", () => {
  const wall = box(0, 5, 0, 10, 10, 1), sill = box(0, 5, .75, 2, .2, .5), wide = box(4.5, 5, .75, 2, .2, .5), loose = box(0, 8, 2, 1, 1, 1);
  assert.deepEqual(buriedFaces([wall, sill, wide, loose]), [0, 1 << 5, 0, 0], "the back of the sill, not of the one that sticks out");
  assert.deepEqual(buriedFaces([sill], [box(0, 5, 0, 10, 10, .05)]), [0], "a thin pane hides nothing");
  const turned = [box(100, 5, 50, 10, 10, 1, .7), box(100 + Math.sin(.7) * .75, 5, 50 + Math.cos(.7) * .75, 2, .2, .5, .7)];
  assert.deepEqual(buriedFaces(turned), [0, 1 << 5]);
  // The bits follow the index of the box.
  const { index, attributes: { normal } } = new BoxGeometry();
  [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach((n, i) => { for (let k = 0; k < 6; k++) assert.deepEqual([0, 1, 2].map((a) => normal.getComponent(index.getX(6 * i + k), a) + 0), n); });
});

test("rows of a platform go where both halves are straight", () => {
  const rows = (bend) => new Map([0, 4, 8, 12, 16, 20].map((z) => [z, [0, 1, 2, 3].map((x) => [x + (z === 12 ? bend : 0), z / 100, z])]));
  const [a, b] = [rows(0), rows(.02)];
  straighten([a, b]);
  assert.deepEqual([...a.keys()], [...b.keys()]);
  assert(b.has(12) && b.has(0) && b.has(20) && b.size < 6);
  const gap = rows(0);
  gap.set(8, null);
  straighten([gap]);
  assert.deepEqual([...gap.keys()], [0, 4, 8, 12, 20], "the ends beside a gap stay");
  const straight = rows(.005);
  straighten([straight]);
  assert.deepEqual([...straight.keys()], [0, 20]);
});
