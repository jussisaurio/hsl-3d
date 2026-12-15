import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

// Dev-only capture. Replay the same main-camera draws synchronously so
// live animation and driver scheduling cannot skew the CPU comparison.
const site = await createServer({
  server: { host: "127.0.0.1", port: 4293, hmr: false },
  plugins: [
    {
      name: "survey-replay",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/survey-view.js")) return;
        const hook = "    used = 0;";
        assert(src.includes(hook) && src.includes("+ p.constant < 0"));
        return (
          "let margin=0; export function setMargin(n){margin=n;}\n" +
          src.replace("+ p.constant < 0", "+ p.constant < -margin").replace(
            hook,
            `
        if(batch && !before && window.captureSurvey && camera.userData.riding)
          window.captureSurvey(this, camera, boxes, bounds);
        ${hook}`,
          )
        );
      },
    },
  ],
});
await site.listen();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const paths = {};
  for (const mode of ["bus", "tram", "train"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      window.__HSL_REPLAY__ = true;
      const start = Date.parse("2026-02-02T06:00:00Z");
      Date.now = () => start + Math.floor(performance.now());
    });
    await page.goto(
      site.resolvedUrls.local[0] + "?ride=" + mode + "&view=seat&light=day",
    );
    await page.waitForSelector("body.chasing");
    await page.waitForTimeout(4500);
    const { path, ...result } = await page.evaluate(async () => {
      const { profile } = await import("/survey-ride-lab.js");
      return profile();
    });
    assert.deepEqual(errors, []);
    paths[mode] = path;
    console.log(mode, result);
    await page.close();
  }
  const stream = process.argv.includes("--stream");
  if (stream || process.argv.includes("--webgpu")) {
    const page = await browser.newPage();
    await page.route("**/ride-lab.html", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: '<link rel="icon" href="data:,">',
      }),
    );
    page.on("console", (m) => console.log(m.text()));
    await page.goto(site.resolvedUrls.local[0] + "ride-lab.html");
    console.table(
      await page.evaluate(
        async ([paths, stream]) => {
          const { check } = await import("/survey-gpu-lab.js");
          return check(paths, false, null, stream);
        },
        [paths, stream],
      ),
    );
  }
} finally {
  await browser?.close();
  await site.close();
}
