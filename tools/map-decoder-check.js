import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";

const site = await createServer({ server: { host: "127.0.0.1", hmr: false } });
await site.listen();
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage();
      await page.route("**/decoder-fixture", (route) =>
        route.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
      );
      await page.goto(site.resolvedUrls.local[0] + "decoder-fixture");
      const result = await page.evaluate(async () => {
        const { decodeMap, createMapDecoder } = await import("/decode-map.js");
        const key = "17-74615-37938";
        async function read(ext) {
          const response = await fetch("/city/detail/" + key + "." + ext);
          if (!response.ok) throw Error(response.statusText);
          return response.blob();
        }
        const [source, photo] = await Promise.all([read("bin"), read("webp")]);
        const page = { key, source, flat: true };
        const options = { resizeWidth: 256, resizeQuality: "high" };
        const replies = [];
        window.Worker = class extends Worker {
          constructor(...args) {
            super(...args);
            this.addEventListener("message", ({ data }) => replies.push(data));
          }
        };
        const controller = new AbortController();
        const cancelled = decodeMap(photo, options, {
          signal: controller.signal,
        }).catch((error) => error.name);
        controller.abort();
        const local = createMapDecoder(() => {
          throw Error("unavailable");
        });
        const [remote, recovered] = await Promise.all([
          decodeMap(photo, options, { page }),
          local(photo, options, { page }),
        ]);
        const deadline = performance.now() + 3000;
        while (replies.length < 2 && performance.now() < deadline)
          await new Promise((resolve) => setTimeout(resolve, 20));
        function pixels(image) {
          const canvas = document.createElement("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(image, 0, 0);
          return ctx.getImageData(0, 0, image.width, image.height).data;
        }
        const same = (a, b) =>
          a.length === b.length && a.every((v, i) => v === b[i]);
        try {
          return {
            cancelled: await cancelled,
            released: replies.some((r) => !r.mesh && r.image?.width === 0),
            transferred: replies.some(
              (r) => r.image === remote.image && r.mesh === remote.mesh,
            ),
            pixels: same(pixels(remote.image), pixels(recovered.image)),
            geometry: ["indices", "vertices", "normals", "boxes"].every((k) =>
              same(remote.mesh[k], recovered.mesh[k]),
            ),
          };
        } finally {
          remote.image.close();
          recovered.image.close();
        }
      });
      console.log(engine.name(), result);
      assert.deepEqual(result, {
        cancelled: "AbortError",
        released: true,
        transferred: true,
        pixels: true,
        geometry: true,
      });
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
