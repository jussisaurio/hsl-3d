import { WebGLRenderer, LinearSRGBColorSpace } from "three";
import { compactDevice, checkGraphics, smoothTouch } from "./device.js";
import "./lit-shader.js";
import { report, start } from "./gpu/door.js";

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
// Only geometry needs multisampling. The final canvas receives a single
// full-screen triangle, including when adaptive quality skips the effects.
const smooth = !compactDevice() || smoothTouch;
const canvas = document.getElementById("city");
// Before anything here can fail.
if (globalThis.hslFaults) report().then(({ showReport }) => showReport());
// With ?webgpu Three.js is given a WebGL2 context that draws with WebGPU.
let context;
// What takes the place of the waiting that only WebGL needs.
export let own;
if (globalThis.hslGPU) {
  own = await start();
  const { openContext, keepCard, openCard, NoWebGPU } = own;
  try { context = await openContext(canvas); } catch (error) {
    if (error instanceof NoWebGPU) globalThis.hslRefuse?.();
    throw error;
  }
  const { device } = context;
  keepCard({ canvas, context, device, again: () => openCard({ wish: [...device.features] }), giveUp: () => location.reload() });
}
export const renderer = new WebGLRenderer({
  canvas,
  context,
  antialias: false,
  // A smooth scene keeps its depth in the multisampled target.
  depth: !smooth,
  powerPreference: "default",
});
renderer.sceneSamples = smooth ? Math.min(4, renderer.capabilities.maxSamples) : 0;
checkGraphics(renderer.getContext());
// The first question about an extension waits until the driver has done all it
// was given, 0.7 s of the main thread while shaders build. Now it is idle.
renderer.extensions.has("WEBGL_multi_draw");

// Map shaders emit display colours themselves, including displayMaterial
// and the route stripes. Keep the compact canvas and the idle terrain
// target on the same Three.js program key. Both use an sRGB drawing buffer.
if (compactDevice()) renderer.outputColorSpace = LinearSRGBColorSpace;
