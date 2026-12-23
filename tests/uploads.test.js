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

// A multi-atlas tile must not turn its single admission into a burst of
// eight texture uploads. Abandon pending uploads on a camera change.
const { stageMunicipal } = await import("../municipal.js");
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

// A cancelled survey owns all its bitmaps, including sheets that have not
// yet reached the GPU. Later uploads must use the texture held by the mesh.
const { mountMunicipal, disposeMunicipal } = await import("../municipal.js");
const { Group } = await import("three");
for (const limit of [3, 8]) {
  const entry = {
    key: "test",
    group: new Group(),
    ground: { material: { uniforms: {} } },
    x: 0, y: 0,
  };
  const sheets = Array.from({ length: 8 }, () => ({
    bitmap: { closes: 0, close() { this.closes++; } },
    vertices: new Float32Array(15),
    indices: new Uint16Array([0, 1, 2]),
    normals: new Int8Array(12),
    wall: new Float32Array(3).fill(-1),
    records: new Float32Array(256 * 3 * 4),
    recordRows: 1,
    min: [0, 0, 0], max: [1, 1, 1], center: [0, 0, 0], radius: 2,
  }));
  for (const sheet of sheets) sheet.boxes = surveyBounds(sheet.vertices);
  const uploaded = [];
  let releases = 0;
  await stageMunicipal(sheets, {
    initTexture(t) { uploaded.push(t); },
  }, () => uploaded.length < limit, (step) => {
    if (!step) {
      mountMunicipal(entry, sheets, null, null);
      for (const sheet of sheets)
        sheet.photo.addEventListener("dispose", () => releases++);
    }
    assert.equal(uploaded[step], entry.city[step].material.uniforms.photo.value);
  });
  assert.equal(uploaded.length, limit);
  disposeMunicipal(entry);
  assert.equal(releases, 8);
  assert(sheets.every((sheet) => sheet.bitmap.closes === 1));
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
    [{ bitmap: { id: 1 } }, { bitmap: { id: 2 } }],
    { initTexture: (tex) => order.push(tex.image.id) },
    () => true,
    undefined,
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
