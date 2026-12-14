// Bake a volume of small branchlets into a depth-tested spray. Keep normal
// variation in RG, scattered light in B and supersampled leaf coverage in A.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
const n = 768,
  zBuffer = new Float32Array(n * n).fill(-2);
const field = createCanvas(n, n),
  ctx = field.getContext("2d");
const pixels = ctx.createImageData(n, n);
let seed = 17471;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let branch = 0; branch < 49; branch++) {
  const a = branch * 2.39996,
    extent = 0.55 + 0.34 * rand();
  const angle = rand() * 0.57 - 0.28;
  for (let bud = 0; bud < 10; bud++) {
    const t = (bud + 1) / 10,
      r = t * extent,
      dir = a + t * angle;
    const x = Math.cos(dir) * r + 0.128 * (rand() - 0.5),
      y = Math.sin(dir) * r + 0.128 * (rand() - 0.5);
    const z = 0.64 * Math.sqrt(1 - r * r) + 0.37 * (rand() - 0.5);
    const light = 0.58 + 0.33 * rand();
    for (let leaf = 0; leaf < 44; leaf++) {
      const phi = rand() * Math.PI * 2,
        dist = Math.sqrt(rand());
      const dx = dist * Math.cos(phi),
        dy = dist * Math.sin(phi);
      const u = ((x + 0.116 * dx + 1) * n) / 2,
        v = ((y + 0.116 * dy + 1) * n) / 2;
      const depth = z + 0.15 * (1 - dist * dist) + 0.05 * rand();
      const length = 3 + rand() * 7,
        width = length * (0.27 + 0.54 * rand());
      const theta = phi + 0.96 * (rand() - 0.5),
        c = Math.cos(theta),
        s = Math.sin(theta);
      const intensity = light * (0.42 + 0.47 * rand() + 0.17 * depth);
      const nx = 0.29 * x + 0.48 * dx + 0.23 * (rand() - 0.5),
        ny = 0.29 * y + 0.48 * dy + 0.23 * (rand() - 0.5);
      for (
        let j = Math.max(0, Math.floor(v - length));
        j < Math.min(n, v + length);
        j++
      )
        for (
          let i = Math.max(0, Math.floor(u - length));
          i < Math.min(n, u + length);
          i++
        ) {
          const q = i + n * j;
          if (zBuffer[q] >= depth) continue;
          const h = ((i - u) * c + (j - v) * s) / length,
            w = ((j - v) * c - (i - u) * s) / width;
          if (h * h + Math.abs(w) ** 1.43 > 1) continue;
          zBuffer[q] = depth;
          const fold = w < 0 ? -0.24 : 0.24;
          pixels.data[4 * q] = 128 + 127 * (nx - fold * s);
          pixels.data[4 * q + 1] = 128 - 127 * (ny + fold * c);
          pixels.data[4 * q + 2] = 255 * intensity * (1 + 0.43 * fold);
          pixels.data[4 * q + 3] = 255;
        }
    }
  }
}
ctx.putImageData(pixels, 0, 0);
const out = createCanvas(256, 256);
const dst = out.getContext("2d");
dst.imageSmoothingQuality = "high";
dst.drawImage(field, 0, 0, 256, 256);
await writeFile("public/bough.png", await out.encode("png"));
// Bark Brown 01, Rob Tuytel / Poly Haven (CC0). Store diffuse luma
// and two OpenGL normal components in the same texture.
const dir = process.argv[2];
if (dir) {
  const canvas = createCanvas(1024, 1024),
    g = canvas.getContext("2d");
  async function channel(name) {
    const image = await loadImage(
      join(dir, "bark_brown_01_" + name + "_1k.jpg"),
    );
    g.drawImage(image, 0, 0);
    return g.getImageData(0, 0, 1024, 1024);
  }
  const diffuse = await channel("diff"),
    d = diffuse.data,
    normal = (await channel("nor_gl")).data;
  for (let i = 0; i < d.length; i += 4) {
    const l =
      128 + 1.23 * (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114 - 91);
    const x = normal[i] - 128,
      y = normal[i + 1] - 128;
    d[i] = l + x;
    d[i + 1] = l - (0.299 * x + 0.114 * y) / 0.587;
    d[i + 2] = l + y;
  }
  g.putImageData(diffuse, 0, 0);
  const bark = createCanvas(768, 768);
  bark.getContext("2d").drawImage(canvas, 0, 0, 768, 768);
  await writeFile("public/bark.webp", await bark.encode("webp", 85));
}
