import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

const names = JSON.parse(readFileSync("stop-names-sv.json"));
const live = process.argv.includes("--live");
const site = live ? null : await preview({ preview: { port: 4183 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const errors = [],
    requests = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => requests.push(r.url()));
  page.setDefaultTimeout(10000);
  await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
  await page.goto(
    site?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/",
  );
  const go = (id) => page.click('[data-go="' + id + '"]');
  const shot = (name) =>
    page.screenshot({ path: "/tmp/inspection-" + name + ".jpg", quality: 95 });
  const check = async () =>
    assert(
      await page
        .locator("#excursion")
        .evaluate(
          (el) =>
            el.clientWidth >= el.scrollWidth - 1 &&
            el.getBoundingClientRect().bottom <= innerHeight + 1,
        ),
    );
  await page.waitForTimeout(2500);
  await page.click("#trips");
  await page.waitForSelector("[data-go=inspect]");
  assert(!requests.some((r) => r.includes("/inspection-")));
  await go("inspect");
  for (let i = 0; i < 7; i++) {
    await page.waitForSelector(".sign-form");
    const [fi, sv] = await page
      .locator(".sign-form p")
      .evaluateAll((nodes) => nodes.map((el) => el.lastChild.textContent));
    await go(names[fi] === sv ? "reject" : "accept");
    assert.equal(await page.innerText(".ink-verdict"), "OVERRULED");
    await go("next");
  }
  assert.match(
    await page.innerText("#excursion h3"),
    /Assistant to the gull.*0 \/ 7/,
  );
  assert.equal(await page.locator("[data-go=print]").count(), 0);
  await go("again");
  for (let i = 0; i < 7; i++) {
    await page.waitForSelector(".sign-form");
    const [fi, sv] = await page
      .locator(".sign-form p")
      .evaluateAll((nodes) => nodes.map((el) => el.lastChild.textContent));
    assert(names[fi]);
    assert.equal(
      await page
        .locator(".sign-form p")
        .first()
        .evaluate((p) => getComputedStyle(p).color),
      "rgb(21, 46, 58)",
    );
    await check();
    if (i === 0) await shot("form");
    const match = names[fi] === sv;
    await go(match ? "accept" : "reject");
    assert.equal(await page.innerText(".ink-verdict"), "CORRECT");
    assert.equal(await page.locator(".sign-pair").count(), match ? 1 : 2);
    assert.equal(
      await page.locator(".sign-pair span").first().innerText(),
      names[fi],
    );
    if (i === 0 || !match) {
      await go("visit");
      await page.waitForSelector("#rivals .race-pin");
      if (!match) {
        await go("switch");
        assert.equal(await page.innerText(".sign-pair span"), sv);
      }
      await page.waitForTimeout(800);
      await shot("visit");
    }
    await check();
    await go("next");
    assert.equal(await page.locator("#rivals .race-pin").count(), 0);
  }
  assert.match(await page.innerText("#excursion h3"), /Chief Inspector/);
  await shot("rank");
  await go("print");
  await go("0");
  await page.waitForSelector("canvas[data-inspector=gull]");
  await page.waitForTimeout(600);
  await shot("ticket");
  const download = page.waitForEvent("download");
  await go("download");
  await (await download).saveAs("/tmp/inspection-ticket.png");
  await page.reload();
  await page.click("#trips");
  assert.match(await page.innerText("[data-go=inspect]"), /7 \/ 7/);
  await go("print");
  await go("book");
  await go("0");
  await page.waitForSelector("canvas[data-inspector=gull]");
  await go("back");
  for (const [width, height] of [
    [320, 568],
    [844, 390],
    [1340, 820],
  ]) {
    await page.setViewportSize({ width, height });
    await go("inspect");
    await page.waitForSelector(".sign-form");
    await check();
    await shot(width);
    await go("back");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Seven correct inspections, stop visit, gull PNG, persistence and layouts verified",
  );
} finally {
  await browser.close();
  site?.httpServer.close();
}
