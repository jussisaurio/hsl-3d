import { mapFrame } from "./map-frame.js";

// The map occupies the paper between the masthead and legend. Canvas Y
// grows southward. The texture sample starts at the opposite edge.
export function posterLayout({
  width,
  height,
  left,
  top,
  mapWidth,
  mapHeight,
  scale,
  centreX = 0,
  centreZ = 0,
  insetX,
  insetY,
}) {
  if (
    ![
      width,
      height,
      left,
      top,
      mapWidth,
      mapHeight,
      scale,
      centreX,
      centreZ,
      insetX,
      insetY,
    ].every(Number.isFinite) ||
    scale <= 0 ||
    left < 0 ||
    top < 0 ||
    left + mapWidth > width ||
    top + mapHeight > height ||
    insetX < 0 ||
    insetY < 0 ||
    2 * insetX >= mapWidth ||
    2 * insetY >= mapHeight
  )
    throw new RangeError("Invalid shelter poster");
  const frame = mapFrame(
    centreX - mapWidth / (2 * scale),
    centreZ - mapHeight / (2 * scale),
    mapWidth / scale,
    mapHeight / scale,
  );
  const x = (worldX) => left + frame.u(worldX) * mapWidth;
  const y = (worldZ) => top + frame.v(worldZ) * mapHeight;
  return Object.freeze({
    width,
    height,
    left,
    top,
    mapWidth,
    mapHeight,
    scale,
    frame,
    x,
    y,
    covers(a, b) {
      return (
        x(a) > left + insetX &&
        x(a) < left + mapWidth - insetX &&
        y(b) > top + insetY &&
        y(b) < top + mapHeight - insetY
      );
    },
  });
}
export const shelterPoster = posterLayout({
  width: 1024,
  height: 1536,
  left: 26,
  top: 144,
  mapWidth: 972,
  mapHeight: 1280,
  scale: 0.4,
  insetX: 18,
  insetY: 20,
});
