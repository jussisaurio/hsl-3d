import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({
      server: { port: 5198, host: "127.0.0.1" },
    });
await server?.listen();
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
          : {},
      );
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      p.setDefaultTimeout(20000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      let requests = 0;
      p.on("request", (r) => {
        if (r.method() === "POST" && r.url().includes("/api/journey"))
          requests++;
        assert(!r.url().includes("api.digitransit.fi"));
      });
      await p.goto(root + "?stop=H0070");
      await p.click("#stop-watch .plan-journey");
      await p.fill("#journey label:nth-of-type(2) input", "H0072");
      await p.click("#journey .matches button");
      const swap = p.locator("#journey [aria-label='Swap stops']");
      await swap.click();
      assert.match(
        await p.locator("#journey input").first().inputValue(),
        /H0072/,
      );
      await swap.click();
      assert.equal(requests, 0);
      await p.click("#journey [type=submit]");
      await p.waitForFunction(
        () => !document.querySelector("#journey [type=submit]").disabled,
      );
      console.log(engine.name(), await p.innerText("#journey"));
      assert.equal(requests, 1);
      assert((await p.locator("#journey details").count()) > 0);
      assert(
        await p
          .locator("#journey")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      assert(
        await p.locator("#journey").evaluate((el) => {
          const box = (q) => el.querySelector(q).getBoundingClientRect();
          return (
            box(".journey-title").bottom <= box("form").top &&
            box("summary").top >= box("small").bottom &&
            box("summary").bottom <= el.getBoundingClientRect().bottom
          );
        }),
      );
      await p.screenshot({ path: "/tmp/plan-" + engine.name() + ".jpg" });
      const original = await p.innerText("#journey");
      for (const role of ["Board", "Exit"]) {
        const target = p
          .locator("#journey details[open] button")
          .filter({ hasText: role })
          .first();
        const code = (await target.innerText()).split(" · ")[1];
        await target.click();
        await p.waitForSelector("#journey", { state: "detached" });
        await p.waitForSelector("#stop-watch");
        assert((await p.innerText("#stop-watch .pole-tools")).includes(code));
        await p.click("#stop-watch .resume-journey");
        assert.equal(await p.innerText("#journey"), original);
        assert.equal(requests, 1);
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
