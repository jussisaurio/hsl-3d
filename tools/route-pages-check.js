import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { chromium } from "./browser.js";
import { preview } from "vite";
import { routeIndex } from "../route-codec.js";

const dir = "dist-pages";
const file = readdirSync(dir + "/assets").find((k) => k.startsWith("data-"));
const files = (await import("../" + dir + "/assets/" + file)).default;
const deferred = JSON.parse(gunzipSync(read(dir + "/" + files[routeIndex])));
const key = "/routes/bus21N.json";
const {
  to,
  line: [[lat, lon]],
} = JSON.parse(read("public" + key))[0];
assert(deferred[key]);
const site = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: dir },
  preview: { host: "127.0.0.1", port: 4198 },
});
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ serviceWorkers: "block" });
  const url = site.resolvedUrls.local[0],
    requests = [],
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => requests.push(r.url()));
  const count = (path) => requests.filter((r) => r === url + path).length;
  const replayReady = page.waitForResponse(
    (r) => r.url() === url + deferred["/routes/bus67.json"] && r.ok(),
  );
  await page.goto(url + "?ride=bus&view=seat");
  await replayReady;
  assert.equal(count(deferred["/routes/bus67.json"]), 1);
  assert.equal(count(files[routeIndex]), 1);
  // Only the MQTT worker is replaced. Exercise the packaged live-feed
  // switch, manifest warmup, search, route match and card.
  await page.route("**/hfp.worker-*.js", (r) =>
    r.fulfill({
      contentType: "application/javascript",
      // Bracket the three-second live interpolation delay from the first
      // batch. A future-only fix cannot be selected as a current service.
      body: `
        const reports = t => [1,2,3].map(id =>
          [t,"bus","fixture-"+id,"21N",${JSON.stringify(to)},${lat},${lon},0,0,0]);
        const now = Date.now()/1000;
        postMessage([...reports(now-4), ...reports(now)]);
        setInterval(()=>postMessage(reports(Date.now()/1000)),300);`,
    }),
  );
  const indexReady = page.waitForResponse(
    (r) => r.url() === url + files[routeIndex] && r.ok(),
  );
  await page.goto(url);
  await indexReady;
  await page.click("#search");
  await page.fill("input", "21N");
  await page.locator('#results button[data-mode="bus"]').first().click();
  await page.waitForFunction(() =>
    [...document.querySelectorAll("p")].some((p) => p.textContent.includes("Estimated route")),
  );
  assert.equal(count(files[routeIndex]), 2); // once in each visit
  assert.equal(count(deferred[key]), 1);
  assert.deepEqual(errors, []);
  console.log("Replay and live route match passed, one index a visit");
} finally {
  await browser?.close();
  site.httpServer.close();
}
