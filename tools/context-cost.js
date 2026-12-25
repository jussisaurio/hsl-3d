// What does the page itself work for a picture, with WebGL and with gpu/context.js,
// and which functions take that time?
//   node tools/context-cost.js [views of tools/switch-views.js, street-day]
// Both run in turns in one browser, from a build with readable names. Only quiet
// numbers count. --keep <folder> keeps the build, --profile leaves out the timing, --build
// only builds, so that a quiet run does not have to.
import { mkdtempSync, existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { build } from "vite";
import config from "../vite.config.js";
import { chromium } from "./browser.js";
import { alone, hooks, median, openPage, pin, serve, settle, skies, versionOf } from "./stage.js";
import { switchViews } from "./switch-views.js";

const { values: say, positionals } = parseArgs({ allowPositionals: true, options: { keep: { type: "string", default: join(tmpdir(), "context-cost") }, profile: { type: "boolean" }, build: { type: "boolean" }, top: { type: "string", default: "30" } } });
const root = resolve(import.meta.dirname, ".."), version = versionOf(root), built = join(say.keep, version.label + "-names");
if (!existsSync(built)) {
  mkdirSync(say.keep, { recursive: true });
  const work = mkdtempSync(join(say.keep, "work-"));
  await build({ ...config, root, configFile: false, logLevel: "error", plugins: [hooks(root), ...config.plugins.filter(({ name }) => !["packed-city", "local-journey-planner"].includes(name))], build: { ...config.build, minify: false, outDir: join(work, "out"), emptyOutDir: true, copyPublicDir: false } });
  renameSync(join(work, "out"), built);
  rmSync(work, { recursive: true, force: true });
}
if (say.build) process.exit();
const server = await serve(version, built), browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
try {
  for (const name of positionals.length ? positionals : ["street-day"]) {
    const view = switchViews[name], [x, z, distance, elevation, yaw] = view.view.split(",").map(Number), pages = [];
    for (const gpu of [false, true]) {
      const query = [view.sky && "sky=" + skies[view.sky], view.weather && "weather=" + view.weather, view.query, gpu && "webgpu"].filter(Boolean).join("&");
      const p = await openPage(browser, server.url, { query, view: { x, z, distance, elevation, yaw }, size: (view.size ?? "1440x900").split("x").map(Number), density: Number(view.density ?? 2), phone: view.phone });
      await settle(p, 100000);
      await pin(p, 60, 30);
      pages.push(p);
    }
    // Pictures while the camera turns, each with the card free again before the next.
    const run = (p, n) => p.page.evaluate(async (n) => {
      const gl = LAB.renderer.getContext(), at = LAB.aim(), times = [], pixel = new Uint8Array(4), last = { ...gl.counts };
      const free = () => gl.device ? gl.device.queue.onSubmittedWorkDone() : (LAB.renderer.setRenderTarget(null), gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel));
      for (let i = 0; i < n; i++) {
        LAB.aim = () => ({ ...at, yaw: at.yaw + 2e-4 * (i % 50) });
        await free();
        const start = LAB.real();
        LAB.tick();
        gl.flush();
        times.push(LAB.real() - start);
      }
      LAB.aim = () => at;
      const counts = gl.counts && Object.fromEntries(Object.entries(gl.counts).map(([key, value]) => [key, +((value - last[key]) / n).toFixed(1)]));
      return { times, counts, missing: gl.missing };
    }, n);
    for (const p of pages) await run(p, 60);
    if (!say.profile) {
      const all = [[], []];
      let counts;
      for (let turn = 0; turn < 10; turn++) for (const i of turn % 2 ? [1, 0] : [0, 1]) { const r = await run(pages[i], 40); all[i].push(...r.times); if (i) counts = r; }
      const [a, b] = all.map(median), gaps = all.map((list) => [...list].sort((p, q) => p - q)[Math.floor(list.length * .9)]);
      console.log(`${name}: script for a picture, median of ${all[0].length}: WebGL ${a.toFixed(2)} ms, WebGPU ${b.toFixed(2)} ms (${(b - a).toFixed(2)}). One in ten is over ${gaps[0].toFixed(2)} and ${gaps[1].toFixed(2)}.`);
      console.log("  a picture of the context:", JSON.stringify(counts.counts), "missing", counts.missing);
    }
    for (const [i, kind] of ["WebGL", "WebGPU"].entries()) {
      const { page } = pages[i], client = await page.context().newCDPSession(page), n = 400;
      await client.send("Profiler.enable");
      await client.send("Profiler.setSamplingInterval", { interval: 100 });
      await client.send("Profiler.start");
      await run(pages[i], n);
      const { profile } = await client.send("Profiler.stop"), byId = new Map(profile.nodes.map((node) => [node.id, node])), own = new Map(), files = new Map();
      const fileOf = (f) => f.url ? f.url.split("/").pop().replace(/-[\w-]{8}\.js$/, ".js") : "the browser";
      profile.samples.forEach((id, at) => {
        const f = byId.get(id).callFrame, ms = profile.timeDeltas[at] / 1000 / n;
        if (/^\((idle|root)\)$/.test(f.functionName)) return;
        const key = `${f.functionName || "(no name)"}  ${fileOf(f)}${f.url ? ":" + (f.lineNumber + 1) : ""}`;
        own.set(key, (own.get(key) ?? 0) + ms);
        files.set(fileOf(f), (files.get(fileOf(f)) ?? 0) + ms);
      });
      const sorted = (map) => [...map].sort((p, q) => q[1] - p[1]);
      console.log(`${name}, ${kind}: ms a picture by function, itself only (the profiler slows all of it)`);
      console.log("  files:", sorted(files).slice(0, 8).map(([f, ms]) => `${f} ${ms.toFixed(3)}`).join(", "));
      for (const [key, ms] of sorted(own).slice(0, +say.top)) console.log("  " + ms.toFixed(3).padStart(7), key);
    }
    for (const p of pages) { const wrong = [...p.faults]; if (wrong.length) console.log("faults:", wrong.slice(0, 3).join(" | ").slice(0, 400)); await p.close(); }
  }
} finally { await browser.close(); server.close(); }
