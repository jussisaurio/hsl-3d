import { chromium } from "playwright";
import { preview } from "vite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const baseline = process.argv.includes("--baseline");
const site = await preview({ preview: { host: "127.0.0.1", port: 4191 } });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist"],
});
try {
  for (const mode of ["auto", "compact"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    if (mode === "compact")
      await page.addInitScript(() =>
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 }),
      );
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    await page.goto(site.resolvedUrls.local[0] + "?perf");
    await page.waitForSelector("#frame-monitor");
    await page.waitForTimeout(10000);
    const start = await page.evaluate(() => performance.now());
    await page.waitForTimeout(8500);
    const active = await page.evaluate(() => performance.now());
    await page.evaluate(async () => {
      for (let i = 0; i < 100; i++) {
        document.querySelector("#overlay").dispatchEvent(
          new WheelEvent("wheel", {
            deltaX: i < 50 ? 4 : -4,
            clientX: 720,
            clientY: 450,
            cancelable: true,
            bubbles: true,
          }),
        );
        await new Promise(requestAnimationFrame);
      }
    });
    const end = await page.evaluate(() => performance.now());
    await page.waitForTimeout(400);
    const file = page.waitForEvent("download");
    await page.click("#frame-monitor");
    const rows = (await readFile(await (await file).path(), "utf8"))
      .trim()
      .split("\n")
      .slice(1)
      .map((s) => s.split(",").map((v) => (v === "" ? NaN : Number(v))));
    for (const [phase, from, to] of [
      ["startup", 0, 3000],
      ["idle", start, active],
      ["pan", active, end],
    ]) {
      const sample = rows.filter((r) => r[0] >= from && r[0] < to);
      const median = (i) => {
        const values = sample.map((r) => r[i]).filter(Number.isFinite);
        return (
          values.sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? "n/a"
        );
      };
      const perSecond = (i) =>
        sample.every((r) => Number.isFinite(r[i]))
          ? Math.round(
              (sample.reduce((s, r) => s + r[i], 0) * 1000) / (to - from),
            )
          : "n/a";
      assert(sample.length, `Missing ${phase} samples`);
      const rate = Math.round((sample.length * 1000) / (to - from));
      console.log(
        mode,
        phase,
        rate,
        "FPS",
        median(10),
        median(11),
        "median CPU/GPU",
        perSecond(10),
        "CPU ms/s",
        perSecond(11),
        "GPU ms/s",
        "width",
        sample.at(-1)?.[15],
        "first frame",
        Math.round(sample[0]?.[0] - from),
      );
      if (phase==="idle") console.log("Idle CPU ms/s (feed, camera, tiles, street, fleet, draw, overlay)", [3,4,5,6,7,8,9].map(perSecond).join(" "));
      if (process.argv.includes("--gate")) {
        const compact = mode === "compact";
        const age = sample[0][0] - from;
        assert(
          sample.at(-1)[15] >= (compact ? 1131 : 1766),
          "Resolution regression",
        );
        if (phase === "startup")
          assert(age < 650, "First frame exceeded 650 ms");
        if (phase === "idle") {
          const expected = compact ? 10 : 12;
          assert(Math.abs(rate - expected) <= 1, "Unexpected idle cadence");
          assert(
            perSecond(10) <= 42 && perSecond(11) <= (compact ? 38 : 82),
            "Idle CPU/GPU budget exceeded or unavailable",
          );
        }
        if (phase === "pan") {
          assert(rate >= 58 && age < 42, "Delayed wake or missed pan frames");
          assert(
            median(10) <= 2 && median(11) <= (compact ? 3 : 5.7),
            "Pan CPU/GPU budget exceeded or unavailable",
          );
        }
      }
      if (!baseline && phase === "idle") assert(rate <= 18);
      if (!baseline && phase === "pan") assert(sample[0][0] - from < 100);
    }
    assert.deepEqual(errors, []);
    await page.close();
    if (baseline) break;
  }
} finally {
  await browser.close();
  await site.close();
}
