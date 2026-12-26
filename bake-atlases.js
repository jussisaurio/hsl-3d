import "./tools/in-turn.js";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
const root = "public/city/",
  folder = root + "base/";
await mkdir(folder, { recursive: true });
const canvas = createCanvas(1024, 1024),
  ctx = canvas.getContext("2d");
ctx.imageSmoothingQuality = "high";
let total = 0,
  source = 0;
for (const name of await readdir(root)) {
  if (!/^\d+-\d+-\d+\.webp$/.test(name)) continue;
  const image = await loadImage(root + name);
  if (image.width !== image.height) throw Error(name);
  ctx.clearRect(0, 0, 1024, 1024);
  ctx.drawImage(image, 0, 0, 1024, 1024);
  const bytes = await canvas.encode("webp", 92);
  await writeFile(folder + name, bytes);
  total += bytes.length;
  source += (await stat(root + name)).size;
}
console.log({ total, source });
