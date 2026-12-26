// What the page itself works on, by function, in every thread: for a hunt after waste.
//   node tools/page-cost.js <folder> [--phone] [--scenes first,rest,pan,zoom,walk,ride] [--sky day] [--slow 4]
// The visit runs on the real clock, from a build with readable names. Three visits,
// each with its own look at the same scenes, because one would falsify the others:
//   time     samples all threads every 0.1 ms (a Chrome trace)
//   garbage  samples what is allocated on the page's thread
//   counts   what is sent to the card, by the function that sends it, and timers,
//            and which textures and buffers it holds at the end of each scene
// It writes one JSON file for each and prints the largest rows. The first scene is the
// first minute. Times only count on a quiet machine, counts and bytes always.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { build } from "vite";
import config from "../vite.config.js";
import { chromium } from "./browser.js";
import { alone, serve, skies, versionOf } from "./stage.js";

const text = { type: "string" };
const { values: say, positionals: [out] } = parseArgs({ allowPositionals: true, options: {
  phone: { type: "boolean" }, build: { type: "boolean" }, sky: { ...text, default: "day" }, looks: { ...text, default: "time,garbage,counts" },
  scenes: { ...text, default: "first,rest,pan,zoom,walk,ride" }, keep: { ...text, default: join(tmpdir(), "page-cost") }, top: { ...text, default: "25" }, minute: { ...text, default: "60" }, query: { ...text, default: "" }, slow: { ...text, default: "1" },
} });
const root = resolve(import.meta.dirname, ".."), version = versionOf(root), built = join(say.keep, version.label);
if (!existsSync(built)) {
  mkdirSync(say.keep, { recursive: true });
  const work = mkdtempSync(join(say.keep, "work-"));
  const plugins = config.plugins.filter(({ name }) => !["packed-city", "local-journey-planner"].includes(name));
  await build({ ...config, root, configFile: false, logLevel: "error", plugins, build: { ...config.build, minify: false, outDir: join(work, "out"), emptyOutDir: true, copyPublicDir: false } });
  renameSync(join(work, "out"), built);
  rmSync(work, { recursive: true, force: true });
}
if (say.build) process.exit();
mkdirSync(out, { recursive: true });

const size = say.phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const wait = (page, ms) => page.waitForTimeout(ms);
async function wheel(page, way, count) {
  await page.mouse.move(size.width * .5, size.height * .55);
  await page.keyboard.down("Control");
  for (let i = 0; i < count; i++) { await page.mouse.wheel(0, way * 20); await wait(page, 16); }
  await page.keyboard.up("Control");
}
async function drag(page, rounds) {
  for (let k = 0; k < rounds; k++) {
    const x = size.width * (k % 2 ? .3 : .7), y = size.height * .6;
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let i = 0; i <= 40; i++) { await page.mouse.move(x + (k % 2 ? 1 : -1) * size.width * .4 * i / 40, y - 4 * i); await wait(page, 14); }
    await page.mouse.up();
    await wait(page, 300);
  }
}
const scenes = {
  first: (page) => wait(page, 1000 * say.minute),
  rest: (page) => wait(page, 6000),
  pan: (page) => drag(page, 8),
  async zoom(page) { await wheel(page, -1, 60); await wait(page, 1500); await wheel(page, 1, 90); await wait(page, 1500); await wheel(page, -1, 30); await wait(page, 1500); },
  async walk(page) {
    await page.evaluate(() => document.querySelector("#mode-walk").click());
    await wait(page, 2500);
    await page.keyboard.down("w");
    await wait(page, 7000);
    await page.keyboard.up("w");
    await page.keyboard.press("Escape");
  },
  // Down to the street and out to the flat map. Twice in a row shows what stays behind.
  async street(page) { await wheel(page, -1, 160); await wait(page, 9000); },
  async flat(page) { await wheel(page, 1, 330); await wait(page, 7000); },
  async back(page) { await wheel(page, -1, 200); await wait(page, 9000); },
  async ride(page) { await page.keyboard.press("r"); await wait(page, 9000); },
};

// Runs in the page. Nothing here but a count of pictures, unless counts are asked for.
function prepare({ sky, counts }) {
  globalThis.__HSL_REPLAY__ = true;
  localStorage.setItem("hsl3d-title", "1");
  localStorage.setItem("hsl3d-light", sky);
  const cost = window.cost = { pictures: 0, rows: new Map() };
  requestAnimationFrame(function beat() { cost.pictures++; requestAnimationFrame(beat); });
  if (!counts) return;
  Error.stackTraceLimit = 60;
  // The first callers outside the context, Three.js and this script.
  const who = () => {
    const names = [];
    for (const line of new Error().stack.split("\n").slice(1)) {
      const [, name = "?", file] = line.match(/^\s+at (?:async )?(?:new )?(?:([^\s(]+) .*?\(|.*?)[^\s()]*\/assets\/([\w.-]+?)-[\w-]{8}\.js/) ?? [];
      if (file && !/^(three|start)$/.test(file) && names.push(name.replace(/^Object\./, "")) === 4) break;
    }
    return names.join(" < ") || "the context";
  };
  // Which shader is at work, by the last functions of its own.
  const shader = () => { const text = globalThis.HSL_GL?.getParameter(0x8b8d)?.fragment ?? "", name = text.match(/#define SHADER_NAME (\S+)/)?.[1]; return name && name !== "ShaderMaterial" ? name : text.slice(text.lastIndexOf("void main")).replace(/\s+/g, " ").slice(11, 70); };
  const note = (kind, bytes, by = who()) => {
    const key = kind + " | " + by, row = cost.rows.get(key) ?? [0, 0];
    cost.rows.set(key, [row[0] + 1, row[1] + bytes]);
  };
  const wrap = (proto, name, count) => {
    const original = proto?.[name];
    if (original) proto[name] = function (...args) { count.call(this, args); return original.apply(this, args); };
  };
  const texel = { r8unorm: 1, rg8unorm: 2, rgba8unorm: 4, r16float: 2, rg16float: 4, rgba16float: 8, rg11b10ufloat: 4, depth24plus: 4, depth32float: 4, depth16unorm: 2, r32float: 4, rgba32float: 16, r8uint: 1, r16uint: 2, "bc7-rgba-unorm": 1, "astc-4x4-unorm": 1 };
  // What the card holds: each texture and buffer from its creation to destroy().
  // Kept by number, so that this list does not keep them alive itself: what the collector
  // finds without destroy() stayed on the card for as long as it took.
  const held = cost.held = new Map(), left = new FinalizationRegistry((id) => { const about = held.get(id); if (!about) return; held.delete(id); cost.now -= about[1]; note("never destroyed, collected: " + about[0], about[1], ""); });
  let made = 0;
  cost.now = cost.peak = 0;
  const hold = (proto, name, about) => {
    const original = proto?.[name];
    if (original) proto[name] = function (given) {
      const thing = original.call(this, given), { destroy } = thing, id = made++;
      const row = about(given);
      held.set(id, row);
      cost.peak = Math.max(cost.peak, cost.now += row[1]);
      left.register(thing, id);
      thing.destroy = function () { if (held.delete(id)) cost.now -= row[1]; return destroy.call(this); };
      return thing;
    };
  };
  const area = ({ width = 1, height = 1, depthOrArrayLayers = 1, ...list }) => list[0] ? list[0] * (list[1] ?? 1) * (list[2] ?? 1) : width * height * depthOrArrayLayers;
  const Q = window.GPUQueue?.prototype, D = window.GPUDevice?.prototype, E = window.GPUCommandEncoder?.prototype, R = window.GPURenderPassEncoder?.prototype;
  // A buffer that is filled for the first time, or one that is written again and again.
  const filled = new WeakSet(), seenRanges = new Map(), indexOf = new WeakMap();
  wrap(Q, "writeBuffer", ([buffer, , data, , length]) => {
    note(filled.has(buffer) ? `write again, buffer of ${buffer.size}` : "write buffer", length === undefined ? data.byteLength : length * (data.BYTES_PER_ELEMENT ?? 1));
    if (seenRanges.delete(buffer)) note("index buffer written after it was drawn", buffer.size);
    filled.add(buffer);
  });
  wrap(Q, "writeTexture", ([, data]) => note("write texture", data.byteLength));
  wrap(Q, "copyExternalImageToTexture", ([, , size]) => note("copy image", area(size) * 4));
  wrap(Q, "submit", ([list]) => note("submit", 0));
  wrap(D, "createBuffer", ([{ size }]) => note("create buffer", size));
  wrap(D, "createTexture", ([{ size, format, sampleCount = 1 }]) => note("create texture", area(size) * (texel[format] ?? 4) * sampleCount));
  wrap(D, "createBindGroup", () => { if (/refresh/.test(new Error().stack)) note("vertices joined anew", 0, shader() + " | " + who()); else note("bind group", 0); });
  hold(D, "createTexture", ({ size, format, sampleCount = 1, mipLevelCount = 1 }) => {
    const { width = size[0], height = size[1] ?? 1, depthOrArrayLayers: layers = size[2] ?? 1 } = size, levels = mipLevelCount > 1 ? 4 / 3 : 1;
    return [`${width}x${height}${layers > 1 ? "x" + layers : ""} ${format}${sampleCount > 1 ? " x" + sampleCount : ""}${levels > 1 ? " with levels" : ""} | ${who()}`, width * height * layers * levels * sampleCount * (texel[format] ?? 4)];
  });
  hold(D, "createBuffer", ({ size }) => ["buffer | " + who(), size]);
  const views = new WeakMap(), make = window.GPUTexture?.prototype.createView;
  if (make) GPUTexture.prototype.createView = function (...args) { const view = make.apply(this, args); views.set(view, this); return view; };
  wrap(E, "beginRenderPass", ([{ colorAttachments: [first], depthStencilAttachment: depth }]) => {
    const picture = views.get(first?.view ?? depth?.view), at = picture ?? {};
    note(`pass ${at.width}x${at.height} ${at.format ?? ""} x${at.sampleCount} ${first?.loadOp ?? ""} ${depth ? "depth " + depth.depthStoreOp : ""}`, 0, "");
  });
  // A pipeline serves one kind of target. Those that no picture draws with were built for nothing.
  const recipes = new WeakMap(), async = D?.createRenderPipelineAsync;
  if (async) D.createRenderPipelineAsync = async function (recipe) {
    const { fragment, multisample, depthStencil } = recipe, kind = `${fragment?.targets.map((t) => t?.format)} x${multisample?.count ?? 1} depth ${depthStencil?.format ?? "none"}`;
    note("pipeline for " + kind, 0);
    const made = await async.call(this, recipe);
    recipes.set(made, kind);
    return made;
  };
  wrap(R, "setPipeline", ([made]) => { const kind = recipes.get(made); if (kind) { recipes.delete(made); note("pipeline drawn with, for " + kind, 0, ""); } });
  // Safari reads every range of an index buffer that it has not drawn before, to check it.
  wrap(R, "setIndexBuffer", function ([buffer]) { indexOf.set(this, buffer); });
  wrap(R, "drawIndexed", function ([n, , first = 0]) {
    const buffer = indexOf.get(this), ranges = seenRanges.get(buffer) ?? new Set(), range = first * 2 ** 26 + n;
    seenRanges.set(buffer, ranges);
    note(`index range ${ranges.has(range) ? "drawn before" : ranges.size ? "that is new" : "of a new buffer"}`, 4 * n, "");
    ranges.add(range);
  });
  for (const name of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) wrap(R, name, ([n, copies = 1]) => note(name, n * copies / 3, ""));
  const { setInterval: every, setTimeout: once } = window;
  window.setInterval = (run, ms, ...more) => { const by = who(); return every((...args) => { note(`interval ${ms}`, 0, by); return typeof run === "function" && run(...args); }, ms, ...more); };
  window.setTimeout = (run, ms = 0, ...more) => { const by = who(); return once((...args) => { note(`timeout ${ms < 50 ? "short" : "long"}`, 0, by); return typeof run === "function" && run(...args); }, ms, ...more); };
  const { postMessage } = Worker.prototype;
  Worker.prototype.postMessage = function (data, ...more) { note("to a worker", 0); return postMessage.call(this, data, ...more); };
}

const fileOf = (url = "") => url ? url.split("/").pop().split("?")[0].replace(/-[\w-]{8}(?=\.js$)/, "") : "the browser";
// Time by function in one thread: its own, and with all it calls (once in a stack).
function readProfile(row, from, to, pictures) {
  const nodes = new Map(), own = new Map(), whole = new Map();
  let time = row.start, busy = 0;
  const name = (id) => { const { functionName, url, lineNumber } = nodes.get(id).callFrame; return (functionName || "(no name)") + (url ? ` ${fileOf(url)}:${lineNumber + 1}` : ""); };
  for (const { cpuProfile, timeDeltas = [] } of row.list) {
    for (const node of cpuProfile?.nodes ?? []) nodes.set(node.id, node);
    for (const [i, id] of (cpuProfile?.samples ?? []).entries()) {
      time += timeDeltas[i];
      const ms = Math.min(5, (timeDeltas[i + 1] ?? timeDeltas[i]) / 1000);
      if (time < from || time > to || !nodes.has(id) || /^\((idle|root|program)\)$/.test(nodes.get(id).callFrame.functionName)) continue;
      busy += ms;
      own.set(name(id), (own.get(name(id)) ?? 0) + ms);
      const met = new Set();
      for (let node = nodes.get(id); node; node = nodes.get(node.parent)) met.add(name(node.id));
      for (const key of met) whole.set(key, (whole.get(key) ?? 0) + ms);
    }
  }
  const sorted = (map) => [...map].sort((a, b) => b[1] - a[1]).slice(0, 400).map(([key, ms]) => [key, +ms.toFixed(1), +(ms / pictures).toFixed(4)]);
  return { busy, own: sorted(own), whole: sorted(whole) };
}

// What the page holds in MB after a collection: objects, and the arrays beside them.
// Its workers only show in the size of the process.
async function memoryOf(browser, client) {
  const mb = (n = 0) => +(n / 1e6).toFixed(1), told = ({ usedSize, backingStorageSize }) => [mb(usedSize), mb(backingStorageSize)];
  await client.send("HeapProfiler.collectGarbage");
  await wait({ waitForTimeout: (ms) => new Promise((done) => setTimeout(done, ms)) }, 300);
  const memory = { page: told(await client.send("Runtime.getHeapUsage")) }, all = await browser.newBrowserCDPSession();
  const { processInfo } = await all.send("SystemInfo.getProcessInfo");
  for (const { type, id } of processInfo) if (/renderer|GPU/i.test(type)) memory[type + " " + id] = mb(1024 * execFileSync("ps", ["-o", "rss=", "-p", String(id)]).toString());
  await all.detach();
  return memory;
}

const server = await serve(version, built);
const report = {};
try {
  for (const look of say.looks.split(",")) {
    const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
    try {
      const context = await browser.newContext({ viewport: size, deviceScaleFactor: say.phone ? 3 : 2, isMobile: !!say.phone, hasTouch: !!say.phone });
      const page = await context.newPage(), client = await context.newCDPSession(page), faults = new Set();
      page.on("pageerror", ({ message }) => faults.add(message));
      if (+say.slow > 1) await client.send("Emulation.setCPUThrottlingRate", { rate: +say.slow });
      await page.addInitScript(prepare, { sky: say.sky === "night" ? "night" : "day", counts: look === "counts" });
      if (look === "garbage") await client.send("HeapProfiler.enable");
      const names = say.scenes.split(","), shown = report[look] = {};
      let opened = false;
      for (const scene of names) {
        if (look === "time") await browser.startTracing(page, { categories: ["disabled-by-default-v8.cpu_profiler", "disabled-by-default-v8.cpu_profiler.hires", "devtools.timeline", "disabled-by-default-devtools.timeline", "v8", "blink.user_timing", "__metadata"] });
        if (look === "garbage") await client.send("HeapProfiler.startSampling", { samplingInterval: 16384, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true });
        if (!opened) { opened = true; await page.goto(server.url + (say.query ? "?" + say.query : say.sky === "day" ? "" : "?sky=" + skies[say.sky])); }
        const start = await page.evaluate(() => { performance.mark("cost-from"); const { cost } = window; cost.rows.clear(); cost.peak = cost.now; const at = cost.pictures; return [performance.now(), at]; });
        await scenes[scene.replace(/\d$/, "")](page);
        const memory = look === "counts" && await memoryOf(browser, client);
        const end = await page.evaluate(() => {
          performance.mark("cost-to");
          const { pictures, rows, held = [] } = window.cost, sums = new Map();
          for (const [name, bytes] of held.values()) { const [n, all] = sums.get(name) ?? [0, 0]; sums.set(name, [n + 1, all + bytes]); }
          return [performance.now(), pictures, [...rows], [...sums], window.cost.peak];
        });
        const seconds = (end[0] - start[0]) / 1000, pictures = Math.max(1, end[1] - start[1]);
        const row = shown[scene] = { seconds, pictures };
        if (look === "time") {
          const { traceEvents: events } = JSON.parse(String(await browser.stopTracing()));
          const mark = (name) => events.findLast((e) => e.name === name), from = scene === "first" ? -Infinity : mark("cost-from").ts, to = mark("cost-to").ts, { pid, tid } = mark("cost-to");
          const threads = new Map(events.filter((e) => e.name === "thread_name").map((e) => [e.pid + "/" + e.tid, e.args.name])), profiles = new Map();
          for (const e of events) if (e.pid === pid && (e.name === "Profile" || e.name === "ProfileChunk")) {
            if (!profiles.has(e.id)) profiles.set(e.id, { list: [] });
            if (e.name === "Profile") Object.assign(profiles.get(e.id), { tid: e.tid, start: e.args.data.startTime }); else profiles.get(e.id).list.push(e.args.data);
          }
          row.threads = [...profiles.values()].filter((p) => p.start).map((p) => ({ thread: p.tid === tid ? "page" : threads.get(pid + "/" + p.tid) ?? "worker", ...readProfile(p, from, to, pictures) }));
          const total = {};
          for (const e of events) if (e.pid === pid && e.tid === tid && e.ph === "X" && e.ts >= from && e.ts <= to && /^(MinorGC|MajorGC|V8\.GC.*|Layout|UpdateLayoutTree|Paint|PrePaint|Layerize|Commit|FireAnimationFrame|TimerFire|FunctionCall|EventDispatch|RunMicrotasks|HitTest|IntersectionObserverController::computeIntersections)$/.test(e.name)) total[e.name] = (total[e.name] ?? 0) + e.dur / 1000;
          row.events = Object.fromEntries(Object.entries(total).map(([key, ms]) => [key, +ms.toFixed(1)]));
        }
        if (look === "garbage") {
          const { profile } = await client.send("HeapProfiler.stopSampling"), own = new Map();
          let all = 0;
          (function visit(node) {
            const { functionName, url, lineNumber } = node.callFrame, key = `${functionName || "(no name)"} ${fileOf(url)}:${lineNumber + 1}`;
            all += node.selfSize;
            own.set(key, (own.get(key) ?? 0) + node.selfSize);
            node.children.forEach(visit);
          })(profile.head);
          row.bytes = all;
          row.own = [...own].sort((a, b) => b[1] - a[1]).slice(0, 200).map(([key, bytes]) => [key, bytes, Math.round(bytes / pictures)]);
        }
        if (memory) row.memory = memory;
        if (look === "counts") row.peak = end[4];
        if (look === "counts") [row.rows, row.held] = end.slice(2, 4).map((list) => list.sort(([, a], [, b]) => b[1] - a[1] || b[0] - a[0]));
        writeFileSync(join(out, look + ".json"), JSON.stringify(shown, null, 1));
      }
      report.faults = [...faults];
      await context.close();
    } finally { await browser.close(); }
  }
} finally { server.close(); }

const top = +say.top;
for (const [scene, { seconds, pictures, threads, events }] of Object.entries(report.time ?? {})) {
  console.log(`\n== ${scene}: ${seconds.toFixed(1)} s, ${pictures} pictures. ${JSON.stringify(events)}`);
  for (const { thread, busy, own, whole } of threads.sort((a, b) => b.busy - a.busy).slice(0, 7)) {
    console.log(`-- ${thread}: busy ${busy.toFixed(0)} ms, ${(busy / pictures).toFixed(2)} a picture`);
    const list = thread === "page" ? top : 6;
    for (let i = 0; i < list; i++) console.log("  " + (own[i] ? `${String(own[i][1]).padStart(8)} ${own[i][0]}`.slice(0, 66).padEnd(68) : "".padEnd(68)) + (whole[i] ? `${String(whole[i][1]).padStart(8)} ${whole[i][0]}`.slice(0, 80) : ""));
  }
}
for (const [scene, { bytes, pictures, own }] of Object.entries(report.garbage ?? {})) {
  console.log(`\n== garbage, ${scene}: ${(bytes / 1e6).toFixed(1)} MB, ${(bytes / pictures / 1024).toFixed(1)} KB a picture`);
  for (const [key, , each] of own.slice(0, top)) console.log("  " + String(each).padStart(8), key);
}
for (const [scene, { pictures, rows, held, memory, peak }] of Object.entries(report.counts ?? {})) {
  console.log(`\n== held by the card after ${scene}: ${(held.reduce((sum, [, [, bytes]]) => sum + bytes, 0) / 1e6).toFixed(0)} MB, at most ${(peak / 1e6).toFixed(0)}`);
  for (const [key, [n, bytes]] of held.slice(0, top)) console.log(`${(bytes / 1e6).toFixed(1).padStart(8)} MB ${String(n).padStart(5)}  ${key}`);
  console.log("  page [objects, arrays], MB:", JSON.stringify(memory));
  console.log(`\n== counts, ${scene}: ${pictures} pictures`);
  for (const [key, [count, bytes]] of rows.slice(0, top * 2)) console.log("  " + String(count).padStart(7), (count / pictures).toFixed(2).padStart(8), (bytes / 1048576).toFixed(2).padStart(9) + " M ", key.slice(0, 150));
  const rare = rows.slice(top * 2).filter(([key]) => /interval|timeout|pass|worker|submit/.test(key));
  for (const [key, [count]] of rare.sort((a, b) => b[1][0] - a[1][0]).slice(0, top)) console.log("  " + String(count).padStart(7), (count / pictures).toFixed(2).padStart(8), "".padStart(11), key.slice(0, 150));
}
if (report.faults?.length) console.log("faults:", report.faults.slice(0, 5).join(" | ").slice(0, 600));
