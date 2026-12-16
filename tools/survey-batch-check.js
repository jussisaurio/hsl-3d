import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const site = await createServer({
  configFile: false,
  server: { host: "127.0.0.1", port: 4292, hmr: false },
});
await site.listen();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
    console.log(msg.text());
  });
  await page.route("**/gpu-check.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<link rel="icon" href="data:,">',
    }),
  );
  page.on("response", (r) => {
    if (r.status() >= 400) console.log(r.status(), r.url());
  });
  await page.goto(site.resolvedUrls.local[0] + "gpu-check.html");
  const result = await page.evaluate(
    async ({ flat, first }) => {
      if (flat) return (await import("/detail-flat-lab.js")).check(first);
      const { check } = await import("/survey-batch-lab.js");
      return check();
    },
    {
      flat: process.argv.includes("--detail-flat"),
      first: process.argv.includes("--first"),
    },
  );
  assert.deepEqual(errors, []);
  console.table(result);
} finally {
  await browser?.close();
  await site.close();
}
