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
