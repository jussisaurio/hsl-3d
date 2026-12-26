import "./tools/in-turn.js";
import { gzipSync } from "node:zlib";
import { readFile, writeFile } from "node:fs/promises";
import { levels, size, signature } from "./sightlines.js";
const dir = "public/city/detail/";
const pages = JSON.parse(await readFile(dir + "index.json", "utf8"));
const grid = new Uint8Array(size * size * levels.length);
if (pages.length > 255) throw Error("Too many central pages");
for (const [id, page] of pages.entries()) {
  const bytes = await readFile(dir + page.key + ".bin");
  const v = new Float32Array(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength / 4,
  );
  for (let t = 0; t < v.length; t += 15) {
    for (const [j, y] of levels.entries()) {
      const line = [];
      for (let k = 0; k < 15; k += 5) {
        const a = t + k,
          b = t + ((k + 5) % 15);
        if (v[a + 1] > y === v[b + 1] > y) continue;
        const f = (y - v[a + 1]) / (v[b + 1] - v[a + 1]);
        line.push(
          v[a] + f * (v[b] - v[a]),
          v[a + 2] + f * (v[b + 2] - v[a + 2]),
        );
      }
      if (!line.length) continue;
      const [x, z, r, s] = line;
      const n = Math.max(1, Math.ceil(Math.hypot(x - r, z - s) * 2));
      for (let i = 0; i <= n; i++) {
        const a = Math.floor((x + ((r - x) * i) / n) * 0.5),
          b = Math.floor((z + ((s - z) * i) / n) * 0.5);
        if (a >= 0 && b >= 0 && a < size && b < size)
          grid[a + (b + j * size) * size] = id + 1;
      }
    }
  }
}
const header = Buffer.alloc(4);
header.writeUInt32LE(signature(pages));
const packed = gzipSync(Buffer.concat([header, grid]), { level: 9 });
await writeFile(dir + "sections.bin", packed);
console.log(packed.length, "bytes");
