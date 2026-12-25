import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { lateRequest, openingRequest, shellRequest } from "../domain/fleet-assets.js";

// Lose the people of the late worker and the second street interior independently.
// Both replacements must retain already delivered work.
const site = await preview({
  base: "/hsl-3d/",
  build: { outDir: "dist-pages" },
  preview: { host: "127.0.0.1", port: 4186 },
});
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      await check(browser);
    } finally {
      await browser.close();
    }
  }
} finally {
  site.httpServer.close();
}

async function check(browser) {
  const page = await browser.newPage({ serviceWorkers: "block" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (
      /Cabin detail unavailable|Shader Error|VALIDATE_STATUS|GL_INVALID/.test(
        message.text(),
      )
    )
      errors.push(message.text());
  });
  await page.addInitScript(() => {
    const trace = (window.fleetTrace = {
      requests: [],
      delivered: [],
      retired: {},
    });
    window.Worker = class extends Worker {
      constructor(url, options) {
        super(url, options);
        const match = String(url).match(/\/(cabin|exterior|late)\.worker-/);
        if (!match) return;
        this.role = match[1];
        this.fleetWorker = true;

        this.addEventListener("message", (event) => {
          const { data } = event;
          if (
            !(this.role in trace.retired) &&
            ((data.kind === "cabin" && data.mode === "tram") ||
              (data.kind === "shell" && data.mode === "pedestrians"))
          ) {
            event.stopImmediatePropagation();
            this.dispatchEvent(new MessageEvent("messageerror"));
            trace.retired[this.role] = this.stopped === true;
            return;
          }
          trace.delivered.push(
            data.mode ? data.kind + ":" + data.mode : data.kind,
          );
        });
      }
      terminate() {
        this.stopped = true;
        super.terminate();
      }
      postMessage(data, ...args) {
        if (this.fleetWorker) {
          const expected = data.kind === "cabin" ? "cabin" : data.kind === "landmarks" || data.modes.includes("pedestrians") ? "late" : "exterior";
          if (this.role !== expected) throw Error("Misrouted " + data.kind);
          trace.requests.push({ kind: data.kind, modes: data.modes });
        }
        super.postMessage(data, ...args);
      }
    };
  });
  await page.goto(
    site.resolvedUrls.local[0] + "?ride=bus&view=passenger&light=day",
  );
  try {
    await page.waitForFunction(
      () =>
        ["cabin:tram", "shell:pedestrians", "landmarks"].every((name) =>
          window.fleetTrace.delivered.includes(name),
        ),
      null,
      { timeout: 45000 },
    );
  } finally {
    console.log(
      browser.browserType().name(),
      JSON.stringify(await page.evaluate(() => window.fleetTrace)),
      errors,
    );
  }
  const { requests, delivered, retired } = await page.evaluate(
    () => window.fleetTrace,
  );
  assert.deepEqual(
    retired,
    { cabin: true, late: true },
    "messageerror must release the worker without waiting for a timeout",
  );
  assert.deepEqual(requests.slice(0, 2), [openingRequest, shellRequest]);
  assert.deepEqual(
    requests.filter((r) => r.kind === "shell").map((r) => r.modes),
    [shellRequest.modes, lateRequest.modes, lateRequest.modes],
  );
  for (const mode of shellRequest.modes)
    assert.equal(delivered.filter((x) => x === "shell:" + mode).length, 1);
  assert.deepEqual(
    requests
      .filter((r) => r.kind === "cabin" && r.modes.includes("tram"))
      .map((r) => r.modes),
    [["bus", "tram"], ["tram"]],
  );
  assert.equal(delivered.filter((x) => x === "cabin:bus").length, 1);
  assert(delivered.includes("shell:pedestrians"));
  assert(delivered.includes("landmarks"));
  assert.deepEqual(errors, []);
}
