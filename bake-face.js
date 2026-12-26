import "./tools/in-turn.js";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { ahead } from "./domain/face-shape.js";
import { reliefMap } from "./domain/face-relief.js";

// The relief of a face for the figure shader: normals, openness and depth.
//   node bake-face.js --write
// Without the flag it checks that the file still matches the shape.
const { width, height, across, low, high, near, far } = reliefMap;
const dx = across / width, dy = (high - low) / height;
const at = (i, j) => ahead((i + 0.5) * dx, low + (j + 0.5) * dy);
const depth = Array.from({ length: height }, (_, j) => Float64Array.from({ length: width }, (_, i) => at(i, j)));
const read = (x, y) => {
  const i = Math.abs(x) / dx - 0.5, j = (y - low) / dy - 0.5;
  if (i > width - 1 || j < 0 || j > height - 1) return -1e3;
  return depth[Math.round(j)][Math.max(0, Math.round(i))];
};
const bytes = Buffer.alloc(width * height * 4);
const pack = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
for (let j = 0; j < height; j++)
  for (let i = 0; i < width; i++) {
    const x = (i + 0.5) * dx, y = low + (j + 0.5) * dy, z = depth[j][i], d = 0.5;
    const u = (ahead(x + d, y) - ahead(x - d, y)) / (2 * d), v = (ahead(x, y + d) - ahead(x, y - d)) / (2 * d);
    const size = Math.hypot(u, v, 1), n = [-u / size, -v / size, 1 / size];
    // Share of the light from everywhere that is not cut off by the face itself.
    let open = 0;
    const turns = 24;
    for (let k = 0; k < turns; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / turns, c = Math.cos(a), s = Math.sin(a);
      // The surface's own tilt, then whatever rises above it.
      const level = -(n[0] * c + n[1] * s) / n[2];
      let rise = level;
      for (let r = 1.5; r < 36; r *= 1.32) rise = Math.max(rise, (read(x + c * r, y + s * r) - z) / r - 0.02);
      const angle = Math.atan(rise) - Math.atan(level);
      open += Math.cos(Math.min(Math.PI / 2, angle)) ** 2 / turns;
    }
    bytes.set([pack(0.5 + 0.5 * n[0]), pack(0.5 + 0.5 * n[1]), pack(open), pack((z - near) / (far - near))], (j * width + i) * 4);
  }
const file = new URL("./face-relief.bin", import.meta.url);
if (process.argv.includes("--write")) writeFileSync(file, bytes);
else assert(readFileSync(file).equals(bytes), "Regenerate with node bake-face.js --write");
console.log("Face relief", bytes.length, "bytes");
