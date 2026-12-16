import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium } from "playwright";

const local = !process.argv.includes("--live");
const server = local && await preview({configFile:false, base:"/hsl-3d/",build:{outDir:"dist-pages"}, preview:{host:"127.0.0.1",port:4188}});
const url = local ? server.resolvedUrls.local[0] : "https://jussisaurio.github.io/hsl-3d/";
const browser = await chromium.launch({channel:"chrome",args:["--ignore-gpu-blocklist"]});
try {
  const page = await browser.newPage();
  const failures = [];
  let cached = 0;
  page.on("pageerror", e => failures.push(e.message));
  page.on("console", m => {
    if (["warning","error"].includes(m.type())) console.log(m.text().slice(0,160));
  });
  page.on("response", r => {
    if (r.url().startsWith(new URL(url).origin) && (!r.url().startsWith(url) || r.status() >= 400))
      failures.push([r.status(),r.url()]);
    if (r.fromServiceWorker()) cached++;
  });
  console.log("Testing",url);
  await page.goto(url+"?station=day&view=shelter");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.waitForTimeout(local ? 5500 : 12500);
  await page.screenshot({path:"/tmp/pages-" + (local ? "local":"live") + ".jpg"});
  const assets = await page.evaluate(async () => {
    const cache = await caches.open("hsl-immutable-v1:" + (await navigator.serviceWorker.ready).scope);
    return (await cache.keys()).map(r=>r.url);
  });
  console.log("Stored",assets.length,"intercepted",cached, "errors", failures.slice(0,8));
  assert(assets.length > 10);
  assert(assets.every(u=>u.startsWith(url+"assets/") || u.startsWith(url+"data/")));
  if (process.argv.includes("--opening")) {
    const { checkOpeningCache } = await import("./opening-cache-check.js");
    await checkOpeningCache(page);
  }
  const sample = assets.find(u=>u.endsWith(".webp"));
  assert(sample);
  await page.context().setOffline(true);
  assert(await page.evaluate(async u => (await (await fetch(u,{cache:"no-store"})).blob()).size > 0,sample));
  await page.context().setOffline(false);
  await page.reload();
  await page.waitForTimeout(3000);
  if (process.argv.includes("--region")) {
    const vectors = new Set();
    page.on("response", r => {
      if (r.ok() && r.url().startsWith(url + "data/") && r.url().endsWith(".pbf"))
        vectors.add(r.url());
    });
    await page.click("#region");
    await page.waitForSelector("body.regional #atlas canvas");
    await page.waitForFunction(async () => {
      const cache = await caches.open("hsl-immutable-v1:" + (await navigator.serviceWorker.ready).scope);
      return (await cache.keys()).filter(r => r.url.endsWith(".pbf")).length >= 2;
    });
    await page.waitForTimeout(1000);
    assert(vectors.size >= 2, "Missing regional tile responses");
    await page.context().setOffline(true);
    const sizes = await page.evaluate(async urls => Promise.all(urls.map(async path => {
      const response = await fetch(path, { cache: "no-store" });
      const bytes = await response.arrayBuffer();
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
      const key = Array.from(digest.subarray(0,12), b => b.toString(16).padStart(2, "0")).join("");
      if (!response.ok || !path.endsWith("/" + key + ".pbf")) throw Error("Invalid regional payload " + path);
      return bytes.byteLength;
    })), [...vectors]);
    await page.context().setOffline(false);
    console.log("Verified offline regional tile digests", sizes.length, sizes.reduce((n, size) => n + size, 0));
  }
  assert.deepEqual(failures, []);
  console.log("Offline texture and repeat load passed");
} finally {
  await browser.close();
  if (server) await server.close();
}
