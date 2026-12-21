import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const hold = process.argv.includes("--hold");
const crossing = process.argv.includes("--crossing");
const thumbs = hold || process.argv.includes("--touch");
const site = process.argv.includes("--live")
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4298 } });
const base =
  site?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of thumbs ? [chromium] : [chromium, webkit]) {
    const phone = thumbs || engine === webkit;
    const browser = await engine.launch(
      engine === webkit ? {} : { channel: "chrome" },
    );
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 850 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      page.setDefaultTimeout(16000);
      const errors = [];
      page.on("pageerror", (err) => errors.push(err.message));
      const shot = (label) =>
        page.screenshot({
          path: "/tmp/quay-" + engine.name() + "-" + label + ".jpg",
        });
      const click = (selector) =>
        phone ? page.tap(selector) : page.click(selector);
      await page.goto(
        base +
          (crossing
            ? "?crossing=day&view=deck&from=arrival"
            : "?ride=ferry&view=deck&light=day"),
      );
      try {
        if (crossing) {
          await page.waitForSelector('#alongside[aria-pressed="true"]', {
            state: "attached",
          });
          await page.waitForTimeout(3600);
          assert.equal(await page.textContent("#status"), "Replay");
          assert(await page.isHidden("#alight"));
          await shot("approach");
        }
        await page.waitForSelector("#quay-transfer:not([hidden])", {
          timeout: 45000,
        });
        await page.waitForTimeout(1200);
        await shot("deck");
        assert.match(await page.innerText("#alight"), /Kauppatori/);
        await click("#quay-transfer");
        const bearing = page.locator("#walk-bearing");
        await bearing.waitFor();
        await page.waitForFunction(() =>
          document
            .querySelector("#walk-bearing em")
            .textContent.startsWith("≈"),
        );
        await page.waitForTimeout(800);
        console.log(engine.name(), await bearing.innerText());
        await shot("walk");
        assert.match(await bearing.innerText(), /H0431/);
        assert.doesNotMatch(await bearing.innerText(), /Bearing only/);
        if (crossing && process.argv.includes("--landing")) {
          assert.deepEqual(errors, []);
          continue;
        }
        const distance = async () =>
          parseInt(
            (await bearing.locator("em").innerText()).replace(/\D/g, ""),
          );
        const before = await distance();
        await click("#walk-bearing");
        const cdp = thumbs && (await page.context().newCDPSession(page));
        const touch = (type, ...touchPoints) =>
          cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
        const pad = thumbs && (await page.locator("#walk-stick").boundingBox());
        const forward = thumbs && {
          id: 1,
          x: pad.x + pad.width / 2,
          y: pad.y + 5,
        };
        async function holdGuide() {
          const box = await bearing.boundingBox();
          await touch("touchStart", {
            id: 1,
            x: box.x + box.width / 2,
            y: box.y + box.height / 2,
          });
          await page.waitForSelector("#walk-bearing.following", {
            timeout: 3000,
          });
        }
        if (hold) await holdGuide();
        else if (thumbs) await touch("touchStart", forward);
        else await page.keyboard.down("w");
        await page.waitForTimeout(thumbs ? 1250 : 3350);
        if (thumbs) await touch("touchEnd");
        else await page.keyboard.up("w");
        if (hold) {
          await page.waitForTimeout(360);
          const released = await distance();
          await page.waitForTimeout(600);
          assert.equal(await distance(), released);
          await holdGuide();
          await page.evaluate(() => window.dispatchEvent(new Event("blur")));
          await page.waitForSelector("#walk-bearing.following", {
            state: "hidden",
          });
          await page.waitForTimeout(360);
          const interrupted = await distance();
          await page.waitForTimeout(700);
          assert.equal(await distance(), interrupted);
          await touch("touchEnd");
          await holdGuide();
          await touch("touchCancel");
          await page.waitForSelector("#walk-bearing.following", {
            state: "hidden",
          });
          console.log("Release, blur and touch cancellation stopped guidance");
        }
        await shot("aisle");
        console.log("progress", before, await distance());
        assert((await distance()) < before - 3);
        if (
          process.argv.includes("--through") ||
          process.argv.includes("--board")
        ) {
          if (hold) await holdGuide();
          else if (thumbs) await touch("touchStart", forward);
          else {
            await page.keyboard.down("Shift");
            await page.keyboard.down("w");
          }
          let best = await distance(),
            stalled = 0;
          while (!(await bearing.innerText()).includes("Replay")) {
            if (hold) {
              assert.doesNotMatch(await bearing.innerText(), /Bearing only/);
            } else if (thumbs) {
              const turn = await bearing
                .locator("svg")
                .evaluate((el) => parseFloat(el.style.transform.slice(7)));
              if (Math.abs(turn) > 10) {
                const b = await bearing.boundingBox();
                await touch("touchStart", forward, {
                  id: 2,
                  x: b.x + b.width / 2,
                  y: b.y + b.height / 2,
                });
                await touch("touchEnd");
                await touch("touchStart", forward);
                console.log("turn", turn);
              }
            } else await click("#walk-bearing");
            await page.waitForTimeout(330);
            const d = await distance();
            if (d < best) {
              stalled = 0;
              best = d;
            } else if (++stalled > 14) throw Error("Stuck at " + best);
            if (d % 30 < 2) console.log(engine.name(), d);
          }
          if (hold)
            assert.equal(
              await page.locator("#walk-bearing.following").count(),
              0,
            );
          if (thumbs) await touch("touchEnd");
          else {
            await page.keyboard.up("w");
            await page.keyboard.up("Shift");
          }
          console.log("arrived", await bearing.innerText());
          await shot("arrived");
          assert.match(await bearing.innerText(), /Replay.*H0431/);
          if (process.argv.includes("--board")) {
            if (crossing) {
              await click("#walk-skip");
              await page.waitForFunction(() =>
                /^≈2\d s$/.test(
                  document.querySelector("#walk-bearing em").textContent,
                ),
              );
            }
            if (crossing) {
              await page.waitForFunction(() =>
                document.querySelector("#walk-bearing")?.getAttribute("aria-label")
                  ?.includes("Face Tram 2 · Replay stop at H0431"),
              );
              assert.match(await bearing.innerText(), /Messukeskus/);
              await shot("incoming");
            }
            const predicted = await bearing.locator("em").innerText();
            assert.match(predicted, /^≈\d+ s$/);
            const waiting = Date.now();
            const match = page.locator("#boarding button[data-requested]");
            await match.waitFor({ timeout: 95000 });
            console.log(
              "waited",
              Date.now() - waiting,
              await match.innerText(),
            );
            const seconds = (Date.now() - waiting) / 1000;
            assert(
              Math.abs(parseInt(predicted.slice(1)) - seconds) < 3,
              predicted + " vs " + seconds,
            );
            await shot("boarding");
            assert.match(await match.innerText(), /Messukeskus/);
            if (phone) await match.tap();
            else await page.keyboard.press("e");
            await page.waitForSelector("body.seated #line");
            assert.match(await page.innerText("#line"), /2/);
            await shot("aboard");
            if (crossing && process.argv.includes("--senate")) {
              const next = page
                .locator("#alight")
                .filter({ hasText: "Senaatintori" });
              await next.waitFor({ timeout: 210000 });
              await shot("senate");
              await click("#alight");
              await page.waitForSelector("#mode-walk[aria-pressed=true]");
              await page.waitForTimeout(1500);
              await shot("street");
              assert.deepEqual(errors, []);
              continue;
            }
            if (phone) await click("#ride-leave");
            else await page.keyboard.press("Escape");
            await page.waitForSelector("#mode-pan[aria-pressed=true]");
            assert.deepEqual(errors, []);
            continue;
          }
        }
        await click("#search");
        await page.fill("#finder input", "19");
        await click("#results [data-mode=ferry] + .ride-direct");
        await page.waitForSelector("body.seated #quay-transfer:not([hidden])");
        if (phone) await click("#alight");
        else await page.keyboard.press("e");
        await page.waitForSelector("#boarding button");
        assert.match(await page.innerText("#boarding"), /19/);
        assert(await bearing.isHidden());
        await click("#mode-pan");
        assert(await page.isHidden("#walk-hud"));
        console.log(engine.name(), "Search → Ride → ordinary exit → Pan");
        assert.deepEqual(errors, []);
      } catch (e) {
        await shot("failure");
        console.log(errors, (await page.innerText("body")).slice(0, 800));
        throw e;
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await site?.close();
}
