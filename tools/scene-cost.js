// What each system costs in seven views: draw calls, triangles in every
// pass, memory, uploads, allocations and time on the CPU.
//   node tools/scene-cost.js [--root checkout] [--json out.json] [--compare old.json]
//                            [--view name,name] [--detail]
import { readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "./browser.js";
import { createServer } from "vite";
import { systemOf, systems } from "./scene-systems.js";

const option = (name) => { const i = process.argv.indexOf("--" + name); return i < 0 ? undefined : process.argv[i + 1]; };
const root = resolve(option("root") ?? "."), detail = process.argv.includes("--detail");
const noon = "sky=2026-06-21T14:00", night = "sky=2026-12-23T19:00";
export const views = {
  forecourt: { query: "?station=day&view=forecourt&" + noon },
  overview: { query: "?" + night, wait: 13000 },
  esplanadi: { query: "?district=day&" + noon, at: [460, 740, 300, 1.48, 0.42] },
  harbour: { query: "?district=day&" + noon, at: [925, 858, 340, 0.42, 0.235] },
  tram: { query: "?ride=tram&light=day&" + noon, wait: 12000 },
  snow: { query: "?station=day&view=forecourt&snow&sky=2026-01-15T12:30" },
  phone: { query: "?district=day&" + noon, at: [460, 740, 300, 1.48, 0.42], phone: true },
};
const chosen = option("view")?.split(",") ?? Object.keys(views);
const probe = {
  name: "scene-cost", enforce: "pre",
  resolveId: (id) => id === "/@scene-probe.js" ? resolve(import.meta.dirname, "scene-probe.js") : undefined,
  transform(source, id) {
    if (id.split("?")[0] !== join(root, "main.js")) return;
    return 'import "/@scene-probe.js";import { invalidateSun as costSun } from "./sunlight.js";\n' + source +
      "\n;Object.assign(globalThis.__cost,{app:{renderer,scene,camera,sun:costSun},go:(...a)=>{goToPlace(...a);dist=targetDist;}});";
  },
};
const server = await createServer({
  root, configFile: join(root, "vite.config.js"), logLevel: "error", cacheDir: join(tmpdir(), "scene-cost" + root.replaceAll("/", "-")),
  plugins: [probe], server: { port: 4177, host: "127.0.0.1", hmr: false, fs: { strict: false }, watch: null },
});
await server.listen();
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist"] });
const results = {}, queue = [...chosen];
const path = (url) => url.split("?")[0].replace(/^https?:\/\/[^/]+\//, "");
// Charge time in Three.js or the browser to the app function that called it.
function byFile(nodes, value) {
  const sums = {};
  const walk = (node, owner) => {
    const url = node.callFrame.url, file = url && !/deps\/|node_modules|scene-probe/.test(url) ? path(url) : owner;
    const amount = value(node);
    if (amount && file) sums[file] = (sums[file] ?? 0) + amount;
    for (const child of node.children) walk(child, file);
  };
  for (const node of nodes) walk(node);
  return sums;
}
async function look(name) {
  const { query, at, phone, wait = 9000 } = views[name];
  const context = await browser.newContext(phone
    ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
    : { viewport: { width: 1440, height: 810 } });
  const page = await context.newPage(), errors = [];
  // Only recorded traffic, so that runs compare.
  await page.route(/digitraffic\.fi|digitransit|hsl\.fi/, (r) => r.abort());
  await page.routeWebSocket(/^wss?:\/\/(?!127\.0\.0\.1)/, (ws) => ws.close());
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:4177/" + query);
  await page.waitForFunction(() => globalThis.__cost?.go);
  await page.waitForTimeout(1500);
  if (at) await page.evaluate((a) => __cost.go(...a), at);
  await page.waitForTimeout(wait);
  if (option("shots")) await page.screenshot({ path: `${option("shots")}-${name}.jpg`, type: "jpeg", quality: 88 });
  const cdp = await context.newCDPSession(page), frames = 60;
  await cdp.send("Profiler.enable");
  await cdp.send("Profiler.setSamplingInterval", { interval: 200 });
  await cdp.send("Profiler.start");
  const elapsed = await page.evaluate((n) => __cost.run(n), frames);
  const { profile } = await cdp.send("Profiler.stop");
  const ticks = new Map();
  profile.samples.forEach((id, i) => ticks.set(id, (ticks.get(id) ?? 0) + profile.timeDeltas[i]));
  const nodes = new Map(profile.nodes.map((n) => [n.id, { ...n, children: [] }]));
  for (const n of profile.nodes) for (const child of n.children ?? []) nodes.get(n.id).children.push(nodes.get(child));
  const script = byFile([nodes.get(profile.nodes[0].id)], (n) => /^\((idle|program|root)\)$/.test(n.callFrame.functionName) ? 0 : (ticks.get(n.id) ?? 0) / 1000 / frames);
  await cdp.send("HeapProfiler.startSampling", { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true });
  await page.evaluate((n) => __cost.run(n), frames);
  const heap = await cdp.send("HeapProfiler.stopSampling");
  const allocated = byFile([heap.profile.head], (n) => n.selfSize / 1024 / frames);
  const hot = [];
  const walk = (n, owner) => { const own = n.callFrame.url && !/deps\/|node_modules|scene-probe/.test(n.callFrame.url) ? path(n.callFrame.url) + ":" + (n.callFrame.lineNumber + 1) + " " + n.callFrame.functionName : owner;
    if (n.selfSize) hot.push([own + (own?.endsWith(n.callFrame.functionName) ? "" : " > " + n.callFrame.functionName), n.selfSize / 1024 / frames]); n.children.forEach((c) => walk(c, own)); };
  walk(heap.profile.head);
  const scene = await page.evaluate(() => __cost.measure(__cost.app));
  const load = await page.evaluate(() => performance.getEntriesByType("resource").reduce((n, r) => n + r.encodedBodySize, 0));
  await context.close();
  results[name] = { ...scene, script, allocated, hot: hot.sort((a, b) => b[1] - a[1]).slice(0, 40), frame: elapsed / frames, load, errors };
}
const started = Date.now();
await Promise.all([0, 1].map(async () => { while (queue.length) { const name = queue.shift(); await look(name).catch((e) => { results[name] = { failed: e.message }; }); } }));
await browser.close();
await server.close();

const columns = ["calls", "tris", "unseen", "sun", "mirror", "tex", "buf", "draw", "script", "alloc", "sent", "same"];
export function table(view) {
  const sums = Object.fromEntries([...systems, "shared", "other"].map((s) => [s, Object.fromEntries(columns.map((c) => [c, 0]))]));
  const of = (o) => systemOf(o.files, o.name), add = (s, c, n) => { sums[s][c] += n || 0; };
  for (const o of view.objects) {
    const s = of(o);
    add(s, "calls", o.calls + o.postCalls); add(s, "tris", (o.main + o.post) / 1e3); add(s, "unseen", o.unseen / 1e3);
    add(s, "sun", o.shadow / 1e3); add(s, "mirror", o.mirror / 1e3); add(s, "draw", o.ms);
  }
  const held = { texture: 0, buffer: 0 };
  for (const m of view.memory) {
    const names = new Set(m.owners.map((i) => of(view.objects[i])));
    // Grass and props borrow the maps of the ground they stand on.
    add(names.has("ground") && names.size < 4 ? "ground" : names.size > 2 ? "shared" : [...names][0], m.kind === "texture" ? "tex" : "buf", m.size / 2 ** 20);
    held[m.kind] += m.size;
  }
  add("other", "tex", Math.max(0, view.total.texture - held.texture) / 2 ** 20);
  add("post", "tex", view.total.target / 2 ** 20);
  add("other", "buf", Math.max(0, view.total.buffer - held.buffer) / 2 ** 20);
  for (const [file, ms] of Object.entries(view.script)) add(systemOf([file]), "script", ms);
  for (const [file, kb] of Object.entries(view.allocated)) add(systemOf([file]), "alloc", kb);
  for (const u of view.uploads) { const s = u.owners.length ? of(view.objects[u.owners[0]]) : "other"; add(s, "sent", u.bytes / 1024); add(s, "same", u.same / 1024); }
  return sums;
}
const total = (sums) => Object.fromEntries(columns.map((c) => [c, Object.values(sums).reduce((n, r) => n + r[c], 0)]));
const show = (n) => !n ? "" : n < 0.05 ? "·" : n < 10 ? n.toFixed(1) : String(Math.round(n));
const line = (cells) => cells.map((c, i) => i ? String(c).padStart(8) : String(c).padEnd(12)).join("");
const old = option("compare") && JSON.parse(await readFile(option("compare")));
console.log("Triangles in thousands (sun: one redraw), memory in MB, draw and script in ms a frame, alloc/sent/same in KB a frame.");
console.log("unseen: triangles of draws that changed no pixel. same: uploads that repeated the last contents.");
for (const name of chosen) {
  const view = results[name];
  if (view.failed) { console.log("\n" + name, "FAILED", view.failed); process.exitCode = 1; continue; }
  if (!view.occlusion) console.log("Occlusion queries unavailable. The unseen column is unmeasured.");
  if (view.errors.length) process.exitCode = 1;
  const sums = table(view);
  console.log("\n" + line([name, ...columns]));
  for (const [system, r] of Object.entries(sums)) if (columns.some((c) => r[c] >= 0.05)) console.log(line([system, ...columns.map((c) => show(r[c]))]));
  console.log(line(["TOTAL", ...columns.map((c) => show(total(sums)[c]))]));
  if (old?.[name] && !old[name].failed) console.log(line(["before", ...columns.map((c) => show(total(table(old[name]))[c]))]));
  console.log(`programs ${view.programs.count}, not drawn here ${view.programs.idle.length}; frame ${view.frame.toFixed(1)} ms`, ...view.errors);
  if (!detail) continue;
  const top = (list, value, text) => list.filter(value).sort((a, b) => value(b) - value(a)).slice(0, 24).forEach((o) => console.log("   ", text(o)));
  const label = (o) => (o.files.slice(0, 2).join(" < ") || "?") + (o.name ? " “" + o.name + "”" : "");
  console.log("  most triangles"); top(view.objects, (o) => o.main + o.shadow, (o) => `${Math.round(o.main / 1e3)}k main ${Math.round(o.unseen / 1e3)}k unseen ${Math.round(o.shadow / 1e3)}k sun ${o.calls} calls ${label(o)}`);
  console.log("  unseen draws"); top(view.objects, (o) => o.unseen, (o) => `${Math.round(o.unseen / 1e3)}k ${label(o)}`);
  console.log("  mirrors"); top(view.objects, (o) => o.mirror, (o) => `${Math.round(o.mirror / 1e3)}k ${o.mirrorCalls} calls ${label(o)}`);
  console.log("  memory"); top(view.memory, (m) => m.size, (m) => `${(m.size / 2 ** 20).toFixed(1)} MB ${m.kind} ${[...new Set(m.owners.map((i) => label(view.objects[i])))].slice(0, 3).join(" | ")}`);
  console.log("  uploads"); top(view.uploads, (u) => u.bytes, (u) => `${(u.bytes / 1024).toFixed(1)} KB, ${(u.same / 1024).toFixed(1)} unchanged, ${u.times.toFixed(1)}x ${u.label} ${u.owners.length ? label(view.objects[u.owners[0]]) : "?"}`);
  console.log("  script"); top(Object.entries(view.script), (e) => e[1], ([f, n]) => `${n.toFixed(2)} ms ${f}`);
  console.log("  allocations"); view.hot.slice(0, 24).forEach(([f, n]) => console.log("   ", n.toFixed(1), "KB", f));
  const odd = view.objects.filter((o) => systemOf(o.files, o.name) === "other");
  console.log("  no system", [...new Set(odd.map(label))].slice(0, 20).join(", "));
}
if (option("json")) await writeFile(option("json"), JSON.stringify(results));
console.log(`\n${((Date.now() - started) / 1000).toFixed(0)} s`);
