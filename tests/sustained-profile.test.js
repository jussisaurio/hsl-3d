import test from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { groupPasses, recordPasses } from "../tools/pass-probe.js";

// The browser gets the probe alone, with no access to the script's imports.
function monitor(timestamps = true) {
  const timeline = { currentTime: 123.45678 };
  const gl = {
    device: { features: new Set(timestamps ? ["timestamp-query"] : []) },
    counts: { draws: 0 }, seen: 0,
    passed() { this.seen++; },
    drawElementsInstanced(mode, count, type, offset, instances) {
      if (instances) this.counts.draws++;
    },
  };
  const page = { HSL_GL: gl, document: { timeline } };
  runInNewContext("(" + recordPasses + ")()", page);
  return { gl, timeline, frames: page.gpuPasses };
}

test("the WebGPU probe groups passes by the encoding frame and counts indexed mirror instances", () => {
  const { gl, timeline, frames } = monitor();
  gl.drawElementsInstanced(4, 600, 0x1403, 0, 3);
  gl.passed({ w: 1024, h: 1024, depthFormat: "depth32float" });
  gl.drawElementsInstanced(4, 12, 0x1403, 0, 1);
  gl.drawElementsInstanced(1, 120, 0x1403, 0, 4);
  gl.passed({ w: 320, h: 192 });
  gl.drawElementsInstanced(4, 30, 0x1403, 0, 2);
  gl.passed({ w: 320, h: 192 });
  gl.passed({ w: 1024, h: 1024, depthFormat: "depth16unorm" });
  timeline.currentTime = 140;
  gl.passed({ w: 2048, h: 2048, depthFormat: "depth32float" });
  timeline.currentTime = 157;
  gl.passed({ w: 640, h: 384 });
  gl.passed({ w: 2048, h: 2048, depthFormat: "depth16unorm" });
  assert.equal(gl.seen, 7, "the previous pass observer still runs");
  assert.equal(frames.length, 3);
  const { groups, reflected } = groupPasses([
    { timestamp: 123.457, gpu: 3.5 }, { timestamp: 140, gpu: 2 }, { timestamp: 157, gpu: 4 },
    { timestamp: 174, gpu: undefined },
  ], frames);
  assert.deepEqual([...groups], [[12, [3.5]], [0, [2]], [3, [4]]]);
  assert.deepEqual(reflected, { frames: 2, mean: 12 });
});

test("missing WebGPU measurements and unmatched frame times still fail", () => {
  assert.throws(() => monitor(false), /timestamp-query/);
  assert.throws(() => groupPasses([], []), /No GPU samples/);
  assert.throws(() => groupPasses([{ timestamp: 7, gpu: 1 }], [[6, 0, 0]]), /Unmatched GPU sample at 7/);
});
