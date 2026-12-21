import assert from "node:assert/strict";
import { orthoUniforms, updateOrtho, disposeOrtho } from "../ortho.js";
import { stream } from "../ortho-stream.js";

// Exercise the real async scheduler with controllable fetch/decode and
// record which source a GPU page-table lookup would actually address.
const live = new Set(),
  requests = [],
  layers = [];
let stall;
globalThis.fetch = async (path, { signal }) => {
  requests.push(path);
  if (stall) await stall;
  signal.throwIfAborted();
  return new Response(path);
};
globalThis.createImageBitmap = async (blob, options) => {
  assert.equal(options.imageOrientation, "flipY");
  const image = {
    src: await blob.text(),
    width: options.resizeWidth,
    height: options.resizeWidth,
    close() {
      assert(live.delete(this));
    },
  };
  live.add(image);
  return image;
};
let allocations = 0,
  disposals = 0;
const renderer = {
  domElement: new EventTarget(),
  initTexture(t) {
    allocations++;
    t.addEventListener("dispose", () => disposals++);
    assert.equal(t.image.depth, 4);
  },
  copyTextureToTexture(source, target, region, layer) {
    layers[layer.z] = source.image.src;
  },
};
const tiles = [];
for (let y = -1; y <= 1; y++)
  for (let x = -1; x <= 1; x++) {
    const uniforms = orthoUniforms();
    const tile = {
      x,
      y,
      key: 9327 + x + "-" + (4742 + y),
      ground: { material: { uniforms } },
    };
    tiles.push({ ...tile, uniforms, update: stream(tile, renderer) });
  }
const tick = () => new Promise((resolve) => setImmediate(resolve));
async function move(x, z) {
  for (let n = 0; n < 4; n++) {
    for (const t of tiles) t.update(x, z);
    await tick();
  }
  const visible = new Set();
  for (const t of tiles) {
    let count = 0;
    t.uniforms.pageTable.value.forEach((value, i) => {
      if (!value) return;
      count++;
      const col = i % 4,
        row = 3 - (i >> 2);
      assert.equal(
        layers[value - 1],
        "/ortho/pages/" + t.key + "-" + (row * 4 + col) + ".webp",
      );
      visible.add([4 * t.x + col, 4 * t.y + row].join());
    });
    assert.equal(t.uniforms.resident.value, count);
  }
  assert.equal(visible.size, 4);
  assert.equal(live.size, 4);
  assert(visible.has([Math.floor(x / 304), Math.floor(z / 304)].join()));
}
await move(0, 0);
assert.equal(requests.length, 4);
await move(140, 0);
await move(160, 0);
assert.equal(requests.length, 4);
await move(190, 0);
assert.equal(requests.length, 6);
const before = layers.slice();
layers.fill(null);
renderer.domElement.dispatchEvent(new Event("webglcontextrestored"));
assert.deepEqual(layers, before);
let resume;
stall = new Promise((resolve) => {
  resume = resolve;
});
for (const t of tiles) t.update(600, 600);
assert.equal(requests.length, 8);
for (const t of tiles) t.update(-501, -501);
resume();
await tick();
stall = null;
for (const [x, z] of [
  [-501, -501],
  [1217, 1215],
  [200, 600],
  [190, 606],
  [0, 0],
])
  await move(x, z);
for (const t of tiles) t.update();
assert.equal(live.size, 0);
layers.fill(null);
renderer.domElement.dispatchEvent(new Event("webglcontextrestored"));
assert(layers.every((v) => v === null));

assert.equal(allocations, 1);
assert.equal(disposals, 0);
for (const t of tiles) {
  assert.equal(t.uniforms.patches.value, null);
  assert(t.uniforms.pageTable.value.every((x) => x === 0));
}
await new Promise((resolve) => setTimeout(resolve, 1850));
assert.equal(disposals, 1);

// The two preview sizes use a single compressed source per resident tile.
const preview = {x:0,y:0,key:"9327-4742",ground:{material:{uniforms:orthoUniforms()}}};
requests.length=0;
for(const width of [512,1024,512,1024]){
  updateOrtho(preview,width===512?3000:608,608,1000);
  await tick();
  assert.equal(preview.photoSize,width);
  assert.equal(live.size,1);
}
assert.deepEqual(requests,["/ortho/low/9327-4742.webp"]);
disposeOrtho(preview);
assert.equal(live.size,0);
assert.equal(preview.previewBlob,null);
console.log("Four preview LOD switches, one request, no retained bitmap or source after disposal");

// A cancelled dynamic import cannot restore a retired detail stream.
for (const dispose of [true, false]) {
  const tile = {
    x: 0, y: 0, key: "9327-4742", photoSize: 1024,
    ground: { material: { uniforms: orthoUniforms() } },
  };
  updateOrtho(tile, 608, 608, 100, renderer);
  assert(tile.loadingPatches);
  if (dispose) disposeOrtho(tile);
  else updateOrtho(tile, 608, 608, 1000, renderer);
  await tick();
  assert(!tile.patchUpdate);
  assert(!tile.loadingPatches);
}
