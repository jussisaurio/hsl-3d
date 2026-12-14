import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({ preview: { port: 4198 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 840 },
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  const dev = await page.context().newCDPSession(page);
  await dev.send("Profiler.enable");
  await dev.send("Profiler.setSamplingInterval", { interval: 500 });
  const streets = process.argv.includes("--street");
  const views = streets
    ? ["?ride=bus&light=night&view=front", "?esplanadi=night&view=arcade"]
    : ["?flyover=day", "?ride=bus&light=day&view=driver"];
  for (const view of views) {
    await page.goto(server.resolvedUrls.local[0] + view);
    if (view.startsWith("?flyover")) await page.click("#home");
    await page.waitForTimeout(5400);
    await dev.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.waitForTimeout(1200);
    await dev.send("Profiler.start");
    const stats = await page.evaluate(async () => {
      const times = [];
      for (let i = 0; i <= 200; i++)
        times.push(await new Promise(requestAnimationFrame));
      const ms = times
        .slice(1)
        .map((t, i) => t - times[i])
        .sort((a, b) => a - b);
      return {
        fps: 200000 / (times[200] - times[0]),
        p95: ms[189],
        max: ms[199],
      };
    });
    const { profile } = await dev.send("Profiler.stop");
    await dev.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    console.log(view, stats);
    if (streets)
      await page.screenshot({
        path: view.includes("arcade")
          ? "/tmp/arcade-profile.jpg"
          : "/tmp/bus-profile.jpg",
        quality: 96,
      });
    const rows = new Map();
    for (const { hitCount, callFrame: c } of profile.nodes) {
      if (!hitCount) continue;
      const key =
        (c.functionName || "anon") +
        " " +
        c.url.split("/").pop() +
        ":" +
        (c.lineNumber + 1);
      rows.set(key, (rows.get(key) || 0) + hitCount);
    }
    for (const [name, count] of [...rows]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 16))
      console.log(name, count);
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
