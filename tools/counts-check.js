import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const worker = "http://127.0.0.1:8791/api/counts?api=1";
const site = "https://jussisaurio.github.io";
for (const [data, status] of [
  [["loads", "fly"], 204],
  [["__proto__"], 400],
  [["loads", "loads"], 400],
  [["H0070"], 400],
  [{ lat: 60.2 }, 400],
]) {
  const res = await fetch(worker, {
    method: "POST",
    headers: { Origin: site },
    body: JSON.stringify(data),
  });
  assert.equal(res.status, status);
}
assert.equal((await fetch(worker)).status, 403);
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const mode of ["normal", "dnt", "gpc", "off", "automated"]) {
    const page = await browser.newPage();
    const reports = [];
    await page.route("**/*", async (route) => {
      const r = route.request(),
        path = new URL(r.url()).pathname;
      if (path === "/api/counts") {
        reports.push([
          r.postDataJSON(),
          r.headers().referer,
          r.headers().cookie,
        ]);
        return route.fulfill({
          status: 204,
          headers: { "Access-Control-Allow-Origin": site },
        });
      }
      if (["/metrics.js", "/metric-names.js"].includes(path))
        return route.fulfill({
          body: await readFile("." + path),
          contentType: "text/javascript",
        });
      return route.fulfill({
        contentType: "text/html",
        body: '<script type="module">import {used,countsControl} from "/metrics.js";countsControl(document.body);for(const n of ["search","search","walk","H0072"])used(n);</script>',
      });
    });
    await page.addInitScript((mode) => {
      if (mode !== "automated")
        Object.defineProperty(navigator, "webdriver", { value: false });
      if (mode === "dnt")
        Object.defineProperty(navigator, "doNotTrack", { value: "1" });
      if (mode === "gpc")
        Object.defineProperty(navigator, "globalPrivacyControl", {
          value: true,
        });
    }, mode);
    await page.goto(site + "/?stop=H0070");
    if (mode === "off") await page.click("button");
    await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
    await page.waitForTimeout(200);
    assert.deepEqual(
      reports,
      mode === "normal"
        ? [[["loads", "search", "walk"], undefined, undefined]]
        : [],
    );
    console.log(mode, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
