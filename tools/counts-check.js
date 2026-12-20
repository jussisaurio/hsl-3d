import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const worker = "http://127.0.0.1:8791/api/counts?api=1";
const site = "https://jussisaurio.github.io";
for (const [data, status] of [
  [["loads", "fly"], 204],
  [["first_H0070"], 400],
  [["session_1234"], 400],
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
assert.equal((await fetch(worker + "&visits")).status, 403);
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
      if (["/metrics.js", "/metric-names.js", "/api-contract.js"].includes(path))
        return route.fulfill({
          body: await readFile("." + path),
          contentType: "text/javascript",
        });
      return route.fulfill({
        contentType: "text/html",
        body: '<script type="module">import {used,countsControl} from "/metrics.js";countsControl(document.body);window.used=used;for(const n of ["search","search","walk","H0072"])used(n);</script>',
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
    await page.clock.install();
    await page.goto(site + "/?stop=H0070");
    if (mode === "off") await page.click("button");
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        value: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.clock.runFor(61000);
    await page.waitForTimeout(100);
    assert(!reports.some(([batch]) => batch.seconds >= 15));
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        value: false,
      });
      document.dispatchEvent(new Event("visibilitychange"));
      for (const feature of [
        "active_under_30",
        "ride",
        "board",
        "tram",
        "alight",
        "board",
        "bus",
        "search",
      ])
        window.used(feature);
    });
    await page.clock.runFor(61000);
    await page.clock.runFor(540000);
    await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
    await page.waitForTimeout(200);
    if (mode === "normal") {
      const visits = reports
        .map(([batch, referrer, cookie]) => {
          assert.equal(referrer, undefined);
          assert.equal(cookie, undefined);
          assert.deepEqual(batch.counts, [...batch.counts].sort());
          return batch;
        })
        .sort((a, b) => a.seq - b.seq);
      assert.equal(new Set(visits.map((v) => v.id)).size, 1);
      assert.equal(visits[0].seconds, 0);
      assert.equal(visits.at(-1).state, "exit");
      assert.equal(visits.at(-1).seconds, 601);
      assert.deepEqual(
        visits.filter((r) => r.state === "visible").map((r) => r.seconds),
        [15, 60, 300, 600],
      );
      assert.deepEqual(
        visits.flatMap((v) => v.path.map((step) => step[1])),
        [
          "search",
          "search",
          "walk",
          "ride",
          "board",
          "tram",
          "alight",
          "board",
          "bus",
          "search",
        ],
      );
      assert.deepEqual(
        visits.flatMap((v) => v.counts).sort(),
        [
          "loads",
          "search",
          "walk",
          "active_under_30",
          "ride",
          "board",
          "tram",
          "alight",
          "bus",
        ].sort(),
      );
      for (const visit of visits) {
        const response = await fetch(worker, {
          method: "POST",
          headers: { Origin: site },
          body: JSON.stringify(visit),
        });
        assert.equal(response.status, 204);
      }
      await page.reload();
      await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
      await page.waitForTimeout(200);
      assert.notEqual(reports.at(-1)[0].id, visits[0].id);
    } else assert.deepEqual(reports, []);
    console.log(mode, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
