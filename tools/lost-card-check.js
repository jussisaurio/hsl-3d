// The graphics card goes away while the city is on the screen, in two ways:
//   the device alone, as when a phone takes it from a page in the background
//   the whole graphics process of the browser
// Each time the page has to load again and stand where the visitor was, which is
// not where the address says.
//   node tools/lost-card-check.js [built page, dist-pages] [folder for pictures]
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { preview } from "vite";
import { chromium } from "./browser.js";

const [dir = "dist-pages", shots] = process.argv.slice(2);
if (shots) mkdirSync(shots, { recursive: true });
const server = await preview({ configFile: false, base: "/hsl-3d/", build: { outDir: resolve(dir) }, preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ args: ["--host-resolver-rules=MAP *.digitraffic.fi ~NOTFOUND"] });

// Runs in the page. Pixels that clearly differ, in percent.
async function differ([a, b]) {
  const read = async (data) => {
    const picture = await createImageBitmap(await (await fetch("data:image/png;base64," + data)).blob());
    const pen = new OffscreenCanvas(picture.width, picture.height).getContext("2d", { willReadFrequently: true });
    pen.drawImage(picture, 0, 0);
    return pen.getImageData(0, 0, picture.width, picture.height).data;
  };
  const [one, two] = [await read(a), await read(b)];
  let count = 0;
  for (let i = 0; i < one.length; i += 4) if (Math.max(...[0, 1, 2].map((k) => Math.abs(one[i + k] - two[i + k]))) > 40) count++;
  return 400 * count / one.length;
}

async function lose(name, end) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await context.newPage(), said = [];
  page.on("console", (m) => { if (/error|warn/.test(m.type())) said.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => said.push(e.message));
  let loads = 0;
  page.on("load", () => loads++);
  // destroy() is the only way to lose one device, but it says that we wanted it.
  await page.addInitScript(() => {
    const { get } = Object.getOwnPropertyDescriptor(GPUDevice.prototype, "lost");
    Object.defineProperty(GPUDevice.prototype, "lost", { get() { return get.call(this).then(({ message }) => ({ reason: "unknown", message })); } });
  });
  await page.goto(server.resolvedUrls.local[0] + "?harbor=day&view=waterline");
  const whole = async () => {
    await page.waitForFunction(() => {
      const gl = globalThis.HSL_GL;
      return gl && !gl.isContextLost() && gl.counts.draws > 50 && !gl.waiting && !gl.missing && globalThis.hslStart?.pose;
    }, null, { timeout: 45000 });
    await page.waitForTimeout(5000);
    return page.screenshot();
  };
  await page.waitForFunction(() => globalThis.hslStart?.pose, null, { timeout: 45000 });
  await page.waitForTimeout(3000);
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight", { delay: 300 });
  // What boats, waves and trams change by themselves in the meantime.
  const early = await whole();
  await page.waitForTimeout(10000);
  const before = await whole(), pose = await page.evaluate(() => {
    globalThis.first = true;
    return hslStart.pose();
  });
  await end(page);
  await page.waitForFunction(() => !globalThis.first && globalThis.hslStart?.pose, null, { timeout: 40000 });
  let after = await whole();
  const state = await page.evaluate(() => ({ pose: hslStart.pose(), faults: HSL_GL.faults.slice(0, 6) }));
  const compare = (...pictures) => page.evaluate(differ, pictures.map((picture) => picture.toString("base64")));
  const usual = await compare(early, before), most = 2 * usual + 4;
  let changed = await compare(before, after);
  // On a busy machine the last houses and trees come later. They have to come.
  for (const until = Date.now() + 45000; changed >= most && Date.now() < until;) changed = await compare(before, after = await whole());
  if (shots) for (const [when, picture] of Object.entries({ before, after })) writeFileSync(`${shots}/${name}-${when}.png`, picture);
  console.log(name, JSON.stringify({ ...state, loads, usual: +usual.toFixed(2), changed: +changed.toFixed(2) }), "\n  " + [...new Set(said)].slice(0, 8).join("\n  "));
  for (const key in pose) assert(Math.abs(pose[key] - state.pose[key]) < 0.02 * Math.max(1, Math.abs(pose[key])), `${name}: another ${key}, ${pose[key]} and then ${state.pose[key]}`);
  const link = { x: 745, z: 927 };
  assert(Math.hypot(pose.x - link.x, pose.z - link.z) > 5 || Math.abs(pose.yaw - 1.074) > 0.02, name + ": the view of the address, this proves nothing");
  assert.deepEqual(state.faults, []);
  assert(changed < most, `${name}: ${changed.toFixed(1)} % of the picture is another, ${usual.toFixed(1)} % without a loss`);
  assert.equal(loads, 2, `${name}: the page loaded ${loads} times`);
  await context.close();
}
try {
  await lose("device", (page) => page.evaluate(() => HSL_GL.device.destroy()));
  await lose("process", async () => (await browser.newBrowserCDPSession()).send("Browser.crashGpuProcess"));
} finally {
  await browser.close();
  await server.close();
}
console.log("The city came back both times");
