import { mapFrame, regionalMap } from "./map-frame.js";

// Canvas coordinates are logical pixels. The backing buffer may be scaled
// for device density without changing hit testing or geographic coverage.
export const pulseSize = Object.freeze({ width: 600, height: 400 });
export function pulseView({ x, z, span }, { width, height } = pulseSize) {
  const scale = width / span;
  const frame = mapFrame(
    x - span / 2,
    z - height / (2 * scale),
    span,
    height / scale,
  );
  return Object.freeze({
    x,
    z,
    span,
    width,
    height,
    scale,
    frame,
    screenX: (east) => (east - x) * scale + width / 2,
    screenY: (south) => (south - z) * scale + height / 2,
    contains: (east, south) =>
      Math.abs(east - x) <= frame.width / 2 &&
      Math.abs(south - z) <= frame.height / 2,
    pointer: (event, rect) => ({
      x: ((event.clientX - rect.left) * width) / rect.width,
      y: ((event.clientY - rect.top) * height) / rect.height,
    }),
  });
}
export const views = Object.freeze({
  core: pulseView({ x: 0, z: 0, span: 8400 }),
  city: pulseView({ x: 1000, z: -2750, span: 20100 }),
  region: pulseView({
    x: regionalMap.x(0.5),
    z: regionalMap.z(0.5),
    span: regionalMap.width,
  }),
});
