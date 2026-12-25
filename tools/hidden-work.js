// How much of the city image is work that nobody can see, and what it costs.
//   node tools/hidden-work.js [--views street,rooftop] [--view x,z,distance,elevation,yaw]
//        [--sky day] [--rounds 5] [--no-time] [--query "ride=tram"]
// Asks the graphics card for each piece of 64 triangles and each instance whether
// it reaches a pixel, then draws the same image without parts of it, forty times
// in a row like compare.js. Time only on a quiet machine.
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { createServer } from "vite";
import { alone, hooks, median, openPage, pin, settle, skies, spread } from "./stage.js";

const { values: say } = parseArgs({ allowNegative: true, options: {
  views: { type: "string", default: "" }, view: { type: "string", multiple: true, default: [] }, sky: { type: "string", default: "day" },
  rounds: { type: "string", default: "5" }, time: { type: "boolean", default: true }, query: { type: "string", default: "" }, root: { type: "string", default: "." },
  shot: { type: "string" }, modes: { type: "string", default: "" }, list: { type: "boolean", default: true },
} });
const named = { street: "245,420,22,.225,1.53", forecourt: "-58,440,24,.1,.55", rooftop: "300,500,260,.42,.43", esplanadi: "460,740,300,.42,1.48", harbour: "925,858,340,.235,.42", aerial: "300,500,1800,.6,.3" };
const place = (list) => { const [x, z, distance, elevation, yaw] = list.split(",").map(Number); return { x, z, distance, elevation, yaw }; };
const root = resolve(say.root), views = [...say.views.split(",").filter(Boolean).map((n) => [n, named[n]]), ...say.view.map((v) => [v, v])];
const helper = (name) => ({ name, enforce: "pre", resolveId: (id) => id === `/@${name}.js` ? join(import.meta.dirname, name + ".js") : undefined });
const server = await createServer({
  root, configFile: join(root, "vite.config.js"), logLevel: "error", cacheDir: join(tmpdir(), "hidden-work" + root.replaceAll("/", "-")),
  plugins: [hooks(root), helper("scene-probe"), helper("hidden-probe"), { name: "first", enforce: "pre", transform(code, id) {
    if (id.split("?")[0] === join(root, "main.js")) return 'import "/@scene-probe.js";import "/@hidden-probe.js";\n' + code;
  } }],
  server: { port: 4391, strictPort: false, host: "127.0.0.1", hmr: false, fs: { strict: false }, watch: null },
});
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--enable-webgl-draft-extensions", alone] });
const show = (n) => (n < 10 ? n.toFixed(1) : Math.round(n)).toString().padStart(8);
try {
  for (const [name, view] of views) {
    const p = await openPage(browser, url, { query: `sky=${skies[say.sky] ?? say.sky}&${say.query}`, view: view && place(view), size: [1440, 900], density: 2 });
    console.log(`\n${name}: at rest after ${(await settle(p)).toFixed(0)} s`);
    await pin(p, 60);
    if (say.shot) await p.page.screenshot({ path: `${say.shot}-${name}.jpg`, type: "jpeg", quality: 85 });
    const others = await p.page.evaluate(() => { __hidden.hook(LAB, __sources); return __hidden.others(LAB, 60); });
    const { systems, objects } = await p.page.evaluate(() => __hidden.look(LAB));
    console.log("system          draws  tris k  hidden k  in whole draws k");
    const sum = { draws: 0, k: 0, hidden: 0, whole: 0 };
    for (const [s, r] of Object.entries(systems).sort((a, b) => b[1].k - a[1].k)) { for (const c in sum) sum[c] += r[c]; console.log(s.padEnd(13) + show(r.draws) + show(r.k) + show(r.hidden) + show(r.whole)); }
    console.log("TOTAL".padEnd(13) + Object.values(sum).map(show).join(""));
    if (say.list) for (const o of objects) console.log(`   ${show(o.k)}k ${show(o.hidden)}k hidden  ${o.draws} draws ${o.instances || ""} ${o.of}: ${o.label}`);
    for (const [pass, r] of Object.entries(others)) console.log(`   a frame of ${pass}: ${Object.entries(r).filter((e) => e[1] > 100).sort((a, b) => b[1] - a[1]).map(([s, n]) => s + " " + (n / 1e3).toFixed(1) + "k").join(", ")}`);
    if (say.time) {
      const modes = {
        everything: null, "with what houses hide": { unhidden: true }, "without whole hidden draws": { whole: true }, "without all hidden pieces": { pieces: true },
        "drawn twice, second over its own depth": { twice: true }, "one pixel (vertices)": { tiny: true }, "no raster (vertices)": { discard: true }, "no scenery": { empty: true }, "script without its draws": { none: true },
        "frame": { frame: true }, "frame with what houses hide": { frame: true, unhidden: true }, "frame without sun": { frame: true, pass: "shadow" }, "frame without mirrors": { frame: true, pass: "mirror" },
        ...Object.fromEntries(Object.keys(systems).filter((s) => systems[s].k > 1 || systems[s].draws > 1).map((s) => ["no " + s, { drop: [s] }])),
      };
      if (say.modes) for (const m of Object.keys(modes)) if (m !== "everything" && !RegExp(say.modes).test(m)) delete modes[m];
      const taken = Object.fromEntries(Object.keys(modes).map((m) => [m, []])), base = [];
      for (let round = Number(say.rounds) > 1 ? -1 : 0; round < Number(say.rounds); round++) for (const [m, mode] of Object.entries(modes)) {
        // Every reading stands beside one of the whole image: the card changes its speed.
        const [all, ms] = await p.page.evaluate(async (mode) => [await __hidden.time(LAB, null), await __hidden.time(LAB, mode)], mode);
        if (round >= 0) { taken[m].push(ms / all); base.push(all); }
      }
      const ms = median(base);
      console.log(`everything ${ms.toFixed(2)} ms ± ${spread(base).toFixed(2)}`);
      for (const [m, list] of Object.entries(taken)) console.log(`${m.padEnd(40)} ${(median(list) * ms).toFixed(2)} ms  ${((median(list) - 1) * 100).toFixed(1)} % ± ${(200 * spread(list) / Math.sqrt(list.length)).toFixed(1)}`);
    }
    for (const fault of p.faults) console.log("FAULT", fault);
    await p.close();
  }
} finally {
  await browser.close();
  await server.close();
}
