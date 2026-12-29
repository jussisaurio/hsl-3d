import { kitRow, kitTexels, reachOf } from "../roof-kinds.js";

const side = 76;

// Pack a whole tile on the worker, once the surveyed sheets have their final
// bounds. The picture draws a prefix of each plot, in order of visible range.
export function roofLayout(parts) {
  const stride = kitTexels * 4;
  let total = 0, west = Infinity, north = Infinity, east = -Infinity, south = -Infinity;
  for (const { kit, min, max } of parts) {
    total += kit.length / stride;
    west = Math.min(west, min[0]);
    north = Math.min(north, min[2]);
    east = Math.max(east, max[0]);
    south = Math.max(south, max[2]);
  }
  if (!total) return;
  const across = Math.max(1, Math.ceil((east - west) / side)), down = Math.max(1, Math.ceil((south - north) / side));
  const cell = (v, size) => Math.max(0, Math.min(size - 1, Math.floor(v / side)));
  // Keep the worker's sheets in place. Sort references, then copy each
  // fitting just once into its final texels. No per-piece arrays or views.
  const sheet = new Uint32Array(total), offset = new Uint32Array(total);
  const plot = new Uint16Array(total), reach = new Float32Array(total), order = new Uint32Array(total);
  const radius = new Float64Array(total), casts = new Uint8Array(total);
  let i = 0, shadows = 0;
  for (let j = 0; j < parts.length; j++) {
    const { kit } = parts[j];
    for (let o = 0; o < kit.length; o += stride, i++) {
      const w = Math.hypot(kit[o], kit[o + 1], kit[o + 2]);
      const h = Math.hypot(kit[o + 4], kit[o + 5], kit[o + 6]);
      const d = Math.hypot(kit[o + 8], kit[o + 9], kit[o + 10]);
      sheet[i] = j;
      offset[i] = o;
      order[i] = i;
      radius[i] = Math.hypot(w, h, d) / 2;
      if (Math.min(w, h, d) >= 0.5) { casts[i] = 1; shadows++; }
      reach[i] = reachOf(w, h, d, kit[o + 15]);
      plot[i] = cell(kit[o + 14] - north, down) * across + cell(kit[o + 12] - west, across);
    }
  }
  order.sort((a, b) => plot[a] - plot[b] || reach[b] - reach[a]);
  const rows = Math.ceil((total * kitTexels) / kitRow), data = new Float32Array(kitRow * rows * 4), reaches = new Float32Array(total);
  // Where a plot begins, what it holds, and the same for those that throw a shadow.
  const starts = [], boxes = [], wideStarts = [], shadowSlots = new Uint32Array(shadows);
  let now = -1, shadow = 0;
  for (let to = 0; to < total; to++) {
    const from = order[to], kit = parts[sheet[from]].kit, o = offset[from], half = radius[from];
    if (plot[from] !== now) {
      now = plot[from];
      starts.push(to);
      wideStarts.push(shadow);
      boxes.push(Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity);
    }
    for (let n = 0; n < stride; n++) data[to * stride + n] = kit[o + n];
    reaches[to] = reach[from];
    const b = boxes.length - 6, x = kit[o + 12], y = kit[o + 13], z = kit[o + 14];
    boxes[b] = Math.min(boxes[b], x - half);
    boxes[b + 1] = Math.min(boxes[b + 1], y - half);
    boxes[b + 2] = Math.min(boxes[b + 2], z - half);
    boxes[b + 3] = Math.max(boxes[b + 3], x + half);
    boxes[b + 4] = Math.max(boxes[b + 4], y + 2 * half);
    boxes[b + 5] = Math.max(boxes[b + 5], z + half);
    if (casts[from]) shadowSlots[shadow++] = to;
  }
  starts.push(total);
  wideStarts.push(shadow);
  return {
    data, reaches, shadowSlots, boxes: new Float32Array(boxes),
    starts: new Uint32Array(starts), wideStarts: new Uint32Array(wideStarts),
  };
}
