import assert from "node:assert/strict";
import { surveyBounds } from "../survey-view.js";
import { uploadSlot, gestureWork, deferDetail } from "../uploads.js";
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

// A tile of many sheets must not turn its single admission into a burst of
// uploads. Abandon the rest on a camera change.
const { stageMunicipal } = await import("../municipal.js");
global.requestAnimationFrame = (f) => frames.push(f);
try {
  const steps = [], parts = Array.from({ length: 8 }, () => ({}));
  let wanted = true;
  const pending = stageMunicipal(parts, {}, () => wanted, (step) => steps.push(step));
  for (let i = 0; i < 8; i++) {
    assert.equal(frames.length, 1);
    frames.shift()();
    await Promise.resolve();
    assert.equal(steps.length, i + 1);
  }
  await pending;
  assert.deepEqual(steps, [0, 1, 2, 3, 4, 5, 6, 7]);
  const aborted = stageMunicipal([{}], {}, () => wanted, (step) => steps.push(step));
  wanted = false;
  frames.shift()();
  await aborted;
  assert.equal(steps.length, 8);
  assert.equal(frames.length, 0);
} finally {
  delete global.requestAnimationFrame;
}
console.log("Central tile warmed in eight separate frames, stale upload skipped");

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

const { zoomWork, zooming, retainZoom, settlingZoom } = await import("../uploads.js");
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

// A second ride may evict a page while its replacement texture is in flight.
const { stagePhoto } = await import("../ortho.js");
const { Texture } = await import("three");
for (const mode of ["complete", "evict", "abort", "error"]) {
  const controller = new AbortController();
  let closes = 0, releases = 0, rows = 0;
  const texture = new Texture({ width: 3072, height: 3072, close() { closes++; } });
  texture.addEventListener("dispose", () => releases++);
  const renderer = {
    initTexture(t) { assert.equal(t.source.dataReady, false); },
    copyTextureToTexture(source, target, region, offset) {
      assert.equal(offset.y, rows);
      assert.equal(region.min.y, rows);
      rows = region.max.y;
      assert.equal(target.mipmapsAutoUpdate, rows === 3072);
      if (mode === "abort") controller.abort();
      if (mode === "error") throw Error("upload failed");
    },
  };
  const upload = stagePhoto(renderer, texture, controller.signal, () => mode !== "evict");
  if (mode === "error") await assert.rejects(upload, /upload failed/);
  else assert.equal(await upload, mode === "complete");
  if (mode === "complete") {
    assert.equal(rows, 3072);
    assert.equal(texture.source.dataReady, true);
  }
  assert.equal(closes, mode === "complete" ? 0 : 1);
  assert.equal(releases, closes);
}

// The sheets of a tile share one wall table and one roof table. Numbers
// are moved to each sheet's own rows, and both tables leave with the tile.
const { mountMunicipal, disposeMunicipal } = await import("../municipal.js");
const { roofRow, roofTexels } = await import("../roof-kinds.js");
const { recordFloats } = await import("../wall-record.js");
const { Group } = await import("three");
{
  const entry = { key: "test", group: new Group(), ground: { material: { uniforms: {} } }, x: 0, y: 0 };
  const sheets = Array.from({ length: 8 }, (_, n) => {
    const roofs = new Float32Array(roofRow * 4);
    roofs[0] = 100 + n;
    roofs[2 * 4 + 3] = roofTexels * 32 + 1;
    roofs[roofTexels * 4] = 200 + n;
    return {
      vertices: new Float32Array(15),
      indices: new Uint16Array([0, 1, 2]),
      normals: new Int8Array(12),
      wall: new Float32Array([-1, 0, -2]),
      records: new Float32Array(256 * recordFloats), recordRows: 1,
      roofs, roofRows: 1, planes: 1,
      kit: { matrix: new Float32Array(0), paint: new Float32Array(0), counts: [0, 0, 0, 0, 0] },
      min: [0, 0, 0], max: [1, 1, 1], center: [0, 0, 0], radius: 2,
    };
  });
  for (const sheet of sheets) sheet.boxes = surveyBounds(sheet.vertices);
  mountMunicipal(entry, sheets, null);
  assert.equal(entry.city.length, 8);
  const { walls, roofs } = entry.tables;
  const { data } = roofs.image;
  assert.equal(walls.image.height, 8, "each sheet keeps its own row of walls");
  for (const [n, sheet] of sheets.entries()) {
    assert.equal(sheet.wall[0], -1);
    assert.equal(sheet.wall[1], n * 256);
    const at = (-2 - sheet.wall[2]) * roofTexels * 4;
    assert.equal(data[at], 100 + n);
    assert.equal(data[Math.floor(data[at + 11] / 32) * 4], 200 + n);
    const { uniforms } = entry.city[n].material;
    assert.equal(uniforms.wallRecords.value, walls);
    assert.equal(uniforms.roofRecords.value, roofs);
  }
  let releases = 0;
  for (const table of [walls, roofs]) table.addEventListener("dispose", () => releases++);
  disposeMunicipal(entry);
  assert.equal(releases, 2);
}

// A skipped idle draw must not transfer two newly assigned aerial previews
// on the first input frame. Compiling a material alone does not bind the tile’s base texture.
const {updateOrtho,orthoUniforms,disposeOrtho}=await import("../ortho.js");
const {surveyVariant}=await import("../domain/survey-landmarks.js");
assert.equal(surveyVariant("9327-4742"), "WEST_OFFICES");
assert.equal(surveyVariant("9329-4744"), "SUOMENLINNA");
assert.equal(surveyVariant("9326-4743"), "WEST_TERMINAL");
assert.equal(surveyVariant("9327-4743"), "");
const origFetch=global.fetch, origBitmap=global.createImageBitmap;
global.fetch=async()=>new Response("preview");
global.createImageBitmap=async()=>({close(){}});
global.requestAnimationFrame=f=>frames.push(f);
try {
  const tiles=[-1,0,1].map(x=>({x,y:0,key:(9327+x)+"-4742",ground:{material:{uniforms:{...orthoUniforms(),base:{value:{}}}}}}));
  const known=new Set(tiles.map(s=>s.ground.material));
  for(const s of tiles.slice(0,2))known.add(s.ground.material.uniforms.base.value);
  const bound=[];
  const renderer={properties:known,initTexture:tex=>bound.push(tex)};
  for(const s of tiles)updateOrtho(s,600,600,1200,renderer);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(bound.length,0);
  for(const [i,s] of tiles.entries()){
    assert.equal(frames.length,1);
    frames.shift()(10000+i*17);
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(bound.length,Math.min(i+1,2));
    assert.equal(s.photoSize,1024);
    if(i<2)assert.equal(bound[i],s.ground.material.uniforms.aerial.value);
    disposeOrtho(s);
  }
  assert.equal(frames.length,0);
} finally {
  global.fetch=origFetch;
  if(origBitmap)global.createImageBitmap=origBitmap;
  else delete global.createImageBitmap;
  delete global.requestAnimationFrame;
}

// A pinch can start with ordinary work already waiting. Only the opening
// tile can advance through it, and it must still respect transfer spacing.
global.requestAnimationFrame = (f) => frames.push(f);
try {
  const order = [];
  const background = uploadSlot().then(() => order.push("background"));
  const opening = stageMunicipal(
    [{}, {}],
    {},
    () => true,
    (step) => order.push(step + 1),
    true,
  );
  for (const t of [12000, 12016, 12032, 12048, 12064, 12130]) {
    zoomWork(t);
    assert.equal(frames.length, 1);
    frames.shift()(t);
    await Promise.resolve();
    assert.deepEqual(order, t < 12064 ? [1] : [1, 2]);
  }
  await opening;
  assert.equal(frames.length, 1);
  frames.shift()(12231);
  await background;
  assert.deepEqual(order, [1, 2, "background"]);
  assert.equal(frames.length, 0);
} finally {
  delete global.requestAnimationFrame;
}

const { rideUploadCut } = await import("../uploads.js");
global.requestAnimationFrame = (f) => frames.push(f);
try {
  const started = [];
  const transfer = (name, initial = false) =>
    uploadSlot(125, initial).then(() => started.push(name));
  const pending = [transfer("street"), transfer("photo"), transfer("roof")];
  rideUploadCut(15000);
  const step = async (now) => {
    assert.equal(frames.length, 1);
    frames.shift()(now);
    await Promise.resolve();
  };
  await step(15000);
  assert.deepEqual(started, []);
  pending.push(transfer("opening", true));
  await step(15016);
  await step(15160);
  assert.deepEqual(started, ["opening"]);
  await step(15181);
  await step(15220);
  assert.deepEqual(started, ["opening", "street"]);
  await step(15310);
  assert.deepEqual(started, ["opening", "street", "photo"]);
  for (const t of [15400, 15500, 15600, 15700, 15800]) {
    rideUploadCut(t);
    await step(t);
  }
  assert.equal(frames.length, 0);
  await Promise.all(pending);
  assert.equal(started.at(-1), "roof");
} finally {
  delete global.requestAnimationFrame;
}
