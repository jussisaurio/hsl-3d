// What tells the kept list of draws that the city is another one: through renderAerial, as the page does it.
import assert from "node:assert/strict";
import test from "node:test";
import * as T from "three";
import { invalidateAerial, renderAerial, terrainLayer } from "../aerial-cache.js";
import { bumpSky, daylight } from "../lighting.js";

let full = 0, replays = 0, now = 0;
const canvas = { width: 1024, height: 600 }, scene = new T.Scene(), camera = new T.PerspectiveCamera();
const material = new T.ShaderMaterial(), windows = { value: 0 }, data = new Float32Array(1);
const program = { data, raw: new Uint8Array(data.buffer) };
const uniformsList = [{ id: "windows", addr: { at: 0, step: 1, of: 1, most: 1 }, setValue(_, v) { data[0] = v; } }];
const block = () => new T.Mesh(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(9), 3)), material);
let written;
const gl = {
  skipped: 0, tape: null,
  replay(tape) { replays++; written = new Float32Array(tape[0].raw.slice().buffer)[0]; return true; },
};
const renderer = {
  domElement: canvas, getContext: () => gl, getClearColor: (c) => c, getClearAlpha: () => 1, setClearColor() {}, setRenderTarget() {},
  properties: { get: () => ({ uniforms: { windows }, uniformsList }) },
  renderBufferDirect(eye, _, geometry) {
    uniformsList[0].setValue(gl, windows.value);
    gl.tape?.push({ d: { pipeline: 1, group: 1, buffers: [geometry], ranges: [0, 3] }, p: program, raw: program.raw.slice() });
  },
  render(root, eye) {
    if (root === scene) return;
    if (root !== terrainLayer) return root.onBeforeRender();
    full++;
    for (const mesh of root.children) if (mesh.visible) this.renderBufferDirect(eye, root, mesh.geometry, material, mesh, null);
  },
};
scene.add(terrainLayer);
terrainLayer.add(block());
// One picture, late enough that the city is drawn anew. Who drew it?
function picture() {
  const before = [full, replays];
  renderAerial(renderer, scene, camera, now += 1000);
  return full > before[0] ? "Three" : replays > before[1] ? "list" : "nobody";
}
const rest = () => { picture(); picture(); assert.equal(picture(), "list"); };

for (const [name, change] of Object.entries({
  "a new block": () => terrainLayer.add(block()),
  "a block that leaves": () => terrainLayer.remove(terrainLayer.children.at(-1)),
  "scenery that says so itself": invalidateAerial,
  "another sky or other weather": bumpSky,
  "day and night": () => { daylight.value = !daylight.value; },
  "a step of the quality": () => { canvas.width = 800; canvas.height = 470; },
  "a move of the eye": () => { camera.position.x++; camera.updateMatrixWorld(); },
  "another lens": () => { camera.zoom = 2; camera.updateProjectionMatrix(); },
})) test("Three draws after " + name + ", then the list again", () => {
  rest();
  change();
  assert.equal(picture(), "Three");
  rest();
});

test("windows that light up at dusk are written into the list", () => {
  rest();
  windows.value = 0.75;
  assert.equal(picture(), "list");
  assert.equal(written, 0.75);
});
