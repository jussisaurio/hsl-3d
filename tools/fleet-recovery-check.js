import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { openingRequest, shellRequest } from "../domain/fleet-assets.js";

// Exercise the Pages bootstrap and the renderer together. Deliver the bus,
// then lose the worker before it can return the tram. Keep the real cooldown.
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
      fault: false,
    });
    window.Worker = class extends Worker {
      constructor(url, options) {
        super(url, options);
        if (!String(url).includes("cabin.worker-")) return;
        this.fleetWorker = true;

        this.addEventListener("message", (event) => {
          const { data } = event;
          if (!trace.fault && data.kind === "cabin" && data.mode === "tram") {
            trace.fault = true;
            event.stopImmediatePropagation();
            this.dispatchEvent(new MessageEvent("messageerror"));
            trace.retiredImmediately = this.stopped === true;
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
        if (this.fleetWorker)
          trace.requests.push({ kind: data.kind, modes: data.modes });
        super.postMessage(data, ...args);
      }
    };
  });
  await page.goto(
    site.resolvedUrls.local[0] + "?ride=bus&view=passenger&light=day",
  );
  try {
    await page.waitForFunction(
      () => window.fleetTrace.delivered.includes("cabin:tram"),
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
  const { requests, delivered, fault, retiredImmediately } =
    await page.evaluate(() => window.fleetTrace);
  assert(fault);
  assert(
    retiredImmediately,
    "messageerror must release the worker without waiting for a timeout",
  );
  assert.deepEqual(requests.slice(0, 2), [openingRequest, shellRequest]);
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
