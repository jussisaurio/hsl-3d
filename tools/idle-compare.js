// Alternate actual Pages builds in one Chrome launch. Use separate contexts
// to keep HTTP and service-worker caches cold for every navigation.
import { energyStats } from "../gpu-residency.js";
import { chromium } from "playwright";
import { preview } from "vite";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const baseline = process.argv[2];
assert(
  baseline && resolve(baseline) !== resolve("dist-pages"),
  "Supply a separate deployment directory",
);
const sites = [];
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const outDir of [baseline, "dist-pages"]) {
    sites.push(
      await preview({
        configFile: false,
        base: "/hsl-3d/",
        build: { outDir: resolve(outDir) },
        preview: { host: "127.0.0.1", port: 4217 + sites.length },
      }),
    );
  }
  const results = [[], []];
  for (const index of [0, 1, 1, 0, 1, 0, 0, 1]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (/Tile unavailable|Shader Error|WebGL: INVALID/.test(m.text()))
        errors.push(m.text());
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Performance.enable");
    const sample = async () =>
      Object.fromEntries(
        (await cdp.send("Performance.getMetrics")).metrics.map(
          ({ name, value }) => [name, value],
        ),
      );
    await page.addInitScript(() => {
      globalThis.__HSL_REPLAY__ = true;
    });
    await page.goto(sites[index].resolvedUrls.local[0] + "?perf");
    await page.waitForSelector("#frame-monitor");
    await page.waitForFunction(
      () => performance.getEntriesByName("hsl-station").length > 0,
    );
    await page.waitForTimeout(8000);
    const [origin, start] = await page.evaluate(() => [
      performance.timeOrigin,
      performance.now(),
    ]);
    const a = await sample();
    await page.waitForTimeout(8500);
    const b = await sample();
    const end = await page.evaluate(() => performance.now());
    await page.waitForTimeout(500);
    const capture = page.waitForEvent("download");
    await page.click("#frame-monitor");
    const rows = (await readFile(await (await capture).path(), "utf8"))
      .trim()
      .split("\n")
      .slice(1)
      .map((s) => s.split(",").map((v) => (v === "" ? NaN : Number(v))))
      .filter((r) => r[0] >= start && r[0] < end);
    assert.deepEqual(errors, []);
    assert(
      rows.length >= 95 && rows.every((r) => r[15] >= 1766 && r[18] === 12),
    );
    const result = {
      frames: rows.length,
      textures: rows.at(-1)[13],
      geometries: rows.at(-1)[14],
    };
    const dir = process.env.HSL_GPU_TRACE_DIR;
    if (dir) {
      const [header, ...lines] = (await readFile(dir + "/gpu.csv", "utf8"))
        .split("\n")
        .slice(0, -1);
      assert(header.startsWith("fromMs,toMs,gpuNanojoules,OFF,P1"));
      const samples = lines.map((line) => line.split(",").map(Number));
      const stats = energyStats(samples, origin + start, origin + end);
      assert(stats.sampledMs >= end - start - 650, "Partial GPU trace");
      result.hostWatts = stats.watts;
      result.hostBusy = stats.busyPct;
      result.lowStates = stats.activePct[0] + stats.activePct[1];
      result.topState = stats.activePct.at(-1);
    }
    for (const name of ["TaskDuration", "ThreadTime", "ScriptDuration"]) {
      result[name] = ((b[name] - a[name]) * 1000) / (b.Timestamp - a.Timestamp);
    }
    for (const [i, key] of [
      "feed",
      "camera",
      "tiles",
      "street",
      "fleet",
      "render",
      "overlay",
      "cpu",
      "gpu",
    ].entries()) {
      result[key] =
        (rows.reduce((s, r) => s + r[i + 3], 0) * 1000) / (end - start);
    }
    for (const k in result) {
      assert(Number.isFinite(result[k]), k);
      result[k] = +result[k].toFixed(2);
    }
    results[index].push(result);
    console.log(index ? "candidate" : "deployed", JSON.stringify(result));
    await page.close();
  }
  for (const [index, runs] of results.entries()) {
    const median = {};
    for (const k in runs[0]) {
      const v = runs.map((r) => r[k]).sort((a, b) => a - b);
      median[k] = +((v[1] + v[2]) / 2).toFixed(2);
    }
    console.log(
      "Median",
      index ? "candidate" : "deployed",
      JSON.stringify(median),
    );
  }
} finally {
  await browser.close();
  for (const site of sites) await site.close();
}
