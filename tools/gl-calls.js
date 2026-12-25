// What the city asks of WebGL2, for those who build and test gpu/context.js.
//   node tools/gl-calls.js <folder> [--only street-day,hall]   visits views of
//     tools/switch-views.js, all or the named ones, and leaves one JSON file for each
//   node tools/gl-calls.js <folder> --write gpu/calls.md   puts all files into one list
// --version <commit or checkout> takes another version, --keep <folder> keeps its build.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { listen } from "./gl-listen.js";
import { alone, buildVersion, openPage, serve, settle, skies, versionOf, walk } from "./stage.js";
import { switchViews } from "./switch-views.js";

const text = { type: "string" };
const { values: say, positionals: [out] } = parseArgs({ allowPositionals: true, options: { only: text, write: text, version: { ...text, default: resolve(import.meta.dirname, "..") }, keep: { ...text, default: join(tmpdir(), "gl-calls") } } });
if (!out) throw Error("Name a folder for the lists");
if (say.write) write(); else await visit();

async function visit() {
  const wanted = say.only?.split(","), version = versionOf(say.version), built = await buildVersion(version, say.keep);
  mkdirSync(out, { recursive: true });
  const server = await serve(version, built), plain = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
  // Its script runs before the one of the stage.
  const browser = { async newContext(options) { const c = await plain.newContext(options); await c.addInitScript(listen); return c; } };
  try {
    for (const [name, view] of Object.entries(switchViews)) {
      if (wanted && !wanted.includes(name)) continue;
      const began = Date.now(), [mode, line, seat] = view.ride?.split(":") ?? [];
      const query = [view.sky && "sky=" + skies[view.sky], view.weather && "weather=" + view.weather, view.query, mode && `ride=${mode}${line ? "&line=" + line : ""}&view=${seat}`].filter(Boolean).join("&");
      const [x, z, distance, elevation, yaw] = view.view?.split(",").map(Number) ?? [];
      const p = await openPage(browser, server.url, { query, view: view.view && { x, z, distance, elevation, yaw }, size: (view.size ?? "1440x900").split("x").map(Number), density: Number(view.density ?? 2), phone: view.phone });
      try {
        await settle(p, 110000).catch((error) => console.log(name, error.message));
        if (view.walk) await walk(p, view, 110000).catch((error) => console.log(name, error.message));
        const taken = await p.page.evaluate(async () => {
          const load = GLCALLS.take(), at = LAB.aim?.();
          LAB.running = false;
          let turn = 0;
          if (at) LAB.aim = () => ({ ...at, yaw: at.yaw + 2e-3 * turn++ });
          await LAB.run(20);
          const turning = GLCALLS.take();
          LAB.tick();
          const frame = GLCALLS.take();
          if (at) LAB.aim = () => at;
          await LAB.run(60);
          const resting = GLCALLS.take();
          LAB.tick();
          for (const long of [load, turning, resting]) delete long.passes;
          return { load, turning, frame, resting, still: GLCALLS.take() };
        });
        writeFileSync(join(out, name + ".json"), JSON.stringify({ name, version: version.label, faults: [...p.faults], ...taken }));
        console.log(name, ((Date.now() - began) / 1000).toFixed(0) + " s", JSON.stringify(taken.frame.numbers), [...p.faults].slice(0, 2).join(" "));
      } finally { await p.close(); }
    }
  } finally { await plain.close(); server.close(); }
}

function write() {
  const all = readdirSync(out).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(out, f))));
  const sections = {};
  for (const one of all) for (const [phase, share] of Object.entries({ load: one.load, turning: one.turning, resting: one.resting, frame: one.frame, still: one.still }))
    for (const [section, map] of Object.entries(share.sections)) for (const [what, n] of Object.entries(map)) {
      const row = (sections[section] ??= new Map()).get(what) ?? { total: 0, frame: 0, views: new Set() };
      sections[section].set(what, row);
      row.total += n;
      if (phase === "frame") row.frame = Math.max(row.frame, n);
      row.views.add(one.name);
    }
  const n = (v) => Math.round(v).toLocaleString("en"), rows = [];
  rows.push(`# What the city asks of WebGL2`, "", `Made by \`node tools/gl-calls.js\`, version ${[...new Set(all.map((o) => o.version))].join(", ")}, ${all.length} views of \`tools/switch-views.js\` in Chrome for Testing on a Mac: loading, 20 pictures while the camera turns, 60 at rest. Not edited by hand.`,
    "", "**all** counts every call of all views together, **picture** is the most in one picture of one view while the camera turns, **views** says how many views have it, or names them.", "");
  rows.push("## One picture while the camera turns", "", "| View | Passes | Draws | Of them multi draws: pieces | Pipelines | Programs changed | Draws with new uniforms | kB of uniforms, changed draws whole | kB given to uniforms | kB into buffers | Calls | Writes inside a pass |", "| --- " + "| ---: ".repeat(11) + "|");
  for (const { name, frame: { numbers: f, passes, sections: s } } of all) rows.push(`| ${name} | ${passes.length} | ${n(f.draws ?? 0)} | ${n(f["draws in one call for many pieces"] ?? 0)}: ${n(f["pieces of them"] ?? 0)} | ${f.pipelines} | ${n(f["changes of program at a draw"] ?? 0)} | ${n(f["draws with changed uniforms"] ?? 0)} | ${n((f["bytes of uniforms, all of changed draws"] ?? 0) / 1024)} | ${n((f["bytes given to uniforms"] ?? 0) / 1024)} | ${n((f["bytes into buffers"] ?? 0) / 1024)} | ${n(Object.values(s.methods).reduce((a, b) => a + b, 0))} | ${f["writes to what the pass has used"] ?? 0} |`);
  rows.push("", "At rest, one picture: " + all.map(({ name, still }) => `${name} ${n(still.numbers.draws ?? 0)} draws in ${still.passes.length} passes`).join(", ") + ".", "");
  const { "street-day": street } = Object.fromEntries(all.map((o) => [o.name, o]));
  if (street) rows.push("## The passes of the street by day, in order", "", "| Target | Size | Begins with | Draws | Triangles | Ends with |", "| --- | --- | --- | ---: | ---: | --- |", ...street.frame.passes.map((p) => `| ${p.target} | ${p.size} | ${p.clears || "what was there"}${p.again ? `, ${p.again} more later` : ""} | ${p.draws} | ${n(p.triangles)} | ${p.end} |`), "");
  const first = ["methods", "draws", "blend", "depth", "raster", "polygon offset (factor, units)", "color mask", "other state at a draw", "targets of draws", "passes", "vertex attributes", "textures at a draw"];
  for (const section of [...first, ...Object.keys(sections).filter((s) => !first.includes(s)).sort()]) {
    const map = sections[section];
    if (!map) continue;
    rows.push(`## ${section[0].toUpperCase()}${section.slice(1)}`, "", "| | all | picture | views |", "| --- | ---: | ---: | --- |");
    const list = [...map].sort((a, b) => /of one/.test(section) ? a[0].localeCompare(b[0]) : b[1].total - a[1].total);
    for (const [what, { total, frame, views }] of list) rows.push(`| ${what.replaceAll("|", "\\|")} | ${n(total)} | ${frame ? n(frame) : ""} | ${views.size === all.length ? "all" : views.size > 3 ? views.size : [...views].join(", ")} |`);
    rows.push("");
  }
  const faults = all.flatMap(({ name, faults }) => faults.map((f) => `- ${name}: ${f.replace(/\s+/g, " ").slice(0, 200)}`));
  if (faults.length) rows.push("## Faults on the way", "", ...faults, "");
  writeFileSync(say.write, rows.join("\n"));
  // The same names without numbers, for tools/gl-proof.js.
  writeFileSync(say.write.replace(/\.md$/, ".json"), JSON.stringify({ sections: Object.fromEntries(Object.entries(sections).map(([name, map]) => [name, [...map.keys()]])) }, null, 1));
  console.log(all.length, "views,", rows.length, "lines");
}
