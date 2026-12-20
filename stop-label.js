import { paintPanel } from "./stop-led.js";
export function printedLines(routes) {
  return routes.split(" ", 7).join(" ");
}
export function paintLabel(ctx, { mode, code, name, lines: routes }) {
  // Only the printed plate is space-limited. Keep the full register for boarding.
  routes = printedLines(routes);
  ctx.fillStyle = "#faf9ed";
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = mode === "tram" ? "#007d59" : "#007ac4";
  ctx.fillRect(0, 0, 128, 21);
  ctx.fillStyle = "white";
  ctx.font = "bold 14px Arial";
  ctx.fillText("HSL", 6, 16);
  ctx.fillText(code, 73, 16, 50);
  ctx.fillStyle = "#132b39";
  ctx.font = "bold 13px Arial";
  ctx.fillText(name, 5, 36, 117);
  ctx.font = "bold 18px Arial";
  ctx.fillText(routes, 5, 56, 117);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 64, 128, 64);
  const data = ctx.getImageData(0, 0, 128, 128).data;
  const words = new Uint32Array(data.buffer, data.byteOffset, 16384);
  paintPanel(words, name, routes);
  return data;
}

// The three opaque background bands account for most of a stop card.
// Store only exceptions, with a 14-bit texel address and palette index.
export function packLabel(data, colors, scratch) {
  const pixels = new Uint32Array(data.buffer, data.byteOffset, 16384);
  let count = 3;
  scratch[0] = pixels[0];
  scratch[1] = pixels[21 * 128];
  scratch[2] = pixels[64 * 128];
  for (let i = 0; i < 16384; i++) {
    if (pixels[i] === scratch[i < 21 * 128 ? 0 : i < 64 * 128 ? 1 : 2])
      continue;
    let key = colors.get(pixels[i]);
    if (key === undefined) {
      key = colors.size;
      if (key >= 1 << 18) throw Error("Stop label palette overflow");
      colors.set(pixels[i], key);
    }
    scratch[count++] = (key << 14) | i;
  }
  return scratch.slice(0, count);
}

export function restoreLabel(words, start, layer, palette) {
  words.fill(layer[0], start, start + 21 * 128);
  words.fill(layer[1], start + 21 * 128, start + 64 * 128);
  words.fill(layer[2], start + 64 * 128, start + 16384);
  for (let i = 3; i < layer.length; i++) {
    const pixel = layer[i];
    words[start + (pixel & 16383)] = palette[pixel >>> 14];
  }
}
