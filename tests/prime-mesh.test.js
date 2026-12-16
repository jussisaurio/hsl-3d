import assert from "node:assert/strict";
import { primeHiddenMesh } from "../prime-mesh.js";

const idle = [];
globalThis.window = { requestIdleCallback: (f) => idle.push(f) };
globalThis.document = { hidden: false };
const initial = {};
let target = initial,
  draws = 0,
  disposed = 0;
const mesh = { parent: {}, visible: false };
const renderer = {
  extensions: { has: () => true },
  compileAsync: async () => {},
  getRenderTarget: () => target,
  setRenderTarget: (value) => {
    target = value;
  },
  render(object) {
    draws++;
    assert.equal(object.visible, true);
    assert.equal(target.width, 1);
    target.addEventListener("dispose", () => disposed++);
    throw Error("test draw failure");
  },
};
async function prepare() {
  primeHiddenMesh(renderer, {}, {}, mesh);
  await Promise.resolve();
  return idle.shift();
}
try {
  assert.throws(await prepare(), /test draw failure/);
  assert.equal(target, initial);
  assert.equal(mesh.visible, false);
  assert.equal(disposed, 1);
  const stale = await prepare();
  mesh.visible = true;
  stale();
  assert.equal(draws, 1);
  assert.equal(mesh.visible, true);
  mesh.visible = false;
  const removed = await prepare();
  mesh.parent = null;
  removed();
  assert.equal(draws, 1);
} finally {
  delete globalThis.window;
  delete globalThis.document;
}
