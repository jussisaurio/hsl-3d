import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const server = remote
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4199, hmr: false },
    });
await server?.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|GL_INVALID|Tile unavailable/i.test(m.text())
    )
      errors.push(m.text().slice(-500));
  });
  await page.addInitScript(() => {
    window.__HSL_REPLAY__ = true;
  });
  const origin =
    server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
  for (const view of ["viiskulma", "roobertinkatu"]) {
    await page.goto(origin + "?district=day&view=" + view);
    await page.waitForFunction(
      () => document.querySelector("#status").textContent === "Replay",
    );
    await page.waitForTimeout(4300);
    await page.screenshot({ path: "/tmp/" + view + ".jpg", quality: 95 });
    assert.deepEqual(errors, []);
  }
  await page.goto(origin + "?district=day&view=pasila");
  await page.waitForFunction(
    () => document.querySelector("#status").textContent === "Replay",
  );
  await page.waitForTimeout(4300);
  for (const light of ["day", "night"]) {
    if (light === "night") {
      await page.click("#lighting");
      await page.waitForTimeout(1300);
    }
    await page.screenshot({
      path:
        "/tmp/pasila-" +
        (process.argv.includes("--before") ? "before-" : "") +
        light +
        ".jpg",
      quality: 95,
    });
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  await server?.close();
}
