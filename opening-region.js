import { terrainMesh } from "./terrain-mesh.js";
// Each 1024 px backdrop spans 8 x 8 local tiles. Keep the 3 x 3 town
// centre at original texel density and shrink only the surrounding strips.
// Cuts sit on tile boundaries, which are also 64 m relief grid lines.
export const openingRegions = {
  "1165-592": [-2, -3],
  "1166-592": [1, -3],
};
// Before the regional survey arrives every sample is exactly -2 m.
// Tile boundaries are also the only places where preview UV slopes change.
export const flatSteps = 8;
export function flatRegion(span) {
  const geo = terrainMesh(span, flatSteps);
  const position = geo.attributes.position;
  for (let i = 0; i < position.count; i++) position.setY(i, -2);
  return geo;
}
export function regionAxis(native) {
  const full = Math.abs(native) * 128;
  const outer = 1024 - full;
  const size = full + outer / 8;
  const split = native > 0 ? full : outer;
  const edge = native > 0 ? full : outer / 8;
  return { size, split, edge };
}

// Keep the incoming photo and the mesh in the same coordinate system.
// Full-scale swaps use the exact UV formula of terrainMesh.
function axisTable(axis, steps) {
  const values = new Float64Array(steps + 1);
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    if (!axis) values[i] = u;
    else {
      const { split, edge, size } = axis;
      const pixel = u * 1024;
      values[i] =
        (pixel <= split
          ? (pixel * edge) / split
          : edge + ((pixel - split) * (size - edge)) / (1024 - split)) / size;
    }
  }
  return values;
}
export function mapRegion(geometry, steps, previewKey) {
  const axes = openingRegions[previewKey]?.map(regionAxis);
  const x = axisTable(axes?.[0], steps),
    z = axisTable(axes?.[1], steps);
  const uv = geometry.attributes.uv;
  let k = 0;
  for (let j = 0; j <= steps; j++)
    for (let i = 0; i <= steps; i++) {
      uv.array[k++] = x[i];
      uv.array[k++] = 1 - z[j];
    }
  uv.needsUpdate = true;
}
