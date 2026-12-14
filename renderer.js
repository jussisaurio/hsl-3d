import { WebGLRenderer, LinearSRGBColorSpace } from "three";
import { compactDevice, checkGraphics } from "./device.js";

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
export const renderer = new WebGLRenderer({
  canvas: document.getElementById("city"),
  antialias: !compactDevice(),
  powerPreference: "default",
});
checkGraphics(renderer.getContext());

// Map shaders emit display colours themselves, including displayMaterial
// and the route stripes. Keep the compact canvas and the idle terrain
// target on the same Three.js program key. Both use an sRGB drawing buffer.
if (compactDevice()) renderer.outputColorSpace = LinearSRGBColorSpace;
