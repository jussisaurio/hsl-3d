import { observeBadges } from "./rendered-badges.js";
import { introRide } from "../domain/replay.js";
import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const quiet = process.argv.includes("--quiet");
const before = process.argv.includes("--before");
const remote = before || process.argv.includes("--live");
const server = remote
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4196, hmr: false },
    });
await server?.listen();
const url = remote
  ? "https://jussisaurio.github.io/hsl-3d/"
  : server.resolvedUrls.local[0];
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 880 },
        hasTouch: phone,
        isMobile: phone,
        serviceWorkers: "block",
      });
      page.setDefaultTimeout(20000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const shot = (name) =>
        page.screenshot({
          path:
            "/tmp/" +
            (before ? "old-" : "new-") +
            name +
            "-" +
            engine.name() +
            ".jpg",
        });
      if (quiet) {
        await observeBadges(page, introRide.line);
        // A connected network with three stationary reports, one sharing
        // the replay tram's fleet ID. Do not mix the two timelines.
        await page.route("**/hfp.worker*.js*", (route) =>
          route.fulfill({
            contentType: "application/javascript",
            body: `function send() {
            const t = Math.floor(Date.now()/1000)-3;
            postMessage(["${introRide.id}","idle1","idle2"].map(id =>
              [t,"tram",id,"9","Pasila",60.17,24.94,0,0,0]));
          } send();setInterval(send,1000);`,
          }),
        );
        const started = Date.now();
        await page.goto(url);
        const tap = (id) => (phone ? page.tap(id) : page.click(id));
        await page.waitForSelector("#status.live");
        await page
          .locator("#hop")
          .filter({ hasText: "Replay tram 7" })
          .waitFor();
        assert(await page.isHidden("#back-live"));
        await shot("quiet");
        await tap("#hop");
        await page.waitForSelector("body.seated #request-stop");
        assert.match(await page.innerText("#status"), /Replay/i);
        assert.match(await page.innerText("#hop"), phone ? /Swipe/ : /Drag/);
        await tap("#request-stop");
        assert(await page.isHidden("#hop"));
        await shot("quiet-seat");
        await page.waitForSelector("#alight.requested", { timeout: 30000 });
        assert.match(await page.innerText("#alight"), /Snellmaninkatu/);
        assert(await page.isHidden("#hop"));
        await tap("#alight");
        await page.waitForSelector("#mode-walk[aria-pressed=true]");
        await page.waitForSelector("#back-live");
        await shot("quiet-street");
        // Deadlock guard only. Most of the wait is the recorded timetable.
        assert(Date.now() - started < 60000, "Replay transfer timed out");
        await page.waitForTimeout(3500);
        await shot("quiet-settled");
        assert.equal(await page.textContent("#status"), "Replay");
        const tram = page.locator(`#boarding [data-vehicle="${introRide.id}"]`);

        await tram.waitFor();
        assert.match(await tram.innerText(), /Snellmaninkatu/);
        // Inspect the painted tram while its live namesake is reporting.
        // Closing the card must preserve both Walk and the platform offer.
        const badge = await page.waitForFunction(() => window.badge, null, { timeout: 5000 });
        const { x, y } = await badge.jsonValue();
        if (phone) await page.touchscreen.tap(x, y);
        else await page.mouse.click(x, y);
        await page.waitForSelector("#info #line", { timeout: 5000 });
        assert.equal(await page.getAttribute("#line", "data-id"), introRide.id);
        await page.waitForSelector("#back-live", { state: "hidden" });
        if (phone) await tap("#close");
        else await page.keyboard.press("Escape");
        assert.equal(await page.getAttribute("#mode-walk", "aria-pressed"), "true",
          "Dismissing the inspection also exited Walk");
        await page.waitForSelector("#back-live", { timeout: 5000 });
        assert.equal(await page.textContent("#status"), "Replay");
        assert(await page.isVisible("#mode-walk[aria-pressed=true]"));
        await tram.waitFor({ timeout: 5000 });
        for (const width of phone ? [320, 360, 390] : [800, 1400]) {
          await page.setViewportSize({ width, height: phone ? 844 : 880 });
          const header = await page.locator("header").boundingBox();
          const tools = await page.locator("#top").boundingBox();
          assert(
            header.x + header.width <= tools.x,
            JSON.stringify({ width, header, tools }),
          );
        }
        if (process.argv.includes("--depart")) {
          await tram.waitFor({ state: "hidden", timeout: 36000 });
          await page.waitForTimeout(4200);
          await shot("quiet-departure");
          assert.equal(await page.textContent("#status"), "Replay");
        }
        await tap("#back-live");
        await page.waitForSelector("#status.live");
        await tram.waitFor({ state: "hidden" });
        assert(await page.isVisible("#mode-walk[aria-pressed=true]"));
        assert(await page.isHidden("#back-live"));
        console.log(engine.name(), "Replay platform and return to Live in Walk verified");
        assert.deepEqual(errors, []);
        continue;
      }
      await page.goto(url + (before ? "" : "?recording"));
      await page.waitForTimeout(5000);
      if (!before) await page.waitForSelector("#hop:enabled");
      await shot("opening");
      if (before) {
        await page.keyboard.press("r");
        await page.waitForTimeout(4500);
        await shot("ride");
        continue;
      }
      const hop = page.locator("#hop");
      for (const width of phone
        ? [320, 360, 375, 390, 430, 480, 600, 768, 390]
        : [800, 900, 1024, 1200, 1320, 1400]) {
        await page.setViewportSize({ width, height: phone ? 844 : 880 });
        const issues = await page.evaluate(() => {
          const rect = (id) =>
            document.querySelector(id).getBoundingClientRect();
          return [
            ["header", "#top"],
            ["#trips", "#hop"],
            ["nav", "#hop"],
            ["#camera-tools", "#hop"],
          ].filter(([a, b]) => {
            const p = rect(a),
              q = rect(b);
            return (
              p.left < q.right &&
              q.left < p.right &&
              p.top < q.bottom &&
              q.top < p.bottom
            );
          });
        });
        assert.deepEqual(issues, [], width + "px " + JSON.stringify(issues));
      }
      await page.click("#search");
      await page.waitForSelector("#nearby");
      assert.equal(await hop.isVisible(), false);
      await shot("search");
      await page.keyboard.press("Escape");
      const line = await hop.locator("b").textContent();
      if (phone) await hop.tap();
      else await page.keyboard.press("j");
      await page.waitForSelector("body.seated #hop:disabled");
      assert.ok((await page.locator("#line").innerText()).includes(line));
      await shot("ride");
      if (!phone) {
        await page.mouse.move(700, 410);
        await page.mouse.down();
        await page.mouse.move(810, 410, {steps: 6});
        await page.mouse.up();
        assert(await hop.isHidden(), "Looking around should clear the hint");
        assert(await page.isVisible("body.seated #ride-open"));
      }
      const next = page.locator("body.seated #hop:enabled");
      await next.waitFor({ timeout: 45000 });
      await shot("jump");
      console.log(engine.name(), line, await next.innerText());
      await next.click();
      await page.getByText("2 lines ridden", { exact: true }).waitFor();
      await shot("caught");
      await page.click("#ride-open");
      await page.waitForSelector("#passenger");
      await page.click("#close");
      await page.waitForSelector("body.seated #ride-open");
      await page.keyboard.press("Escape");
      await page.waitForSelector("body:not(.chasing) #hop:enabled");
      await page.click("#trips");
      await page.waitForSelector("#excursion");
      assert.equal(await hop.isVisible(), false);
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
