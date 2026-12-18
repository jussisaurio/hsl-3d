import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 5199, host: "127.0.0.1" },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(20000);
  p.on("pageerror", (e) => console.log(e.message));
  await p.route("**/stops.js", async (route) => {
    const response = await route.fetch();
    const body = await response.text();
    await route.fulfill({
      response,
      body:
        body +
        '\nwindow.readSign=()=>{const slot=labels.findIndex(row=>row?.[4]==="H2409");if(slot<0)return null;return words.slice(slot*16384+8192,(slot+1)*16384).reduce((a,b)=>Math.imul(a^b,16777619),0)};',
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
  await p.evaluate(() => {
    const now = Date.now;
    Date.now = () => now() + 50000;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await p.waitForFunction((old) => window.readSign() !== old, two);
  assert.match(await p.innerText(".next-departures"), /1 min/);
  await p.evaluate(() => {
    const now = Date.now;
    Date.now = () => now() + 60000;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await p.waitForFunction((old) => window.readSign() === old, original);
  console.log(
    "H2409 texture changed at 2 min and 1 min, restored after outage.",
  );
} finally {
  await browser.close();
  await server.close();
}
