import { chromium } from "playwright";
import { createServer, preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const pages = process.argv.includes("--pages");
const site = live
  ? null
  : pages
    ? await preview({
        base: "/hsl-3d/",
        build: { outDir: "dist-pages" },
        preview: { port: 4183 },
      })
    : await createServer({ server: { port: 4183, hmr: false } });
if (!pages) await site?.listen();
const url =
  site?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [mode, expected] of Object.entries({
    bus: "Kaisaniemenpuisto",
    tram: "Kaisaniemenkatu",
    train: "Pasila",
    ferry: "Kauppatori",
  })) {
    const phone = mode === "bus" || mode === "train";
    const page = await browser.newPage({
      viewport: phone
        ? { width: 390, height: 844 }
        : { width: 1280, height: 720 },
      hasTouch: phone,
      isMobile: phone,
    });
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(
      url +
        "?" +
        (mode === "ferry" ? "crossing=day" : "ride=" + mode + "&light=day") +
        "&view=passenger",
    );
    if (phone) await page.tap("#ride-open");
    const board = page.locator("#ride-stops"),
      title = board.locator(":scope > summary");
    await title.getByText(expected, { exact: true }).waitFor();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: "/tmp/next-" + mode + ".jpg", quality: 94 });
    if (phone) await title.tap();
    else await title.click();
    const names = board.locator("li b");
    await names.first().waitFor();
    await board.locator("li [lang=sv]").first().waitFor();
    assert.equal(
      await board.locator("li [lang=sv]").first().innerText(),
      {
        bus: "Kajsaniemiparken",
        tram: "Kajsaniemigatan",
        train: "Böle",
        ferry: "Salutorget",
      }[mode],
    );
    assert.equal(await names.first().innerText(), expected);
    assert.equal(await names.count(), mode === "ferry" ? 1 : 4);
    if (mode === "bus") {
      const details = board
        .locator("li")
        .filter({ hasText: "Hakaniemi" })
        .locator("details");
      await details.locator("summary").tap();
      await details.locator(".tram").waitFor();
      assert.match(await details.locator(".bus").innerText(), /61/);
      await details.locator("summary").tap();
    }
    await page.waitForTimeout(600);
    await page.screenshot({ path: "/tmp/route-" + mode + ".jpg", quality: 94 });
    assert(
      await page
        .locator("#info")
        .evaluate(
          (el) =>
            el.scrollWidth <= el.clientWidth + 1 &&
            el.getBoundingClientRect().bottom <= innerHeight + 1,
        ),
    );
    const select = board.locator("select");
    const count = await select.locator("option").count();
    assert(count >= (mode === "ferry" ? 2 : 5));
    const last = await select.locator("option").last().innerText();
    await select.selectOption({ index: count - 1 });
    const banner = page.locator("#ride-reminder");
    await banner.waitFor();
    assert.equal(await banner.locator("b").innerText(), last.split(" · ")[1]);
    assert(!(await board.evaluate((el) => el.open)));
    await page.click("#ride-fold");
    await page.waitForSelector(".ride-mini #ride-reminder");
    await page.screenshot({
      path: "/tmp/reminder-" + mode + ".jpg",
      quality: 94,
    });
    await page.click("#ride-fold");
    await page.click("#operator");
    assert(await banner.isVisible());
    await banner.locator("button").click();
    assert(await banner.isHidden());
    await title.click();
    await select.selectOption({ index: 1 });
    assert.equal(await banner.locator("b").innerText(), expected);
    await title.click();
    await page.waitForSelector("#ride-stops[open]");
    await page.click("#seat");
    await board.waitFor({ state: "hidden" });
    assert(await banner.isHidden());
    if (mode === "bus") {
      // Return to the recorded start for a deterministic set of sightings.
      await page.reload();
      await title.tap();
      const first = board.locator("li").first();
      await first.locator("summary").tap();
      const ride = first.locator(".ride-links button").first();
      await ride.waitFor();
      assert.match(await first.locator(".ride-links").innerText(), /Replay/);
      assert.equal(await first.locator("[data-next]").count(), 0);
      assert(
        await page
          .locator("#info")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      );
      await page.screenshot({ path: "/tmp/ride-links.jpg", quality: 95 });
      const line = (await ride.locator("span").innerText()).split(" → ")[0];
      await ride.tap();
      await page.waitForSelector("body.seated #ride-open");
      await page.waitForFunction(
        (line) =>
          document
            .querySelector("#line")
            .innerText.trim()
            .replace(/\s+/g, " ") === line,
        line,
      );
      await page.tap("#ride-open");
      assert.equal(
        await page.getAttribute("#passenger", "aria-pressed"),
        "true",
      );
      assert.equal(await board.evaluate((el) => el.open), false);
      assert(await banner.isHidden());
      console.log("Switched to", line);
    }
    assert.deepEqual(errors, []);
    console.log(mode, expected, phone ? "touch" : "desktop");
    await page.close();
  }
} finally {
  await browser.close();
  if (pages) site.httpServer.close();
  else await site?.close();
}
