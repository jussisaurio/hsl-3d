import { loadImage, createCanvas } from "@napi-rs/canvas";
import { statSync } from "node:fs";
import assert from "node:assert/strict";
import { layers, layerSize } from "../domain/paving-layers.js";
for (const size of [layerSize, layerSize / 2]) {
  const filename = "public/paving/surfaces" + (size === layerSize ? "" : "-" + size) + ".webp";
  const bytes = statSync(filename).size;
  const image = await loadImage(filename);
  assert.equal(image.width, size);
  assert.equal(image.height, size * layers.length);
  const c = createCanvas(size, size).getContext("2d");
  for (const [row, { name, relief }] of layers.entries()) {
    c.drawImage(image, 0, -row * size);
    const raw = c.getImageData(0, 0, size, size).data;
    const luma = new Float64Array(size * size);
    let x = 0, y = 0, rough = 0;
    for (let i = 0; i < luma.length; i++) {
      const [r, g, b] = raw.subarray(4 * i, 4 * i + 3);
      luma[i] = 0.299 * r + 0.587 * g + 0.114 * b;
      x += r - luma[i];
      y += b - luma[i];
      rough += Math.abs(r - luma[i]) + Math.abs(b - luma[i]);
    }
    const mean = luma.reduce((a, b) => a + b) / luma.length;
    assert.ok(Math.abs(mean - 128) < 5, name + " mean albedo " + mean);
    if (name === "wear") continue;
    assert.ok(Math.max(Math.abs(x), Math.abs(y)) / luma.length < 3, name + " balanced normal field");
    if (relief) assert.ok(rough / luma.length > 2, name + " normal detail preserved");
    // Seen from above, no quarter of a square may stand out from the rest,
    // or its repeats would draw a grid over the city.
    const quarters = new Float64Array(16);
    for (let i = 0; i < luma.length; i++)
      quarters[(((i % size) * 4 / size) | 0) + 4 * ((((i / size) | 0) * 4 / size) | 0)] += luma[i] * 16 / luma.length;
    for (const q of quarters) assert.ok(Math.abs(q - mean) < 4.5, name + " repeats visibly " + (q - mean));
  }
  console.log(size, "street maps", bytes, "bytes");
  assert.ok(bytes < (size === layerSize ? 700000 : 200000));
}
