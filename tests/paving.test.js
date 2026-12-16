import { loadImage, createCanvas } from "@napi-rs/canvas";
import { statSync } from "node:fs";
import assert from "node:assert/strict";
for (const size of [1024, 512]) {
  let bytes = 0;
  for (const mat of ["slab", "asphalt"]) {
    const filename =
      "public/paving/" + mat + (size === 512 ? "-512" : "") + ".webp";
    bytes += statSync(filename).size;
    const image = await loadImage(filename);
    assert.equal(image.width, size);
    assert.equal(image.height, size);
    const c = createCanvas(size, size).getContext("2d");
    c.drawImage(image, 0, 0);
    const raw = c.getImageData(0, 0, size, size).data;
    let brightness = 0,
      rough = 0,
      x = 0,
      y = 0;
    for (let i = 0; i < raw.length; i += 4) {
      const l = 0.299 * raw[i] + 0.587 * raw[i + 1] + 0.114 * raw[i + 2];
      brightness += l;
      x += raw[i] - l;
      y += raw[i + 2] - l;
      rough += Math.abs(raw[i] - l) + Math.abs(raw[i + 2] - l);
    }
    const pixels = size * size;
    assert.ok(Math.abs(brightness / pixels - 128) < 5, "mean albedo");
    assert.ok(
      Math.max(Math.abs(x), Math.abs(y)) / pixels < 3,
      "balanced normal field",
    );
    assert.ok(rough / pixels > 3, "normal detail preserved");
  }
  console.log(size, "street maps", bytes, "bytes");
  assert.ok(bytes < (size === 512 ? 260000 : 1050000));
}
