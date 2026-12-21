import { modes } from "../domain/transit-modes.js";
import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { key } from "../trip-book.js";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4196 } });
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
          : { viewport: { width: 1366, height: 850 } },
      );
      p.setDefaultTimeout(10000);
      const errors = [],
        loaded = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => loaded.push(r.url()));
      await p.addInitScript(() => (window.__HSL_REPLAY__ = true));
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      await p.goto(root);
      await p.waitForFunction(
        () => document.querySelector("#status").textContent === "Replay",
      );
      const go = (id) => p.click('[data-go="' + id + '"]');
      async function open() {
        await p.click("#trips");
        await go("print");
        await go("sheet");
        await p.waitForSelector(".stamp-grid canvas");
      }
      const shot = async (label) =>
        p.screenshot({
          path: "/tmp/stamps-" + engine.name() + "-" + label + ".jpg",
        });
      assert(!loaded.some((x) => x.includes("stamp-sheet")));
      await open();
      await shot("empty");
      if (!live) {
        const before = await p.evaluate((k) => localStorage.getItem(k), key);
        await p.evaluate(() => {
          const original = HTMLCanvasElement.prototype.getContext;
          const sheet = document.querySelector(".stamp-grid canvas");
          HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
            if (
              kind === "2d" &&
              this.width === sheet.width &&
              this.height === sheet.height
            ) {
              HTMLCanvasElement.prototype.getContext = original;
              return null;
            }
            return original.call(this, kind, ...args);
          };
        });
        await go("bus");
        assert.match(await p.innerText(".stamp-note"), /Printer offline/);
        assert.equal(
          await p.evaluate((k) => localStorage.getItem(k), key),
          before,
        );
        assert.match(
          await p.getAttribute('.stamp-grid [data-go="bus"]', "title"),
          /^Print/,
        );
      }
      for (const mode of modes) {
        if (mode === "ferry") {
          await go("ferry");
          assert.match(await p.innerText(".stamp-note"), /No fresh reports/);
          await p.click(".stamp-note a");
          await p.waitForSelector("#info:not([hidden])", { state: "attached" });
          await p.waitForSelector(".stamp-grid canvas");
        }
        const el = p.locator('.stamp-grid [data-go="' + mode + '"]');
        await el.click();
        if (!(await el.getAttribute("title")).startsWith("View")) {
          await p.waitForTimeout(1700);
          await el.click();
        }
        assert.match(
          await el.getAttribute("title"),
          /^View/,
          mode + " " + (await p.innerText(".stamp-note")),
        );
      }
      await shot("full");
      assert.match(await p.innerText(".stamp-note"), /All modes collected/);
      assert(
        await p
          .locator("#excursion")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      );
      const download = p.waitForEvent("download");
      await go("download");
      const file = await download;
      await file.saveAs("/tmp/stamps-" + engine.name() + ".png");
      const png = await readFile(await file.path());
      assert.equal(png.readUInt32BE(16), 1680);
      assert.equal(png.readUInt32BE(20), 1260);
      await go("bus");
      await p.waitForSelector("#ticket-print canvas");
      await go("book");
      await p.waitForSelector(".stamp-grid canvas");
      const tickets = () =>
        p.evaluate((k) => JSON.parse(localStorage.getItem(k)).tickets, key);
      const original = await tickets();
      assert.equal(original.length, 5);
      await p.reload();
      await p.waitForSelector(".stamp-grid canvas");
      assert.match(await p.innerText(".stamp-note"), /All modes collected/);
      assert.deepEqual(await tickets(), original);
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "all five modes, sheet export, ticket details and reload passed",
        png.length,
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
