// Runs the trial in Chrome. node webgpu-trial/run.js <folder of captures> <what> [options]
//   same    do WebGL2 and WebGPU draw the same picture?   time    what does it cost the card?
//   pause   how long does the picture stand when the wall program is built?
//   ceiling what could culling save at most, and how often is a pixel shaded?
//   cull    what does culling on the card save, and what does it get wrong in motion?
//   once    walls and ground with each pixel shaded once (needs --set city)
//   front   does the card skip what is hidden: samples, discard, depth first
//   share   a WebGL canvas carried into WebGPU each time
//   --views street,rooftop,aerial   --set all|city|walls   --out <folder for pictures>
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const text = { type: "string" };
const { values: say, positionals: [captures, what = "same"] } = parseArgs({ allowPositionals: true, options: { views: { ...text, default: "street" }, set: { ...text, default: "all" }, out: text, rounds: { ...text, default: "6" }, loads: { ...text, default: "2" }, salt: text, json: text, flags: { ...text, default: "" } } });
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json" };
const server = createServer((req, res) => {
  const path = req.url.split("?")[0], file = path.startsWith("/caps/") ? join(resolve(captures), path.slice(6)) : join(import.meta.dirname, path);
  if (path.includes("..") || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" }).end(readFileSync(file));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const url = `http://127.0.0.1:${server.address().port}/index.html`;
const browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist", ...say.flags.split(" ").filter(Boolean)] }), results = [];
async function open(view, sides) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(120000);
  page.on("pageerror", (e) => console.log("  page error:", e.message.slice(0, 600)));
  page.on("console", (m) => { if (/404|index count of 0/.test(m.text())) return; if (["error", "warning"].includes(m.type())) console.log("  console:", m.text().slice(0, 900)); });
  await page.goto(url);
  await page.waitForFunction(() => window.TRIAL);
  const said = await page.evaluate(([f, set, sides]) => TRIAL.open(f, set, sides), ["/caps/" + view, say.set, sides]);
  return { page, said };
}
const n = (x, d = 2) => x.toFixed(d);
try {
  for (const view of say.views.split(",")) {
    if (what === "same") {
      const { page, said } = await open(view);
      console.log(view, JSON.stringify(said).slice(0, 4000));
      const { a, b, ...rest } = await page.evaluate(() => TRIAL.compare());
      console.log(" ", JSON.stringify(rest).slice(0, 4000));
      if (say.out) { mkdirSync(say.out, { recursive: true }); for (const [name, data] of [["gl", a], ["gpu", b]]) writeFileSync(join(say.out, `${view}-${say.set}-${name}.png`), Buffer.from(data.split(",")[1], "base64")); }
      await page.close();
    }
    if (what === "time") for (let load = 0; load < +say.loads; load++) {
      const { page, said } = await open(view);
      if (!load) console.log(view, say.set, said.size, said.draws, "draws", said.triangles, "triangles", said.gpuFaults.length ? "FAULTS " + said.gpuFaults : "");
      const rows = await page.evaluate((r) => TRIAL.time([
        { name: "WebGL2", api: "gl" }, { name: "WebGPU", api: "gpu", options: { bundled: false } }, { name: "WebGPU, bundle", api: "gpu" },
        { name: "WebGL2, no depth kept", api: "gl", options: { depth: false } }, { name: "WebGPU, no depth kept", api: "gpu", options: { depth: false } },
      ], r), +say.rounds);
      for (const r of rows) console.log(`  ${r.name.padEnd(24)} ${n(r.ms)} ms (${n(r.least)} to ${n(r.most)})   script ${n(r.script, 3)} ms`);
      results.push({ view, load, set: say.set, rows });
      await page.close();
    }
    if (what === "ceiling") for (let load = 0; load < +say.loads; load++) {
      const { page } = await open(view), r = await page.evaluate((n) => TRIAL.ceiling(n), +say.rounds);
      if (!load) console.log(view, say.set, `triangles ${r.total}, seen ${r.visible}, of those that can have holes ${r.holed}, seen ${r.holedSeen}; shading of the rest per pixel: covered ${n(r.covered)}, by triangle ${n(r.shaded)}, by two by two ${n(r.quads)}; the same if nothing had holes ${r.without.map((x) => n(x))}`, JSON.stringify(r.about), ...r.faults);
      for (const x of r.rows) console.log(`  ${x.name.padEnd(36)} ${n(x.ms)} ms (${n(x.least)} to ${n(x.most)})   script ${n(x.script, 3)} ms`);
      results.push({ view, load, set: say.set, ...r });
      await page.close();
    }
    if (what === "once") for (let load = 0; load < +say.loads; load++) {
      const { page } = await open(view), { a, b, ...r } = await page.evaluate((n) => TRIAL.once(n), +say.rounds);
      if (!load) console.log(view, say.set, JSON.stringify({ ...r, rows: undefined }).slice(0, 3000));
      if (say.out) { mkdirSync(say.out, { recursive: true }); for (const [name, data] of [["forward", a], ["once", b]]) writeFileSync(join(say.out, `${view}-${say.set}-${name}.png`), Buffer.from(data.split(",")[1], "base64")); }
      for (const x of r.rows) console.log(`  ${x.name.padEnd(36)} ${n(x.ms)} ms (${n(x.least)} to ${n(x.most)})`);
      results.push({ view, load, set: say.set, ...r });
      await page.close();
    }
    if (what === "front") for (let load = 0; load < +say.loads; load++) {
      const { page } = await open(view), r = await page.evaluate((n) => TRIAL.front(n), +say.rounds);
      console.log(view, JSON.stringify({ ...r, rows: undefined }).slice(0, 1500));
      for (const x of r.rows) console.log(`  ${x.name.padEnd(36)} ${n(x.ms)} ms (${n(x.least)} to ${n(x.most)})   script ${n(x.script, 3)} ms`);
      results.push({ view, load, ...r });
      await page.close();
    }
    if (what === "share") for (let load = 0; load < +say.loads; load++) {
      const { page } = await open(view), r = await page.evaluate((n) => TRIAL.share(n), +say.rounds);
      console.log(view, JSON.stringify({ size: r.size, right: r.right }));
      for (const x of r.rows) console.log(`  ${x.name.padEnd(36)} ${n(x.ms)} ms (${n(x.least)} to ${n(x.most)})   script ${n(x.script, 3)} ms`);
      results.push({ view, load, ...r });
      await page.close();
    }
    if (what === "cull") for (let load = 0; load < +say.loads; load++) {
      const { page } = await open(view), { a, b, ...r } = await page.evaluate((n) => TRIAL.cull(n), +say.rounds);
      if (say.out) { mkdirSync(say.out, { recursive: true }); for (const [name, data] of [["view", a], ["depth", b]]) writeFileSync(join(say.out, `${view}-cull-${name}.png`), Buffer.from(data.split(",")[1], "base64")); }
      if (!load) console.log(view, say.set, JSON.stringify({ ...r, rows: undefined }).slice(0, 3000));
      for (const x of r.rows) console.log(`  ${x.name.padEnd(36)} ${n(x.ms)} ms (${n(x.least)} to ${n(x.most)})   script ${n(x.script, 3)} ms`);
      results.push({ view, load, set: say.set, ...r });
      await page.close();
    }
    if (what === "pause") {
      let salt = +(say.salt ?? Date.now() % 1e6);
      for (let load = 0; load < +say.loads; load++) for (const way of ["gl-careful", "gpu", "gl", "gl-at-once", "gpu-at-once"]) {
        const { page } = await open(view, [way.slice(0, way.startsWith("gl") ? 2 : 3)]);
        const r = await page.evaluate(([w, s]) => TRIAL.pause(w, s), [way, ++salt]);
        console.log(`  ${view} ${way.padEnd(12)} before ${n(r.calm, 1)}   longest ${n(r.longest, 1)} ms   ${r.over20} over 20 ms   late in all ${n(r.late, 0)} ms   ready after ${n(r.build, 0)} ms, asking took ${n(r.handed, 1)}   worst [from, ms] ${JSON.stringify(r.worst)}   steps ${JSON.stringify(r.steps)}   card's longest gap ${n(r.cardGap, 0)}   ${r.faults.join(" ")}`);
        results.push({ view, ...r });
        await page.close();
      }
    }
  }
} finally { await browser.close(); server.close(); }
if (say.json) writeFileSync(say.json, JSON.stringify(results));
