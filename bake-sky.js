import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { FloatType } from "three";
import { readFile, writeFile } from "node:fs/promises";
import { createCanvas } from "@napi-rs/canvas";
const input = await readFile(process.argv[2]);
const { data, width, height } = new HDRLoader()
  .setDataType(FloatType)
  .parse(input.buffer);
let peak = 0;
for (let i = 0; i < width * height * 2; i += 4)
  if (data[i] > data[peak]) peak = i;
const azimuth = (((peak / 4) % width) + 0.5) / width,
  altitude = 90 - (180 * (Math.floor(peak / 4 / width) + 0.5)) / height;
console.log({ azimuth, altitude, width, height, peak: data[peak] });
if (width !== 4096 || height !== 2048 || Math.abs(altitude - 48) > 0.3)
  throw Error("Expected the 4K Kloofendal 48 degree sky");
const canvas = createCanvas(width, height / 2);
const ctx = canvas.getContext("2d");
const pixels = ctx.createImageData(width, height / 2);
// Wrap in longitude so u=.5 is the light direction. Fit highlights into
// the display-referred map palette before compressing the upper hemisphere.
for (let y = 0; y < height / 2; y++)
  for (let x = 0; x < width; x++) {
    const i =
      4 * (y * width + ((x + Math.round((azimuth - 0.5) * width)) % width));
    const j = 4 * (y * width + x);
    for (let k = 0; k < 3; k++) {
      const c = data[i + k] * [1.07, 1, 0.97][k];
      const v = Math.sqrt(1 - Math.exp(-1.99 * c));
      pixels.data[j + k] = 255 * Math.max(0, 1.14 * v - 0.12);
    }
    pixels.data[j + 3] = 255;
  }
ctx.putImageData(pixels, 0, 0);
for (const w of [4096, 2048]) {
  const target = createCanvas(w, w / 4);
  target.getContext("2d").drawImage(canvas, 0, 0, w, w / 4);
  await writeFile("public/sky-" + w + ".webp", await target.encode("webp", 92));
}
