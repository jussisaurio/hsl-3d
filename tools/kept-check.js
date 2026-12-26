// While the eye rests, a phone draws the city from a kept list instead of asking Three
// (presentation/kept-draws.js). Here Three draws every time as well, and both must say the
// same: every draw, its order, its bindings and all its numbers, in every kind of light.
//   node tools/kept-check.js [built page, dist-pages] [--only street,harbour] [--list]
// Afterwards the list has to be in use, or it would be right and good for nothing.
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { preview } from "vite";
import { chromium } from "./browser.js";
import { skies } from "./stage.js";
import { switchViews } from "./switch-views.js";

const { values, positionals: [dir = "dist-pages"] } = parseArgs({ allowPositionals: true, options: { only: { type: "string" }, list: { type: "boolean" } } });
const views = ["street-day", "street-dusk", "street-night", "street-rain", "street-snow", "rooftop-day", "rooftop-night", "coast-lowsun", "harbour-day", "harbour-night", "fortress-day"]
  .filter((name) => !values.only || values.only.split(",").some((word) => name.includes(word)));
if (values.list) { console.log(views.join("\n")); process.exit(); }
const server = await preview({ configFile: false, base: "/hsl-3d/", build: { outDir: resolve(dir) }, preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ args: ["--host-resolver-rules=MAP *.digitraffic.fi ~NOTFOUND"] }), wrong = [];

async function look(name) {
  const { view: text, sky, weather } = switchViews[name], [x, z, distance, elevation, yaw] = text.split(",").map(Number);
  const context = await browser.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: "block" }), page = await context.newPage(), errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript((view) => {
    globalThis.__HSL_REPLAY__ = true;
    localStorage.setItem("hsl3d-pace", "1");
    sessionStorage.setItem("hsl-lost", JSON.stringify({ view, times: 1, at: Date.now() }));
  }, { x, z, distance, elevation, yaw });
  await page.goto(`${server.resolvedUrls.local[0]}?sky=${skies[sky]}${weather ? "&" + weather : ""}`);
  await page.waitForFunction(() => globalThis.HSL_GL?.calm === true, null, { timeout: 60000 });
  await page.waitForTimeout(8000);
  const said = await page.evaluate(async () => {
    const gl = globalThis.HSL_GL, said = { compared: 0, alike: 0, differs: {}, anew: {}, used: 0 }, wait = (ms) => new Promise((done) => setTimeout(done, ms));
    gl.checkKept = (differs, tape, why) => {
      if (why) return void (said.anew[why] = (said.anew[why] ?? 0) + 1);
      said.compared++;
      if (!differs.length) said.alike++;
      for (const one of differs) said.differs[one] = (said.differs[one] ?? 0) + 1;
    };
    await wait(6000);
    gl.checkKept = undefined;
    const { replay } = gl;
    gl.replay = (tape) => { const done = replay(tape); said.used += done; return done; };
    await wait(4000);
    return { ...said, faults: gl.faults.slice(0, 3) };
  });
  await context.close();
  console.log(name, JSON.stringify(said));
  if (errors.length || said.faults.length) wrong.push(`${name}: ${[...errors, ...said.faults].join("; ")}`);
  if (said.alike !== said.compared) wrong.push(`${name}: ${said.compared - said.alike} of ${said.compared} lists differ in ${Object.keys(said.differs)}`);
  if (!said.compared || !said.used) wrong.push(`${name}: the list is never used`);
}
try {
  const left = [...views];
  await Promise.all([1, 2].map(async () => { while (left.length) await look(left.shift()); }));
} finally {
  await browser.close();
  await server.close();
}
assert.deepEqual(wrong, []);
console.log("The kept draws are those of Three in", views.length, "views");
process.exit();
