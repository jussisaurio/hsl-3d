import { resolve } from "node:path";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";

// Hold the actual module evaluation until the user has changed their mind.
// Hold only the UI entry point. Its domain module can share a basename
// and must finish evaluation before the UI can reach its own barrier.
const delayed = new Set(
  ["excursions.js", "rail-board.js", "journey.js", "city-pulse.js"].map(file => resolve(file)),
);
const server = await createServer({
  server: { host: "127.0.0.1", port: 4193, hmr: false },
  plugins: [{
    name: "delayed-navigation",
    transform(source, id) {
      if (id === resolve("main.js")) {
        return source + `
          window.openTripsDuringLoss = () => {
            selectVehicle({ id: "departed", mode: "bus", line: "67", x: 0, z: 0 });
            document.querySelector("#trips").click();
          };
          window.hasSelection = () => !!session.selection;
          window.showBoarding = () => {
            window.endBoarding = notices.boarding("Boarding test");
          };
          window.inspectFirstBusStop = () => {
            const bus = transit.current.vehicles.find(v => v.mode === "bus");
            selectVehicle(bus);
            const selection = session.selection;
            inspectStop({
              offer: { service: bus },
              group: [[0, 0, "Rautatientori"]],
              current: () => session.selection === selection,
            });
          };
        `;
      }
      if (id === resolve("ride-exit.js")) {
        return source + "\nif (location.search.includes('holdExit')) await new Promise(resolve => { window.finishImport = resolve; });";
      }
      if (id === resolve("finder.js")) {
        return source + "\nif (location.search.includes('holdFinder')) await new Promise(resolve => { window.finishImport = resolve; });";
      }
      if (id === resolve("places.js")) {
        return source + "\nif (location.search.includes('holdPreset')) await new Promise(resolve => { window.finishImport = resolve; });";
      }
      if (!delayed.has(id)) return;
      return source + "\nawait new Promise(resolve => { window.finishImport = resolve; });";
    },
  }],
});
await server.listen();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(server.resolvedUrls.local[0] + "?recording&station=day&view=junction");
  async function release() {
    await page.evaluate(async () => {
      window.finishImport();
      delete window.finishImport;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
  }
  await page.waitForFunction(() => typeof window.openTripsDuringLoss === "function" &&
    document.querySelector("#status").textContent === "Replay");
  await page.evaluate(() => window.openTripsDuringLoss());
  await page.waitForFunction(() => !!window.finishImport && !window.hasSelection());
  assert.equal(await page.getAttribute("#trips", "aria-busy"), "true",
    "expiring an old inspection cancelled the newer menu request");
  // Key repeats, modifier transitions and composition are not new map actions.
  await page.keyboard.press("Shift");
  await page.evaluate(() => {
    for (const flags of [{repeat:true}, {isComposing:true}]) {
      document.body.dispatchEvent(new KeyboardEvent("keydown", {
        bubbles:true, key:"w", code:"KeyW", ...flags,
      }));
    }
  });
  assert.equal(await page.getAttribute("#trips","aria-busy"), "true");
  await page.click("#search");
  await release();
  assert(await page.isHidden("#excursion"), "stale Side Trips replaced search");
  assert(await page.isVisible("#finder"));
  assert.equal(await page.getAttribute("#trips", "aria-busy"), null);
  await page.keyboard.press("Escape");
  await page.click("#trips");
  await page.waitForSelector("#excursion");
  await page.click('#excursion [data-go="pulse"]');
  await page.waitForFunction(() => !!window.finishImport);
  await page.click('#excursion [data-go="back"]');
  await page.click('#excursion [data-go="radar"]');
  await page.waitForSelector(".radar-status");
  await release();
  assert(await page.isVisible(".radar-status"), "late City pulse replaced Fleet radar");
  await page.click('#excursion [data-go="back"]');
  await page.click('#excursion [data-go="pulse"]');
  await page.waitForSelector("#excursion.city-pulse");
  await page.keyboard.press("Escape");
  await page.click("#station-board");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  assert.equal(await page.getAttribute("#station-board", "aria-busy"), null);
  // A keyboard shortcut has no pointerdown to cancel an older request.
  // Reopen against the same suspended module after the first Escape.
  await page.click("#station-board");
  await page.keyboard.press("g");
  await page.waitForSelector("#excursion");
  assert.equal(await page.getAttribute("#station-board", "aria-busy"), null,
    "cached Side Trips left the station board pending");
  await release();
  assert(await page.isHidden("#rail-board"), "station dialog superseded Side Trips");
  assert(await page.isVisible("#excursion"));
  await page.keyboard.press("Escape");
  assert(await page.isHidden("#rail-board"), "station dialog opened after Escape");
  assert.equal(await page.getAttribute("#station-board", "aria-busy"), null);
  await page.click("#station-board");
  await page.waitForSelector("#rail-board");
  await page.goto(server.resolvedUrls.local[0] + "?recording&station=day&view=junction&holdPreset");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector("#status").textContent === "Replay");
  await release();
  await page.goto(server.resolvedUrls.local[0] + "?ride=bus&view=passenger&holdExit");
  await page.waitForFunction(() => !!window.finishImport);
  assert(await page.locator("body.chasing").count());
  await page.keyboard.press("Escape");
  await page.keyboard.press("l");
  await page.waitForSelector('#mode-fly[aria-pressed=true]', { state: "attached" });
  await release();
  assert.equal(await page.locator("#alight, #ride-fold, #ride-stops").count(), 0,
    "leaving a ride during loading installed stale controls");
  await page.keyboard.press("r");
  await page.waitForSelector("#ride-fold", { state: "attached" });
  assert.equal(await page.locator("#alight").count(), 1);
  // Hold the real recording response, independent of how the application
  // stores and resolves the pending ride.
  await page.addInitScript(() => {
    if (!location.search.includes("holdRide")) return;
    const fetch = window.fetch;
    window.fetch = async (...args) => {
      const response = await fetch(...args);
      if (response.url.endsWith("/replay.json"))
        await new Promise(resolve => { window.finishImport = resolve; });
      return response;
    };
  });
  await page.goto(server.resolvedUrls.local[0] + "?ride=bus&view=passenger&holdRide");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("l");
  await page.waitForSelector('#mode-fly[aria-pressed=true]', { state: "attached" });
  await release();
  assert.equal(await page.getAttribute("#mode-fly", "aria-pressed"), "true");
  await page.waitForFunction(() => document.querySelector("#status").textContent === "Replay" &&
    document.querySelector("time").textContent.includes(":"));
  assert.equal(await page.locator("body.chasing").count(), 0, "delayed ride stole the camera");
  await page.keyboard.press("g");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  await release();
  assert(await page.isHidden("#excursion"));
  assert.equal(await page.getAttribute("#mode-fly", "aria-pressed"), "true", "cancelled import left Fly");
  await page.keyboard.press("g");
  await page.waitForSelector("#excursion");
  await page.keyboard.press("Escape");
  assert(await page.isHidden("#excursion"));
  assert.equal(await page.getAttribute("#mode-fly", "aria-pressed"), "true", "closing Side Trips left Fly");
  await page.evaluate(() => window.showBoarding());
  await page.click("#help");
  await page.evaluate(() => window.endBoarding());
  assert(await page.isVisible("#source"), "late boarding cleanup closed Help");
  await page.click("#help");
  // The keyboard layout lookup belongs to its original help panel.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "keyboard", { configurable: true, value: {
      getLayoutMap: () => new Promise(resolve => { window.finishLayout = resolve; }),
    }});
  });
  await page.focus("#help");
  await page.keyboard.press("Enter");
  await page.waitForSelector("#source:focus");
  assert.equal(await page.getAttribute("#help","aria-expanded"), "true");
  await page.click("#status");
  assert.equal(await page.getAttribute("#help","aria-expanded"), "false");
  assert.equal(await page.getAttribute("#status","aria-expanded"), "true");
  const description = await page.innerText("#source");
  await page.evaluate(() => window.finishLayout(new Map([["KeyW","z"],["KeyA","q"],["KeyS","s"],["KeyD","d"]])));
  assert.equal(await page.innerText("#source"), description);
  await page.keyboard.press("Escape");
  assert(await page.locator("#status:focus").count());
  await page.click("#help");
  await page.keyboard.press("/");
  assert(await page.isHidden("#source"));
  assert(await page.isVisible("#finder"));
  await page.click("#help");
  assert(await page.isHidden("#finder"));
  await page.focus("#source button");
  await page.keyboard.press("Escape");
  assert(await page.isHidden("#source"));
  assert(await page.locator("#help:focus").count());
  assert.equal(await page.getAttribute("#mode-fly", "aria-pressed"), "true");
  await page.keyboard.press("Escape");
  assert.equal(await page.getAttribute("#mode-pan", "aria-pressed"), "true");
  await page.goto(server.resolvedUrls.local[0] + "?recording&station=day&view=junction&holdFinder");
  await page.waitForFunction(() => document.querySelector("#status").textContent === "Replay");
  await page.evaluate(() => window.inspectFirstBusStop());
  await page.waitForFunction(() => !!window.finishImport);
  await page.waitForSelector("#info");
  await page.keyboard.press("Escape");
  await release();
  assert(await page.isHidden("#finder"), "late import opened stop search");
  assert(await page.isVisible("#info"), "Escape also dismissed the selected bus");
  // A URL is a one-shot intent, even if the new query is textually identical.
  await page.goto(server.resolvedUrls.local[0] + "?stop=H0070&recording&holdFinder");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  await page.click("#search");
  await release();
  await page.waitForSelector("#results [data-stop=H0070]", { state: "attached", timeout: 5000 });
  assert(await page.isVisible("#finder"), "reopening search replayed the initial stop link");
  assert(await page.isHidden("#stop-watch"), "a superseded link moved the camera");
  await page.goto(server.resolvedUrls.local[0] + "?stop=H0070&recording");
  const plan = page.locator("#stop-watch .plan-journey").first();
  await plan.click();
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  await release();
  assert(await page.isHidden("#journey"), "cancelled planner opened over the map");
  assert(await plan.isVisible(), "Escape also dismissed the originating stop");
  await plan.click();
  await page.waitForSelector("#journey[open]");
  await page.keyboard.press("Escape");
  await page.waitForSelector("#journey", {state:"detached"});
  assert(await plan.evaluate(el => document.activeElement === el), "planner lost opener focus");
  // Replacing a stop retires its controls even when a queued action still
  // has a reference to the old card. Escape should dismiss the new one.
  await page.waitForSelector("#stop-watch .rail-shortcut");
  const retired = await page.locator("#stop-watch .pole").elementHandle();
  await page.locator("#stop-watch .other-poles button").first().click();
  const next = await page.getAttribute("#stop-watch .pole", "title");
  assert.notEqual(next, await retired.getAttribute("title"));
  await retired.evaluate(button => button.click());
  assert.equal(await page.getAttribute("#stop-watch .pole", "title"), next);
  assert.equal(await page.locator("#stop-watch").count(), 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#stop-watch").count(), 0);
  assert.deepEqual(errors, []);
  console.log("Cancelled and reopened Side Trips, board and planner. Verified camera ownership and focus return.");
} finally {
  await browser?.close();
  await server.close();
}
