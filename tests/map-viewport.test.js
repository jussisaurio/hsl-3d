// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { mountMapViewport } from "../presentation/map-viewport.js";

function fixture(compact = false) {
  const visual = Object.assign(new EventTarget(), { width: 300, height: 150 });
  const queries = [];
  const host = Object.assign(new EventTarget(), {
    visualViewport: visual,
    devicePixelRatio: 1,
    matchMedia(query) {
      const match = Object.assign(new EventTarget(), { query });
      queries.push(match);
      return match;
    },
  });
  const canvas = { width: 300, height: 150, style: {} };
  const city = { style: {} },
    root = { style: {} };
  const camera = new PerspectiveCamera(55, 1);
  const sizes = [],
    transforms = [],
    wakes = [];
  const renderer = {
    domElement: city,
    setDrawingBufferSize(...args) {
      sizes.push(args);
    },
  };
  const view = mountMapViewport({
    host,
    root,
    camera,
    compact,
    initialQuality: 1,
    context: {
      canvas,
      setTransform(...args) {
        transforms.push(args);
      },
    },
    renderer,
    wake() {
      wakes.push(true);
    },
  });
  return {
    view,
    renderer,
    visual,
    host,
    queries,
    canvas,
    city,
    root,
    camera,
    sizes,
    transforms,
    wakes,
  };
}

test("a canvas already matching the CSS dimensions still initializes projection and input", () => {
  const { view, visual, canvas, city, root, camera, sizes, transforms, wakes } =
    fixture();
  assert.equal(camera.aspect, 2);
  assert.deepEqual(transforms, [[1, 0, 0, 1, 0, 0]]);
  for (const element of [canvas, city, root])
    assert.equal(element.style.width, "300px");
  camera.setViewOffset(300, 150, 3, 7, 300, 150);
  Object.assign(visual, { offsetLeft: 4.5, offsetTop: 19 });
  visual.dispatchEvent(new Event("scroll"));
  assert.equal(root.style.left, "4.5px");
  const point = { clientX: 154.5, clientY: 94 };
  assert.deepEqual(
    [
      view.localX(point),
      view.localY(point),
      view.ndcX(point),
      view.ndcY(point),
    ],
    [150, 75, 0, 0],
  );
  assert.deepEqual([view.shiftX, view.shiftY], [3, 7]);
  assert.equal(wakes.length, 0);
  assert.deepEqual(sizes, [[300, 150, 1]]);
  Object.assign(visual, { width: 150, height: 300 });
  visual.dispatchEvent(new Event("resize"));
  assert.equal(view.shiftY, 0);
  assert.equal(camera.aspect, 0.5);
  assert.equal(wakes.length, 1);
});

test("density changes rearm across displays, quality changes only resize the city", () => {
  const { view, host, queries, canvas, camera, sizes, transforms, wakes } =
    fixture();
  camera.setViewOffset(300, 150, 3, 7, 300, 150);
  host.devicePixelRatio = 2;
  queries[0].dispatchEvent(new Event("change"));
  assert.equal(canvas.width, 480);
  assert.equal(queries[1].query, "(resolution: 2dppx)");
  view.setQuality(0.75);
  assert.equal(view.quality, 0.75);
  assert.equal(transforms.length, 2);
  assert.equal(view.shiftY, 7);
  host.devicePixelRatio = 1;
  queries[1].dispatchEvent(new Event("change"));
  assert.equal(wakes.length, 2);
  assert.deepEqual(sizes, [
    [300, 150, 1],
    [300, 150, 2],
    [300, 150, 0.83 * 1.6],
    [300, 150, 0.83],
  ]);
  assert.equal(canvas.width, 300);
});

test("hidden views retain valid bounds and disposal releases all resize sources", () => {
  for (const compact of [true, false]) {
    const { view, renderer, host, queries, visual, sizes } = fixture(compact);
    visual.width = 0;
    host.dispatchEvent(new Event("resize"));
    assert.equal(view.width, 300);
    Object.assign(visual, { width: 2000, height: 1000 });
    host.dispatchEvent(new Event("pageshow"));
    assert.deepEqual(sizes.at(-1), [
      2000,
      1000,
      compact ? Math.sqrt(1350000 / 2000000) : 1,
    ]);
    assert.equal(renderer.sceneShare, compact ? 1 : Math.sqrt(1950000 / 2000000));
    view.dispose();
    visual.width = 400;
    visual.dispatchEvent(new Event("resize"));
    host.dispatchEvent(new Event("focus"));
    queries[0].dispatchEvent(new Event("change"));
    assert.equal(queries.length, 1);
    assert.equal(sizes.length, 2);
  }
});

test("a desktop gives up the finer image first and pixels of the drawing next", () => {
  const { view, renderer, host, visual, sizes } = fixture();
  host.devicePixelRatio = 2;
  Object.assign(visual, { width: 1440, height: 900 });
  host.dispatchEvent(new Event("resize"));
  const drawn = () => sizes.at(-1)[2] * renderer.sceneShare;
  const full = Math.sqrt(1950000 / (1440 * 900));
  assert.equal(sizes.at(-1)[2], 2);
  assert(Math.abs(drawn() - full) < 1e-9);
  view.setQuality(0.92);
  assert(Math.abs(sizes.at(-1)[2] - full) < 1e-9);
  assert.equal(renderer.sceneShare, 1);
  view.setQuality(0.8);
  assert(Math.abs(drawn() - 0.88 * full) < 1e-9);
  // A large window stops at the memory limit.
  view.setQuality(1);
  Object.assign(visual, { width: 2560, height: 1440 });
  host.dispatchEvent(new Event("resize"));
  assert(Math.abs(sizes.at(-1)[2] ** 2 * 2560 * 1440 - 5200000) < 1);
});
