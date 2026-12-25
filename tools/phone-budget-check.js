// What one picture on a phone costs, counted on the released page and compared with
// the limits in tools/phone-budget.json. No times: the clock of the page only moves
// with its pictures and chance repeats itself, so a busy machine changes nothing.
//   node tools/phone-budget-check.js [built page, dist-pages]
//   --lower    writes limits that have become smaller, 3 % above what was counted
//   --raise    writes them all, also larger ones. Say in the commit what is worth it
//   --json     prints the counts as JSON as well
// In a scene:
//   draws, triangles   what the page asks for, in all passes
//   calls              the same draws as the card gets them, one for each range
//   passes             of drawing and of computing
//   uploads, KB        writes to the card
//   made               new buffers and textures
//   pictures           of 48 ticks of a 60 Hz screen. At rest there should be few
// For the whole visit: pipelines asked for, and MB in buffers and textures at the end.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { preview } from "vite";
import { homeView } from "../domain/home-view.js";
import { chromium } from "./browser.js";
import { alone } from "./stage.js";

const flag = { type: "boolean" };
const { values: say, positionals: [dir = "dist-pages"] } = parseArgs({ allowPositionals: true, options: { lower: flag, raise: flag, json: flag } });
const file = join(import.meta.dirname, "phone-budget.json"), kept = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { aim: {}, limits: {} };
const views = {
  above: { view: homeView, beside: true, scenes: { "above, moving": "ArrowRight", "above, at rest": null } },
  street: { view: { x: 245, z: 420, distance: 22, elevation: 0.225, yaw: 1.53 }, scenes: { "street, moving": "ArrowRight" } },
};

// Runs in the page before the app.
function prepare({ view }) {
  globalThis.__HSL_REPLAY__ = true;
  localStorage.setItem("hsl3d-light", "day");
  // As good as a phone gets. Otherwise it would measure itself, with this clock.
  localStorage.setItem("hsl3d-pace", "1");
  const RealDate = Date, start = Date.UTC(2026, 11, 14, 10), frame = requestAnimationFrame.bind(window), waiting = new Map();
  // gpu/card.js keeps the place there when a card goes away.
  sessionStorage.setItem("hsl-lost", JSON.stringify({ view, times: 1, at: start }));
  let next = 1, seed = 1, running = true, step = 1;
  const budget = window.budget = { now: 0, held: 0, sums: {}, pictures: 0 };
  performance.now = () => budget.now;
  window.Date = class extends RealDate { constructor(...a) { a.length ? super(...a) : super(start + budget.now); } static now() { return start + budget.now; } };
  Math.random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  window.requestAnimationFrame = (call) => { waiting.set(next, call); return next++; };
  window.cancelAnimationFrame = (id) => { waiting.delete(id); };
  const add = (name, value = 1) => { budget.sums[name] = (budget.sums[name] ?? 0) + value; };
  const tick = () => {
    const counts = globalThis.HSL_GL?.counts, before = { ...counts }, { passes = 0 } = budget.sums;
    budget.now += step;
    const calls = [...waiting.values()];
    waiting.clear();
    for (const call of calls) try { call(budget.now); } catch (error) { reportError(error); }
    if (!counts) return;
    for (const name of ["draws", "triangles"]) add(name, counts[name] - (before[name] ?? 0));
    if (counts.passes > before.passes || (budget.sums.passes ?? 0) > passes) budget.pictures++;
  };
  // As fast as the machine can. A task between two ticks lets the context hand in
  // what it has. The card always catches up, or the page would hold pictures back.
  budget.run = async (ticks) => {
    running = false;
    for (let i = 1; i <= ticks; i++) {
      tick();
      await new Promise((done) => setTimeout(done));
      await HSL_GL.device.queue.onSubmittedWorkDone();
    }
  };
  budget.count = async (ticks) => {
    budget.sums = {};
    budget.pictures = 0;
    await budget.run(ticks);
    return { pictures: budget.pictures, ...budget.sums };
  };
  budget.press = (type, code) => (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true, cancelable: true }));
  // The recording starts when it is loaded. Until then the clock hardly moves, so
  // that the traffic is at the same place in every run.
  budget.start = () => { step = 1000 / 60; };
  (function pump() { frame(() => { if (running) tick(); pump(); }); })();

  // What reaches the card.
  const wrap = (owner, name, note) => {
    const real = owner?.[name];
    if (real) owner[name] = function (...args) { note.apply(this, args); return real.apply(this, args); };
  };
  const { GPUQueue: Q, GPUCommandEncoder: E, GPURenderPassEncoder: R, GPUDevice: D } = globalThis;
  for (const name of ["draw", "drawIndexed"]) wrap(R?.prototype, name, () => add("calls"));
  for (const name of ["beginRenderPass", "beginComputePass"]) wrap(E?.prototype, name, () => add("passes"));
  const sent = (bytes) => { add("uploads"); add("KB", bytes / 1024); };
  wrap(Q?.prototype, "writeBuffer", (buffer, at, data, from, size) => sent(size === undefined ? data.byteLength : size * (data.BYTES_PER_ELEMENT ?? 1)));
  wrap(Q?.prototype, "writeTexture", (to, data) => sent(data.byteLength));
  const area = (size) => Array.isArray(size) ? size.reduce((all, one) => all * one, 1) : (size.width ?? 1) * (size.height ?? 1) * (size.depthOrArrayLayers ?? 1);
  wrap(Q?.prototype, "copyExternalImageToTexture", (from, to, size) => sent(4 * area(size)));
  const wide = [[/^(bc|astc)/, 1], [/^rgba32/, 16], [/^(rgba16|rg32)/, 8], [/^(r8|stencil8)/, 1], [/^(rg8|r16|depth16)/, 2], [/./, 4]];
  const hold = (name, size) => {
    const real = D?.prototype[name];
    if (real) D.prototype[name] = function (given) {
      const made = real.call(this, given), bytes = size(given), { destroy } = made;
      add("made");
      budget.held += bytes;
      let gone = false;
      made.destroy = function () { if (!gone) budget.held -= bytes; gone = true; return destroy.call(made); };
      return made;
    };
  };
  hold("createBuffer", ({ size }) => size);
  hold("createTexture", ({ size, format, sampleCount = 1, mipLevelCount = 1 }) => area(size) * wide.find(([name]) => name.test(format))[1] * sampleCount * (mipLevelCount > 1 ? 4 / 3 : 1));
}

async function visit(browser, url, { view, scenes, beside }) {
  const context = await browser.newContext({ viewport: { width: 402, height: 716 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  const page = await context.newPage(), faults = [];
  let open = 0, changed = Date.now();
  for (const [event, by] of [["request", 1], ["requestfinished", -1], ["requestfailed", -1]]) page.on(event, () => { open += by; changed = Date.now(); });
  page.on("pageerror", ({ message }) => faults.push(message));
  await page.addInitScript(prepare, { view });
  await page.goto(url);
  // Until everything stands: nothing on its way, and nothing new for two seconds.
  const state = () => page.evaluate(() => { const gl = globalThis.HSL_GL; return gl && globalThis.hslStart?.pose && gl.counts.draws > 50 ? [gl.waiting + gl.missing, gl.counts.pipelines, Math.round(budget.held), performance.getEntriesByType("mark").filter(({ name }) => /^hsl-beside/.test(name)).length] : null; });
  const began = Date.now();
  let stood;
  await page.waitForFunction(() => globalThis.hslStart?.pose && HSL_GL.counts.draws > 50, null, { timeout: 60000 });
  while (open > 0 || Date.now() - changed < 700) await page.waitForTimeout(100);
  await page.evaluate(() => budget.start());
  for (let last; ;) {
    await page.waitForTimeout(250);
    const now = await state();
    if (!now || now[0] || open > 0 || String(now) !== last) changed = Date.now();
    last = String(now);
    // From above the page goes on to build what it may need later, in five turns or more.
    if (Date.now() - changed > 2000 && (!beside || now[3] >= 5)) break;
    if (Date.now() - began > 140000) throw Error("The city did not come to rest: " + JSON.stringify({ now, open, faults }));
  }
  stood = (Date.now() - began) / 1000;
  const found = {};
  let at = 600000;
  // The clock must never go back, or the city waits for the time to return.
  for (const [name, key] of Object.entries(scenes)) found[name] = await page.evaluate(async ([key, at]) => {
    budget.now = at;
    // New clouds take 112 pictures after a jump of the clock.
    await budget.run(200);
    if (key) { budget.press("keydown", key); await budget.run(60); }
    // The sun map or a cloud that is renewed once would count or not by chance. So
    // the middle one of five stretches counts, for each number.
    const parts = [], sums = {};
    for (let i = 0; i < 5; i++) {
      const { pictures, ...sum } = await budget.count(48);
      parts.push({ pictures, ...Object.fromEntries(Object.entries(sum).map(([name, value]) => [name, value / Math.max(1, pictures)])) });
    }
    for (const name of new Set(parts.flatMap(Object.keys))) sums[name] = parts.map((part) => part[name] ?? 0).sort((a, b) => a - b)[2];
    if (key) { budget.press("keyup", key); await budget.run(60); }
    return sums;
  }, [key, at += 100000]);
  const whole = await page.evaluate(() => ({ pipelines: HSL_GL.counts.pipelines, MB: budget.held / 1048576, faults: [...HSL_GL.faults], drawn: [HSL_GL.canvas.width, HSL_GL.canvas.height], pose: hslStart.pose() }));
  await context.close();
  if (faults.length || whole.faults.length) throw Error("Faults in the page: " + [...faults, ...whole.faults].slice(0, 5).join("; "));
  return { found, whole, stood, seconds: (Date.now() - began) / 1000 };
}

const server = await preview({ configFile: false, base: "/hsl-3d/", build: { outDir: resolve(dir) }, preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ args: [alone, "--ignore-gpu-blocklist"] });
const counted = {};
try {
  const visits = await Promise.all(Object.entries(views).map(async ([name, one]) => [name, await visit(browser, server.resolvedUrls.local[0], one)]));
  for (const [name, { found, whole, stood, seconds }] of visits) {
    for (const [scene, sums] of Object.entries(found))
      counted[scene] = Object.fromEntries(["pictures", "draws", "triangles", "calls", "passes", "uploads", "KB", "made"].map((key) => [key, sums[key] ?? 0]));
    counted[name + ", whole visit"] = { pipelines: whole.pipelines, MB: whole.MB };
    console.log(`${name}: drawn ${whole.drawn.join(" x ")}, stood after ${stood.toFixed(0)} s, counted after ${seconds.toFixed(0)} s`);
  }
} finally {
  await browser.close();
  await server.close();
}

const short = (value) => value >= 1000 ? Math.round(value).toLocaleString("en") : String(+value.toFixed(value < 10 ? 2 : 0));
// 3 % more, but at least a small step for what is counted in ones.
const margin = (value) => +(value + Math.max(value * 0.03, 0.05)).toFixed(value < 100 ? 2 : 0);
const over = [];
for (const [scene, row] of Object.entries(counted)) {
  const limits = kept.limits[scene] ??= {}, aim = kept.aim[scene] ?? {};
  console.log(scene);
  for (const [name, value] of Object.entries(row)) {
    const limit = limits[name], above = limit === undefined || value > limit;
    console.log(`  ${name.padEnd(10)}${short(value).padStart(9)}  limit ${limit === undefined ? "none" : short(limit)}${aim[name] ? `, aim ${short(aim[name])}` : ""}${above ? "  TOO MUCH" : ""}`);
    if (say.raise || say.lower && (limit === undefined || margin(value) < limit)) limits[name] = margin(value);
    else if (above) over.push(`${scene}: ${name} ${short(value)}, limit ${limit === undefined ? "none" : short(limit)}`);
  }
}
if (say.json) console.log(JSON.stringify(counted));
if (say.lower || say.raise) writeFileSync(file, JSON.stringify(kept, null, 2) + "\n");
if (over.length) {
  console.error("A picture on a phone costs more than it may:\n  " + over.join("\n  "));
  process.exitCode = 1;
}
