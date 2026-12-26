// A block that comes back from the device must be the built one, byte for byte.
// Runs the released tile worker: node tools/tile-store-check.js [block …]
// It also prints how long building and reading take. `--webkit` uses Safari's engine.
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";
import { chromium, safari } from "./browser.js";
import { sampleTile } from "../surface.js";

const words = process.argv.slice(2), keys = words.filter((word) => !word.startsWith("-"));
if (!keys.length) keys.push("9327-4742", "9326-4742", "9325-4739", "9328-4745");
const script = (await readdir("dist-pages/assets")).find((name) => name.startsWith("tile.worker-"));
if (!script) throw Error("Build Pages before checking the store");
const server = await preview({ configFile: false, base: "/hsl-3d/", build: { outDir: "dist-pages" }, preview: { host: "127.0.0.1", port: 0 } });
// A window without a profile is a private one, and there Safari keeps nothing.
const profile = await mkdtemp(join(tmpdir(), "tile-store-"));
const browser = await (words.includes("--webkit") ? safari : chromium).launchPersistentContext(profile);
try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0] + "credits.html");
  const heights = [...sampleTile(0, 0, (x, z) => 3 + x / 100 + z / 90)];
  const rows = await page.evaluate(async ({ script, keys, heights }) => {
    // Every sum over all that the page gets, apart from the running number and what tells
    // the two ways apart.
    async function sum(value) {
      const rows = [];
      (function walk(path, one) {
        if (ArrayBuffer.isView(one)) rows.push([path, one.constructor.name, one.length, new Uint8Array(one.buffer, one.byteOffset, one.byteLength)]);
        else if (one instanceof ImageData) { rows.push([path, one.width, one.height]); walk(path + ".data", one.data); }
        else if (one instanceof Map) for (const [key, inner] of one) walk(path + "<" + key + ">", inner);
        else if (one && typeof one === "object") { rows.push([path, one.constructor.name, Object.keys(one).join()]); for (const [key, inner] of Object.entries(one)) walk(path + "." + key, inner); }
        else rows.push([path, typeof one, Object.is(one, -0) ? "-0" : String(one)]);
      })("", value);
      const sums = {};
      for (const [path, ...rest] of rows) {
        const bytes = rest.at(-1) instanceof Uint8Array ? rest.pop() : new Uint8Array();
        const mark = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
        sums[path] = rest.join(" ") + " " + mark;
      }
      return sums;
    }
    const start = () => new Worker("assets/" + script, { type: "module" });
    const ask = (worker, key) => new Promise((resolve, reject) => {
      const grid = Float32Array.from(heights), since = performance.now();
      worker.onerror = (event) => reject(Error(event.message));
      worker.onmessage = ({ data }) => { if (!data.openingProgress && !data.openingDownloaded) resolve({ data, ms: performance.now() - since }); };
      worker.postMessage({ grid, key, local: true, compact: true, opening: false, snowy: true, generation: 1, url: "/tiles/" + key + ".pbf" }, [grid.buffer]);
    });
    const out = [];
    for (const key of keys) {
      const first = start(), built = await ask(first, key);
      if (built.data.error) throw Error(key + ": " + built.data.error);
      first.postMessage({ keep: true });
      let read, second;
      for (let i = 0; i < 12 && !read?.data.kept; i++) {
        await new Promise((done) => setTimeout(done, 250));
        second?.terminate();
        second = start();
        read = await ask(second, key);
      }
      const { kept, ...rest } = read.data, wanted = await sum(built.data), got = await sum(rest);
      const paths = [...new Set([...Object.keys(wanted), ...Object.keys(got)])].filter(Boolean);
      const again = await ask(second, key);
      out.push({ key, kept: !!kept, fields: paths.length, different: paths.filter((path) => wanted[path] !== got[path]), built: Math.round(built.ms), read: Math.round(again.ms), decksOnce: !!read.data.decks && !again.data.decks });
      first.terminate();
      second.terminate();
    }
    const root = await (await navigator.storage.getDirectory()).getDirectoryHandle("hsl3d-tiles"), files = [];
    for await (const folder of root.values()) for await (const file of folder.values()) files.push([file.name, (await file.getFile()).size]);
    return { out, files };
  }, { script, keys, heights });
  for (const row of rows.out) console.log(JSON.stringify(row));
  for (const [name, size] of rows.files) console.log(name, (size / 1e6).toFixed(1), "MB");
  if (rows.out.some(({ kept, different, decksOnce }) => !kept || different.length || !decksOnce)) throw Error("A kept block is not the built one");
} finally {
  await browser.close();
  await rm(profile, { recursive: true, force: true });
  server.httpServer.close();
}
process.exit(0);
