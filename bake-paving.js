// Rebuild the street material pair with node bake-paving.js <download folder>.
// Source maps and scale conventions are documented in PAVING.md.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
const dir = process.argv[2];
if (!dir) throw new Error("Supply the directory containing Poly Haven JPGs");
await mkdir("public/paving", { recursive: true });
for (const [mat, name, mean] of [
  ["asphalt_01", "asphalt", 81],
  ["concrete_pavement_02", "slab", 125],
]) {
  const canvas = createCanvas(1024, 1024),
    ctx = canvas.getContext("2d");
  async function source(channel) {
    const image = await loadImage(join(dir, mat + "_" + channel + "_1k.jpg"));
    ctx.drawImage(image, 0, 0);
    return ctx.getImageData(0, 0, 1024, 1024);
  }
  const diffuse = await source("diff"),
    normal = await source("nor_gl");
  // Put scalar reflectance in luma, slope in chroma. The encoder can
  // subsample the normal field without blurring the mineral flecks.
  const d = diffuse.data,
    n = normal.data;
  for (let i = 0; i < d.length; i += 4) {
    const l =
      128 + 1.88 * (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] - mean);
    const x = 1.48 * (n[i] - 127.5),
      y = 1.48 * (n[i + 1] - 127.5);
    d[i] = l + x;
    d[i + 1] = l - (0.299 * x + 0.114 * y) / 0.587;
    d[i + 2] = l + y;
  }
  ctx.putImageData(diffuse, 0, 0);
  await writeFile(
    "public/paving/" + name + ".webp",
    await canvas.encode("webp", 84),
  );

  const compact = createCanvas(512, 512);
  compact.getContext("2d").drawImage(canvas, 0, 0, 512, 512);
  await writeFile(
    "public/paving/" + name + "-512.webp",
    await compact.encode("webp", 87),
  );
}
