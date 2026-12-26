import { WebGLRenderer, LinearSRGBColorSpace } from "three";
import { compactDevice, checkGraphics, smoothTouch } from "./device.js";
import "./lit-shader.js";
import { closedFirst } from "./closed-first.js";

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
// Only geometry needs multisampling. The final canvas receives a single
// full-screen triangle, including when adaptive quality skips the effects.
const smooth = !compactDevice() || smoothTouch;
// With WebGPU the page has opened a context before the app (gpu/start.js): it
// has the methods of WebGL2 and draws with WebGPU. `own` also brings what takes
// the place of the waiting that only WebGL needs.
export const own = globalThis.hslStart;
export const renderer = new WebGLRenderer({
  canvas: document.getElementById("city"),
  context: own?.context,
  antialias: false,
  // A smooth scene keeps its depth in the multisampled target.
  depth: !smooth,
  powerPreference: "default",
});
if (globalThis.hslFaults) hslFaults.renderer = renderer;
renderer.setOpaqueSort(closedFirst);
renderer.sceneSamples = smooth ? Math.min(4, renderer.capabilities.maxSamples) : 0;
checkGraphics(own?.context.card);

// Map shaders emit display colours themselves, including displayMaterial
// and the route stripes. Keep the compact canvas and the idle terrain
// target on the same Three.js program key. Both use an sRGB drawing buffer.
if (compactDevice()) renderer.outputColorSpace = LinearSRGBColorSpace;
