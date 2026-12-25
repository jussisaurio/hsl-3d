import assert from "node:assert/strict";
import test from "node:test";
import { pixelsOf } from "../infrastructure/tile-images.js";
import { pixelTexture } from "../presentation/pixel-texture.js";

globalThis.ImageData ??= class { constructor(data, width, height) { Object.assign(this, { data, width, height }); } };
const { makeTextures } = await import("../gpu/textures.js");

// From the canvas of the worker to the card, with rows that all differ. WebGL
// has the bottom of a picture in row 0.
function sent(strip) {
  const width = 2, height = 5, rows = [10, 20, 30, 40, 50], written = [];
  const canvas = { getImageData: () => new ImageData(new Uint8ClampedArray(rows.flatMap((v) => Array(width * 4).fill(v))), width, height) };
  const texture = pixelTexture(pixelsOf(canvas, width, height));
  const queue = { writeTexture({ origin }, data, { offset = 0, bytesPerRow }, [, h]) { for (let j = 0; j < h; j++) written[origin[1] + j] = data[offset + j * bytesPerRow]; } };
  const device = { queue, createShaderModule: () => ({}), createComputePipeline: () => ({}), createRenderPipeline: () => ({}), createBindGroupLayout: () => ({}), createPipelineLayout: () => ({}), createSampler: () => ({}), features: new Set() };
  const textures = makeTextures({ device, counts: { bytes: 0 }, fault(text) { throw Error(text); } });
  const target = { gpu: {}, bytes: 1, stored: 4, channels: 4, format: "rgba8unorm" };
  const unpack = { flip: texture.flipY, premultiply: texture.premultiplyAlpha, pixels: 0, rows: 0, images: 0, image: 0, row: 0, align: 4 };
  for (let y = 0; y < height; y += strip) textures.draw(target, 0, 0, y, 0, width, Math.min(strip, height - y), texture.image, { ...unpack, rows: y });
  return written;
}

test("the picture of a tile stands upright on the card, whole and in strips", () => {
  assert.deepEqual(sent(5), [50, 40, 30, 20, 10]);
  assert.deepEqual(sent(2), [50, 40, 30, 20, 10]);
});
