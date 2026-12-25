// Walks through the city and writes down every program that it asks for, so that the
// build can ship their WGSL. Goes to the views of tools/switch-views.js, each of them
// by day, at dusk and at night.
//   node tools/program-tour.js [version] --out <folder>
//   --only street,hall    views with such a word. Records of other views stay in the folder
//   --keep <folder>       builds stay there, as in tools/compare.js
//   --table <file>        writes the WGSL of all records in the folder, in one file
//   --ship                puts it where build-pages.js takes it for the same shaders
//   --against <file>      fails for every program that the table of this file does not have
//   --compile             has WebGPU build all of it with the limits of a phone, and fails when it refuses one
//   --no-visit            leaves the city alone and only works on the folder
// The folder gets one file for each view, with who draws what into which kind of image,
// and one for each program with its GLSL. Needs a real graphics card.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { gzipSync } from "node:zlib";
import { keyOf, packWords, readWords } from "../gpu/word-table.js";
import { translate } from "../gpu/wgsl.js";
import { keepWords, markOf } from "../gpu/shipped-words.js";
import { chromium } from "./browser.js";
import { alone, buildVersion, nameOf, openPage, serve, settle, skies, versionOf } from "./stage.js";
import { switchViews } from "./switch-views.js";

const text = { type: "string" }, flag = { type: "boolean" };
const { values: say, positionals } = parseArgs({ allowPositionals: true, allowNegative: true, options: {
  out: text, only: text, keep: text, table: text, against: text, compile: flag, ship: flag, visit: { ...flag, default: true },
} });
if (!say.out) throw Error("Say where the records go: --out <folder>");
const out = resolve(say.out), sources = join(out, "programs"), faults = [];
mkdirSync(sources, { recursive: true });
if (say.visit) await tour();
const programs = known();
if (say.table || say.against || say.compile || say.ship) {
  const words = new Map();
  for (const [key, { vertex, fragment, points, name }] of programs)
    try { words.set(key, translate(vertex, fragment, { points })); } catch (error) { faults.push(`${name} (${key}) cannot be translated: ${error.message}`); }
  const table = packWords(words);
  if (say.table || say.ship) {
    const file = JSON.stringify(table), size = (bytes) => (bytes / 1024).toFixed(0) + " KB";
    if (say.table) writeFileSync(say.table, file);
    if (say.ship) console.log("Ready for the build: " + keepWords(".", readFileSync(join(out, "shaders"), "utf8"), table));
    console.log(`${words.size} programs, ${table.parts.length} parts, ${size(file.length)}, ${size(gzipSync(file).length)} with gzip`);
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
  const programs = new Map();
  for (const file of readdirSync(out).filter((name) => name.endsWith(".json")).sort())
    for (const { key, name } of JSON.parse(readFileSync(join(out, file), "utf8"))) {
      if (!programs.has(key)) programs.set(key, { ...JSON.parse(readFileSync(join(sources, key + ".json"), "utf8")), name, views: [] });
      programs.get(key).views.push(file.slice(0, -5));
    }
  // Few shaders have a name, but most have functions that nobody else has.
  const own = ({ vertex, fragment }) => [...new Set([...(fragment + vertex).matchAll(/\b(?:float|vec[234]|mat[234]|int|bool|void)\s+(\w+)\s*\([^;{)]*\)\s*\{/g)].map((m) => m[1]))];
  const users = new Map();
  for (const program of programs.values()) for (const one of own(program)) users.set(one, (users.get(one) ?? 0) + 1);
  for (const program of programs.values())
    program.name ||= own(program).sort((a, b) => users.get(a) - users.get(b)).slice(0, 3).join(" ") || "nameless";
  return programs;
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
  const list = Object.entries(switchViews).filter(([name]) => !wanted || wanted.some((word) => name.includes(word)));
  if (!list.length) throw Error("No view has such a word. There are " + Object.keys(switchViews).join(", "));
  console.log(nameOf(version));
  try {
    // Two at a time: more only wait for each other.
    await Promise.all([0, 1].map(async () => { while (list.length) await visit(...list.shift()); }));
  } finally {
    await browser.close();
    server.close();
  }

  async function visit(name, { view, sky, weather, query, ride, size = "1440x900", phone }) {
    const start = Date.now(), [x, z, distance, elevation, yaw] = view?.split(",").map(Number) ?? [], [mode, line, seat] = ride?.split(":") ?? [];
    const page = await openPage(browser, server.url, {
      // The programs do not depend on the number of pixels, so few will do.
      size: size.split("x").map((n) => Math.round(n / (phone ? 1 : 2))), phone, before: record,
      view: view && { x, z, distance, elevation, yaw },
      query: [sky && "sky=" + skies[sky], weather, query, ride && `ride=${mode}${line ? "&line=" + line : ""}&view=${seat || "seat"}`].filter(Boolean).join("&"),
    });
    try {
      await settle(page);
      // One that brings its own light keeps it.
      for (const light of sky ? [sky, ...["day", "dusk", "night"].filter((other) => other !== sky)] : [null])
        await page.page.evaluate(async (at) => { if (at) LAB.sky.set(at); await LAB.run(5); await LAB.compile(); await LAB.run(10); }, light && Date.parse(skies[light] + (skies[light].includes("-06-") ? "+03:00" : "+02:00")));
      const found = await page.page.evaluate(() => globalThis.__programs());
      const rows = found.map(({ vertex, fragment, points, targets, name: named }) => {
        const key = keyOf(vertex, fragment, points);
        writeFileSync(join(sources, key + ".json"), JSON.stringify({ vertex, fragment, points }));
        return { key, name: named, points, targets };
      });
      writeFileSync(join(out, name + ".json"), JSON.stringify(rows, null, 1));
      console.log(`${name}: ${rows.length} programs, ${rows.filter((row) => !row.targets.length).length} of them never drawn. ${((Date.now() - start) / 1000).toFixed(0)} s`);
    } catch (error) { faults.push(`${name}: ${error.message}`); }
    for (const fault of page.faults) faults.push(`${name}: ${fault}`);
    await page.close();
  }
}

// Runs in the page before the app. Remembers the text of every program that is linked,
// whether it draws points, and into which formats and samples.
function record() {
  const gl = WebGL2RenderingContext.prototype, programs = new Map(), formats = new WeakMap(), targets = new WeakMap();
  const wrap = (name, before) => { const own = gl[name]; gl[name] = function (...args) { before.call(this, ...args); return own.apply(this, args); }; };
  const names = new Map(Object.getOwnPropertyNames(WebGL2RenderingContext).filter((name) => /^(R|RG|RGB|RGBA|SRGB|DEPTH|R11F)\w*\d/.test(name)).map((name) => [WebGL2RenderingContext[name], name]));
  let program, bound = null;
  wrap("linkProgram", function (made) {
    const [vertex, fragment] = this.getAttachedShaders(made).sort((a, b) => this.getShaderParameter(b, this.SHADER_TYPE) - this.getShaderParameter(a, this.SHADER_TYPE)).map((shader) => this.getShaderSource(shader));
    programs.set(made, { vertex, fragment, uses: new Map() });
  });
  wrap("useProgram", (next) => { program = programs.get(next); });
  wrap("bindFramebuffer", function (target, next) { if (target !== this.READ_FRAMEBUFFER) bound = next; });
  // Another image in the same framebuffer may have another format.
  for (const name of ["framebufferTexture2D", "framebufferRenderbuffer", "framebufferTextureLayer"]) wrap(name, () => { if (bound) targets.delete(bound); });
  const texture = { texStorage2D: 2, texImage2D: 2, texStorage3D: 2, texImage3D: 2 };
  for (const name in texture) wrap(name, function (target, ...rest) {
    const query = { [this.TEXTURE_2D]: this.TEXTURE_BINDING_2D, [this.TEXTURE_2D_ARRAY]: this.TEXTURE_BINDING_2D_ARRAY, [this.TEXTURE_3D]: this.TEXTURE_BINDING_3D }[target] ?? this.TEXTURE_BINDING_CUBE_MAP;
    const image = this.getParameter(query);
    if (image) formats.set(image, names.get(rest[1]) ?? "0x" + rest[1]?.toString(16));
  });
  function target(gl) {
    if (!bound) return "canvas";
    if (targets.has(bound)) return targets.get(bound);
    const said = [], ask = (at, what) => gl.getFramebufferAttachmentParameter(gl.DRAW_FRAMEBUFFER, at, what);
    let samples = 1;
    for (const at of [0, 1, 2, 3].map((n) => gl.COLOR_ATTACHMENT0 + n).concat(gl.DEPTH_ATTACHMENT)) {
      const type = ask(at, gl.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE);
      if (type === gl.NONE) continue;
      const image = ask(at, gl.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME);
      if (type === gl.TEXTURE) { said.push(formats.get(image) ?? "unknown"); continue; }
      const before = gl.getParameter(gl.RENDERBUFFER_BINDING);
      gl.bindRenderbuffer(gl.RENDERBUFFER, image);
      samples = Math.max(samples, gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_SAMPLES));
      const format = gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_INTERNAL_FORMAT);
      said.push(names.get(format) ?? "0x" + format.toString(16));
      gl.bindRenderbuffer(gl.RENDERBUFFER, before);
    }
    const name = `${said.join("+") || "nothing"} x${samples}`;
    targets.set(bound, name);
    return name;
  }
  for (const name of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) wrap(name, function (mode) {
    if (!program) return;
    const points = mode === this.POINTS;
    if (!program.uses.has(points)) program.uses.set(points, new Set());
    program.uses.get(points).add(target(this));
  });
  globalThis.__programs = () => {
    const found = new Map();
    for (const { vertex, fragment, uses } of programs.values()) {
      const ways = uses.size ? uses : [[/\bgl_PointCoord\b/.test(fragment), []]];
      for (const [points, into] of ways) {
        const id = points + vertex + fragment;
        if (!found.has(id)) found.set(id, { vertex, fragment, points, name: fragment.match(/#define SHADER_NAME (.*)/)?.[1].trim() ?? "", into: new Set() });
        for (const one of into) found.get(id).into.add(one);
      }
    }
    return [...found.values()].map(({ into, ...rest }) => ({ ...rest, targets: [...into].sort() }));
  };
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
