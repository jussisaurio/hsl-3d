// Walks through the city and writes down every program that it asks for, so that the
// build can ship their WGSL. Goes to the opening and to the views of
// tools/switch-views.js, each of them by day, at dusk and at night.
//   node tools/program-tour.js [version] --out <folder>
//   --only street,=hall   views with such a word, or with exactly this name. Records of other views stay in the folder
//   --keep <folder>       builds stay there, as in tools/compare.js
//   --built <folder>      visits a release made with build-pages.js and adds what its table
//                         lacks: the rough houses of the first second exist only there
//   --steps               says where each visit is
//   --table <file>        writes the WGSL of all records in the folder, in one file
//   --ship                puts it into the repository, where build-pages.js takes it
//   --against <file>      fails for every program that the table of this file does not have
//   --compile             has WebGPU build all of it with the limits of a phone, and fails when it refuses one
//   --no-visit            leaves the city alone and only works on the folder
//   --list                says which views there are, and does nothing else
// tools/make-words.js does all of it for a release.
// The folder gets one file for each view, with its programs and pipelines, and one for
// each program with its GLSL. Needs a real graphics card.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { gzipSync } from "node:zlib";
import { packRecipes, packWords, readWords } from "../gpu/word-table.js";
import { duskOnce } from "../gpu/dusk-once.js";
import { translate } from "../gpu/wgsl.js";
import { keepWords, markOf } from "../gpu/shipped-words.js";
import { chromium } from "./browser.js";
import { alone, buildVersion, nameOf, openPage, serve, settle, skies, versionOf, walk } from "./stage.js";
import { switchViews } from "./switch-views.js";

// Everybody begins at the opening, so its programs and pipelines stand first.
// They also move about and go down to a street, as people do in their first minute. A
// phone that was slow on its last visit goes without the passes (`pace`, see device.js).
const phone = { phone: true, size: "390x844", minute: true, sky: "day" };
const stops = {
  "phone-minute": phone, "desktop-minute": { sky: "day", minute: true }, "phone-minute-dusk": { ...phone, sky: "dusk" }, "desktop-minute-dusk": { sky: "dusk", minute: true },
  "phone-minute-snow": { ...phone, weather: "snow" },
  "phone-minute-rain": { ...phone, weather: "rain" }, "phone-minute-plain": { ...phone, pace: .5 },
  // What the page prepares while somebody looks on: rides, rain, the other light, snow.
  "phone-beside": { ...phone, minute: false, beside: true }, "desktop-beside": { sky: "day", beside: true }, ...switchViews,
};
const minute = [
  { x: 100, z: 380, distance: 900, elevation: .5, yaw: .3 }, { x: 600, z: 600, distance: 900, elevation: .5, yaw: .3 }, { x: 300, z: 500, distance: 260, elevation: .42, yaw: .43 },
  { x: 245, z: 420, distance: 22, elevation: .225, yaw: 1.53 }, { x: 100, z: 389, distance: 40, elevation: .3, yaw: .4 }, { x: -58, z: 440, distance: 24, elevation: .1, yaw: .55 },
];
const text = { type: "string" }, flag = { type: "boolean" };
const { values: say, positionals } = parseArgs({ allowPositionals: true, allowNegative: true, options: {
  out: text, only: text, keep: text, table: text, against: text, compile: flag, ship: flag, steps: flag, list: flag, built: text, visit: { ...flag, default: true },
} });
if (say.list) { console.log(Object.keys(stops).join("\n")); process.exit(); }
if (!say.out) throw Error("Say where the records go: --out <folder>");
const out = resolve(say.out), sources = join(out, "programs"), faults = [];
mkdirSync(sources, { recursive: true });
if (say.visit && !say.built) await tour();
if (say.built) await release(resolve(say.built));
const { programs, pipelines } = known();
if (say.table || say.against || say.compile || say.ship) {
  const words = new Map();
  for (const [key, { vertex, fragment, points, name }] of programs)
    try { words.set(key, translate(vertex, fragment, { points, once: duskOnce })); } catch (error) { faults.push(`${name} (${key}) cannot be translated: ${error.message}`); }
  const table = { ...packWords(words), pipelines: packRecipes(pipelines.filter(({ key }) => words.has(key))) };
  if (say.table || say.ship) {
    const file = JSON.stringify(table), size = (bytes) => (bytes / 1024).toFixed(0) + " KB";
    if (say.table) writeFileSync(say.table, file);
    if (say.ship) console.log("Written: " + keepWords(".", readFileSync(join(out, "shaders"), "utf8"), table));
    console.log(`${words.size} programs, ${table.parts.length} parts, ${pipelines.length} pipelines with ${table.pipelines.states.length} states, ${size(file.length)}, ${size(gzipSync(file).length)} with gzip`);
  }
  if (say.against) {
    const shipped = readWords(JSON.parse(readFileSync(say.against, "utf8")));
    for (const [key, { name, views }] of programs) if (!shipped.keys.includes(key)) faults.push(`${name} (${key}) is not in the table. Seen at ${views.join(", ")}`);
  }
  if (say.compile) await compile(readWords(JSON.parse(JSON.stringify(table))));
}
for (const fault of faults) console.error("FAILED " + fault);
process.exit(faults.length ? 1 : 0);

function known() {
  const programs = new Map(), pipelines = new Map();
  // What every visitor sees first is also built first.
  const order = Object.keys(stops), files = readdirSync(out).filter((name) => name.endsWith(".json")).sort((a, b) => order.indexOf(a.slice(0, -5)) - order.indexOf(b.slice(0, -5)));
  for (const file of files) {
    const seen = JSON.parse(readFileSync(join(out, file), "utf8"));
    for (const key of seen.programs) {
      if (!programs.has(key)) programs.set(key, { ...JSON.parse(readFileSync(join(sources, key + ".json"), "utf8")), views: [] });
      programs.get(key).views.push(file.slice(0, -5));
    }
    const use = stops[file.slice(0, -5)]?.pace ? 2 : 1;
    for (const { group, pipelines: list } of seen.phases) for (const pipeline of list) {
      const id = JSON.stringify(pipeline), known = pipelines.get(id);
      if (known) Object.assign(known, { group: Math.min(known.group, group), use: known.use | use });
      else pipelines.set(id, { ...pipeline, group, use });
    }
  }
  // Few shaders have a name, but most have functions that nobody else has.
  const own = ({ vertex, fragment }) => [...new Set([...(fragment + vertex).matchAll(/\b(?:float|vec[234]|mat[234]|int|bool|void)\s+(\w+)\s*\([^;{)]*\)\s*\{/g)].map((m) => m[1]))];
  const users = new Map();
  for (const program of programs.values()) for (const one of own(program)) users.set(one, (users.get(one) ?? 0) + 1);
  for (const program of programs.values())
    program.name = program.fragment.match(/#define SHADER_NAME (.*)/)?.[1].trim() || own(program).sort((a, b) => users.get(a) - users.get(b)).slice(0, 3).join(" ") || "nameless";
  return { programs, pipelines: [...pipelines.values()].sort((a, b) => a.group - b.group) };
}

async function tour() {
  const temporary = say.keep ? null : mkdtempSync(join(tmpdir(), "hsl-tour-"));
  process.on("exit", () => temporary && rmSync(temporary, { recursive: true, force: true }));
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));
  const version = versionOf(positionals[0] ?? "."), built = await buildVersion(version, resolve(say.keep ?? temporary)), server = await serve(version, built);
  // Records of other shaders must not get into the same table.
  const mark = markOf(readFileSync(join(built, "index.html"), "utf8")), noted = join(out, "shaders");
  if (!existsSync(noted)) writeFileSync(noted, mark);
  else if (readFileSync(noted, "utf8") !== mark) throw Error("The records in this folder are from other shaders. Take another folder");
  const browser = await chromium.launch({ args: [alone, "--ignore-gpu-blocklist"] }), wanted = say.only?.split(",");
  const list = Object.entries(stops).filter(([name]) => !wanted || wanted.some((word) => word[0] === "=" ? name === word.slice(1) : name.includes(word)));
  if (!list.length) throw Error("No view has such a word. There are " + Object.keys(stops).join(", "));
  console.log(nameOf(version));
  try {
    // Two at a time: more only wait for each other.
    await Promise.all([0, 1].map(async () => { while (list.length) await visit(...list.shift()); }));
  } finally {
    await browser.close();
    server.close();
  }

  async function visit(name, { view, sky, weather, query, ride, second, walk: way, yaw: turned, size = "1440x900", phone, minute: moves, pace, beside }) {
    const start = Date.now(), [x, z, distance, elevation, yaw] = view?.split(",").map(Number) ?? [], [mode, line, seat] = ride?.split(":") ?? [];
    // Says where it is, since a visit that never ends says nothing else.
    let step = "opening";
    const at = (now) => { step = now; if (say.steps) console.log(`  ${name}: ${now} after ${((Date.now() - start) / 1000).toFixed(0)} s`); };
    // Most programs are there long before nothing moves any more, and a request that
    // never ends must not cost the whole visit.
    const rest = async (what) => {
      at("rest " + what);
      await settle(page, 50000).catch((error) => console.log(`  ${name}, ${what}: noted without rest, ${page.idle() ? "nothing" : "something"} is still loading. ${error.message.split(": ").at(-1)}`));
    };
    const page = beside ? await openPlainly(phone, size) : await openPage(browser, server.url, {
      // The programs do not depend on the number of pixels, so few will do.
      size: size.split("x").map((n) => Math.round(n / (phone ? 1 : 2))), phone,
      before: pace && ((pace) => { localStorage.setItem("hsl3d-pace", pace); }), given: pace,
      view: view && { x, z, distance, elevation, yaw },
      query: [sky && "sky=" + skies[sky], weather, query, ride && `ride=${mode}${line ? "&line=" + line : ""}&view=${seat || "seat"}`].filter(Boolean).join("&"),
    });
    try {
      if (!beside) await rest("at the start");
      if (way) await walk(page, { walk: way, yaw: turned });
      if (second) {
        await page.page.evaluate((second) => LAB.seek(second, LAB.now), second);
        await rest("after the jump");
      }
      // In the order of time, and apart for each light.
      const seen = new Set(), phases = [];
      let found = [];
      const note = async (light) => {
        at("waiting for pipelines, " + light);
        const all = await page.page.evaluate(async () => { await HSL_GL.whole(); return HSL_GL.recipes(); });
        const fresh = all.filter((one) => !seen.has(JSON.stringify(one)) && seen.add(JSON.stringify(one)));
        const later = light === "dusk" ? 1 : 0;
        phases.push({ group: weather === "snow" ? moves ? 1 : 4 : moves ? later : 2 + later, pipelines: fresh });
        // Now, since the queue for the card stops a visit that takes too long.
        found = await page.page.evaluate(() => [...HSL_WORDS.values()]);
        for (const { key, ...program } of found) writeFileSync(join(sources, key + ".json"), JSON.stringify(program));
        writeFileSync(join(out, name + ".json"), JSON.stringify({ programs: found.map(({ key }) => key), phases }));
        console.log(`  ${name}, ${light ?? "its own light"}: ${seen.size} pipelines after ${((Date.now() - start) / 1000).toFixed(0)} s`);
      };
      const go = async (light) => {
        if (!moves) return;
        at("moving, " + light);
        await page.page.evaluate(async (places) => {
          for (const to of places) {
            const from = LAB.aim?.() ?? to;
            for (let i = 1; i <= 20; i++) {
              const at = Object.fromEntries(Object.keys(to).map((key) => [key, from[key] + (to[key] - from[key]) * i / 20]));
              LAB.aim = () => at;
              await LAB.run(1);
            }
            LAB.running = true;
            await new Promise((done) => setTimeout(done, 2500));
          }
        }, minute);
        await note(light);
      };
      await note(sky);
      if (beside) {
        at("waiting for what is prepared");
        const steps = await page.page.evaluate(async () => {
          const done = () => performance.getEntriesByType("mark").filter(({ name }) => name.startsWith("hsl-beside: "));
          const start = performance.now();
          while (performance.now() - Math.max(start, done().at(-1)?.startTime ?? 0) < 45000 && performance.now() - start < 115000) await new Promise((next) => setTimeout(next, 500));
          return done().map(({ name }) => name.slice(12));
        });
        console.log(`  ${name}: prepared ${steps.join(", ") || "nothing"}`);
        // A phone builds nothing that nobody has asked for, see workAhead in main.js.
        if (!steps.length === !phone) faults.push(`${name}: the page has prepared ${steps.join(", ") || "nothing"}`);
        await note(sky);
      }
      await go(sky);
      // One that brings its own light keeps it.
      for (const light of !sky || beside ? [] : moves ? sky === "dusk" ? [] : ["night"] : ["day", "night", "dusk"].filter((other) => other !== sky)) {
        at("changing to " + light);
        await page.page.evaluate(async (at) => { LAB.sky.set(at); await LAB.run(5); await LAB.compile(); await LAB.run(30); LAB.running = true; }, Date.parse(skies[light] + (skies[light].includes("-06-") ? "+03:00" : "+02:00")));
        await page.page.waitForTimeout(1500);
        await note(light);
      }
      const said = await page.page.evaluate(() => [...HSL_GL.faults]);
      for (const fault of new Set(said)) faults.push(`${name}: ${fault}`);
      // The records are written while a visit goes on. This one came to its end.
      if (!said.length) writeFileSync(join(out, name + ".done"), "");
      console.log(`${name}: ${found.length} programs, ${seen.size} pipelines (${phases.map(({ group, pipelines }) => `${pipelines.length} in group ${group}`).join(", ")}). ${((Date.now() - start) / 1000).toFixed(0)} s`);
    } catch (error) { faults.push(`${name}: ${error.message}`); }
    // Streets that the repository does not have say nothing about a shader.
    for (const fault of page.faults) if (/^Tile unavailable.*Failed to fetch/.test(fault)) console.log(`  ${name}: ${fault.split(".")[0]}`); else faults.push(`${name}: ${fault}`);
    await page.close();
  }

// The app prepares only while nothing moves, by its own clock. The one of stage.js
// goes on with every picture, so here is the page as a visitor gets it.
  async function openPlainly(phone, size) {
    const [width, height] = size.split("x").map(Number), context = await browser.newContext({ viewport: { width, height }, isMobile: !!phone, hasTouch: !!phone, serviceWorkers: "block" });
    const page = await context.newPage(), faults = new Set();
    page.on("pageerror", (error) => faults.add("Page error: " + error.message));
    await page.goto(server.url);
    await page.waitForFunction(() => performance.getEntriesByName("hsl-whole").length, undefined, { timeout: 60000 });
    return { page, faults, idle: () => true, close: () => context.close() };
  }
}

async function release(folder) {
  const html = readFileSync(join(folder, "index.html"), "utf8"), base = "/hsl-3d/";
  if (markOf(html) !== readFileSync(join(out, "shaders"), "utf8")) throw Error("The records in this folder are from other shaders than the release");
  const types = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", webp: "image/webp", wasm: "application/wasm" };
  const server = createServer((request, answer) => {
    const path = decodeURIComponent(request.url.split("?")[0]).replace(base, "/"), file = join(folder, path === "/" ? "index.html" : path);
    if (!file.startsWith(folder) || !existsSync(file)) return answer.writeHead(404).end();
    answer.writeHead(200, { "Content-Type": types[file.split(".").at(-1)] ?? "application/octet-stream" }).end(readFileSync(file));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const browser = await chromium.launch({ args: [alone, "--ignore-gpu-blocklist"] });
  const visits = { day: `sky=${skies.day}`, dusk: `sky=${skies.dusk}`, rain: `sky=${skies.day}&rain`, snow: `sky=${skies.day}&snow`, "dusk-snow": `sky=${skies.dusk}&snow`, metro: "station=metro" };
  try {
    for (const phone of [true, false]) await Promise.all(Object.entries(visits).map(async ([name, query]) => {
      const context = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: phone, hasTouch: phone, serviceWorkers: "block" }), page = await context.newPage();
      await page.goto(`http://127.0.0.1:${server.address().port}${base}?${query}`);
      await page.waitForFunction(() => performance.getEntriesByName("hsl-whole").length, undefined, { timeout: 60000 });
      await page.waitForTimeout(12000);
      const { lacking, drawn, said } = await page.evaluate(() => ({ lacking: [...HSL_WORDS.values()], drawn: HSL_GL.recipes(), said: [...HSL_GL.faults] }));
      for (const fault of new Set(said)) faults.push(`release, ${name}: ${fault}`);
      const keys = lacking.map(({ key }) => key), file = `built-${phone ? "phone" : "desktop"}-${name}`;
      for (const { key, ...program } of lacking) writeFileSync(join(sources, key + ".json"), JSON.stringify(program));
      // A second visit, with the table of the first, adds what is new. It does not see again
      // what the first one found, which would leave the table otherwise.
      if (keys.length) {
        const kept = join(out, file + ".json"), before = existsSync(kept) ? JSON.parse(readFileSync(kept, "utf8")) : { programs: [], phases: [] };
        const group = /dusk|snow/.test(name) ? 1 : 0, pipelines = drawn.filter(({ key }) => keys.includes(key));
        writeFileSync(kept, JSON.stringify({ programs: [...new Set([...before.programs, ...keys])], phases: [...before.phases, { group, pipelines }] }));
      }
      console.log(`${file}: the table lacks ${keys.join(", ") || "nothing"}`);
      await context.close();
    }));
  } finally {
    await browser.close();
    server.close();
  }
}

async function compile(words) {
  const server = createServer((request, answer) => answer.writeHead(200, { "Content-Type": "text/html" }).end("<!doctype html>"));
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const browser = await chromium.launch({ args: [alone] });
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const jobs = words.keys.map((key) => ({ key, ...words.get(key) }));
    const { said, wrong } = await page.evaluate(async (jobs) => {
      const adapter = await navigator.gpu?.requestAdapter();
      if (!adapter) return { wrong: [["", "no WebGPU here"]] };
      // A device as every phone grants it, without asking for more.
      const device = await adapter.requestDevice(), wrong = [], wide = { float: "float32", int: "sint32", uint: "uint32" };
      const format = (type, columns) => {
        const count = columns > 1 ? columns : +(type.match(/vec(\d)/)?.[1] ?? 1), kind = { i: "int", u: "uint" }[/^[iu]vec/.test(type) ? type[0] : ""] ?? (wide[type] ? type : "float");
        return wide[kind] + (count > 1 ? "x" + count : "");
      };
      await Promise.all(jobs.map(async ({ key, attributes, outputs, ...job }) => {
        const [vertex, fragment] = await Promise.all(["vertex", "fragment"].map(async (stage) => {
          const module = device.createShaderModule({ code: job[stage] });
          for (const { type, lineNum, linePos, message } of (await module.getCompilationInfo()).messages) if (type === "error")
            wrong.push([key, `${stage} line ${lineNum}: ${message.split("\n")[0]}\n    ${job[stage].split("\n")[lineNum - 1]?.slice(Math.max(0, linePos - 80), linePos + 80)}`]);
          return { module, entryPoint: "main" };
        }));
        if (wrong.some(([at]) => at === key)) return;
        // Only a pipeline shows whether both stages fit together and keep to the limits.
        const fields = attributes.flatMap(({ type, location, columns }) => Array.from({ length: columns }, (_, c) => ({ shaderLocation: location + c, offset: 16 * (location + c), format: format(type, columns) })));
        await device.createRenderPipelineAsync({
          layout: "auto", vertex: { ...vertex, buffers: fields.length ? [{ arrayStride: 16 * fields.length, attributes: fields }] : [] },
          fragment: { ...fragment, targets: Array.from({ length: Math.max(0, ...outputs.map((n) => n + 1)) }, (_, n) => outputs.includes(n) ? { format: "rgba8unorm" } : null) },
          depthStencil: { format: "depth32float", depthWriteEnabled: true, depthCompare: "less-equal" },
        }).catch((error) => wrong.push([key, error.message.slice(0, 600)]));
      }));
      return { wrong, said: adapter.info.vendor + " " + adapter.info.architecture };
    }, jobs);
    for (const [key, message] of wrong) faults.push(`${programs.get(key)?.name ?? "WebGPU"} (${key}): ${message}`);
    console.log(`${jobs.length} programs built in WebGPU on ${said}, ${wrong.length} faults`);
  } finally {
    await browser.close();
    server.close();
  }
}
