import { WebGLRenderer, ShaderMaterial, LinearSRGBColorSpace } from "three";
import { compactDevice, checkGraphics } from "./device.js";
import { litCompile, litKey } from "./lit-shader.js";

ShaderMaterial.prototype.onBeforeCompile = litCompile;
ShaderMaterial.prototype.customProgramCacheKey = litKey;

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
// Only geometry needs multisampling. The final canvas receives a single
// full-screen triangle, including when adaptive quality skips the effects.
const desktop = !compactDevice();
export const renderer = new WebGLRenderer({
  canvas: document.getElementById("city"),
  antialias: false,
  powerPreference: "default",
});
renderer.sceneSamples = desktop ? Math.min(4, renderer.capabilities.maxSamples) : 0;
checkGraphics(renderer.getContext());

// Map shaders emit display colours themselves, including displayMaterial
// and the route stripes. Keep the compact canvas and the idle terrain
// target on the same Three.js program key. Both use an sRGB drawing buffer.
if (compactDevice()) renderer.outputColorSpace = LinearSRGBColorSpace;
