import assert from "node:assert/strict";
import { Box3, RepeatWrapping, Scene, Vector3 } from "three";
import { daylight } from "../lighting.js";
import {
  scrollSun,
  sunUniforms,
  updateSun,
  invalidateSun,
  thinLayer,
} from "../sunlight.js";

// Every logical cell must still point to the same world location after
// a move, even at the four intersections of physical texture seams.
for (let ox = 0; ox < 8; ox++)
  for (let oy = 0; oy < 8; oy++) {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const cells = new Set();
      scrollSun(dx, dy, ox, oy, (x, y, u, v, w, h) => {
        assert(u >= 0 && v >= 0 && u + w <= 8 && v + h <= 8);
        for (let i = 0; i < w; i++)
          for (let j = 0; j < h; j++) {
            assert.equal((x + i + ox) & 7, u + i);
            assert.equal((y + j + oy) & 7, v + j);
            const a = x + i + dx,
              b = y + j + dy;
            assert(a < 0 || a >= 8 || b < 0 || b >= 8);
            cells.add(8 * (v + j) + u + i);
          }
      });
      assert.equal(cells.size, 8);
    }
  }

Object.defineProperty(navigator, "hardwareConcurrency", {
  value: 8,
  configurable: true,
});
daylight.value = true;
let size = 2048;
let target,
  pixels,
  fail = false;
const scene = new Scene();
const canvas = new EventTarget();
const renderer = {
  domElement: canvas,
  getRenderTarget: () => target,
  setRenderTarget(value) {
    target = value;
  },
  render(object, camera) {
    assert.equal(object, scene);
    // With or without what is too thin for any but the nearest map.
    assert.equal(camera.layers.mask & ~(1 << thinLayer), 2);
    const { viewport, scissor, scissorTest } = target;
    assert(viewport.equals(scissor));
    assert.equal(scissorTest, viewport.z * viewport.w < size ** 2);
    pixels += viewport.z * viewport.w;
    if (fail) throw Error("interrupted");
  },
};
function move(x, y, expected, range = 1370, moving = false) {
  pixels = 0;
  drawSun(
    renderer,
    scene,
    185 + 128 * (x * 0.6 - y * 0.8 * Math.sqrt(1.81)),
    515 + 128 * (-x * 0.8 - y * 0.6 * Math.sqrt(1.81)),
    range,
    moving,
  );
  assert.equal(pixels / size ** 2, expected);
  assert.equal(target, undefined);
  assert.equal(scene.overrideMaterial, null);
}
function project() {
  const q = new Vector3(185, 10, 515)
    .applyMatrix4(sunUniforms.sunMatrix.value)
    .multiplyScalar(0.5)
    .addScalar(0.5);
  q.x += sunUniforms.sunScroll.value.x;
  q.y += sunUniforms.sunScroll.value.y;
  return q;
}
let drawSun = updateSun;
move(0, 0, 1);
assert.equal(sunUniforms.sunDepth.value.wrapS, RepeatWrapping);
const ref = project();
for (const [x, y] of [
  [1, 0],
  [1, 1],
  [0, 1],
  [0, 0],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [0, 0],
]) {
  move(x, y, 1 / 8);
  const delta = project().sub(ref);
  assert(Math.abs(delta.x - Math.round(delta.x)) < 1e-8);
  assert(Math.abs(delta.y - Math.round(delta.y)) < 1e-8);
  assert(Math.abs(delta.z) < 1e-8);
}
move(0, 0, 0);
invalidateSun();
move(1, 0, 1);
move(4, 0, 1);
fail = true;
assert.throws(() => move(3, 0, 1 / 8), /interrupted/);
fail = false;
assert.equal(target, undefined);
assert.equal(scene.overrideMaterial, null);
move(3, 0, 1);
move(3, 0, 1, 100);
move(4, 0, 1);
move(4, 1, 1 / 8);
move(4, 1, 1, 849);
move(3, 0, 1);
move(3, 0, 0);

// Returning to the anchor still leaves previously scissored strips in
// the map. A descending pinch must refresh them even during motion.
Object.defineProperty(navigator, "hardwareConcurrency", {
  value: 4,
  configurable: true,
});
const compact = await import("../sunlight.js?compact");
size = 1024;
drawSun = compact.updateSun;
move(0, 0, 1);
move(1, 0, 1 / 8, 1300);
move(0, 0, 1 / 8);
assert.equal(compact.sunUniforms.sunScroll.value.length(), 0);
move(0, 0, 1, 1299, true);
move(0, 0, 0, 1298, true);
move(1, 0, 1, 1299);
move(2, 0, 1, 900);
move(3, 0, 1 / 8);
compact.invalidateSun();
move(4, 0, 1);

// Penumbrae belong to street level. Aerial windows, whose texels are wider
// than any penumbra, must skip the extra taps.
{
  const soft = sunUniforms.sunSoft.value;
  size = 2048;
  drawSun = updateSun;
  daylight.value = true;
  invalidateSun();
  move(0, 0, 1, 60);
  assert(Math.abs(soft.x * 160 - 0.42) < 1e-9);
  invalidateSun();
  move(0, 0, 1, 200);
  assert(Math.abs(soft.x * 448 - 0.42) < 1e-9);
  assert(soft.y > 0 && soft.y < 0.01);
  invalidateSun();
  move(0, 0, 1, 700);
  assert.equal(soft.x, 0);
}

// A change with a place draws the cells of the map that it lies in and leaves the rest.
{
  size = 2048;
  drawSun = updateSun;
  daylight.value = true;
  let clock = performance.now();
  performance.now = () => (clock += 1000);
  const at = (x, z, half, low = 0, high = 20) => new Box3(new Vector3(185 + x - half, low, 515 + z - half), new Vector3(185 + x + half, high, 515 + z + half));
  // The corners of the box on the map, as its cells hold them.
  const cells = (box) => {
    const u = [], v = [];
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      const q = new Vector3(x, y, z).applyMatrix4(sunUniforms.sunMatrix.value).multiplyScalar(0.5).addScalar(0.5);
      u.push(q.x * 8);
      v.push(q.y * 8);
    }
    const span = (l) => [Math.max(0, Math.floor(Math.min(...l) - 0.01)), Math.min(8, Math.ceil(Math.max(...l) + 0.01))];
    const [a, b] = span(u), [c, d] = span(v);
    return Math.max(0, b - a) * Math.max(0, d - c) / 64;
  };
  invalidateSun();
  move(0, 0, 1);
  const matrix = sunUniforms.sunMatrix.value.clone();
  let some = 0;
  for (const [x, z, half] of [[0, 0, 20], [200, -100, 60], [-300, 250, 90], [0, 0, 2000], [5000, 5000, 100]]) {
    const box = at(x, z, half), share = cells(box);
    invalidateSun(false, box);
    move(0, 0, share);
    if (share > 0 && share < 1) some++;
    // Once is enough, and the map lies where it was.
    move(0, 0, 0);
    assert(matrix.equals(sunUniforms.sunMatrix.value));
  }
  assert(some >= 3);
  // A tower reaches farther along the map than a hut on the same ground.
  assert(cells(at(0, 0, 10, 0, 400)) > cells(at(0, 0, 10, 0, 5)));
  // Beside the map nothing is drawn, and the next strip is still enough.
  invalidateSun(false, at(5000, 5000, 100));
  move(1, 0, 1 / 8);
  // In a map that has moved around its ring as well, and in the middle of a pinch.
  const box = at(0, 0, 20);
  invalidateSun(false, box);
  move(1, 0, cells(box), 1370, true);
  // Something thin waits for the fingers.
  const pinch = (expected, moving) => {
    pixels = 0;
    updateSun(renderer, scene, 185 + 128 * 0.6, 515 - 128 * 0.8, 1370, moving);
    assert.equal(pixels / size ** 2, expected);
  };
  invalidateSun(true);
  pinch(0, true);
  pinch(0, true);
  pinch(1, false);
  pinch(0, false);
  // With a place it waits as well, and then draws only that.
  invalidateSun(true, box);
  pinch(0, true);
  pinch(cells(box), false);
  pinch(0, false);
  // A long pinch counts as one, also when the map may move again.
  const long = (expected, scaling) => {
    pixels = 0;
    updateSun(renderer, scene, 185 + 128 * 0.6, 515 - 128 * 0.8, 1370, false, 0, scaling);
    assert.equal(pixels / size ** 2, expected);
  };
  invalidateSun(true);
  long(0, true);
  long(1, false);
  // An empty place is no change.
  invalidateSun(false, new Box3());
  pinch(0, false);
}
