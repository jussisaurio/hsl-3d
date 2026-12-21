import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 5199, host: "127.0.0.1", hmr: false },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(20000);
  await p.addInitScript(() => {
    const real = Date.now;
    let offset = 0;
    Date.now = () => real() + offset;
    window.advanceBoard = (ms) => {
      offset += ms;
      document.dispatchEvent(new Event("visibilitychange"));
    };
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/stops.js", async (route) => {
    const response = await route.fetch();
    const body = await response.text();
    await route.fulfill({
      response,
      body:
        body +
        '\nwindow.readSign=(code="H2409")=>{const slot=labels.findIndex(row=>row?.code===code);if(slot<0)return null;return words.slice(slot*16384+8192,(slot+1)*16384).reduce((a,b)=>Math.imul(a^b,16777619),0)};',
    });
  });
  let complete;
  const hold = new Promise((r) => {
    complete = r;
  });
  let calls = 0;
  await p.route("**/api/departures?*", async (route) => {
    if (calls++) return route.fulfill({ status: 503 });
    await hold;
    const time = Date.now();
    return route.fulfill({
      json: {
        code: "H2409",
        time,
        rows: [
          { line: "600", to: "Airport", live: true, at: time / 1000 + 95 },
          { line: "65", to: "North", live: false, at: time / 1000 + 450 },
        ],
      },
    });
  });
  await p.goto(server.resolvedUrls.local[0] + "?stop=H2409");
  await p.waitForFunction(() => window.readSign?.() != null);
  const original = await p.evaluate(() => window.readSign());
  complete();
  await p.waitForFunction((old) => window.readSign() !== old, original);
  const two = await p.evaluate(() => window.readSign());
  assert.match(await p.innerText(".next-departures"), /2 min/);
  const repeated = await p.evaluate(() => {
    const original = Object.getOwnPropertyDescriptor(
      Intl.DateTimeFormat.prototype,
      "format",
    );
    let formats = 0;
    Object.defineProperty(Intl.DateTimeFormat.prototype, "format", {
      configurable: true,
      get() {
        formats++;
        return original.get.call(this);
      },
    });
    try {
      for (let i = 0; i < 20; i++)
        document.dispatchEvent(new Event("visibilitychange"));
      return formats;
    } finally {
      Object.defineProperty(Intl.DateTimeFormat.prototype, "format", original);
    }
  });
  assert.equal(repeated, 0);
  await p.evaluate(() => window.advanceBoard(50000));
  await p.waitForFunction((old) => window.readSign() !== old, two);
  assert.match(await p.innerText(".next-departures"), /1 min/);
  await p.evaluate(() => window.advanceBoard(60000));
  await p.waitForFunction((old) => window.readSign() === old, original);
  console.log(
    "H2409 texture changed at 2 min and 1 min, restored after outage.",
  );
  // The secondary H0216 is a bus pole near a tram sign with the same code.
  await p.unroute("**/api/departures?*");
  const gate = Promise.withResolvers();
  let requested;
  await p.route("**/api/departures?*", async (route) => {
    requested = route.request().postDataJSON();
    await gate.promise;
    const time = Date.now();
    return route.fulfill({
      json: {
        code: "H0216",
        time,
        rows: [{ line: "105", to: "Test", live: true, at: time / 1000 + 100 }],
      },
    });
  });
  await p.goto(server.resolvedUrls.local[0] + "?stop=H0216-1201133");
  await p.waitForFunction(() => window.readSign?.("H0216") != null);
  const tram = await p.evaluate(() => window.readSign("H0216"));
  gate.resolve();
  await p.waitForSelector(".next-departures [data-watch-line]");
  assert.equal(requested, 1201133);
  assert.match(await p.innerText(".next-departures"), /105/);
  assert.equal(await p.evaluate(() => window.readSign("H0216")), tram);
  assert.deepEqual(errors, []);
  console.log("The H0216 bus card left the H0216 tram sign unchanged.");
} finally {
  await browser.close();
  await server.close();
}
