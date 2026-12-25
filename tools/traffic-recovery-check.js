import { createServer } from "vite";
import { chromium, webkit } from "playwright";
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
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(site.resolvedUrls.local[0] + "traffic-fixture");
      const result = await page.evaluate(async () => {
        const { streetTraffic } =
          await import("/application/street-traffic.js");
        const { ahead } = await import("/traffic-ahead.js");
        const { makeCars } = await import("/simulation/traffic-routes.js");
        const routes = [[2, [0, 0, 5000, 0]]];
        const control = streetTraffic(makeCars(routes));
        const jobs = [];
        const cars = makeCars(routes);
        const tested = streetTraffic(cars, async (advance) => {
          const worker = new Worker("/traffic-ahead.worker.js", {
            type: "module",
          });
          const job = { worker, steps: [], replies: [], detached: 0 };
          jobs.push(job);
          const send = worker.postMessage.bind(worker);
          worker.postMessage = (packet, transfer) => {
            send(packet, transfer);
            if (packet.state) {
              job.steps.push(packet.reset);
              if (!packet.state.byteLength) job.detached++;
            }
          };
          worker.addEventListener("message", (e) => job.replies.push(e.data));
          return ahead([routes], cars, { worker, advance });
        });
        const next = async (job) => {
          if (job.replies.length) return job.replies.shift();
          await new Promise((resolve, reject) => {
            job.worker.addEventListener("message", resolve, { once: true });
            const timer = setTimeout(
              () => reject(Error("No worker response")),
              5000,
            );
            job.worker.addEventListener("message", () => clearTimeout(timer), {
              once: true,
            });
          });
          return job.replies.shift();
        };
        let compared = 0;
        function tick(clock) {
          const args = [
            { x: 250, z: 0, range: 900 },
            { clock, vehicles: [] },
            [],
            1 / 16,
          ];
          const poses = (list) =>
            list.map((c) => [c.id, c.x, c.z, c.speed, c.alpha, c.braking]);
          const wanted = poses(control(...args));
          const actual = poses(tested(...args));
          if (
            !wanted.length ||
            JSON.stringify(actual) !== JSON.stringify(wanted)
          )
            throw Error("Traffic diverged at " + clock);
          compared++;
        }
        tick(10);
        const first = jobs[0];
        await next(first);
        tick(10.0625);
        const previous = structuredClone(await next(first));
        tick(10.125);
        first.worker.dispatchEvent(
          new MessageEvent("message", { data: previous }),
        );
        tick(10.1875);
        tick(11);
        tick(26);
        const second = jobs[1];
        await next(second);
        tick(26.0625);
        await next(second);
        tick(26.125);
        await next(second);
        second.worker.terminate();
        return {
          compared,
          steps: jobs.map((j) => j.steps),
          detached: jobs.map((j) => j.detached),
        };
      });
      assert.deepEqual(result, {
        compared: 8,
        steps: [
          [true, false],
          [true, false],
        ],
        detached: [2, 2],
      });
      assert.deepEqual(errors, []);
      console.log(engine.name(), result);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
