// Mobile CPUs often expose eight cores even on devices with modest GPUs.
// Cache the input media query once, outside the render loop, so rotating
// a handset or resizing a desktop tab cannot churn the texture budget.
export const touchScreen =
  globalThis.matchMedia?.("(pointer: coarse) and (hover: none)")?.matches ===
  true;
export function compactDevice(device = navigator, touch = touchScreen) {
  return (
    integrated ||
    touch ||
    device.hardwareConcurrency <= 4 ||
    device.deviceMemory <= 4
  );
}

// Tiled graphics of phones and tablets resolve several samples in their own
// memory, for little time. The smallest devices lack the room for it.
export const smoothTouch = touchScreen && !(globalThis.navigator?.deviceMemory <= 2);

// A laptop may report many logical CPUs even with integrated graphics.
// Use the renderer string locally, only once, without storing identifiers.
export function modestGPU(name) {
  return /SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(
    name,
  );
}

let integrated = false;
export function checkGraphics(gl) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  integrated =
    !!info && modestGPU(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
}

// Static paint and stop labels are read back by WebGL. WebKit avoids a
// GPU round trip with this hint. Chrome was faster with its default.
export const textureReadback = globalThis.navigator?.vendor === "Apple Computer, Inc.";
