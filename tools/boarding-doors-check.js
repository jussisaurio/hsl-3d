import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const direction = process.argv.includes("--direction");
const waitLine = process.argv.includes("--line") || direction;
const actual = process.argv.includes("--actual");
const live = process.argv.includes("--live");
const site = live
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4194, hmr: false },
    });
await site?.listen();
try {
  for (const engine of [webkit, chromium]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        serviceWorkers: "block",
        ...(phone
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : { viewport: { width: 1280, height: 720 } }),
      });
      page.setDefaultTimeout(16000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript(() => {
        window.Worker = class extends window.Worker {
          constructor(url, options) {
            super(url, options);
            if (String(url).includes("hfp.worker")) window.testFeed = this;
          }
        };
      });
      await page.route("**/hfp.worker*.js*", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
 const lat=Math.atan(Math.sinh(Math.PI*(1-(4742+417/1216)/8192)))*180/Math.PI;
 const lon=((244/1216+9327-8192)*360)/16384;
 let routeId="1078",nextPole=1020105,doors=null,last=0,moving=0,arrive=false,incoming=false;
 function send(){
  const time=Math.floor(Date.now()/1000)-3;
  if(time<=last)return;
  last=time;
  postMessage([
    ...(incoming && ${direction} ? [
       [time,"bus","short","78","Viikki",lat+.0005,lon,180,4,0,1020113,0,0],
    ] : []),
    ...(incoming ? [
       [time,"bus","wrong","78","Different pole",lat+.00045,lon,0,6,0,1020105,0,0],
       [time,"bus","closer","78N","Night",lat+.0003,lon,0,6,0,1020113,0,0],
       [time,"bus","correct","78","Latokartano",lat+.0012,lon,180,6,0,1020113,0,0],
    ]:[]),
    ...(arrive ? [
       [time,"bus","night",${direction ? '"78","Viikki"' : '"78N","Night"'},lat+.00010,lon-.00019,0,0,0,1020105,1,0],
       [time,"bus","match","78","Latokartano",lat+.00010,lon-.000015,0,0,0,nextPole,1,0,routeId]
    ]:[]),
    [time,"bus","fixture",${waitLine ? '"71"' : '"78"'},"Latokartano",lat+moving*.00009,lon,0,moving*8,0,1020105,doors,0],
    [time,"bus","other0","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],
    [time,"bus","other1","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]
  ]);
 }
 onmessage=e=>{if(e.data==="advance")nextPole=1020106;else if(e.data==="switch")routeId="1078N";else if(e.data==="incoming")incoming=true;else if(e.data==="arrive")arrive=true;else if(typeof e.data==="number")doors=e.data;else if(e.data==="depart"){moving=1;doors=0}};
 send();setInterval(send,100);
 `,
        }),
      );
      let requests = 0,
        notices = 0;
      if (!actual)
        await page.route("**/api/alerts?*", (route) => {
          notices++;
          const entry = {
            id: "work",
            title: "Temporary stop",
            body: "Use the marked boarding point.",
            severity: "WARNING",
            effect: "STOP_MOVED",
            lines: ["78"],
            codes: ["H2041"],
            periods: [{ from: Date.now() - 4000, to: Date.now() + 3600000 }],
            scopes: [{ stop: "HSL:1020113", route: "HSL:1078" }],
          };
          return route.fulfill({
            headers: { "access-control-allow-origin": "*" },
            json: {
              time: Date.now(),
              rows: direction
                ? [
                    entry,
                    {
                      ...entry,
                      id: "route",
                      title: "Line-wide diversion",
                      codes: [],
                      scopes: [{ route: "HSL:1078N" }],
                    },
                    {
                      ...entry,
                      id: "next",
                      title: "Next stop relocated",
                      codes: [],
                      scopes: [{ stop: "HSL:1020105", route: "HSL:1078" }],
                    },
                    {
                      ...entry,
                      id: "wrong-route",
                      title: "Different route",
                      scopes: [{ stop: "HSL:1020105", route: "HSL:1078N" }],
                    },
                    {
                      ...entry,
                      id: "elsewhere",
                      title: "Wrong stop",
                      scopes: [{ stop: "HSL:1020112", route: "HSL:1078" }],
                    },
                    {
                      ...entry,
                      id: "short",
                      title: "Short turn",
                      scopes: [{ trip: "HSL:short" }],
                    },
                  ]
                : [],
            },
          });
        });
      if (waitLine || process.argv.includes("--depart")) {
        await page.route("**/api/departures?*", (route) => {
          requests++;
          assert.equal(route.request().postDataJSON(), 1020113);
          if (actual) return route.continue();
          const time = Date.now();
          return route.fulfill({
            headers: { "access-control-allow-origin": "*" },
            json: {
              code: "H2041",
              time,
              rows: [
                {
                  line: "71",
                  to: "Viikki",
                  at: time / 1000 + 60,
                  cancelled: true,
                },
                {
                  line: "78",
                  to: "Latokartano",
                  routeId: "HSL:1078",
                  at: time / 1000 + 120,
                  live: true,
                },
                { line: "77N", to: "Jakomäki", at: time / 1000 + 600 },
                ...(waitLine
                  ? [
                      { line: "78N", to: "Night", at: time / 1000 + 700 },
                      {
                        line: "78",
                        to: "Latokartano",
                        at: time / 1000 + 780,
                        cancelled: true,
                      },
                      {
                        line: "78",
                        to: direction ? "Viikki" : "Latokartano",
                        tripId: "HSL:short",
                        at: time / 1000 + 920,
                      },
                    ]
                  : []),
              ],
            },
          });
        });
      }
      await page.goto(
        (site?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") +
          "?station=day&view=junction",
      );
      await page.waitForFunction(
        () =>
          document.querySelector("#status").textContent === "Live" &&
          performance.getEntriesByName("hsl-station").length,
      );
      if (!live && direction) {
        const states = await page.evaluate(async () => {
          const { walkBoard } = await import("/walk-board.js");
          const host = document.createElement("section");
          const pick = { wanted: "2", to: "Messukeskus" };
          const board = walkBoard(host, "", pick, () => {
            throw Error("changed wait");
          });
          const line = {
            line: "2",
            to: "Messukeskus via Lasipalatsi",
            at: 1,
            live: true,
            when: "2 min",
          };
          const cancelled = { ...line, cancelled: true, cancelledAt: "20:43" };
          const short = { ...line, at: 2, to: "Pasila" };
          const later = { ...line, at: 5, live: false, when: "20:54" };
          const result = [];
          for (const rows of [
            [line, short],
            [cancelled, short],
            [
              cancelled,
              short,
              { ...cancelled, at: 3 },
              { ...cancelled, at: 4 },
              later,
            ],
            [],
            [line],
          ]) {
            board.render(rows, "Departures unavailable");
            const preview = host.querySelector(".wait-preview");
            result.push(
              preview.hidden
                ? host.querySelector(".wait-details").textContent
                : preview.textContent,
            );
          }
          board.close();
          return result;
        });
        assert.match(states[0], /Messukeskus · Live 2 min/);
        assert.match(states[1], /Cancelled 20:43 · No later departure listed/);
        assert.match(states[2], /Cancelled 20:43 · Next Sched. 20:54/);
        assert.match(states[3], /Departures unavailable/);
        assert.equal(states[4], states[0]);
      }
      await page.click("#mode-walk");
      const board = page.locator('#boarding [data-vehicle="fixture"]');
      await board.waitFor();
      if (waitLine) {
        const choose = async () => {
          await page.click("#search");
          await page.fill("#finder input", "1");
          await page.waitForSelector("[data-walk]");
          const labels = await page
            .locator("[data-walk]")
            .evaluateAll((nodes) =>
              nodes.map((el) => el.getAttribute("aria-label")),
            );
          assert(
            labels.length &&
              labels.every((text) => text.startsWith("Catch 1 at ")),
          );
          await page.fill("#finder input", "78");
          await page.waitForSelector("[data-walk=H2041]");
          await page.screenshot({
            path: "/tmp/line-" + engine.name() + "-search.jpg",
          });
          await page.click("[data-walk=H2041]");
        };
        await choose();
        const guide = page.locator("#walk-bearing"),
          panel = page.locator("#walk-times");
        await guide.waitFor();
        await page.waitForTimeout(650);
        console.log("guidance", await guide.innerText());
        assert.match(await guide.innerText(), /78 · Rautatientori/);
        assert(await board.isHidden());
        if (!(await panel.isVisible())) {
          await page.keyboard.down("w");
          try {
            const until = Date.now() + 14000;
            while (Date.now() < until && !(await panel.isVisible())) {
              await guide.evaluate((el) => el.click());
              await page.waitForTimeout(200);
            }
          } finally {
            await page.keyboard.up("w");
          }
        }
        console.log("at pole", await guide.innerText());
        await panel.waitFor();
        await page.waitForFunction(
          () =>
            !document
              .querySelector("#walk-times")
              .textContent.includes("Checking departures"),
        );
        await page.waitForTimeout(300);
        console.log(engine.name(), await panel.innerText(), requests);
        if (!actual) {
          if (!direction) {
            const preview = panel.locator(".wait-preview");
            assert.match(await preview.innerText(), /Latokartano · Live 2 min/);
            assert.equal(await preview.getAttribute("aria-expanded"), "false");
            await preview.click();
          }
          assert.match(await panel.innerText(), /Live 2 min/);
          assert.equal(await panel.locator("button[data-state]").count(), 3);
          assert.match(await panel.innerText(), /Cancelled/);
          assert.match(await panel.innerText(), /Sched\. \d\d:\d\d/);
          if (!direction)
            assert.doesNotMatch(
              await panel.innerText(),
              /Viikki|Night|Jakomäki/,
            );
        }
        await page.screenshot({
          path: "/tmp/line-" + engine.name() + "-wait.jpg",
        });
        await page.click("#walk-path");
        await panel.waitFor({ state: "hidden" });
        await choose();
        await panel.waitFor();
        assert.equal(requests, 1);
        if (direction) {
          const pick = panel.locator("[data-state=live]");
          const summary = panel.locator("summary");
          assert(await panel.locator("[data-state=cancelled]").isDisabled());
          await summary.filter({ hasText: "2 related" }).waitFor();
          await summary.click();
          assert.match(await panel.innerText(), /Short turn/);
          assert.doesNotMatch(await panel.innerText(), /Wrong stop/);
          await summary.click();
          await pick.click();
          await summary.filter({ hasText: "1 related" }).waitFor();
          await panel.locator(".other-lines").click();
          assert.match(await panel.innerText(), /Jakomäki/);
          assert.doesNotMatch(await panel.innerText(), /Viikki/);
          assert.match(await guide.innerText(), /Latokartano/);
          await panel.locator(".other-lines").click();
          await summary.filter({ hasText: "1 related" }).waitFor();
          assert.equal(requests, 1);
          await summary.click();
          assert.match(await panel.innerText(), /Temporary stop/);
          assert.doesNotMatch(await panel.innerText(), /Short turn|Wrong stop/);
          if (phone) {
            for (const [width, height] of [
              [320, 568],
              [375, 667],
              [390, 844],
            ]) {
              await page.setViewportSize({ width, height });
              await page.waitForTimeout(300);
              const times = await panel.boundingBox(),
                stick = await page.locator("#walk-stick").boundingBox();
              assert(
                times.y + times.height <= stick.y,
                JSON.stringify({ width, times, stick }),
              );
              const controls = await page
                .locator("#camera-tools")
                .boundingBox();
              assert(
                times.x + times.width <= controls.x,
                JSON.stringify({ width, times, controls }),
              );
              await panel.locator("article").first().scrollIntoViewIfNeeded();
              await page.screenshot({ path: "/tmp/notice-" + width + ".jpg" });
            }
          }
          await page.screenshot({
            path: "/tmp/notice-" + engine.name() + ".jpg",
          });
          await summary.click();
          await panel.locator(".all-headsigns").click();
          await summary.filter({ hasText: "2 related" }).waitFor();
          await pick.click();
          assert.equal(notices, 1);
          assert.equal(requests, 1);
        }
        await page.evaluate(() => window.testFeed.postMessage("incoming"));
        await guide.filter({ hasText: "H2041 next" }).waitFor();
        assert.match(await guide.innerText(), /78 · Latokartano/);
        console.log("inbound", await guide.innerText());
        await guide.click();
        await page.waitForTimeout(360);
        await page.screenshot({
          path: "/tmp/line-" + engine.name() + "-inbound.jpg",
        });
        await page.evaluate(() => window.testFeed.postMessage("arrive"));
        const match = page.locator(
          '#boarding [data-vehicle="match"][data-requested]',
        );
        await match.waitFor();
        assert.match(await match.innerText(), /Your line/);
        assert.equal(await match.locator("kbd").count(), 1);
        await page.screenshot({
          path: "/tmp/line-" + engine.name() + "-board.jpg",
        });
        if (phone) await match.tap();
        else await page.keyboard.press("e");
        await page.waitForSelector(
          "body.seated #passenger[aria-pressed=true]",
          { state: "attached" },
        );
        await page.waitForFunction(
          () => document.querySelector("#line").dataset.id === "match",
        );
        console.log("boarded", await page.locator("#line").textContent());
        if (direction) {
          const box = page.locator("#ride-notices");
          await box.locator("summary").filter({ hasText: "1 related" }).click();
          await box.locator("article").waitFor();
          assert.match(await box.innerText(), /Next stop relocated/);
          assert.match(await box.innerText(), /marked boarding/);
          await page.waitForFunction(() => {
            const panel = document
              .querySelector("#info")
              .getBoundingClientRect();
            const body = document
              .querySelector("#ride-notices")
              .getBoundingClientRect();
            return body.bottom <= panel.bottom && body.top >= panel.top;
          });
          await page.screenshot({
            path: "/tmp/ride-alert-" + engine.name() + ".jpg",
          });
          await page.evaluate(() => window.testFeed.postMessage("advance"));
          await box.waitFor({ state: "hidden" });
          assert.equal(notices, 1);
          await page.evaluate(() => window.testFeed.postMessage("switch"));
          await box.locator("summary").filter({ hasText: "1 related" }).click();
          assert.match(await box.innerText(), /Line-wide diversion/);
          assert.doesNotMatch(
            await box.innerText(),
            /Next stop relocated|Different route/,
          );
          assert.equal(notices, 1);
          console.log(
            "Next-stop notice cleared and route changed, shared requests",
            notices,
          );
        }
        assert.deepEqual(errors, []);
        continue;
      }
      await board.focus();
      await board.evaluate((el) => (window.prevBoard = el));
      await page.evaluate(() => window.testFeed.postMessage(1));
      await page.waitForFunction(() =>
        document.querySelector("#boarding")?.textContent.includes("Door open"),
      );
      const stable = await board.evaluate(
        (el) => el === window.prevBoard && document.activeElement === el,
      );
      console.log(engine.name(), { stable, text: await board.innerText() });
      if (process.argv.includes("--before")) continue;
      assert(stable);
      await page.waitForFunction(() =>
        /\ds\+/.test(document.querySelector("#boarding")?.textContent),
      );
      console.log(await board.innerText());
      await page.screenshot({
        path: "/tmp/boarding-open-" + engine.name() + ".jpg",
      });
      if (process.argv.includes("--depart")) {
        await page.evaluate(() => window.testFeed.postMessage("depart"));
        const guide = page.locator("#walk-bearing"),
          button = page.locator("#walk-path");
        await guide.filter({ hasText: "78 pulled away" }).waitFor();
        console.log(await guide.innerText());
        assert.equal(requests, 0);
        await button.click();
        const panel = page.locator("#walk-times");
        const rows = panel.locator("button[data-state]");
        await rows.first().waitFor();
        console.log(await panel.innerText());
        if (!actual) {
          assert.match(await panel.innerText(), /Live 2 min/);
          assert.match(await panel.innerText(), /Cancelled/);
          assert.match(await panel.innerText(), /Sched\. \d\d:\d\d/);
        }
        await page.screenshot({
          path: "/tmp/next-board-" + engine.name() + ".jpg",
        });
        await button.click();
        await panel.waitFor({ state: "hidden" });
        await button.filter({ hasText: "Times" }).click();
        await rows.first().waitFor();
        assert.equal(requests, 1);
        await page.click("#mode-pan");
        await panel.waitFor({ state: "hidden" });
        assert.deepEqual(errors, []);
        continue;
      }
      const box = await board.boundingBox();
      await page.mouse.move(box.x + box.width - 30, box.y + box.height / 2);
      await page.mouse.down();
      await page.evaluate(() => window.testFeed.postMessage(0));
      await page.waitForFunction(() =>
        document
          .querySelector("#boarding")
          ?.textContent.includes("Just closed"),
      );
      await page.mouse.up();
      await page.waitForSelector("body.seated #passenger[aria-pressed=true]", {
        state: "attached",
      });
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site?.close();
}
