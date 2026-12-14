import assert from "node:assert/strict";
import { uploadSlot, gestureWork, deferDetail } from "./uploads.js";
const frames = [],
  admitted = [];
global.requestAnimationFrame = (f) => frames.push(f);
try {
  const requests = Array.from({ length: 5 }, (_, i) =>
    uploadSlot().then(() => admitted.push(i)),
  );
  for (let i = 0; i < 5; i++) {
    assert.equal(frames.length, 1);
    frames.shift()();
    await Promise.resolve();
    assert.equal(admitted.length, i + 1);
  }
  await Promise.all(requests);
  assert.deepEqual(admitted, [0, 1, 2, 3, 4]);
  assert.equal(frames.length, 0);
} finally {
  delete global.requestAnimationFrame;
}
console.log("Scene uploads spaced one per frame");

// A multi-atlas tile must not turn its single admission into a burst of
// eight texture uploads. Abandon pending uploads on a camera change.
const { stageMunicipal } = await import("./municipal.js");
global.requestAnimationFrame = (f) => frames.push(f);
try {
  const textures = [];
  const renderer = { initTexture: (tex) => textures.push(tex) };
  const parts = Array.from({ length: 8 }, (_, id) => ({ bitmap: { id } }));
  let wanted = true;
  const pending = stageMunicipal(parts, renderer, () => wanted);
  for (let i = 0; i < 8; i++) {
    assert.equal(frames.length, 1);
    frames.shift()();
    await Promise.resolve();
    assert.equal(textures.length, i + 1);
    assert.equal(parts[i].photo, textures[i]);
    assert.equal(textures[i].image, parts[i].bitmap);
    assert.equal(textures[i].flipY, false);
  }
  await pending;
  const aborted = stageMunicipal([{ bitmap: {} }], renderer, () => wanted);
  wanted = false;
  frames.shift()();
  await aborted;
  assert.equal(textures.length, 8);
  assert.equal(frames.length, 0);
} finally {
  delete global.requestAnimationFrame;
}
console.log(
  "Central tile warmed in eight separate frames, stale upload skipped",
);

global.requestAnimationFrame = (f) => frames.push(f);
try {
  const a = uploadSlot(),
    b = uploadSlot();
  frames.shift()(1000);
  await a;
  gestureWork(1010);
  frames.shift()(1030);
  assert.equal(frames.length, 1);
  gestureWork(1110);
  frames.shift()(1125);
  await b;
  assert.equal(frames.length, 0);
  assert.equal(deferDetail(1126), false);
  assert.equal(deferDetail(1150), true);
  assert.equal(deferDetail(1196), false);
} finally {
  delete global.requestAnimationFrame;
}

const { zoomWork, zooming, retainZoom, settlingZoom } = await import("./uploads.js");
zoomWork(2000);
assert.equal(deferDetail(2001), true);
assert.equal(zooming(2101), false);
for (let t = 2500; t <= 3300; t += 50) zoomWork(t);
assert.equal(zooming(3301), false);
zoomWork(3500);
assert.equal(zooming(3501), true);

assert.equal(settlingZoom(4119), true);
assert.equal(settlingZoom(4120), false);
assert.equal(retainZoom(6299), true);
gestureWork(6300);
assert.equal(retainZoom(6300), false);
for (let t = 7000; t <= 8600; t += 50) zoomWork(t);
assert.equal(settlingZoom(8600), false);
zoomWork(9000);
assert.equal(settlingZoom(9000), true);
