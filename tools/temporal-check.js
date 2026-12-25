import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

// Compare a view at rest with a drawing that has all the pixels of the
// screen, where neither of them moves. The first page draws that one.
// VIEWS=night,home picks views, KEEP=<folder> keeps the pictures.
const outDir = await mkdtemp(join(tmpdir(), "hsl-temporal-"));
function swap(source, from, to) {
  assert.equal(source.split(from).length, 2, "Hook not found: " + from);
  return source.replace(from, to);
}
const plugin = {
  name: "temporal-lab",
  enforce: "pre",
  transform(source, id) {
    if (id.endsWith("/presentation/map-viewport.js"))
      return swap(source, "renderer.sceneShare = scale / shown;",
        "renderer.sceneShare = window.nativeCity ? 1 : scale / shown;");
    if (id.endsWith("/optics.js"))
      return swap(source, "if (temporal && effects)", "if (temporal && effects && !window.nativeCity)");
    if (id.endsWith("/main.js"))
      return swap(source, "nextQuality = budget.sample(", "nextQuality = window.nativeCity !== undefined ? 1 : budget.sample(");
  },
};

const viewport = { width: 1440, height: 900 };
let browser, site;
try {
  await build({ plugins: [plugin], logLevel: "error", build: { outDir } });
  site = await preview({ build: { outDir }, preview: { host: "127.0.0.1", port: 4199 } });
  browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist"] });
  for (const [name, path] of Object.entries({
    station: "station=day&view=forecourt",
    night: "station=night&view=forecourt",
    home: "light=day",
  })) {
    if (process.env.VIEWS && !process.env.VIEWS.split(",").includes(name)) continue;
    const shots = [];
    for (const nativeCity of [true, false]) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
      const errors = [];
      let late = 0;
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        // Some starts ask for a program that is gone. Older versions do so too.
        if (/glGetProgramiv: Program object expected/.test(m.text())) return void late++;
        if (/Shader Error|INVALID_|GL_INVALID/.test(m.text())) errors.push(m.text().slice(0, 200));
      });
      await page.addInitScript((value) => {
        window.__HSL_REPLAY__ = true;
        window.nativeCity = value;
      }, nativeCity);
      await page.goto(site.resolvedUrls.local[0] + "?" + path);
      await page.waitForTimeout(15000);
      assert.equal(await page.evaluate(() => document.querySelector("#city").width), 2880);
      const own = [];
      for (let i = 0; i < 3; i++) {
        own.push((await page.locator("#city").screenshot()).toString("base64"));
        await page.waitForTimeout(400);
      }
      shots.push(own);
      if (process.env.KEEP) {
        await mkdir(process.env.KEEP, { recursive: true });
        await writeFile(join(process.env.KEEP, `${name}-${nativeCity ? "native" : "shown"}.png`), Buffer.from(own[0], "base64"));
      }
      assert.deepEqual(errors, []);
      if (late) console.log(name, late, "questions about a program that is gone");
      await page.close();
    }
    const page = await browser.newPage();
    const result = await page.evaluate(async (all) => {
      const read = async (data) => {
        const image = await createImageBitmap(await (await fetch("data:image/png;base64," + data)).blob());
        const context = new OffscreenCanvas(image.width, image.height).getContext("2d");
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, image.width, image.height);
      };
      const [native, shown] = await Promise.all(all.map((own) => Promise.all(own.map(read))));
      const { width, data: truth } = native[0], ours = shown[0].data;
      let sum = 0, large = 0, count = 0, edges = 0, kept = 0;
      for (let k = 4 * width; k < truth.length; k += 4) {
        let differs = 0, moves = 0;
        for (let c = k; c < k + 3; c++) {
          differs = Math.max(differs, Math.abs(truth[c] - ours[c]));
          moves = Math.max(moves, Math.abs(truth[c] - native[1].data[c]), Math.abs(truth[c] - native[2].data[c]),
            Math.abs(ours[c] - shown[1].data[c]) - 12, Math.abs(ours[c] - shown[2].data[c]) - 12);
        }
        if (moves > 3) continue;
        count++;
        sum += differs;
        if (differs > 32) large++;
        edges += Math.abs(truth[k + 1] - truth[k - 3]) + Math.abs(truth[k + 1] - truth[k + 1 - 4 * width]);
        kept += Math.abs(ours[k + 1] - ours[k - 3]) + Math.abs(ours[k + 1] - ours[k + 1 - 4 * width]);
      }
      return { compared: count / (truth.length / 4), difference: sum / count, large: large / count, edges: kept / edges };
    }, shots);
    await page.close();
    console.log(name, Object.fromEntries(Object.entries(result).map(([key, value]) => [key, +value.toFixed(4)])));
    assert(result.compared > 0.3, "Too much of the picture moves");
    assert(result.difference < 9 && result.large < 0.04, "Far from the native drawing");
    assert(result.edges > 0.8 && result.edges < 1.15, "Soft or oversharpened edges");
  }
} finally {
  await browser?.close();
  await site?.close();
  await rm(outDir, { recursive: true, force: true });
}
