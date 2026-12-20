import { roofCells as size, roofStep } from "./domain/roof-grid.js";
// Plan sections of the downtown survey. One byte per occupied 2 m cell
// identifies the page containing the intersected facade.
export const levels = [8, 16, 24];
export { size };
export async function decodeSections(response, pages) {
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
  const bytes = await new Response(stream).arrayBuffer();
  if (
    bytes.byteLength !== 4 + size * size * levels.length ||
    new DataView(bytes).getUint32(0, true) !== signature(pages)
  )
    throw Error("Stale city sections");
  return new Uint8Array(bytes, 4);
}
export function signature(pages) {
  let h = 2166136261;
  for (const { key } of pages)
    for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

// Project horizontal rays through the screen. Count the first wall in
// each section, rather than counting a whole block through its neighbours.
export function frontage(grid, camera, street = false, view = camera.matrixWorld, shiftX = 0, shiftZ = 0) {
  const m = view.elements,
    x = m[12] + shiftX, z = m[14] + shiftZ,
    projection = camera.projectionMatrix.elements;
  const votes = new Map();
  // Compact street views have only two detail slots. Cast a short fan
  // through the actual phone viewport, including the wall beside the stop.
  const columns = street ? 25 : 49;
  const reach = street ? 46 : 470;
  for (let i = 0; i < columns; i++) {
    const u = ((i + 0.5) * 2) / columns - 1;
    const lateral = (u + projection[8]) / projection[0];
    const ax = m[0] * lateral - m[8],
      az = m[2] * lateral - m[10];
    const step = 1.6 / Math.hypot(ax, az);
    const dx = ax * step,
      dz = az * step;
    let pending = (1 << levels.length) - 1;
    for (let d = 1; d <= reach && pending; d++) {
      const a = Math.floor((x + d * dx) / roofStep),
        b = Math.floor((z + d * dz) / roofStep);
      if (a < 0 || b < 0 || a >= size || b >= size) continue;
      for (let j = 0; j < levels.length; j++) {
        if (!(pending & (1 << j))) continue;
        const id = grid[a + (b + j * size) * size];
        if (!id) continue;
        pending &= ~(1 << j);
        if (!street && d < 95) continue;
        // Retain the quay in front of taller blocks. The low slice
        // covers the ground floor and the visually prominent waterline.
        const weight =
          (j === 0 ? 1.95 : j === 1 ? 0.79 : 0.46) *
          (1 - 0.68 * u * u) *
          (street ? 2 * (1 - d / 60) : 1 - 0.00155 * d);
        votes.set(id - 1, (votes.get(id - 1) || 0) + weight);
      }
    }
  }
  return votes;
}
