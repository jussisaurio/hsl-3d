import test from "node:test";
import assert from "node:assert/strict";
import { makeSmall } from "../gpu/small.js";
import { makeVolume } from "../gpu/volume.js";

// A new pipeline waits for those of the workers in Safari, and every picture with it.
test("The copies of every visit are asked for at the start, before a picture needs one", () => {
  const asked = [], thing = () => ({}), made = (recipe) => { asked.push(recipe); return { getBindGroupLayout: thing }; };
  const pass = { setPipeline() {}, setBindGroup() {}, setViewport() {}, draw() {}, end() {} };
  const device = { createSampler: thing, createShaderModule: thing, createBindGroupLayout: thing, createPipelineLayout: thing, createBindGroup: thing, createRenderPipeline: made };
  const encoder = () => ({ beginRenderPass: () => pass });
  const small = makeSmall(device, encoder), smaller = makeVolume(device, encoder), start = asked.length;
  assert(start > 0);
  small.copy({ from: {}, to: {}, format: navigator.gpu?.getPreferredCanvasFormat() ?? "bgra8unorm", flip: true });
  for (const format of ["rgba8unorm", "rgba8unorm-srgb", "r8unorm", "rg8unorm"]) small.copy({ from: {}, to: {}, format, linear: true });
  small.depth({ from: {}, to: {}, format: "depth32float", samples: 4 });
  smaller({ gpu: { createView: thing }, format: "rg8unorm", d: 4, levels: 2 });
  assert.equal(asked.length, start);
  small.copy({ from: {}, to: {}, format: "r16float" });
  assert.equal(asked.length, start + 1);
});

test("16-bit colours become the same four bytes as before, for every value", async () => {
  const { spread16 } = await import("../gpu/textures.js"), all = new Uint16Array(65536).map((_, i) => i), bytes = new Uint8Array(all.buffer);
  const even = spread16(bytes, true), five = spread16(bytes, false);
  for (let v = 0; v < 65536; v++) {
    const four = [12, 8, 4, 0].map((k) => (v >> k & 15) * 17), other = [11, 6, 1].map((k) => Math.trunc((v >> k & 31) * 255 / 31)).concat((v & 1) * 255);
    for (let c = 0; c < 4; c++) if (even[4 * v + c] !== four[c] || five[4 * v + c] !== other[c]) assert.fail("value " + v);
  }
});
