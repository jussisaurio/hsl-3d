import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";

globalThis.matchMedia = () => ({ matches: true });
Object.defineProperty(globalThis, "navigator", { value: { hardwareConcurrency: 6 }, configurable: true });
globalThis.location = { search: "?no-air" };
const { renderCity } = await import("../optics.js");

const scene = new T.Scene(), camera = new T.PerspectiveCamera(45, 390 / 844, 1, 9000);
let output = null, drawn = [];
const renderer = {
  domElement: { width: 480, height: 1039 }, sceneSamples: 4, capabilities: { maxSamples: 4 },
  properties: { get: () => ({}) }, info: { programs: [] }, compile() {}, getContext: () => ({ whole: async () => {} }),
  getScissorTest: () => false, setScissorTest() {}, getScissor: (to) => to, setScissor() {},
  getRenderTarget: () => output, setRenderTarget(target) { output = target; },
  render(root) { drawn.push([root === scene ? "city" : "pass", output && [output.width, output.height], output]); },
};
// The camera turns, as it does under a finger.
function frame(quality) {
  drawn = [];
  camera.rotateY(0.01);
  camera.updateMatrixWorld();
  renderCity(renderer, scene, camera, quality);
  return drawn;
}

test("a phone gets the passes of the finished picture, in its own small size", async () => {
  globalThis.requestAnimationFrame = queueMicrotask;
  assert.equal(frame(0.77).length, 0, "its passes are not there yet");
  await new Promise((done) => setTimeout(done, 20));
  const [city, ...passes] = frame(0.77);
  assert.equal(city[0], "city");
  assert.equal(city[2].samples, 4);
  assert.deepEqual(city[1], [480, 1039], "no border that nothing would use");
  assert(city[2].resolveDepthBuffer);
  assert.deepEqual(passes.map(([, size]) => size), [[240, 520], [80, 174], [40, 87], null]);
});

test("a phone that is too slow for them draws the city and nothing else, and leaves its depth", () => {
  const [city, copy, ...rest] = frame(0.55);
  assert.equal(city[2].samples, 4);
  assert(!city[2].resolveDepthBuffer);
  assert.equal(copy[1], null);
  assert.equal(rest.length, 0);
  assert.equal(frame(0.77).length, 5, "and gets them back");
});
