import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  createReadStream,
  existsSync,
  readFileSync,
  mkdtempSync,
  rmSync,
  statSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { once } from "node:events";
import { chromium, webkit } from "playwright";

// Serve consecutive Pages trees on one origin. No SPA fallback or network
// caches can conceal an asset dropped by the publication step.
const revisions = process.argv.slice(2);
assert(
  revisions.length >= 2,
  "Supply the starting Pages revision and each upgrade",
);
const work = mkdtempSync(join(tmpdir(), "hsl-upgrade-"));
function checkout(ref, name) {
  const dir = join(work, name);
  const env = { ...process.env, GIT_INDEX_FILE: join(work, name + ".index") };
  assert.match(ref, /^[a-f0-9]{40}$/);
  execFileSync("git", ["read-tree", ref], { env });
  execFileSync("git", ["checkout-index", "--all", "--prefix=" + dir + "/"], {
    env,
  });
  return dir;
}
const mime = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};
let active;
const seen = [],
  missing = [];
const server = createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const name = path.slice("/hsl-3d/".length) || "index.html";
  const file = join(active, name);
  if (
    !path.startsWith("/hsl-3d/") ||
    !/^[\w./-]+$/.test(name) ||
    !existsSync(file) ||
    !statSync(file).isFile()
  ) {
    if (path.startsWith("/hsl-3d/")) missing.push(path);
    res.writeHead(404).end();
    return;
  }
  seen.push(name);
  res.writeHead(200, {
    "Content-Type": mime[extname(name)] || "application/octet-stream",
    "Cache-Control": "no-store",
  });
  const stream = createReadStream(file);
  res.on("close", () => stream.destroy());
  stream.pipe(res);
});
try {
  const sites = revisions.map((ref, index) => checkout(ref, String(index)));
  const previous = sites[0],
    current = sites.at(-1);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const url =
    "http://127.0.0.1:" +
    server.address().port +
    "/hsl-3d/?recording&ride=bus&view=passenger";
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      active = previous;
      seen.length = missing.length = 0;
      const errors = [];
      const context = await browser.newContext();
      const page = await context.newPage();
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(url);
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
      await page.waitForSelector('#passenger[aria-pressed="true"]', {
        state: "attached",
      });
      const feature = /^assets\/excursions-.*\.js$/;
      assert(
        !seen.some((path) => feature.test(path)),
        "Feature already downloaded",
      );
      await page.evaluate(() => {
        window.upgradeMarker = true;
      });
      for (const next of sites.slice(1)) {
        const changedWorker = !readFileSync(join(active, "sw.js")).equals(
          readFileSync(join(next, "sw.js")),
        );
        active = next;
        await page.evaluate(async (changedWorker) => {
          const registration = await navigator.serviceWorker.ready;
          const changed = new Promise((resolve) =>
            navigator.serviceWorker.addEventListener(
              "controllerchange",
              () => resolve(),
              { once: true },
            ),
          );
          await registration.update();
          if (changedWorker)
            await Promise.race([
              changed,
              new Promise((_, reject) =>
                setTimeout(() => reject(Error("Activation timeout")), 15000),
              ),
            ]);
        }, changedWorker);
      }
      assert(
        !seen.some((path) => feature.test(path)),
        "Upgrade preloaded the lazy feature",
      );
      const currentStart = seen.length;
      await page.click("#trips", { timeout: 8000 });
      await page.waitForSelector("#excursion", { timeout: 8000 });
      const lazy = seen.slice(currentStart).find((path) => feature.test(path));
      assert(
        lazy && existsSync(join(previous, lazy)),
        "Expected a first request for the previous module",
      );
      await page.waitForFunction(
        async (path) => {
          const scope = (await navigator.serviceWorker.ready).scope;
          const cache = await caches.open("hsl-immutable-v1:" + scope);
          return !!(await cache.match(scope + path));
        },
        lazy,
        { timeout: 10000 },
      );
      assert(
        await page.evaluate(() => window.upgradeMarker),
        "Upgrade reloaded the page",
      );
      await page.keyboard.press("Escape");
      await page.waitForSelector('#passenger[aria-pressed="true"]', {
        state: "attached",
      });
      const fresh = await context.newPage();
      fresh.on("pageerror", (e) => errors.push(e.message));
      await fresh.goto(url);
      await fresh.waitForSelector('#passenger[aria-pressed="true"]', {
        state: "attached",
      });
      await fresh.click("#trips", { timeout: 8000 });
      await fresh.waitForSelector("#excursion", { timeout: 8000 });
      assert.deepEqual(errors, []);
      assert.deepEqual(missing, []);
      console.log(
        engine.name(),
        "old and new tabs opened Side Trips after",
        sites.length - 1,
        "upgrades",
        lazy,
      );
    } catch (error) {
      console.error(
        engine.name(),
        "missing:",
        missing.slice(0, 6),
        "last requests:",
        seen.slice(-4),
      );
      throw error;
    } finally {
      await browser.close();
    }
  }
} finally {
  server.close();
  rmSync(work, { recursive: true, force: true });
}
