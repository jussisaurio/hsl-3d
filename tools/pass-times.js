// What does each pass of the picture cost the graphics card?
//   node tools/pass-times.js [version] [--views street-day,phone-street-night] [--frames 90] [--still] [--size 402x714] [--grade .88] [--write result.json]
// Every pass gets the timer of WebGPU itself, in the picture as it is drawn. The camera
// turns slowly, so that nothing kept is shown again, --still leaves it alone.
// Passes overlap on Apple cards. A pass is therefore counted from the end of the one
// before it, and the sum is the time the card was busy.
// Any other place: --view=x,z,distance,elevation,yaw (several times), with --sky night and --phone.
// Views come from tools/switch-views.js, opening and opening-night are where a visit
// begins. --grade is the sharpness, a phone draws with .75 to 1.2. Measure on a quiet machine.
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { passName } from "../gpu/pass-name.js";
import { alone, buildVersion, median, openPage, pin, serve, settle, skies, versionOf } from "./stage.js";
import { switchViews } from "./switch-views.js";

const { values: say, positionals: [name = "."] } = parseArgs({ allowPositionals: true, options: {
  views: { type: "string", default: "street-day,street-night,phone-street-day,phone-street-night" }, frames: { type: "string", default: "90" },
  still: { type: "boolean" }, size: { type: "string" }, grade: { type: "string" }, write: { type: "string" }, builds: { type: "string", default: join(tmpdir(), "hsl-builds") }, "build-only": { type: "boolean" },
  view: { type: "string", multiple: true }, sky: { type: "string", default: "day" }, phone: { type: "boolean" } } });

// Runs in the page before the app.
function listen() {
  const seen = new WeakMap(), passes = globalThis.passTimes = { on: false, list: [] };
  const wrap = (P, name, make) => { P[name] = make(P[name]); };
  wrap(GPUAdapter.prototype, "requestDevice", (old) => async function (...a) {
    const device = await old.apply(this, a);
    if (!device.features.has("timestamp-query")) throw Error("This browser has no timer for passes");
    passes.device = device;
    return device;
  });
  wrap(GPUTexture.prototype, "createView", (old) => function (how) { const view = old.call(this, how); seen.set(view, [this, how?.baseMipLevel ?? 0]); return view; });
  const plan = (part) => { const [t, level] = seen.get(part.view); return { w: Math.max(1, t.width >> level), h: Math.max(1, t.height >> level), format: t.format, samples: t.sampleCount, level }; };
  const words = (part, load, store) => {
    const [t, level] = seen.get(part.view);
    return `${Math.max(1, t.width >> level)}x${Math.max(1, t.height >> level)} ${t.format}${t.sampleCount > 1 ? " x" + t.sampleCount : ""}${level ? " level " + level : ""} ${load}-${store}${part.resolveTarget ? "-resolve" : ""}`;
  };
  wrap(GPUCommandEncoder.prototype, "beginRenderPass", (old) => function (how) {
    if (!passes.on || passes.list.length >= 200) return old.call(this, how);
    const n = passes.list.length, d = how.depthStencilAttachment, one = { draws: 0, triangles: 0, plan: { colours: [...how.colorAttachments].map((c) => c && plan(c)), depth: d && plan(d) }, target: [...how.colorAttachments].filter(Boolean).map((c) => words(c, c.loadOp, c.storeOp)).concat(d ? words(d, d.depthLoadOp, d.depthStoreOp) : []).join(" + ") };
    passes.list.push(one);
    passes.set ??= passes.device.createQuerySet({ type: "timestamp", count: 400 });
    const pass = old.call(this, { ...how, timestampWrites: { querySet: passes.set, beginningOfPassWriteIndex: 2 * n, endOfPassWriteIndex: 2 * n + 1 } });
    for (const name of ["draw", "drawIndexed"]) { const old = pass[name]; pass[name] = function (...a) { one.draws++; one.triangles += name === "draw" && a[0] === 4 ? 2 * (a[1] ?? 1) : a[0] * (a[1] ?? 1) / 3; return old.apply(this, a); }; }
    return pass;
  });
}

function measure([frames, still]) {
  const { renderer } = LAB, gl = renderer.getContext(), { device } = passTimes, view = LAB.aim?.() ?? LAB.place, aim = LAB.aim, all = [];
  let turn = 0;
  if (!still) LAB.aim = () => ({ ...view, yaw: view.yaw + 2e-4 * turn++ });
  return (async () => {
    for (let i = 0; i < frames + 10; i++) {
      passTimes.list = []; passTimes.on = true;
      LAB.tick();
      gl.flush();
      passTimes.on = false;
      const { list } = passTimes, size = 16 * list.length;
      if (!size) continue;
      const make = (usage) => device.createBuffer({ size, usage }), sum = make(GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC), read = make(GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ), e = device.createCommandEncoder();
      e.resolveQuerySet(passTimes.set, 0, 2 * list.length, sum, 0);
      e.copyBufferToBuffer(sum, 0, read, 0, size);
      device.queue.submit([e.finish()]);
      await read.mapAsync(GPUMapMode.READ);
      const t = [...new BigUint64Array(read.getMappedRange())];
      const first = t.reduce((a, b) => a < b ? a : b);
      if (i >= 10) all.push(list.map((one, n) => ({ ...one, from: Number(t[2 * n] - first) / 1e6, to: Number(t[2 * n + 1] - first) / 1e6 })));
      sum.destroy(); read.destroy();
    }
    LAB.aim = aim;
    return { all, skipped: gl.skipped };
  })();
}

// The same target can be drawn several times in one picture: number them.
export function tally(all) {
  const rows = new Map(), busy = [];
  for (const list of all) {
    const count = {};
    let end = 0, sum = 0;
    for (const { target, draws, triangles = 0, plan, from, to } of [...list].sort((a, b) => a.to - b.to)) {
      const n = count[target] = (count[target] ?? 0) + 1, name = target + (n > 1 ? " #" + n : ""), cost = Math.max(0, to - Math.max(from, end));
      if (!rows.has(name)) rows.set(name, { name, pass: plan ? passName(plan) : name, ms: [], draws: [], triangles: [] });
      rows.get(name).ms.push(cost); rows.get(name).draws.push(draws); rows.get(name).triangles.push(triangles);
      end = Math.max(end, to); sum += cost;
    }
    busy.push(sum);
  }
  return { busy: median(busy), rows: [...rows.values()].map(({ name, pass, ms, draws, triangles }) => ({ name, pass, triangles: median(triangles), ms: median(ms), share: ms.length / all.length, mean: ms.reduce((a, b) => a + b, 0) / all.length, draws: median(draws) })).sort((a, b) => b.mean - a.mean) };
}

if (process.argv[1] === import.meta.filename) {
  const version = versionOf(name), built = await buildVersion(version, say.builds), out = {};
  if (say["build-only"]) process.exit();
  const site = await serve(version, built);
  // The timer counts in steps of 0.1 ms unless the browser is told that nobody minds.
  const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--enable-webgpu-developer-features", alone] });
  const places = Object.fromEntries((say.view ?? []).map((view) => [view, { view, sky: say.sky, ...say.phone && { phone: true, size: "402x714", density: "3" } }]));
  for (const which of say.view ? Object.keys(places) : say.views.split(",")) {
    const opening = /^opening/.test(which), { view, sky, weather, query, phone, size, density } = opening ? { sky: which.endsWith("night") ? "night" : "day", phone: true, size: "402x714", density: "3" } : places[which] ?? switchViews[which] ?? {};
    if (!view && !opening) throw Error("Only views with a fixed place: " + Object.keys(switchViews).filter((name) => switchViews[name].view).join(", "));
    const [x, z, distance, elevation, yaw] = (view ?? "").split(",").map(Number);
    const p = await openPage(browser, site.url, { query: [`sky=${skies[sky]}`, weather, query].filter(Boolean).join("&"), view: view && { x, z, distance, elevation, yaw }, phone, size: (say.size ?? size)?.split("x").map(Number), density: Number(density ?? 2), before: listen });
    if (say.grade) await p.page.evaluate((grade) => { LAB.grade = grade; }, Number(say.grade));
    await settle(p);
    if (opening) await p.page.evaluate(() => { const [x, z, distance, elevation, yaw] = LAB.where(); LAB.place = { x, z, distance, elevation, yaw }; });
    await pin(p, 60);
    const { all, skipped } = await p.page.evaluate(measure, [Number(say.frames), !!say.still]);
    const { busy, rows } = out[which] = { ...tally(all), skipped, faults: [...p.faults] };
    console.log(`\n${which}: ${busy.toFixed(2)} ms of the card in ${all.length} pictures`);
    console.log("  each picture | when it runs | in how many | draws | triangles | pass: target");
    for (const r of rows) console.log(`  ${r.mean.toFixed(3).padStart(12)} | ${r.ms.toFixed(3).padStart(12)} | ${(100 * r.share).toFixed(0).padStart(9)} % | ${String(r.draws).padStart(5)} | ${String(Math.round(r.triangles)).padStart(9)} | ${r.pass}: ${r.name}`);
    for (const fault of p.faults) console.log("  ! " + fault);
    await p.page.context().close();
  }
  if (say.write) writeFileSync(say.write, JSON.stringify(out, null, 1));
  await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 4000))]);
  site.close();
  process.exit();
}
