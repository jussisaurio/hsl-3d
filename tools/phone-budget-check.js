// What one picture on a phone costs, counted on the released page and compared with
// the limits in tools/phone-budget.json. No times: the clock of the page only moves
// with its pictures and chance repeats itself, so a busy machine changes nothing.
//   node tools/phone-budget-check.js [built page, dist-pages]
//   --lower    writes limits that have become smaller: 6 % above the lowest of three visits,
//              because the traffic in the street is never quite the same
//   --raise    writes them all, also larger ones. Say in the commit what is worth it
//   --json     prints the counts as JSON as well
// In a scene:
//   draws              what the page asks for, in all passes
//   calls, triangles   the same as the card gets it, one call for each range. A lamp or
//                      star that is a point has two triangles
//   passes             of drawing and of computing
//   uploads, KB        writes to the card
//   made               new buffers and textures
//   pictures           of 240 ticks of a 60 Hz screen. At rest there should be few
// For the whole visit: pipelines asked for, and MB in buffers and textures at the end.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { preview } from "vite";
import { homeView } from "../domain/home-view.js";
import { chromium } from "./browser.js";
import { alone, requestsOf } from "./stage.js";

const flag = { type: "boolean" };
const { values: say, positionals: [dir = "dist-pages"] } = parseArgs({ allowPositionals: true, options: { lower: flag, raise: flag, json: flag } });
const file = join(import.meta.dirname, "phone-budget.json"), kept = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { aim: {}, limits: {} };
const views = {
  above: { view: homeView, scenes: { moving: true, "at rest": false } },
  street: { view: { x: 245, z: 420, distance: 22, elevation: 0.225, yaw: 1.53 }, scenes: { moving: true } },
};

// Runs in the page before the app.
function prepare({ view, light }) {
  globalThis.__HSL_REPLAY__ = true;
  localStorage.setItem("hsl3d-light", "day");
  // As good as a phone gets. Otherwise it would measure itself, with this clock.
  localStorage.setItem("hsl3d-pace", "1");
  localStorage.setItem("hsl3d-light", light);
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
    add("draws", counts.draws - before.draws);
    if (counts.passes > before.passes || (budget.sums.passes ?? 0) > passes) budget.pictures++;
  };
  // What houses hide from the eye, a worker finds out. Until it answers all is drawn, 90,000
  // triangles more in the street. Here the pictures come faster than on a phone, so on a
  // busy machine it was late for up to 58 of 240, and the same street cost a tenth more.
  const RealWorker = Worker;
  budget.asked = budget.answered = 0;
  window.Worker = class extends RealWorker {
    constructor(url, ...a) {
      super(url, ...a);
      this.hides = /behind-houses/.test(url);
      if (this.hides) this.addEventListener("message", () => { budget.answered++; });
    }
    postMessage(data, ...a) {
      if (this.hides && data.turn !== undefined) budget.asked++;
      super.postMessage(data, ...a);
    }
  };
  // As fast as the machine can. A task between two ticks lets the context hand in
  // what it has. The card and that worker always catch up.
  budget.run = async (ticks) => {
    running = false;
    for (let i = 1; i <= ticks; i++) {
      tick();
      await new Promise((done) => setTimeout(done));
      await HSL_GL.device.queue.onSubmittedWorkDone();
      for (let n = 0; budget.asked > budget.answered; n++) {
        if (n > 2000) throw Error("The worker for what houses hide does not answer");
        await new Promise((done) => setTimeout(done, 1));
      }
    }
  };
  // The mean of the pictures, without the tenth that cost most and the tenth that
  // cost least: a sun map or a cloud that is renewed once comes at another moment in
  // every run.
  budget.count = async (ticks) => {
    const rows = [];
    budget.sums = {};
    for (let i = 0; i < ticks; i++) {
      budget.pictures = 0;
      await budget.run(1);
      if (budget.pictures) { rows.push(budget.sums); budget.sums = {}; }
    }
    const from = Math.floor(rows.length / 10), found = { pictures: rows.length };
    for (const name of new Set(rows.flatMap(Object.keys))) {
      const middle = rows.map((row) => row[name] ?? 0).sort((a, b) => a - b).slice(from, rows.length - from);
      found[name] = middle.reduce((all, one) => all + one, 0) / middle.length;
    }
    return found;
  };
  budget.press = (type, code) => (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true, cancelable: true }));
  // The recording starts when it is loaded. Until then the clock hardly moves, so
  // that the traffic is at the same place in every run.
  budget.start = () => { step = 1000 / 60; running = true; };
  (function pump() { frame(() => { if (running) tick(); pump(); }); })();

  // What reaches the card.
  const wrap = (owner, name, note) => {
    const real = owner?.[name];
    if (real) owner[name] = function (...args) { note.apply(this, args); return real.apply(this, args); };
  };
  const { GPUQueue: Q, GPUCommandEncoder: E, GPURenderPassEncoder: R, GPUDevice: D } = globalThis;
  for (const name of ["draw", "drawIndexed"]) wrap(R?.prototype, name, (count, copies = 1) => {
    add("calls");
    // A point is a strip of four corners.
    add("triangles", copies * (count === 4 ? 2 : count / 3));
  });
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

async function visit(browser, url, { view, light, scenes }) {
  const context = await browser.newContext({ viewport: { width: 402, height: 716 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  const page = await context.newPage(), faults = [];
  const requests = requestsOf(page);
  page.on("pageerror", ({ message }) => faults.push(message));
  await page.addInitScript(prepare, { view, light });
  await page.goto(url);
  const began = Date.now();
  // Until everything stands: nothing on its way, and nothing new for two seconds.
  const rest = async () => {
    await page.evaluate(() => budget.start());
    let changed = Date.now();
    for (let last; Date.now() - Math.max(changed, requests.changed) < 2000;) {
      await page.waitForTimeout(200);
      const now = await page.evaluate(() => [HSL_GL.waiting + HSL_GL.missing, HSL_GL.counts.pipelines, Math.round(budget.held)]);
      if (now[0] || requests.open() || String(now) !== last) changed = Date.now();
      last = String(now);
      if (Date.now() - began > 140000) throw Error("The city did not come to rest: " + JSON.stringify({ waiting: now[0], pipelines: now[1], bytes: now[2], open: requests.open(), faults }));
    }
  };
  await page.waitForFunction(() => globalThis.hslStart?.pose && HSL_GL.counts.draws > 50, null, { timeout: 60000 });
  while (requests.open() || Date.now() - requests.changed < 700) await page.waitForTimeout(100);
  await rest();
  const stood = (Date.now() - began) / 1000, found = {};
  let at = 600000;
  for (const [name, moving] of Object.entries(scenes)) {
    // Blocks arrive on the way when the machine has them ready, so the way back
    // over the same ground is what counts.
    if (moving) {
      await page.evaluate(async () => { budget.press("keydown", "ArrowRight"); await budget.run(300); budget.press("keyup", "ArrowRight"); });
      await rest();
    }
    found[name] = await page.evaluate(async ([moving, at]) => {
      // The clock must never go back, or the city waits for the time to return.
      budget.now = at;
      // New clouds take 112 pictures after a jump of the clock.
      await budget.run(200);
      if (moving) { budget.press("keydown", "ArrowLeft"); await budget.run(60); }
      const sums = await budget.count(240);
      if (moving) { budget.press("keyup", "ArrowLeft"); await budget.run(60); }
      return sums;
    }, [moving, at += 200000]);
  }
  if (view.distance < 100 && !await page.evaluate(() => budget.answered)) throw Error("Nobody asked what houses hide, so this counts too much");
  const whole = await page.evaluate(() => ({ pipelines: HSL_GL.counts.pipelines, MB: budget.held / 1048576, faults: [...HSL_GL.faults], drawn: [HSL_GL.canvas.width, HSL_GL.canvas.height], pose: hslStart.pose() }));
  await context.close();
  if (faults.length || whole.faults.length) throw Error("Faults in the page: " + [...faults, ...whole.faults].slice(0, 5).join("; "));
  return { found, whole, stood, seconds: (Date.now() - began) / 1000 };
}

const server = await preview({ configFile: false, base: "/hsl-3d/", build: { outDir: resolve(dir) }, preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ args: [alone, "--ignore-gpu-blocklist"] });
const visits = {};
try {
  const site = server.resolvedUrls.local[0], places = Object.entries(views).flatMap(([name, one]) => ["day", "night"].map((light) => [`${name}, ${light}`, { ...one, light }]));
  const count = async (places) => {
    for (const [name, { found, whole, stood, seconds }] of await Promise.all(places.map(async ([name, one]) => [name, await visit(browser, site, one)]))) {
      const note = (scene, sums) => { const row = visits[scene] ??= {}; for (const [key, value] of Object.entries(sums)) (row[key] ??= []).push(value); };
      for (const [scene, sums] of Object.entries(found))
        note(`${name}, ${scene}`, Object.fromEntries(["pictures", "draws", "triangles", "calls", "passes", "uploads", "KB", "made"].map((key) => [key, sums[key] ?? 0])));
      note(name + ", whole visit", { pipelines: whole.pipelines, MB: whole.MB });
      console.log(`${name}: drawn ${whole.drawn.join(" x ")}, stood after ${stood.toFixed(0)} s, counted after ${seconds.toFixed(0)} s`);
    }
  };
  await count(places);
  // Some visits draw up to 8 % more in the street than others of the same build, one of them
  // held 28 MB more as well. Chance only ever adds, so the lowest of three counts: for new
  // limits everywhere, otherwise only where the first visit is over its limit.
  const again = say.lower || say.raise ? places : places.filter(([name]) => Object.entries(visits).some(([scene, row]) =>
    scene.startsWith(name + ", ") && Object.entries(row).some(([key, [value]]) => !(value <= kept.limits[scene]?.[key]))));
  if (again.length) for (let i = 0; i < 2; i++) await count(again);
} finally {
  await browser.close();
  await server.close();
}

const counted = Object.fromEntries(Object.entries(visits).map(([scene, row]) => [scene, Object.fromEntries(Object.entries(row).map(([key, list]) => [key, Math.min(...list)]))]));
const short = (value) => value >= 1000 ? Math.round(value).toLocaleString("en") : String(+value.toFixed(value < 10 ? 2 : 0));
// 6 % more, since visits differ, but at least a small step for what is counted in ones.
// Memory hangs a little on the order in which things arrive.
const margin = (value, name) => +(value + Math.max(value * (name === "MB" ? 0.08 : name === "KB" ? 0.12 : 0.06), 0.05)).toFixed(value < 100 ? 2 : 0);
// A limit far above what is drawn lets the next change add that much unseen: in December the
// street had 38 % of room.
const loose = (value, limit, name) => ["draws", "triangles", "calls"].includes(name) && value > 20 && limit > 1.12 * value;
const over = [], roomy = [];
for (const [scene, row] of Object.entries(counted)) {
  const limits = kept.limits[scene] ??= {}, aim = kept.aim[scene] ?? {};
  console.log(scene);
  for (const [name, value] of Object.entries(row)) {
    const limit = limits[name], above = limit === undefined || value > limit;
    console.log(`  ${name.padEnd(10)}${short(value).padStart(9)}  limit ${limit === undefined ? "none" : short(limit)}${aim[name] ? `, aim ${short(aim[name])}` : ""}${above ? "  TOO MUCH" : ""}`);
    if (!say.raise && !say.lower && loose(value, limit, name)) roomy.push(`${scene}: ${name} ${short(value)}, limit ${short(limit)}`);
    if (say.raise || say.lower && (limit === undefined || margin(value, name) < limit)) limits[name] = margin(value, name);
    else if (above) over.push(`${scene}: ${name} ${short(value)}, limit ${limit === undefined ? "none" : short(limit)}`);
  }
}
if (say.json) console.log(JSON.stringify(counted));
if (say.lower || say.raise) writeFileSync(file, JSON.stringify(kept, null, 2) + "\n");
if (roomy.length) console.log("Limits more than 12 % above what is drawn, --lower takes them down:\n  " + roomy.join("\n  "));
if (over.length) {
  console.error("A picture on a phone costs more than it may:\n  " + over.join("\n  "));
  process.exitCode = 1;
}
