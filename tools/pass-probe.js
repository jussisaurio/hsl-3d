import assert from "node:assert/strict";

// Run in the page after the WebGPU context is ready. The monitor already
// times submissions, possibly several per frame. Observe their passes when
// encoded, before the timestamps return asynchronously in later frames.
export function recordPasses() {
  const gl = globalThis.HSL_GL;
  if (!gl?.device?.features.has("timestamp-query")) throw Error("WebGPU pass profiling needs timestamp-query");
  const frames = globalThis.gpuPasses = [];
  const { passed, drawElementsInstanced } = gl;
  let triangles = 0;
  // Pass records alone cannot distinguish an instanced draw of one copy
  // from an ordinary indexed draw. Count the same calls as the WebGL probe.
  gl.drawElementsInstanced = function (mode, count, type, offset, instances) {
    const before = gl.counts.draws;
    drawElementsInstanced.call(this, mode, count, type, offset, instances);
    if (mode === 4 && gl.counts.draws > before) triangles += count * instances / 3;
  };
  gl.passed = function (pass) {
    passed?.call(this, pass);
    const { w, h, depthFormat } = pass;
    const time = document.timeline.currentTime;
    let frame = frames.at(-1);
    if (frame?.[0] !== time) frames.push(frame = [time, 0, 0]);
    if ((w === 640 && h === 384) || (w === 320 && h === 192)) {
      frame[1] |= w === 640 ? 1 : 4;
      frame[2] += triangles;
    } else if (w === h && depthFormat === "depth16unorm") {
      // The city light field can have the same size as the sun map.
      if (w === 2048) frame[1] |= 2;
      if (w === 1024) frame[1] |= 8;
    }
    triangles = 0;
  };
}

export function groupPasses(rows, frames) {
  // The frame monitor writes the animation frame timestamp to three decimals.
  const at = new Map(frames.map(([t, mask, triangles]) => [+t.toFixed(3), { mask, triangles }]));
  const groups = new Map();
  let n = 0, total = 0;
  for (const { timestamp, gpu } of rows) {
    const frame = at.get(timestamp);
    if (frame?.mask & 5) { n++; total += frame.triangles; }
    if (!gpu) continue;
    assert(frame, "Unmatched GPU sample at " + timestamp);
    if (!groups.has(frame.mask)) groups.set(frame.mask, []);
    groups.get(frame.mask).push(gpu);
  }
  assert(groups.size, "No GPU samples in the measured pan");
  return { groups, reflected: { frames: n, mean: n ? Math.round(total / n) : 0 } };
}
