// Compare the actual device's 5551 render pass to the CPU fallback, including
// orientation, channel order, rounding and the alpha bit of every input word.
import { readFile } from "node:fs/promises";
import { chromium } from "./browser.js";

const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist"] });
try {
  const page = await browser.newPage();
  const origin = "http://localhost:48943";
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === "/") return route.fulfill({ contentType: "text/html", body: "<!doctype html>" });
    if (!/^\/gpu\/[a-z-]+\.js$/.test(url.pathname)) return route.abort();
    const file = new URL(".." + url.pathname, import.meta.url);
    return route.fulfill({ contentType: "text/javascript", body: await readFile(file) });
  });
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const { makeSmall } = await import("/gpu/small.js");
    const { makeTextures, spread16 } = await import("/gpu/textures.js");
    const adapter = await navigator.gpu?.requestAdapter();
    if (!adapter) throw Error("No WebGPU adapter");
    const device = await adapter.requestDevice();
    device.pushErrorScope("validation");
    const encoder = device.createCommandEncoder(), gone = [];
    const gl = { device, small: makeSmall(device, () => encoder), later: x => gone.push(x), counts: { bytes: 0 }, epoch: 3 };
    const textures = makeTextures(gl), target = textures.create();
    const side = 768, input = new Uint16Array(side * side + 1).subarray(1);
    for (let i = 0; i < input.length; i++) input[i] = i;
    const expected = spread16(input, false);
    textures.allocate(target, 0x0de1, 0x8057, side, side, 1, 1);
    textures.write(target, 0, 0, 0, 0, side, side, 1, 0x1908, 0x8034, input, {
      align: 1, rows: 0, pixels: 0, images: 0, row: 0, image: 0, flip: false, premultiply: false,
    });
    if (gl.counts.bytes !== input.byteLength || gone.length !== 1) throw Error("Packed path did not run");
    const buffer = device.createBuffer({ size: expected.byteLength, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
    encoder.copyTextureToBuffer({ texture: target.gpu }, { buffer, bytesPerRow: side * 4 }, [side, side]);
    device.queue.submit([encoder.finish()]);
    for (const texture of gone) texture.destroy();
    const error = await device.popErrorScope();
    if (error) throw Error(error.message);
    await buffer.mapAsync(GPUMapMode.READ);
    const got = new Uint8Array(buffer.getMappedRange());
    for (let i = 0; i < got.length; i++)
      if (got[i] !== expected[i]) throw Error(`Byte ${i} was ${got[i]}, expected ${expected[i]}`);
    buffer.unmap();
    device.destroy();
    return { checkedBytes: expected.length, uploadedBytes: gl.counts.bytes };
  });
  console.log(result);
} finally {
  await browser.close();
}
