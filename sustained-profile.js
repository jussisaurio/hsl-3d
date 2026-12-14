import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { createServer, preview } from "vite";

const profile = process.argv.includes("--profile");
const desktop = process.argv.includes("--desktop");
const port = 4197;
const site = profile
  ? await createServer({ server: { port, hmr: false } })
  : await preview({ preview: { port } });
if (profile) await site.listen();
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  // Rush-hour pedestrian density even on weekend and overnight runs.
  // Leave performance.now(), timers and animation frames on the real clock.
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (/Shader Error|WebGL: INVALID/.test(m.text())) errors.push(m.text());
  });
  await page.addInitScript((compact) => {
    globalThis.__HSL_REPLAY__ = true;
    const start = Date.parse("2026-02-02T06:00:00Z");
    Date.now = () => start + Math.floor(performance.now());
    if (compact)
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
  }, !desktop);
  const dev = await page.context().newCDPSession(page);
  const cdp = dev.send.bind(dev);
  await page.goto(
    site.resolvedUrls.local[0] + "?perf&station=day&view=forecourt",
  );
  await page.waitForFunction(
    () => performance.getEntriesByName("hsl-station")[0]?.detail === 8,
  );
  await page.waitForTimeout(6000);
  if (!desktop) await cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
  const memory = async () => {
    await cdp("HeapProfiler.collectGarbage");
    const { usedSize, backingStorageSize } = await cdp("Runtime.getHeapUsage");
    return [usedSize, backingStorageSize].map((n) => +(n / 1048576).toFixed(2));
  };
  const motion = (rounds) =>
    page.evaluate(async (n) => {
      const target = document.querySelector("#overlay");
      const start = performance.now();
      for (let i = 0; i < n * 240; i++) {
        target.dispatchEvent(
          new WheelEvent("wheel", {
            deltaX: i % 240 < 120 ? 8 : -8,
            deltaY: 0,
            clientX: 720,
            clientY: 450,
            cancelable: true,
            bubbles: true,
          }),
        );
        await new Promise(requestAnimationFrame);
      }
      return [start, performance.now()];
    }, rounds);
  await motion(1);
  const before = await memory();
  if (profile) {
    await cdp("Profiler.enable");
    await cdp("Profiler.start");
    await cdp("HeapProfiler.startSampling", {
      samplingInterval: 16384,
      includeObjectsCollectedByMajorGC: true,
      includeObjectsCollectedByMinorGC: true,
    });
  }
  const [start, end] = await motion(5);
  if (profile) {
    const { profile: cpu } = await cdp("Profiler.stop");
    const { profile: heap } = await cdp("HeapProfiler.stopSampling");
    const flatten = (node) => [node, ...node.children.flatMap(flatten)];
    // Include samples below the top-16 cutoff. Splitting a hot function can
    // redistribute attributed bytes without reducing total allocation.
    const allocations = flatten(heap.head);
    const sampledBytes = allocations.reduce((sum, node) => sum + node.selfSize, 0);
    console.log("Sampled allocation", {
      sampledBytes,
      bytesPerTick: Math.round(sampledBytes / 1200),
      interval: 16384,
    });
    for (const [nodes, field] of [
      [cpu.nodes, "hitCount"],
      [allocations, "selfSize"],
    ]) {
      const totals = new Map();
      for (const node of nodes) {
        const f = node.callFrame;
        const key =
          f.functionName +
          " " +
          f.url.split("/").pop().split("?")[0] +
          ":" +
          (f.lineNumber + 1);
        totals.set(key, (totals.get(key) || 0) + node[field]);
      }
      console.log(field, [...totals].sort((a, b) => b[1] - a[1]).slice(0, 16));
    }
  }
  const after = await memory();
  const file = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const rows = (await readFile(await (await file).path(), "utf8"))
    .trim()
    .split("\n")
    .slice(1)
    .map((s) => s.split(","))
    .filter((r) => +r[0] >= start && +r[0] < end);
  assert.deepEqual(errors, []);
  const q = (i, p) => {
    const a = rows
      .filter((r) => r[i] !== "")
      .map((r) => +r[i])
      .sort((a, b) => a - b);
    return a[Math.floor((a.length - 1) * p)];
  };
  const mean = (i) =>
    +(rows.reduce((s, r) => s + Number(r[i]), 0) / rows.length).toFixed(3);
  const travel = Math.hypot(
    q(21, 0.99) - q(21, 0.01),
    q(22, 0.99) - q(22, 0.01),
  );
  const stats = {
    before,
    after,
    travel,
    frames: rows.length,
    pan: rows.filter((r) => r[19] === "pan").length,
    distance: q(17, 0.5),
    width: q(15, 0.01),
    gaps: rows.filter((r) => +r[1] > 25).length,
    cpu95: q(10, 0.95),
    gpu95: q(11, 0.95),
    feed: mean(3),
    street: mean(6),
    fleet: mean(7),
    render: mean(8),
    overlay: mean(9),
    cpu: mean(10),
  };
  console.log(stats);
  assert(
    stats.frames >= 1180 && stats.pan >= 1170 && stats.distance === 30,
    "Incomplete street pan",
  );
  assert(travel > 15, "Camera did not traverse the forecourt");
  if (process.argv.includes("--gate")) {
    assert(!profile, "Sampling overhead invalidates the production budget");
    assert(
      rows.every((r) => +r[18] === 60 && +r[15] >= (desktop ? 1766 : 1131)),
      "Reduced render target",
    );
    assert(
      rows.filter((r) => +r[11] > 0).length > 1150,
      "Insufficient GPU coverage",
    );
    assert(
      stats.street <= (desktop ? 1 : 2.5) &&
        stats.feed <= (desktop ? 0.35 : 0.6),
      "Street or feed CPU regression",
    );
    assert(stats.gaps <= 4 && q(1, 1) <= 51, "Sustained frame stalls");
    assert(
      stats.cpu95 <= (desktop ? 5 : 10) && stats.gpu95 <= (desktop ? 7 : 4.5),
      "Street frame regression",
    );
    assert(
      after[0] - before[0] <= 3 && after[1] - before[1] <= 6,
      "Retained memory growth",
    );
  }
} finally {
  await browser.close();
  if (profile) await site.close();
  else site.httpServer.close();
}
