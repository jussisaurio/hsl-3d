// A browser that cannot show the city gets the title, says who can, and
// downloads nothing else. WebKit from Playwright has no WebGPU, so it shows
// what an older Safari does. Chrome plays the browser that has WebGPU but gets
// no card, and at last the one that has: the same page must start the city.
// Until everybody gets WebGPU only ?webgpu can be refused, and all others
// must see nothing of it.
//   node tools/refusal-check.js [built page, dist-pages]
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import { extname, join, resolve } from "node:path";
import { chromium, safari as webkit } from "./browser.js";
import { needsCard } from "../infrastructure/gated-page.js";

const root = resolve(process.argv[2] ?? "dist-pages");
const html = readFileSync(join(root, "index.html"), "utf8");
// The release lives in a folder of its own, see build-pages.js.
const base = /(?:src|href)="(\/[^"]*?)assets\//.exec(html)?.[1] ?? /"(\/[^"]*?)assets\//.exec(html)[1];
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const asked = [];
const server = http.createServer((request, response) => {
  const path = new URL(request.url, "http://localhost").pathname, file = join(root, path === base ? "index.html" : path.slice(base.length));
  asked.push(path);
  if (!path.startsWith(base) || !file.startsWith(root) || !existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((done) => server.listen(0, done));
const plain = `http://localhost:${server.address().port}${base}`, everyone = needsCard(html), url = everyone ? plain : plain + "?webgpu";

// What a page may load to show its title.
const small = /\.(css|svg|png|ico|woff2|webmanifest)$/;
async function visit(browser, prepare, address = url) {
  asked.length = 0;
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } }), errors = [];
  page.on("pageerror", ({ message }) => errors.push(message));
  if (prepare) await page.addInitScript(prepare);
  await page.goto(address, { waitUntil: "commit" });
  return { page, errors };
}
async function refused(browser, words, prepare) {
  const { page, errors } = await visit(browser, prepare);
  await page.waitForSelector("body.failed");
  // Long enough for anything that would still start.
  await page.waitForTimeout(3000);
  assert.match(await page.locator("#title").innerText(), words);
  assert.match(await page.locator("#loading").textContent(), words, "Screen readers hear it too");
  if (everyone) {
    assert.deepEqual(asked.filter((path) => path !== base && !small.test(path)), [], "Downloaded for a browser that cannot show it");
    assert.deepEqual(errors, []);
  }
  console.log("Refused", browser.browserType().name(), words.source);
  await page.close();
}

const safari = await webkit.launch();
try {
  const page = await safari.newPage();
  const has = await page.evaluate(() => !!navigator.gpu);
  await page.close();
  // The day it has WebGPU this check has to draw the city with it instead.
  assert(!has, "This WebKit has WebGPU: test the city in it, and take it out of here");
  await refused(safari, /missed that tram/);
  if (!everyone) {
    const { page } = await visit(safari, undefined, plain);
    await page.waitForFunction(() => performance.getEntriesByType("resource").some(({ name }) => /\/assets\/index[^/]*\.js/.test(name)));
    await page.waitForTimeout(3000);
    assert(!/WebGPU/.test(await page.locator("#title").textContent()), "Refused without asking for WebGPU");
    await page.close();
    console.log("Whoever does not ask for WebGPU is not refused");
  }
} finally {
  await safari.close();
}
const chrome = await chromium.launch({ args: ["--host-resolver-rules=MAP *.digitraffic.fi ~NOTFOUND"] });
try {
  await refused(chrome, /not picking up/, () => Object.defineProperty(navigator, "gpu", { get: () => ({ requestAdapter: async () => null }) }));
  const { page } = await visit(chrome);
  await page.waitForFunction(() => performance.getEntriesByType("resource").some(({ name }) => /\/assets\/.*\.js/.test(name)));
  assert(!(await page.evaluate(() => document.body.classList.contains("failed"))), "This Chrome has a card and was refused");
  assert(asked.some((path) => /\/assets\/.*\.js$/.test(path)));
} finally {
  await chrome.close();
  server.close();
}
console.log("Without WebGPU the title says so" + (everyone ? " and nothing else is downloaded" : " with ?webgpu, and nobody else is refused") + ". With it the city starts");
