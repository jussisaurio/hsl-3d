import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const mqtt = createRequire(import.meta.resolve("mqtt"))("mqtt-packet");
const { rows, arrival, reverse } = JSON.parse(
  readFileSync("public/crossing.json"),
);
const ship = rows.filter(
  (r) => r[1] === "ferry" && r[0] >= arrival - 70 && r[0] <= arrival + 80,
);
const real = process.argv.includes("--observed");
const island = real && process.argv.includes("--island");
// Stress the live sampler with a twelve-second gap immediately followed
// by two close packets. Dropping the first one causes a false disconnect.
if (process.argv.includes("--burst")) {
  for (const [from, to] of [
    [10, 12],
    [20, 14],
  ]) {
    ship.find((r) => r[0] === arrival + from)[0] = arrival + to;
  }
}
// Simulate resumption of the outbound HSL journey after the heading
// change. Use the same docked positions as AIS for these test packets.
const hfp = ship
  .filter((r) => r[0] <= arrival - 33 || r[0] >= arrival + 40)
  .map((row) => {
    if (row[0] < reverse) return row;
    const copy = row.slice();
    copy[4] = "Suomenlinna, päälait";
    copy[7] = (copy[7] + 180) % 360;
    return copy;
  });
const server = process.argv.includes("--live")
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4292 } });
const base =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of real ? [chromium] : [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    let interval;
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 850 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      const errors = [];
      if (real) {
        page.on("console", (m) => {
          if (m.text().startsWith("HFP 19 ")) console.log(m.text());
        });
        await page.addInitScript(() => {
          window.Worker = class extends window.Worker {
            constructor(url, options) {
              super(url, options);
              if (String(url).includes("hfp.worker-"))
                this.addEventListener("message", ({ data }) => {
                  if (Array.isArray(data))
                    for (const r of data)
                      if (r[1] === "ferry" && r[3] === "19")
                        console.log("HFP 19 " + JSON.stringify(r.slice(0, 9)));
                });
            }
          };
        });
      }
      page.on("pageerror", (e) => errors.push(e.message));
      const shot = (name) =>
        page.screenshot({
          path:
            "/tmp/" +
            (real ? "observed-" : "ferry-") +
            engine.name() +
            "-" +
            name +
            ".jpg",
        });
      const tap = (selector) =>
        phone ? page.tap(selector) : page.click(selector);
      let start;
      if (!real) {
        // Replay the actual pier reports over the two independent transports.
        // HSL stopped at -33s. Only AIS observed the final approach and reversal.
        await page.route("**/hfp.worker-*.js", (r) => {
          start = Math.floor(Date.now() / 1000);
          return r.fulfill({
            contentType: "text/javascript",
            body: `
const ship=${JSON.stringify(hfp)};
let last;
setInterval(()=>{
 const now=Math.floor(Date.now()/1000);
 if(now===last)return;
 last=now;
 const rows=[60.19,60.195,60.20].map((lat,i)=>[now,"bus","fixture"+i,"619","Rautatientori",lat,24.955,0,0,0]);
 if(now>=${start + 7})while(ship.length&&ship[0][0]-${arrival - 70}+${start}<=now){
  const row=ship.shift();row[0]+=${start - arrival + 70};rows.push(row);
 }
 postMessage(rows);
},100)`,
          });
        });
        const mmsi = 230985490;
        await page.route("https://meri.digitraffic.fi/**", (r) =>
          r.fulfill({
            json: r.request().url().includes("/locations?")
              ? {
                  features: [
                    {
                      properties: {
                        timestampExternal: start * 1000,
                        mmsi,
                        sog: 4,
                        heading: ship[0][7],
                      },
                      geometry: { coordinates: [ship[0][6], ship[0][5]] },
                    },
                  ],
                }
              : { mmsi, name: "SUOMENLINNA II", timestamp: Date.now() },
          }),
        );
        await page.routeWebSocket("wss://meri.digitraffic.fi/**", (ws) =>
          ws.onMessage((data) => {
            const type = data[0] >> 4;
            if (type === 1) ws.send(Buffer.from([32, 2, 0, 0]));
            if (type === 12) ws.send(Buffer.from([208, 0]));
            if (type !== 8) return;
            ws.send(Buffer.from([144, 3, data[2], data[3], 0]));
            let i = 0;
            interval = setInterval(() => {
              while (
                i < ship.length &&
                ship[i][0] - arrival + 70 + start <= Date.now() / 1000
              ) {
                const [t, , , , , lat, lon, angle, speed] = ship[i++];
                ws.send(
                  mqtt.generate({
                    cmd: "publish",
                    qos: 0,
                    topic: "vessels-v2/" + mmsi + "/location",
                    payload: Buffer.from(
                      JSON.stringify({
                        time: t - arrival + 70 + start,
                        lat,
                        lon,
                        sog: (speed * 3600) / 1852,
                        heading: (angle + (t >= reverse ? 180 : 0)) % 360,
                      }),
                    ),
                  }),
                );
              }
            }, 100);
          }),
        );
      }
      try {
        await page.goto(base + "?station=day");
        await page.waitForFunction(
          () => document.querySelector("#status").textContent === "Live",
        );
        await tap("#search");
        await page.fill("#finder input", "19");
        if (!real) {
          await page.waitForSelector("#results [data-mode=bus]");
          await page.keyboard.press("ArrowDown");
          const selected = await page.getAttribute(
            "#results [aria-current]",
            "data-vehicle",
          );
          assert(selected?.startsWith("fixture"));
          await page.waitForSelector("#results [data-mode=ferry]");
          assert.equal(
            await page.getAttribute("#results [aria-current]", "data-vehicle"),
            selected,
          );
          assert.equal(
            await page.getAttribute("#results [data-vehicle]", "data-mode"),
            "ferry",
          );
        }
        await tap("#results [data-mode=ferry] + .ride-direct");
        await page.waitForSelector("#info");
        console.log(engine.name(), "aboard", await page.innerText("#info"));
        await page.evaluate(() => {
          window.states = [];
          const status = document.querySelector("#status");
          new MutationObserver(() => states.push(status.textContent)).observe(
            status,
            { subtree: true, childList: true },
          );
        });
        await page.waitForFunction(
          () => document.querySelector("#status").textContent === "Live · AIS",
          null,
          { timeout: real ? 1200000 : 60000 },
        );
        assert(await page.isHidden("#alight"));
        await shot("approach");
        await page.waitForSelector(
          island ? "#alight:not([hidden])" : "#quay-transfer:not([hidden])",
          {
            timeout: real ? 100000 : 55000,
          },
        );
        await shot("moored");
        if (!real)
          await page.evaluate(() => {
            window.lostLanding = false;
            const button = document.querySelector("#quay-transfer");
            new MutationObserver(() => {
              console.log("Landing visibility", !button.hidden, Date.now());
              if (button.hidden) window.lostLanding = true;
            }).observe(button, {
              attributes: true,
              attributeFilter: ["hidden"],
            });
          });
        await page.waitForTimeout(34000);
        await shot("reversed");
        if (!real) {
          await page.waitForFunction(
            () =>
              document.querySelector("#status").textContent === "Live" &&
              document
                .querySelector("#info h2")
                .textContent.includes("Suomenlinna"),
          );
          await shot("resumed");
        }
        const states = await page.evaluate(() => window.states);
        console.log("states", states);
        assert(!states.includes("Reconnecting") && !states.includes("Replay"));
        if (!real)
          assert.equal(await page.evaluate(() => window.lostLanding), false);
        if (island) {
          assert.match(await page.innerText("#alight"), /Suomenlinna/);
          await tap("#alight");
          await page.waitForSelector("#mode-walk[aria-pressed=true]");
        } else {
          await tap("#quay-transfer");
          await page.waitForSelector("#walk-bearing");
          assert.match(await page.innerText("#walk-bearing"), /H0431/);
        }
        await shot("ashore");
        if (real && !island && process.argv.includes("--transfer")) {
          await page.waitForFunction(() =>
            document
              .querySelector("#walk-bearing em")
              .textContent.startsWith("≈"),
          );
          const guide = page.locator("#walk-bearing");
          console.log("Walk", await guide.innerText());
          await guide.hover();
          await page.mouse.down();
          try {
            await page.waitForSelector("#walk-bearing.following");
            await page.waitForSelector("#walk-bearing.following", {
              state: "hidden",
              timeout: 90000,
            });
          } finally {
            await page.mouse.up();
          }
          console.log("At stop", await guide.innerText());
          await shot("platform");
          const board = page.locator("#boarding button[data-requested]");
          await board.waitFor({ timeout: 840000 });
          console.log("Board", await board.innerText());
          assert.match(await board.innerText(), /Messukeskus/);
          await shot("boarding");
          await board.click();
          await page.waitForSelector("body.seated #line");
          assert.match(await page.innerText("#line"), /Tram\s+2/);
          await shot("aboard");
          const exit = page
            .locator("#alight")
            .filter({ hasText: "Senaatintori" });
          await exit.waitFor({ timeout: 300000 });
          await exit.click();
          await page.waitForSelector("#mode-walk[aria-pressed=true]");
          await page.waitForTimeout(3000);
          await shot("senate");
          assert.equal(await page.textContent("#status"), "Live");
        }
        assert.deepEqual(errors, []);
      } catch (e) {
        console.log(errors, (await page.innerText("body")).slice(0, 600));
        await shot("failure");
        throw e;
      }
    } finally {
      clearInterval(interval);
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
