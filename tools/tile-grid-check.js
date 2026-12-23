import { readdir } from "node:fs/promises";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { sampleTile } from "../surface.js";

const script = (await readdir("dist-pages/assets")).find((name) =>
  name.startsWith("tile.worker-"),
);
if (!script) throw Error("Build Pages before checking tile workers");
const server = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: "dist-pages" },
  preview: { host: "127.0.0.1", port: 4196 },
});
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium
        ? { channel: "chrome" }
        : { executablePath: process.env.WEBKIT_PATH },
    );
    try {
      const page = await browser.newPage();
      await page.goto(server.resolvedUrls.local[0] + "credits.html");
      await page.evaluate(
        async ({ script, length }) => {
          const worker = new Worker("assets/" + script, { type: "module" });
          let grid = new Float32Array(length);
          // Fail between two real jobs. Progress messages don't return ownership.
          for (const [i, key] of [
            "9327-4742",
            "missing",
            "9326-4742",
          ].entries()) {
            grid.fill(3 + i);
            const data = await new Promise((resolve, reject) => {
              const timer = setTimeout(
                () => reject(Error("Tile timeout " + key)),
                20000,
              );
              worker.onerror = (event) => reject(Error(event.message));
              worker.onmessage = ({ data }) => {
                if (data.openingProgress || data.openingDownloaded) return;
                clearTimeout(timer);
                resolve(data);
              };
              const url = "/tiles/" + key + ".pbf";
              worker.postMessage(
                { grid, key, local: true, compact: true, opening: true, url },
                [grid.buffer],
              );
              if (grid.byteLength) reject(Error("Height grid was copied"));
            });
            grid = data.grid;
            if (grid?.length !== length || !grid.every((h) => h === 3 + i))
              throw Error("Lost or corrupted height grid " + key);
            if (key === "missing" ? !data.error : data.terrain?.high !== 3 + i)
              throw Error(data.error || "Unexpected terrain response " + key);
            data.bitmap?.close();
            data.sun?.close();
            for (const part of data.parts || []) part.bitmap?.close();
          }
          worker.terminate();
        },
        { script, length: sampleTile(0, 0, () => 0).length },
      );
      console.log(
        engine.name(),
        "tile grid survived success, failure and reuse",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
