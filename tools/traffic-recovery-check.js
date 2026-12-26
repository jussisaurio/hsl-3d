import { createServer } from "vite";
import { chromium, webkit } from "./browser.js";
import assert from "node:assert/strict";

// Real module workers, transfers and rendering-thread solver, with a
// controlled simulation clock. No live vehicles or wall-time thresholds.
const site = await createServer({
  server: { host: "127.0.0.1", port: 4198, hmr: false },
  plugins: [
    {
      name: "traffic-fixture",
      configureServer(server) {
        server.middlewares.use("/traffic-fixture", (_, res) => {
          res.setHeader("Content-Type", "text/html");
          res.end("<!doctype html><title>Traffic worker</title>");
        });
      },
    },
  ],
});
await site.listen();
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(site.resolvedUrls.local[0] + "traffic-fixture");
      const result = await page.evaluate(async () => {
        const { streetTraffic } = await import("/application/street-traffic.js");
        const { ahead } = await import("/traffic-ahead.js");
        const { makeCars } = await import("/simulation/traffic-routes.js");
        const routes = [[2, [0, 0, 5000, 0]]], cars = makeCars(routes), jobs = [];
        const sample = streetTraffic(cars, async (advance) => {
          const worker = new Worker("/traffic-ahead.worker.js", { type: "module" }), job = { worker, starts: 0, asked: 0, detached: 0 };
          jobs.push(job);
          const send = worker.postMessage.bind(worker);
          worker.postMessage = (packet, transfer) => {
            send(packet, transfer);
            if (!packet.state) return;
            job.asked++;
            job.starts += +packet.reset;
            if (!packet.state.byteLength) job.detached++;
          };
          return ahead([routes], cars, { worker, advance });
        });
        const hour = { level: 1, taxis: 1 }, was = new Map();
        let clock = 10, farthest = 0;
        // Pictures at the pace of the browser, 60 of simulated time a second.
        async function drive(pictures) {
          for (let i = 0; i < pictures; i++) {
            const shown = sample({ x: 250, z: 0, range: 300 }, { clock, vehicles: [] }, [], hour);
            if (!shown.length) throw Error("No cars at " + clock);
            for (const c of shown) if (was.has(c)) farthest = Math.max(farthest, (c.t - was.get(c) + c.length) % c.length);
            was.clear();
            for (const c of shown) was.set(c, c.t);
            clock += 1 / 60;
            await new Promise((resolve) => setTimeout(resolve, 16));
          }
        }
        await drive(120);
        const before = { ...jobs[0] };
        jobs[0].worker.dispatchEvent(new Event("messageerror"));
        await drive(30);
        const alone = jobs.length;
        clock += 16;
        was.clear();
        await drive(120);
        jobs[1].worker.terminate();
        return { workers: jobs.length, alone, starts: jobs.map((j) => j.starts), asked: [before.asked, jobs[1].asked], detached: jobs.every((j) => j.detached === j.asked), farthest };
      });
      // A car that is lost and found would jump. 22 m/s is the fastest road.
      assert(result.farthest < 22 / 60 + 0.1, "A car jumped " + result.farthest + " m");
      assert.deepEqual([result.workers, result.alone, result.starts, result.detached], [2, 1, [1, 1], true]);
      assert(Math.min(...result.asked) > 10, "The worker was hardly asked: " + result.asked);
      assert.deepEqual(errors, []);
      console.log(engine.name(), result);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
