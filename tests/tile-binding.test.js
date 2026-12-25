// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, Mesh, PerspectiveCamera } from "three";
import { bindLater, bindTile, sendAhead, stopBinding } from "../presentation/tile-binding.js";

const camera = new PerspectiveCamera();
function stand(sceneSamples) {
  const program = { isReady: () => true, getUniforms: () => ({}) }, into = [];
  let target = null;
  return {
    into, sceneSamples, autoClear: true, capabilities: { maxSamples: 4 },
    properties: { get: () => ({ currentProgram: program }) },
    getRenderTarget: () => target,
    setRenderTarget(next) { target = next; },
    render: () => into.push(target),
  };
}

// A pipeline serves one kind of target. A tile that is prepared on the canvas
// builds them twice and leaves the canvas with a depth buffer.
test("pieces that arrive one by one are prepared for the target of the city", () => {
  const renderer = stand(4), entry = {};
  bindLater(entry, renderer, []);
  entry.bindings.push(new Mesh(new BoxGeometry()), new Mesh(new BoxGeometry()));
  bindTile(renderer, camera);
  bindTile(renderer, camera, true);
  assert.equal(entry.bindings.length, 0);
  assert.equal(renderer.into.length, 2);
  for (const target of renderer.into) assert.equal(target?.samples, 4);
  assert.equal(renderer.getRenderTarget(), null);
  stopBinding(entry);
  assert.equal(entry.staging, undefined);
});

test("a tile that has left is not prepared any more, and leaves the next one alone", () => {
  const renderer = stand(4), left = {}, next = {};
  bindLater(left, renderer, [new Mesh(new BoxGeometry())]);
  bindLater(next, renderer, [new Mesh(new BoxGeometry())]);
  stopBinding(left);
  bindTile(renderer, camera);
  assert.equal(renderer.into.length, 1);
  stopBinding(next);
  bindTile(renderer, camera);
  assert.equal(renderer.into.length, 1);
});

test("hidden pieces are sent before they are shown, and stay hidden", () => {
  const renderer = stand(4), meshes = [new Mesh(new BoxGeometry()), new Mesh(new BoxGeometry())];
  for (const mesh of meshes) mesh.visible = false;
  assert(sendAhead(renderer, camera, meshes));
  assert.deepEqual(renderer.into.map((target) => target.samples), [4, 4]);
  assert(meshes.every(({ visible }) => !visible));
  assert.equal(renderer.getRenderTarget(), null);
  // Not in the middle of another pass.
  renderer.setRenderTarget({});
  assert.equal(sendAhead(renderer, camera, meshes), false);
  assert.equal(renderer.into.length, 2);
});
