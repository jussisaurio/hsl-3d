import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
// Run after vite build --minify false to preserve function names.
const server = await preview({ preview: { port: 4192 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setHardwareConcurrencyOverride", {
    hardwareConcurrency: 4,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  let indices;
  installCrowd({
    add(far, near) {
      indices = near.geometry.index.count;
    },
  })(person(true), person());
  await page.addInitScript((count) => {
    window.frameTimes = [];
    window.late = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        window.late.push([
          Math.round(entry.startTime),
          Math.round(entry.duration),
          ...entry.scripts
            .filter((s) => s.duration > 10)
            .map((s) =>
              [
                s.sourceFunctionName || s.invoker,
                s.sourceURL.split("/").pop(),
                s.sourceCharPosition,
                Math.round(s.duration),
              ].join(" "),
            ),
        ]);
    }).observe({ type: "long-animation-frame", buffered: true });
    const draw = WebGL2RenderingContext.prototype.drawElementsInstanced;
    let frame = true;
    WebGL2RenderingContext.prototype.drawElementsInstanced = function (
      ...args
    ) {
      if (frame && args[1] === count) {
        window.frameTimes.push(performance.now());
        frame = false;
        requestAnimationFrame(() => (frame = true));
      }
      return draw.apply(this, args);
    };
  }, indices);
  await cdp.send("Profiler.enable");
  await cdp.send("Profiler.start");
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=forecourt");
  await page.waitForTimeout(6000);
  const { profile } = await cdp.send("Profiler.stop");
  const frames = await page.evaluate(() => window.frameTimes);
  console.log(
    await page.evaluate(() =>
      window.late
        .filter((l) => l[0] + l[1] >= window.frameTimes[0])
        .slice(0, 20),
    ),
  );
  assert(frames.length > 45);
  const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
  for (const n of profile.nodes)
    for (const child of n.children || []) nodes.get(child).parent = n;
  const totals = new Map();
  let time = 0;
  const stalls = frames.slice(1).flatMap((t, i) =>
    t - frames[i] > 30
      ? [
          {
            start: frames[i],
            end: t,
            dt: Math.round(t - frames[i]),
            cost: new Map(),
          },
        ]
      : [],
  );
  for (let i = 0; i < profile.samples.length; i++) {
    const ms = profile.timeDeltas[i] / 1000;
    time += ms;
    if (time < frames[0] || time > frames[0] + 3000) continue;
    let node = nodes.get(profile.samples[i]);
    const stack = [];
    while (node && stack.length < 6) {
      const f = node.callFrame;
      stack.push(f.functionName || "L" + f.lineNumber);
      node = node.parent;
    }
    const name = stack.join(" ");
    totals.set(name, (totals.get(name) || 0) + ms);
    const gap = stalls.find((g) => g.start <= time && g.end > time);
    if (gap) gap.cost.set(name, (gap.cost.get(name) || 0) + ms);
  }
  const top = (m, n) =>
    [...m]
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([k, v]) => Math.round(v) + " " + k);
  console.log(
    "first",
    frames[0],
    "count",
    frames.length,
    "stalls",
    stalls.length,
  );
  console.log(top(totals, 22));
  for (const g of stalls.sort((a, b) => b.dt - a.dt).slice(0, 7))
    console.log(g.dt, top(g.cost, 3));
} finally {
  await browser.close();
  server.httpServer.close();
}
