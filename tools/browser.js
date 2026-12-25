// The browser of all tools: Chrome for Testing, which Playwright brings along.
// macOS keeps the compiled shaders of an application in one store, for all its
// windows and profiles. Checks in the Chrome that somebody also browses with push
// that person's shaders out, and the city is slow for them on the next visit.
// HSL_BROWSER=chrome goes back to the installed Chrome. HSL_WEBGPU=1 lets any tool
// see the city drawn with WebGPU, whatever address it opens.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import * as playwright from "playwright";
import { needsCard } from "../infrastructure/gated-page.js";

export const { devices } = playwright;
// Everybody gets WebGPU once index.html says so.
const onCard = () => !!process.env.HSL_WEBGPU || needsCard(readFileSync(new URL("../index.html", import.meta.url), "utf8"));

// Playwright names the one build it was made for. Another that is there will do.
export function testBrowser(wanted = playwright.chromium.executablePath()) {
  if (existsSync(wanted)) return wanted;
  const [folder] = wanted.match(/^.*[/\\]chromium-\d+(?=[/\\])/) ?? [], home = folder && dirname(folder);
  if (home && existsSync(home)) {
    const builds = readdirSync(home).filter((name) => /^chromium-\d+$/.test(name)).sort((a, b) => b.slice(9) - a.slice(9));
    for (const name of builds) {
      const path = join(home, name, wanted.slice(folder.length));
      if (existsSync(path)) return path;
    }
  }
  throw new Error("Chrome for Testing is missing. Run `npx playwright install chromium`, or set HSL_BROWSER=chrome.");
}
const which = () => process.env.HSL_BROWSER ? { channel: process.env.HSL_BROWSER } : { executablePath: testBrowser() };

// Runs in the page before anything else. Many tools count or change what the city
// asks of WebGL2RenderingContext.prototype. gpu/context.js has the same methods, so
// its calls go through that prototype too, and those tools hear them.
function drawWithCard() {
  Object.defineProperty(globalThis, "hslGPU", { get: () => true, set() {} });
  const P = WebGL2RenderingContext.prototype, mine = new WeakMap(), names = [];
  for (const [name, { value }] of Object.entries(Object.getOwnPropertyDescriptors(P))) {
    if (typeof value !== "function" || name === "constructor") continue;
    names.push(name);
    P[name] = function (...args) { return (mine.get(this)?.[name] ?? value).apply(this, args); };
  }
  let card;
  Object.defineProperty(globalThis, "HSL_GL", { get: () => card, set(gl) {
    const own = {};
    for (const name of names) if (typeof gl[name] === "function") {
      own[name] = gl[name];
      gl[name] = function (...args) { return P[name].apply(this, args); };
    }
    mine.set(gl, own);
    card = gl;
  } });
}
async function prepared(made) {
  const thing = await made;
  if (onCard()) await thing.addInitScript(drawWithCard);
  return thing;
}
async function opened(launched) {
  const browser = await launched, { newContext, newPage } = browser;
  browser.newContext = (options) => prepared(newContext.call(browser, options));
  // Playwright makes the context for a lone page through newContext.
  browser.newPage = (options) => newPage.call(browser, options);
  return browser;
}

export const chromium = {
  name: () => "chromium",
  executablePath: () => testBrowser(),
  launch: (options) => opened(playwright.chromium.launch({ ...which(), ...options })),
  launchPersistentContext: (profile, options) => prepared(playwright.chromium.launchPersistentContext(profile, { ...which(), ...options })),
};

// The real WebKit. Playwright's has no WebGPU, so it only sees the page that says so.
export const safari = playwright.webkit;
// The phone of many tools, which give it size and touch themselves. With WebGPU it is
// Chrome for Testing under this name, and says nothing about Safari.
export const webkit = {
  name: () => "webkit",
  launch: ({ executablePath, ...options } = {}) => onCard() ? chromium.launch(options) : safari.launch({ ...options, ...executablePath && { executablePath } }),
};
