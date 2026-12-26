// Mobile CPUs often expose eight cores even on devices with modest GPUs.
// Cache the input media query once, outside the render loop, so rotating
// a handset or resizing a desktop tab cannot churn the texture budget.
export const touchScreen =
  globalThis.matchMedia?.("(pointer: coarse) and (hover: none)")?.matches ===
  true;
// A telephone, not a tablet: about 750 rows for the height of the picture.
export const handheld = touchScreen && Math.min(globalThis.innerWidth, globalThis.innerHeight) < 600;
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
const roomyTouch = touchScreen && !(globalThis.navigator?.deviceMemory <= 2);
// Below this share of the pixels a phone goes without the passes, and from its
// next visit on without the samples. phone-pace.js measures the share and
// keeps it, then looks again on every visit.
export const phoneFloor = 0.6, pacePlace = "hsl3d-pace";
function slow() {
  try { return Number(localStorage[pacePlace] || 1) < phoneFloor; } catch { return false; }
}
// Nor does one that has lost its card, see gpu/card.js.
export const smoothTouch = roomyTouch && !slow() && !globalThis.hslStart?.less;
export const plainTouch = roomyTouch && !smoothTouch;

// A laptop may report many logical CPUs even with integrated graphics. WebGPU
// tells the family of the card, which is enough for Intel and for drawing without
// a card. AMD gives the same family to small and large cards, and some browsers
// say nothing: undefined then.
export function modestFamily({ vendor = "", architecture = "", isFallbackAdapter } = {}) {
  if (isFallbackAdapter || /swiftshader|warp|software/i.test(architecture)) return true;
  if (/apple|nvidia|qualcomm|arm|img|samsung/i.test(vendor)) return false;
  if (/intel/i.test(vendor) && architecture) return /^gen-(\d|11|12-?lp)$/i.test(architecture);
}
// The full name, for the others. Used here only, once, without storing it.
export function modestGPU(name) {
  return /SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(
    name,
  );
}

let integrated = false;
export function checkGraphics(card, name = cardName) {
  integrated = modestFamily(card) ?? modestGPU(name());
}
// Only WebGL tells it. The context is gone again at once.
function cardName() {
  try {
    const gl = new OffscreenCanvas(1, 1).getContext("webgl"), info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return name;
  } catch { return ""; }
}

// Static paint and stop labels are read back by WebGL. WebKit avoids a
// GPU round trip with this hint. Chrome was faster with its default.
export const textureReadback = globalThis.navigator?.vendor === "Apple Computer, Inc.";
