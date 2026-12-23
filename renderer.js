import { WebGLRenderer, LinearSRGBColorSpace } from "three";
import { compactDevice, checkGraphics } from "./device.js";
import "./lit-shader.js";

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
// Only geometry needs multisampling. The final canvas receives a single
// full-screen triangle, including when adaptive quality skips the effects.
const desktop = !compactDevice();
// Without WebGL 2 there is no map. Say so on the title instead of failing
// behind it.
function graphics(options) {
  try {
    return new WebGLRenderer(options);
  } catch (error) {
    document.body.className = "failed";
    document.querySelector("#title small").textContent = document.getElementById("loading").textContent =
      "This map needs 3D graphics, and the browser could not start them. Turn on hardware acceleration, or try another browser.";
    throw error;
  }
}
export const renderer = graphics({
  canvas: document.getElementById("city"),
  antialias: false,
  // The desktop scene keeps its depth in the multisampled target.
  depth: !desktop,
  powerPreference: "default",
});
renderer.sceneSamples = desktop ? Math.min(4, renderer.capabilities.maxSamples) : 0;
checkGraphics(renderer.getContext());

// Map shaders emit display colours themselves, including displayMaterial
// and the route stripes. Keep the compact canvas and the idle terrain
// target on the same Three.js program key. Both use an sRGB drawing buffer.
if (compactDevice()) renderer.outputColorSpace = LinearSRGBColorSpace;
