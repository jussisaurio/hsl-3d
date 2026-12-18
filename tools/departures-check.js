import { createServer } from "vite";
import { webkit, chromium } from "playwright";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({ server: { host: "127.0.0.1", port: 5199 } });
await server?.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage(
        phone
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : {},
      );
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.setDefaultTimeout(18000);
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      await p.goto(root + "?stop=H2047");
      await p.waitForSelector(".next-departures div");
      console.log(engine.name(), await p.innerText(".next-departures"));
      assert.match(await p.innerText(".next-departures"), /600/);
      await p.screenshot({ path: "/tmp/board-" + engine.name() + ".jpg" });
      assert(
        await p
          .locator("#stop-watch")
          .evaluate((el) => el.clientWidth >= el.scrollWidth),
      );
      await p.goto(root + "?stop=H2409");
      await p.waitForSelector(".next-departures div");
      console.log(await p.innerText(".next-departures"));
      await p.click("#stop-watch .dismiss");
      await p.waitForSelector("#stop-watch", { state: "detached" });
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
