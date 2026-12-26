// For build-pages.js: the colours of a survey sheet, from the very bytes that the
// release sends for the sheet and for the map of its block.
import { gunzipSync } from "node:zlib";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { buildingRegister } from "./building-register.js";
import { localTile, tileSize } from "./domain/grid.js";
import { roofFrames } from "./roof-frames.js";
import { packPaint } from "./survey-paint.js";
import { readSheet } from "./compiled-sheet.js";
import { tileLayers } from "./tile-layers.js";
import { unpackTile } from "./tile-package.js";
import { wallFrames } from "./wall-frames.js";

const size = 512;
async function drawn(bytes) {
  const canvas = createCanvas(size, size), g = canvas.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(await loadImage(bytes), 0, 0, size, size);
  return canvas;
}
// By way of the small copy that releases used to send. Read from the original, some
// 9,000 records of roofs and 366 walls would change their shade.
export async function photo(bytes) {
  const small = await drawn(await (await drawn(bytes)).encode("webp", 85));
  return small.getContext("2d").getImageData(0, 0, size, size);
}
// As in tile.worker.js.
export function housesOf(tile, key) {
  const { vector, props } = unpackTile(Uint8Array.from(gunzipSync(tile)).buffer), layers = tileLayers(vector), [column, row] = localTile(key);
  const at = buildingRegister(layers.building, props.finishes, props.kinds, props.heights);
  return (x, z) => at(x - column * tileSize, z - row * tileSize);
}
export function sheetPaint(sheetBytes, image, houseAt) {
  const sheet = readSheet(Uint8Array.from(sheetBytes).buffer), parts = {};
  const { data, width, height } = image, source = { data, width, height, keep(part, found) { parts[part] = found; } };
  const framed = { ...sheet, ...wallFrames(sheet, source, houseAt) };
  roofFrames(framed, source, houseAt);
  return packPaint(parts);
}
