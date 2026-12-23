import assert from "node:assert/strict";
import { orthoUniforms, updateOrtho, disposeOrtho } from "../ortho.js";

const live = new Set(),
  requests = [];
globalThis.fetch = async (path, { signal }) => {
  requests.push(path);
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
const tick = () => new Promise((resolve) => setImmediate(resolve));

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

// A tile that leaves while its preview is on the way closes what arrives.
const leaving = { x: 0, y: 0, key: "9327-4742", ground: { material: { uniforms: orthoUniforms() } } };
updateOrtho(leaving, 608, 608, 1000);
disposeOrtho(leaving);
await tick();
assert.equal(live.size, 0);
assert(!leaving.photoSize);
