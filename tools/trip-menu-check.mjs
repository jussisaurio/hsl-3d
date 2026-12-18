// Run against the local production build only, after npm run build.
import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { tmpdir } from "node:os";
import { join } from "node:path";

const server = await preview({ preview: { host: "127.0.0.1", port: 4293 } });
const target = new URL("?recording=1", server.resolvedUrls.local[0]);
const menu = "#excursion.trip-menu";
async function inspect(page, expected, size) {
  const report = await page.locator(menu).evaluate((root) => {
    const panel = root.getBoundingClientRect();
    const errors = [];
    const keys = [];
    if (
      root.scrollHeight > root.clientHeight + 1 ||
      root.scrollWidth > root.clientWidth + 1
    )
      errors.push("menu scroll");
    if (
      panel.top < 0 ||
      panel.left < 0 ||
      panel.bottom > innerHeight + 1 ||
      panel.right > innerWidth + 1
    )
      errors.push("off viewport");
    const header = root.querySelector(".trip-top").getBoundingClientRect();
    for (const b of root.querySelectorAll(".trip-tile")) {
      const key = b.dataset.go;
      keys.push(key);
      const r = b.getBoundingClientRect();
      if (r.width < 44 || r.height < 44) errors.push(key + " target");
      if (
        r.top < header.bottom - 1 ||
        r.left < panel.left ||
        r.right > panel.right + 1 ||
        r.bottom > panel.bottom + 1
      )
        errors.push(key + " bounds");
      if (
        b.scrollWidth > b.clientWidth + 1 ||
        b.scrollHeight > b.clientHeight + 1
      )
        errors.push(key + " overflow");
      if (
        !b.contains(
          document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2),
        )
      )
        errors.push(key + " obscured");
    }
    return { keys, errors, width: panel.width, height: panel.height };
  });
  console.log(size, report.keys.length, report.width, report.height);
  assert.deepEqual(report.errors, []);
  assert.equal(report.keys.length, new Set(report.keys).size);
  for (const key of expected) assert.ok(report.keys.includes(key), key);
}
const required = [
  "radar",
  "spotting",
  "ships",
  "weather",
  "derby",
  "lost",
  "quiz",
  "inspect",
  "ride",
  "music",
  "radio",
  "print",
  "album",
];
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const mobile = engine === webkit;
      const page = await browser.newPage({
        serviceWorkers: "block",
        isMobile: mobile,
        hasTouch: mobile,
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 980, height: 700 },
      });
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route("**/*", (route) => {
        const u = new URL(route.request().url());
        return u.origin === target.origin ||
          u.protocol === "data:" ||
          u.protocol === "blob:"
          ? route.continue()
          : route.abort();
      });
      await page.goto(target.href);
      const press = (id) => page.click('#excursion [data-go="' + id + '"]');
      await page.click("#trips");
      await page.waitForSelector(menu);
      await press("weather");
      await page.waitForSelector("#excursion.wx");
      await press("back");
      assert.equal(
        await page.evaluate(() => document.activeElement?.dataset.go),
        "weather",
      );
      await press("close");
      await page.click("#trips");
      await page.waitForSelector(menu + ' .trip-recent[data-go="weather"]');
      const sizes = mobile
        ? [
            [390, 844],
            [375, 812],
            [320, 568],
            [844, 390],
            [390, 1024],
          ]
        : [
            [980, 700],
            [1280, 720],
            [1440, 900],
            [1920, 1080],
            [2560, 720],
          ];
      async function size(width, height, expected, variant) {
        await page.setViewportSize({ width, height });
        await page.waitForFunction(
          ([w, h]) => {
            const el = document.querySelector("#viewport");
            return (
              el &&
              Math.abs(el.clientWidth - w) < 2 &&
              Math.abs(el.clientHeight - h) < 2
            );
          },
          [width, height],
        );
        await page.evaluate(() =>
          document.fonts.ready.then(
            () =>
              new Promise((r) =>
                requestAnimationFrame(() =>
                  requestAnimationFrame(() => r(true)),
                ),
              ),
          ),
        );
        const label =
          engine.name() + "-" + variant + "-" + width + "x" + height;
        await inspect(page, expected, label);
        if (process.argv.includes("--shots"))
          await page.screenshot({ path: join(tmpdir(), label + ".png") });
      }
      for (const [w, h] of sizes) await size(w, h, required, "installed");
      // Stress only the tile layout, without loading or inventing actions in production.
      await page.locator(menu).evaluate((root) => {
        for (const [group, key, name, caption] of [
          [0, "pulse", "City pulse", "Movement & delays"],
          [0, "reach", "How far can I get?", "Travel time map"],
          [1, "beat", "Beat the tram", "Sprint in Walk"],
          [2, "timeMachine", "Time machine", "Archive photos"],
        ]) {
          if (root.querySelector('[data-go="' + key + '"]')) continue;
          const tile = root.querySelector(".trip-tile").cloneNode(true);
          tile.dataset.go = key;
          tile.querySelector("b").textContent = name;
          tile.querySelector("small").textContent = caption;
          root.querySelectorAll(".trip-tiles")[group].append(tile);
        }
      });
      for (const [w, h] of sizes)
        await size(
          w,
          h,
          [...required, "pulse", "reach", "beat", "timeMachine"],
          "expanded",
        );
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
