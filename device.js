// Mobile CPUs often expose eight cores even on devices with modest GPUs.
// Cache the input media query once, outside the render loop, so rotating
// a handset or resizing a desktop tab cannot churn the texture budget.
const touchScreen =
  globalThis.matchMedia?.("(pointer: coarse) and (hover: none)")?.matches ===
  true;
export function compactDevice(device = navigator, touch = touchScreen) {
  return touch || device.hardwareConcurrency <= 4 || device.deviceMemory <= 4;
}
