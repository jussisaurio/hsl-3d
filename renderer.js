import { WebGLRenderer } from "three";
import { compactDevice, checkGraphics } from "./device.js";

// Pages evaluates this module as soon as Three loads, in parallel with
// downloading the larger application module. ES modules run only once.
export const renderer = new WebGLRenderer({
  canvas: document.getElementById("city"),
  antialias: !compactDevice(),
  powerPreference: "default",
});
checkGraphics(renderer.getContext());
