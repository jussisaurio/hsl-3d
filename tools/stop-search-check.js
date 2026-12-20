import { searchRows } from "../street-stop-codec.js";
import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, mkdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
mkdirSync("previews", { recursive: true });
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
  preview: { host: "127.0.0.1", port: 4192 },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1360, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      hasTouch: width < 500,
      // Let the desktop case exercise the real service worker. Mobile
      // must intercept the stop pack before it can reach the finder.
      serviceWorkers: width === 390 ? "block" : "allow",
    });
    const errors = [];
    let loads = 0;
    page.setDefaultTimeout(7500);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (r.url().includes(hash)) loads++;
    });
    await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
    await page.goto(server.resolvedUrls.local[0] + "?station=day");
    await page.waitForTimeout(3000);
    await page.click("#search");
    await page.fill("input", "7 ");
    assert.equal(
      await page.locator("#results button").first().locator("b").innerText(),
      "7",
    );
    assert.equal(loads, 0);
    if (width === 390) {
      // Let the first stop query finish after the user switches to a line.
      let resume, held = false;
      const hold = new Promise((resolve) => {
        resume = resolve;
      });
      await page.route("**/" + hash + ".pack", async (route) => {
        held = true;
        await hold;
        await route.continue();
      });
      const sent = page.waitForRequest((r) => r.url().includes(hash));
      await page.fill("input", "Lasipalatsi");
      await sent;
      await page.keyboard.press("Enter");
      assert(held, "Stop request escaped the delayed-response fixture");
      await page.fill("input", "7");
      resume();
    }
    await page.fill("input", "Glaspalatset");
    await page.waitForSelector("[data-stop=H0101]");
    assert.match(
      await page.innerText("[data-stop=H0101]"),
      /Glaspalatset.*Lasipalatsi/s,
    );
    await page.fill("input", "Helsingfors");
    await page.waitForSelector(".platform-board [data-stop=H0064]");
    assert(
      await page
        .locator(".platform-board button")
        .evaluateAll((buttons) =>
          buttons.every(
            (b) =>
              b.scrollWidth <= b.clientWidth + 1 &&
              b.scrollHeight <= b.clientHeight + 1 &&
              b.firstChild.getBoundingClientRect().right <=
                b.getBoundingClientRect().right,
          ),
        ),
    );
    await page.fill("input", "Bole");
    await page.waitForSelector("[data-stop=H0086]");
    assert.equal(await page.locator(".platform-board button").count(), 8);
    assert.match(await page.innerText("#results"), /Böle station/);
    await page.screenshot({ path: "/tmp/bole-" + width + ".jpg", quality: 95 });
    await page.click("[data-stop=H0086]");
    assert.match(await page.innerText("#stop-watch"), /Pasila.*Böle.*Track 2/s);
    await page.keyboard.press("Escape");
    await page.click("#search");
    await page.fill("input", "H0072");
    await page.click("[data-stop=H0072-1250551]");
    await page.click(".save-stop");
    assert.equal(
      await page.getAttribute("#stop-watch a", "href"),
      "?stop=H0072-1250551",
    );
    await page.click(".other-poles button");
    assert.equal(
      await page.getAttribute(".save-stop", "aria-pressed"),
      "false",
    );
    assert.equal(loads, 1);
    loads = 0;
    await page.goto(server.resolvedUrls.local[0] + "?stop=H0072-1250551");
    await page.waitForSelector("#stop-watch");
    assert.match(await page.innerText("#stop-watch"), /Track 4/);
    assert.equal(await page.getAttribute(".save-stop", "aria-pressed"), "true");
    await page.click(".save-stop");
    await page.click("#search");
    await page.fill("input", "leppavaaran asema");
    await page.waitForSelector("[data-stop=E0760]");
    assert.equal(loads, 1);
    await page.fill("input", "H2044");
    await page.keyboard.press("Enter");
    await page.waitForSelector("#stop-watch");
    assert.match(await page.innerText("#stop-watch"), /Rautatientori/);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#stop-watch").count(), 0);
    await page.click("#search");
    await page.fill("input", "Lasipalatsi");
    await page.click("[data-stop=H0101]");
    await page.waitForTimeout(1500);
    assert.equal(
      await page.locator("#stop-watch a").getAttribute("href"),
      "?stop=H0101",
    );
    assert.equal(await page.locator("#stop-watch [data-mode=bus]").count(), 0);
    console.log(width, await page.innerText("#stop-watch"), errors);
    await page.screenshot({
      path: "previews/stop-watch-" + width + ".jpg",
      quality: 94,
    });
    assert.equal(loads, 1);
    assert(
      await page
        .locator("#stop-watch")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    );
    assert.equal(await page.locator("#stop-watch [data-next]").count(), 0);
    await page.click("#stop-watch .other-poles button");
    assert.equal(
      await page.locator("#stop-watch a").getAttribute("href"),
      "?stop=H0102",
    );
    await page.click("#stop-watch .other-poles button");
    await page.locator("#stop-watch [data-mode=tram]").first().click();
    await page.waitForSelector("#info");
    assert.equal(await page.locator("#stop-watch").count(), 0);
    if (width === 1360) {
      await page.goto(server.resolvedUrls.local[0] + "?stop=H0101");
      await page.waitForSelector("#stop-watch");
      assert.match(await page.innerText("#stop-watch"), /Lasipalatsi/);
      await page.click(".dismiss");
      assert.equal(await page.locator("#stop-watch").count(), 0);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  // Feed opposite-direction trams at Lasipalatsi. The closest vehicle
  // serves the other pole, and must lose priority until we switch sides.
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    serviceWorkers: "block",
  });
  await page.route("**/hfp.worker-*.js", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `
    function publish(){
      const time=Math.floor(Date.now()/1000)-3;
      postMessage([
        [time,"tram","near","2","Olympiaterminaali",60.17023,24.93785,150,2,0,1020443],
        [time,"tram","far","2","Messukeskus",60.1687,24.9395,330,3,0,1020444],
        [time,"tram","other","4","Katajanokka",60.17099,24.9372,140,4,0,0]
      ]);
    }
    publish();
    setInterval(publish,1000);`,
    }),
  );
  await page.goto(server.resolvedUrls.local[0] + "?station=day&stop=H0101");
  const priority = page.locator("#stop-watch [data-next]");
  await priority.waitFor({ timeout: 10000 });
  assert.equal(await priority.getAttribute("data-vehicle"), "far");
  assert.equal(
    await page
      .locator(".sightings button")
      .first()
      .getAttribute("data-vehicle"),
    "far",
  );
  await page.click(".save-stop");
  await page.click(".other-poles button");
  await page.waitForSelector("#stop-watch [data-next][data-vehicle=near]");
  assert.equal(await priority.count(), 1);
  await page.click(".save-stop");
  await page.click("#search");
  const saved = page.locator("#saved-stops");
  await saved
    .locator("[data-stop=H0101] [data-next]")
    .waitFor({ timeout: 10000 });
  assert.match(
    await saved.locator("[data-stop=H0101]").innerText(),
    /Messukeskus/,
  );
  assert.match(
    await saved.locator("[data-stop=H0102]").innerText(),
    /Olympiaterminaali/,
  );
  const group = await saved.boundingBox();
  const firstPlace = await page
    .locator("#results .place")
    .first()
    .boundingBox();
  assert(group.y + group.height <= firstPlace.y);
  await page.screenshot({ path: "previews/saved-stops.jpg", quality: 95 });
  let requests = 0;
  page.on("request", (r) => {
    if (r.url().includes(hash)) requests++;
  });
  await page.goto(server.resolvedUrls.local[0] + "?station=day");
  await page.waitForTimeout(2500);
  assert.equal(requests, 0);
  await page.click("#search");
  await saved.locator("[data-stop=H0101]").click({ timeout: 8000 });
  assert.equal(await page.getAttribute(".save-stop", "aria-pressed"), "true");
  await page.click(".save-stop");
  await page.click("#search");
  assert.equal(await saved.locator("[data-stop]").count(), 1);
  assert.equal(await saved.locator("[data-stop=H0102]").count(), 1);
  await page.close();
} finally {
  await browser.close();
  await server.close();
}
