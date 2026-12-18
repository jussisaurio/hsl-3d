import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { loadImage } from "@napi-rs/canvas";
import { readWindows } from "../window-records.js";
import { printLayout } from "../retail-print.js";

const bytes = readFileSync("public/city/prints.webp");
assert(bytes.length < 100 * 1024);
const image = await loadImage(bytes);
assert.deepEqual([image.width, image.height], [1536, 640]);
let lightboxes = 0,
  prints = 0,
  pages = 0;
const used = new Set();
const districts = {};
for (const name of readdirSync("public/city/openings")) {
  if (!name.endsWith(".bin")) continue;
  const data = readWindows(
    Uint8Array.from(readFileSync("public/city/openings/" + name)).buffer,
  );
  const layout = printLayout(data);
  if (!layout) continue;
  pages++;
  const positions = [];
  for (const [j, tile] of layout.entries()) {
    if (!tile) continue;
    const i = j * 8;
    assert(data[i] < 0);
    const type = ~data[i] & 3;
    assert.notEqual(type, 2, "door obstructed");
    used.add(tile);
    if (type === 1) {
      lightboxes++;
      assert(tile <= 5);
      assert.equal(data[i + 6], 2.6875);
      assert.equal(data[i + 7], 2.25);
    } else {
      prints++;
      assert(tile >= 6 && tile <= 8);
      for (const [x, z] of positions)
        assert(Math.hypot(data[i + 1] - x, data[i + 3] - z) >= 6.2, name);
      positions.push([data[i + 1], data[i + 3]]);
    }
  }
  if (name.startsWith("932")) districts[name] = positions.length;
}
assert.equal(used.size, 8);
assert.equal(lightboxes, 14);
assert.equal(pages - Object.keys(districts).length, 9);
assert.deepEqual(districts, {
  "9327-4743-17-74616-37944.bin": 3,
  "9327-4743-17-74617-37945.bin": 6,
  "9326-4741-15-18652-9482.bin": 7,
  "9326-4741-15-18652-9483.bin": 4,
  "9326-4742-15-18652-9484.bin": 2,
  "9327-4741-15-18655-9482.bin": 7,
});
assert(prints - Object.values(districts).reduce((a, b) => a + b, 0) >= 30);
console.log({ lightboxes, prints, pages, bytes: bytes.length });
