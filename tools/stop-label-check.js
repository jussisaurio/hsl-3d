import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";

// Let the real worker finish painting, then withhold its first reply.
// A suspended page must retire it, then use a new worker on return.
const server = await preview({ preview: { host: "127.0.0.1" } });
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    const results = (window.labelsProbe = []);
    window.Worker = class extends Worker {
      constructor(url, options) {
        super(url, options);
        if (!String(url).includes("stop-label.worker")) return;
        const record = (this.record = { received: 0, released: 0 });
        results.push(record);
        this.addEventListener("message", (event) => {
          record.received = event.data.layers.length;
          if (record === results[0]) event.stopImmediatePropagation();
        });
      }
      terminate() {
        if (this.record) this.record.released++;
        return super.terminate();
      }
    };
  });
  await page.goto(server.resolvedUrls.local[0] + "?recording");
  await page.waitForFunction(() => window.labelsProbe[0]?.received > 0);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      value: true,
      configurable: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForFunction(() => window.labelsProbe[0].released === 1);
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForFunction(() => window.labelsProbe[1]?.released === 1);
  const results = await page.evaluate(() => window.labelsProbe.slice(0, 2));
  assert(results.every((row) => row.received > 0 && row.released === 1));
  assert.deepEqual(errors, []);
  console.log("Stop labels before suspension and after resume", results);
} finally {
  await browser?.close();
  await server.close();
}
