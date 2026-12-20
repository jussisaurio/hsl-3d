import { stationTile } from "../domain/grid.js";
// Pass the directory of a previous Pages build. Compare real worker
// outputs in one browser, alternating which build renders each tile first.
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { preview } from "vite";
import { chromium } from "playwright";
import { sampleTile } from "../surface.js";

const baseline = process.argv[2];
if (!baseline || resolve(baseline) === resolve("dist-pages"))
  throw Error("Provide a separate baseline Pages directory");
const keys = (await readdir("public/tiles"))
  .filter((f) => f.endsWith(".pbf"))
  .map((f) => f.slice(0, -4))
  .sort();
const browser = await chromium.launch({ channel: "chrome" });
const servers = [];
try {
  const pages = [];
  for (const outDir of [baseline, "dist-pages"]) {
    const script = (await readdir(outDir + "/assets")).find((f) =>
      f.startsWith("tile.worker-"),
    );
    const server = await preview({
      configFile: false,
      base: "/hsl-3d/",
      build: { outDir: resolve(outDir) },
      preview: { host: "127.0.0.1", port: 4196 + pages.length },
    });
    servers.push(server);
    const page = await browser.newPage();
    pages.push(page);
    await page.goto(server.resolvedUrls.local[0] + "credits.html");
    await page.evaluate(
      ({ script, length }) => {
        const worker = new Worker("assets/" + script, { type: "module" });
        const ctx = new OffscreenCanvas(768, 768).getContext("2d", {
          willReadFrequently: true,
        });
        const hash = async (data) =>
          Array.from(
            new Uint8Array(await crypto.subtle.digest("SHA-256", data)),
          ).join(".");
        let grid = new Float32Array(length);
        for (let i = 0; i < length; i++) grid[i] = Math.sin(i / 15) * 2 + 5;
        globalThis.tileJob = async (key) => {
          const start = performance.now();
          const data = await new Promise((resolve, reject) => {
            const timeout = setTimeout(
              () => reject(Error("Timeout " + key)),
              30000,
            );
            worker.onerror = (e) => reject(Error(e.message));
            worker.onmessage = (e) => {
              clearTimeout(timeout);
              resolve(e.data);
            };
            worker.postMessage(
              {
                grid,
                key,
                url: "/tiles/" + key + ".pbf",
                compact: true,
                local: true,
              },
              [grid.buffer],
            );
          });
          const ms = performance.now() - start;
          if (data.error) throw Error(key + " " + data.error);
          grid = data.grid;
          ctx.clearRect(0, 0, 768, 768);
          ctx.drawImage(data.sun, 0, 0);
          const pixels = ctx.getImageData(0, 0, 768, 768).data;
          data.sun.close();
          data.bitmap.close();
          for (const part of data.parts) part.bitmap.close();
          const hashes = { sun: await hash(pixels) };
          for (const [name, value] of Object.entries(data))
            if (ArrayBuffer.isView(value)) hashes[name] = await hash(value);
          return { hashes, ms };
        };
      },
      { script, length: sampleTile(0, 0, () => 0).length },
    );
  }
  const times = [[], []];
  for (const [i, key] of [stationTile, ...keys].entries()) {
    const pair = [];
    for (const index of i % 2 ? [1, 0] : [0, 1]) {
      const { hashes, ms } = await pages[index].evaluate(
        (k) => globalThis.tileJob(k),
        key,
      );
      pair[index] = hashes;
      if (i) times[index].push(ms);
    }
    assert.deepEqual(pair[0], pair[1], key);
  }
  console.log(
    keys.length,
    "tiles matched, including ground pixels",
    times.map((arr) => {
      arr.sort((a, b) => a - b);
      return {
        total: arr.reduce((a, b) => a + b),
        median: arr[Math.floor(arr.length / 2)],
        p95: arr[Math.floor(arr.length * 0.95)],
      };
    }),
  );
} finally {
  await browser.close();
  for (const server of servers) await server.close();
}
