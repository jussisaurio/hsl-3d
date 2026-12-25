import { monuments } from "./domain/monuments.js";
import { surfacePalette } from "./surface-palette.js";
import { assetFetch } from "./asset-url.js";

// Light outlines of all monuments, baked by bake-outlines.js, the hands of the
// station clock among them. They
// hold the place of a landmark until its model is built, and carry the
// skyline where its tile is not on the map. One mesh, one draw.
// Layout: header length, JSON header, then positions in decimetres (Int16),
// normals (Int8), finish bytes and indices (Uint16).
export function readOutlines(buffer, earlier) {
  const size = new DataView(buffer).getUint32(0, true);
  const { colours, parts, vertices, indices } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  let at = 4 + size;
  // Every component lies on its own as steps between neighbours. The typed
  // arrays wrap the sums back into range.
  const take = (Kind, n, size) => {
    const steps = new Kind(buffer.slice(at, at += n * size * Kind.BYTES_PER_ELEMENT)), list = new Kind(n * size);
    if (steps.length !== n * size) throw Error("Monument outlines cut short");
    for (let k = 0; k < size; k++) for (let i = 0; i < n; i++) list[i * size + k] = steps[k * n + i] + (i ? list[(i - 1) * size + k] : 0);
    return list;
  };
  const position = Float32Array.from(take(Int16Array, vertices, 3), (v) => v / 10), normal = take(Int8Array, vertices, 4);
  const finish = take(Uint8Array, vertices, 4), index = take(Uint16Array, indices, 1);
  // Add the outlines' colours to the shared palette.
  const palette = surfacePalette(256, earlier?.palette, earlier?.used), ids = colours.map((c) => palette.lookup(...c));
  for (let i = 0; i < finish.length; i += 4) finish[i] = ids[finish[i]];
  const known = new Map(monuments.map((site) => [site.id, site]));
  return {
    finishes: { palette: palette.palette, used: palette.used },
    sites: parts.map(({ site }) => known.get(site)),
    part: {
      outline: true, clock: true, x: 0, y: 0, z: 0, yaw: 0, center: [0, 30, 0], radius: 4000, index,
      parts: parts.map(({ site, centre, radius, range }) => ({ site, centre, radius, far: range, near: range, coarse: range[1] })),
      attributes: {
        position: { array: position, itemSize: 3 },
        normal: { array: normal, itemSize: 4, normalized: true },
        uv: { array: new Uint8Array(vertices * 2).fill(190), itemSize: 2, normalized: true },
        finish: { array: finish, itemSize: 4 },
      },
    },
  };
}
export async function outlines(finishes) {
  const response = await assetFetch("/monuments.bin");
  if (!response.ok) throw Error("Monument outlines " + response.status);
  return readOutlines(await response.arrayBuffer(), finishes);
}
