import { searchRows } from "../street-stop-codec.js";
import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
const rows = searchRows(
  JSON.parse(readFileSync("public/stops.json")),
  JSON.parse(readFileSync("public/stop-ids.json")),
);
const hash = createHash("sha256")
  .update(gzipSync(JSON.stringify(rows), { level: 9 }))
  .digest("hex")
  .slice(0, 24);
const server = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: "dist-pages" },
  preview: { host: "127.0.0.1", port: 4199 },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 850 },
  });
  const errors = [];
  let loads = 0;
  page.setDefaultTimeout(11000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (r.url().includes(hash)) loads++;
  });
  // Bus 61 reports H2061, the exact outbound pole. The much closer
  // bus 65 reports a different pole and may only be called nearby.
  await page.route("**/hfp.worker-*.js", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `
      function send(){
        const t=Math.floor(Date.now()/1000)-3;
        postMessage([
          [t,"bus","own","67","Torpparinmäki",60.17085,24.94333,0,0,0,1020105],
          [t,"bus","near","65","Rautatientori",60.17502,24.95049,170,3,0,1020106],
          [t,"bus","far","61","Tapanila",60.171,24.9439,0,2,0,1020105],
        ]);
      }
      send();setInterval(send,1000);`,
    }),
  );
  await page.goto(server.resolvedUrls.local[0] + "?station=day");
  await page.waitForFunction(
    () =>
      document.querySelector("#status").textContent.toLowerCase() === "live",
  );
  await page.click("#search");
  await page.fill("#finder input", "67");
  await page.click("#results [data-mode=bus]");
  await page.click("#seat");
  await page.click("#ride-stops>summary");
  const stop = page.locator("#ride-stops li").first();
  const summary = stop.locator("summary");
  await summary.waitFor();
  assert.equal(loads, 0);
  await summary.click();
  const rides = stop.locator(".ride-links button");
  await stop.locator(".ride-links button[data-next]").waitFor();
  assert.equal(loads, 1);
  assert.equal(await rides.count(), 2);
  assert.match(await rides.first().innerText(), /Bus 61.*\nNext stop · H2061/);
  assert.match(await rides.last().innerText(), /Bus 65.*\nNearby/);
  console.log(await stop.innerText());
  await rides.first().click();
  await page.waitForFunction(() =>
    document.querySelector("#line").innerText.includes("61"),
  );
  assert.equal(await page.getAttribute("#passenger", "aria-pressed"), "true");
  await page.click("#search");
  await page.fill("#finder input", "H2061");
  await page.waitForSelector("#results [data-stop=H2061]");
  assert.equal(loads, 1);
  assert.deepEqual(errors, []);
  console.log("Exact report won, switched seats, one shared stop index");
} finally {
  await browser.close();
  await server.close();
}
