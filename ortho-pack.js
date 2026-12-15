import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { serialize, deserialize } from "node:v8";
import { createCanvas, loadImage } from "@napi-rs/canvas";

// One page spans 304 m. A 1/64-width gutter carries neighbouring texels
// through anisotropic filtering and mip generation at page boundaries.
export async function* orthoPages(bytes, only) {
  const image = await loadImage(bytes);
  const side = image.width / 4,
    pad = side / 64;
  if (image.width !== image.height || ![768, 1024].includes(side))
    throw Error("Unexpected survey dimensions");
  const n = side + pad * 2;
  const canvas = createCanvas(n, n);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  for (let id = 0; id < 16; id++) {
    if (only !== undefined && id !== only) continue;
    const x = (id % 4) * side - pad,
      y = (id >> 2) * side - pad;
    ctx.clearRect(0, 0, n, n);
    ctx.drawImage(image, -x, -y);
    // Extend the outermost pixels as CLAMP_TO_EDGE would.
    if (x < 0) ctx.drawImage(canvas, pad, 0, 1, n, 0, 0, pad, n);
    if (x + n > image.width)
      ctx.drawImage(canvas, n - pad - 1, 0, 1, n, n - pad, 0, pad, n);
    if (y < 0) ctx.drawImage(canvas, 0, pad, n, 1, 0, 0, n, pad);
    if (y + n > image.height)
      ctx.drawImage(canvas, 0, n - pad - 1, n, 1, 0, n - pad, n, pad);
    yield [id, await canvas.encode("webp", 90)];
  }
}

// Cache complete batches across repeated local Vite and Pages builds.
const version = await readFile(new URL(import.meta.url));
export async function packPhotos(bytes) {
  const hash = createHash("sha256").update(version).update(bytes).digest("hex");
  const dir = "node_modules/.cache/hsl-ground",
    file = dir + "/" + hash;
  try {
    return deserialize(await readFile(file));
  } catch {}
  const pages = [];
  for await (const page of orthoPages(bytes)) pages.push(page);
  await mkdir(dir, { recursive: true });
  await writeFile(file, serialize(pages));
  return pages;
}
