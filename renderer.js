import { WebGLRenderer, LinearSRGBColorSpace } from "three";
import { compactDevice, checkGraphics, smoothTouch } from "./device.js";
import "./lit-shader.js";

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
// Only geometry needs multisampling. The final canvas receives a single
// full-screen triangle, including when adaptive quality skips the effects.
const smooth = !compactDevice() || smoothTouch;
export const renderer = new WebGLRenderer({
  canvas: document.getElementById("city"),
  antialias: false,
  // A smooth scene keeps its depth in the multisampled target.
  depth: !smooth,
  powerPreference: "default",
});
renderer.sceneSamples = smooth ? Math.min(4, renderer.capabilities.maxSamples) : 0;
checkGraphics(renderer.getContext());
// The first question about an extension waits until the driver has done all it
// was given. Now it has nothing to do yet, while shaders build it takes 0.7 s.
renderer.extensions.has("WEBGL_multi_draw");

// Map shaders emit display colours themselves, including displayMaterial
// and the route stripes. Keep the compact canvas and the idle terrain
// target on the same Three.js program key. Both use an sRGB drawing buffer.
if (compactDevice()) renderer.outputColorSpace = LinearSRGBColorSpace;
