import {
  regionPixels,
  regionSheets,
  regionTiles,
} from "./domain/region-grid.js";
import { terrainMesh } from "./terrain-mesh.js";
// Keep the central 3 × 3 tiles at native density. Shrink the outer strips.
// Cuts sit on tile boundaries, which are also 64 m relief grid lines.
// A signed strip width keeps native pixels at the low (+) or high (-)
// edge. If the centre lies inside a sheet, use the whole image instead
// of applying a two-piece transform to a three-piece crop.
const first = -1,
  end = 2;
function nativeStrip(start) {
  const low = Math.max(first, start);
  const high = Math.min(end, start + regionTiles);
  if (low >= high) return 0;
  if (low === start) return high - low;
  if (high === start + regionTiles) return low - high;
  return null;
}
export const openingRegions = {};
export function openingPhotos() {
  const paths = [];
  // The opening camera also sees the first strip south of the centre.
  for (const { key, dx, dz } of regionSheets()) {
    if (nativeStrip(dx) === 0 || dz >= end + 1 || dz + regionTiles <= first)
      continue;
    if (!openingRegions[key]) paths.push("/region/" + key + ".webp");
  }
  return [
    ...Object.keys(openingRegions).map((key) => "/opening/" + key + ".webp"),
    ...paths,
  ];
}
for (const { key, dx, dz } of regionSheets()) {
  const x = nativeStrip(dx),
    z = nativeStrip(dz);
  if (x && z) openingRegions[key] = [x, z];
}
// Before the regional survey arrives every sample is exactly -2 m.
// Tile boundaries are also the only places where preview UV slopes change.
export const flatSteps = regionTiles;
export function flatRegion(span) {
  const geo = terrainMesh(span, flatSteps);
  const position = geo.attributes.position;
  for (let i = 0; i < position.count; i++) position.setY(i, -2);
  return geo;
}
export function regionAxis(native) {
  const full = Math.abs(native) * (regionPixels / regionTiles);
  const outer = regionPixels - full;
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
      const pixel = u * regionPixels;
      values[i] =
        (pixel <= split
          ? (pixel * edge) / split
          : edge + ((pixel - split) * (size - edge)) / (regionPixels - split)) /
        size;
    }
  }
  return values;
}
// Where the preview changes its scale. A triangle across such a line would bend it.
export function previewLines(key, steps) {
  const [x, z] = (openingRegions[key] ?? []).map((strip) => [(strip > 0 ? strip : regionTiles + strip) * steps / regionTiles]);
  return { columns: x, rows: z };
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
