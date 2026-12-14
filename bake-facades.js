import { loadImage, createCanvas } from "@napi-rs/canvas";
import { writeFile } from "node:fs/promises";
const image = await loadImage("artwork/facades.png");
const canvas = createCanvas(image.width, image.height);
canvas.getContext("2d").drawImage(image, 0, 0);
await writeFile("public/facades.webp", await canvas.encode("webp", 94));
