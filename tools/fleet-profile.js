// Isolate model generation from the atlas, welding and WebGL stages.
import { openingRequest, shellRequest, cabinGroups } from "../domain/fleet-assets.js";
import assert from "node:assert/strict";
import { model, closeModel } from "../vehicle-model.js";
if (process.argv.includes("--pages")) {
  await profileWorkers();
} else {
  profileBuilders();
}

function profileBuilders() {
  assert(global.gc, "Run node --expose-gc tools/fleet-profile.js");
  const profiles = {
    opening: () => ["bus", "tram", "train", "ferry"].map(mode => model(mode, false)),
    shells: () => ["train", "tram", "bus", "ferry"].map(mode => model(mode, true)),
    road: () => [...Object.values(closeModel("bus")), ...Object.values(closeModel("tram"))],
    rail: () => Object.values(closeModel("train")),
  };
  for (const [name, build] of Object.entries(profiles)) {
    const times = [];
    for (let i = -4; i < 11; i++) {
      global.gc();
      const start = performance.now();
      const meshes = build();
      const elapsed = performance.now() - start;
      assert(meshes.every(g => g.attributes.position.count > 0));
      if (i >= 0) times.push(elapsed);
    }
    console.log(name, times.sort((a, b) => a - b)[5].toFixed(2), "ms");
  }
}

// Fresh workers on a static page, without city rendering or live services.
// Include module loading, atlas layout, indexing and message transfer.
async function profileWorkers() {
  const { preview } = await import("vite");
  const { chromium } = await import("playwright");
  const { readdir } = await import("node:fs/promises");
  const [entry] = (await readdir("dist-pages/assets")).filter(f => f.startsWith("cabin.worker-"));
  assert(entry);
  const server = await preview({
    configFile: false, base: "/hsl-3d/", build: {outDir: "dist-pages"},
    preview: { host: "127.0.0.1", port: 4198 },
  });
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome" });
    const page = await browser.newPage({ serviceWorkers: "block" });
    await page.goto(server.resolvedUrls.local[0] + "credits.html");
    const runs = await page.evaluate(async ({entry,openingRequest,shellRequest,cabinGroups}) => {
      async function run(commands, modes) {
        const times = {};
        const start = performance.now();
        const worker = new Worker("assets/" + entry, { type: "module" });
        let timer;
        try {
          await new Promise((resolve, reject) => {
            timer = setTimeout(() => reject(Error("Timed out waiting for " + modes.join(","))), 10000);
            worker.onerror = () => reject(Error("Fleet worker failed"));
            worker.addEventListener("messageerror", worker.onerror);
            worker.onmessage = ({ data: { mode, kind, parts } }) => {
              if (!Object.values(parts).every(part => part.index.length)) return reject(Error("Empty vehicle"));
              const key = kind === "opening" ? "opening-" + mode : mode;
              if (modes.includes(key)) times[key] = performance.now() - start;
              if (Object.keys(times).length === modes.length) resolve();
            };
            for (const command of commands) worker.postMessage(command);
          });
          return times;
        } finally {
          clearTimeout(timer);
          worker.terminate();
        }
      }
      const result = [];
      for (let i = 0; i < 8; i++) {
        const opening = await run([openingRequest, shellRequest], ["opening-ferry", "pedestrians"]);
        const road = await run([{kind:"cabin", modes:cabinGroups.street}], ["bus", "tram"]);
        const rail = await run([{kind:"cabin", modes:cabinGroups.rail}], ["train"]);
        if (i) result.push({ ...opening, ...road, ...rail });
      }
      return result;
    }, {entry,openingRequest,shellRequest,cabinGroups});
    for (const mode of Object.keys(runs[0])) {
      const ms = runs.map(r => +r[mode].toFixed(1)).sort((a,b) => a-b);
      console.log(mode, "median", ms[3], "ms", ms.join(","));
    }
  } finally {
    await browser?.close();
    server.httpServer.close();
  }
}
