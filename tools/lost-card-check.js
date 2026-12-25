// The graphics card goes away while the city is on the screen, for real: the
// graphics process of the browser is ended. The city has to come back in
// the same page, at the same place, with nothing missing.
//   node tools/lost-card-check.js [built page, dist-pages] [folder for pictures]
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { preview } from "vite";
import { chromium } from "./browser.js";

const [dir = "dist-pages", shots] = process.argv.slice(2);
const server = await preview({ configFile: false, base: "/hsl-3d/", build: { outDir: resolve(dir) }, preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ args: ["--host-resolver-rules=MAP *.digitraffic.fi ~NOTFOUND"] });
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await context.newPage(), said = [];
  page.on("console", (m) => { if (/error|warn/.test(m.type())) said.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => said.push(e.message));
  let loads = 0;
  page.on("load", () => loads++);
  await page.goto(server.resolvedUrls.local[0] + "?webgpu&station=day&view=shelter");
  const whole = () => page.waitForFunction(() => {
    const gl = globalThis.HSL_GL;
    return gl && !gl.isContextLost() && gl.counts.draws > 50 && !gl.waiting && !gl.missing;
  }, null, { timeout: 60000 });
  await whole();
  await page.waitForTimeout(4000);
  const before = await page.screenshot();
  await page.evaluate(() => { globalThis.first = HSL_GL.device; globalThis.heard = []; HSL_GL.canvas.addEventListener("webglcontextlost", () => heard.push("lost")); HSL_GL.canvas.addEventListener("webglcontextrestored", () => heard.push("restored")); });
  const faults = await page.evaluate(() => HSL_GL.faults.length);
  await (await browser.newBrowserCDPSession()).send("Browser.crashGpuProcess");
  await page.waitForFunction(() => globalThis.heard?.includes("restored") && HSL_GL.device !== first, null, { timeout: 30000 })
    .catch(async (error) => { console.log(await page.evaluate(() => ({ heard: globalThis.heard, lost: HSL_GL.isContextLost(), same: HSL_GL.device === globalThis.first, hidden: document.hidden })), said); throw error; });
  await whole();
  await page.waitForTimeout(4000);
  const after = await page.screenshot(), state = await page.evaluate(() => ({ heard, faults: HSL_GL.faults.slice(0, 8), counts: HSL_GL.counts }));
  if (shots) {
    mkdirSync(shots, { recursive: true });
    const { writeFileSync } = await import("node:fs");
    writeFileSync(shots + "/card-before.png", before);
    writeFileSync(shots + "/card-after.png", after);
  }
  console.log(JSON.stringify(state), "faults before", faults, "\n" + [...new Set(said)].slice(0, 12).join("\n"));
  assert.equal(loads, 1, "The page was loaded again");
  assert.deepEqual(state.heard, ["lost", "restored"]);
  assert(after.length > before.length * 0.5, "The picture came back poorer than it was");
} finally {
  await browser.close();
  await server.close();
}
console.log("The city came back after the card was lost");
