import assert from "node:assert/strict";
import { countDraws, joinLoad } from "./gesture-load.js";

let calls = 0;
const ext = {
  multiDrawElementsInstancedWEBGL() { calls++; },
  multiDrawElementsWEBGL() { calls++; },
};
globalThis.WebGL2RenderingContext = class {
  canvas = { id: "city" };
  getExtension() { return ext; }
  beginQuery() {}
  endQuery() {}
  drawElementsInstanced() { calls++; }
};
globalThis.window = {};
globalThis.document = { timeline: { currentTime: 0 } };
countDraws();
const gl = new WebGL2RenderingContext();
gl.getExtension("WEBGL_multi_draw");
gl.getExtension("WEBGL_multi_draw");
const counts = [300, 6, 12, 90], instances = [100, 100, 2, 4, 100];
for (let t = 0; t < 100; t++) {
  document.timeline.currentTime = t;
  gl.beginQuery(0x88bf);
  gl.drawElementsInstanced(4, 9, 0, 0, 2);
  ext.multiDrawElementsInstancedWEBGL(4, counts, 1, 0, [], 0, instances, 2, 2);
  ext.multiDrawElementsWEBGL(4, counts, 1, 0, [], 0, 1);
  gl.endQuery(0x88bf);
  gl.drawElementsInstanced(4, 9, 0, 0, 5);
  assert.deepEqual(window.cityDraws.at(-1), [t, 3, 28]);
}
assert.equal(calls, 400);
const csv = ["timestamp", ...window.cityDraws.map(([t]) => t)].join("\n");
const samples = joinLoad(csv, window.cityDraws, [[0, 25, 30, 40], [80, 31, 32, 33]]);
assert.equal(samples.trim().split("\n").at(-1), "99,3,28,31,32,33");
