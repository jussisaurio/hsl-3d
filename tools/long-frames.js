import { chromium } from "./browser.js";
import { build } from "vite";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { blame, summarise } from "./frame-blame.js";

// List every frame that arrived late during one ordinary visit, each with
// what held it up. About a minute a run:
//   node tools/long-frames.js [--night] [--phone] [--cold] [--runs=2]
//     [--scenes=open,rest,zoom,pan,walk,ride,snow,low,street,high,day,night,dive,away,twilight,rain,board,metro,rock,harbour,film]
//     [--root=another/checkout]
//     [--query=no-soft] [--limit=25] [--json=file] [--gate=50]
// --exact waits for the driver around every new kind of draw. That slows the
// visit down, but shows which draw cost what.
// --cold changes every shader slightly, so the graphics driver has to compile
// it as on a first visit. macOS otherwise keeps programs between runs.
// --profile=folder keeps the browser's profile there, so a second run is a
// return visit. Give both the same --cold=number. --release makes that visit
// the first one after a release, and --press=5 clicks the title away then.
// --words=file ships the table of tools/program-tour.js, as a release does, and
// --before="HSL_AT_ONCE=1" runs in the page before the app.
// At the end it lists every pipeline that was first needed after the title.
// --built=folder keeps the build there and takes it again. --scenes= only builds.
// --gpu makes the same visit with WebGPU. No picture waits for a pipeline there,
// but whatever needs one that is not built yet is left out. So it also counts the
// pictures after the title in which something was missing.
const flags = process.argv.slice(2);
const has = name => flags.some(s => s === "--" + name || s.startsWith("--" + name + "="));
const value = (name, fallback) =>
  flags.find(s => s.startsWith("--" + name + "="))?.slice(name.length + 3) ?? fallback;
const root = resolve(value("root", "."));
const limit = Number(value("limit", 25));
const runs = Number(value("runs", 1));
const seed = 1000 + Math.floor(Math.random() * 1e6);
const phone = has("phone"), night = has("night"), gpu = has("gpu");
const scenes = value("scenes", "open,zoom,pan,walk,ride,snow").split(",");
const types = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml",
  ".wasm": "application/wasm", ".woff2": "font/woff2",
};

// Only the code is built. The city itself comes from public/ (or an existing
// dist/), which saves 700 MB and most of a minute. Names stay readable.
async function bundle(outDir) {
  const { default: config } = await import(pathToFileURL(join(root, "vite.config.js")));
  await build({
    ...config, root, configFile: false, logLevel: "error",
    plugins: [...config.plugins.filter(p => !["packed-city", "local-journey-planner"].includes(p.name)), {
      name: "scene-for-names", enforce: "pre",
      transform: (code, id) => id === join(root, "main.js") ? code + "\nwindow.drawnCity = { renderer, scene };" : undefined,
    }],
    build: { ...config.build, outDir, emptyOutDir: true, copyPublicDir: false, minify: false },
  });
}

async function serve(outDir) {
  const { cityPack } = await import(pathToFileURL(join(root, "city-pack.js")));
  const pack = cityPack();
  pack.configResolved({ publicDir: join(root, "public") });
  const routes = [];
  pack.configureServer({ middlewares: { use: (path, run) => routes.push([path, run]) } });
  const kept = new Map();
  const packed = resolve(value("data", join(root, "dist")));
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(req.url.split("?")[0]);
    const send = (type, bytes) => {
      res.setHeader("Content-Type", type);
      res.setHeader("Content-Length", bytes.length);
      res.setHeader("Cache-Control", "no-store");
      res.end(bytes);
    };
    if (kept.has(path)) return send(...kept.get(path));
    const file = path === "/" ? "/index.html" : path;
    const heavy = /^\/(city|ortho|vector)\//.test(file);
    for (const dir of heavy ? [packed] : [outDir, join(root, "public")]) {
      const full = join(dir, file);
      if (!full.startsWith(dir) || !existsSync(full)) continue;
      try {
        const row = [types[extname(file)] ?? "application/octet-stream", await readFile(full)];
        kept.set(path, row);
        return send(...row);
      } catch { /* A directory. */ }
    }
    for (const [prefix, run] of routes) {
      if (!path.startsWith(prefix)) continue;
      const end = res.end;
      res.end = bytes => {
        kept.set(path, [res.getHeader("Content-Type"), bytes]);
        return end.call(res, bytes);
      };
      req.url = path.slice(prefix.replace(/\/$/, "").length);
      return run(req, res, () => { res.end = end; res.statusCode = 404; res.end(); });
    }
    res.statusCode = 404;
    res.end();
  });
  await new Promise(done => server.listen(has("profile") ? 5617 : 0, "127.0.0.1", done));
  return server;
}

// Runs in the page. Notes late frames and what was asked of the driver.
function watch({ cold, night, exact, release }) {
  globalThis.__HSL_REPLAY__ = true;
  if (release) localStorage.setItem("hsl3d-visited", "an older one");
  localStorage.setItem("hsl3d-light", night ? "night" : "day");
  const log = window.frameLog = { calls: [], gaps: [] };
  let last;
  requestAnimationFrame(function beat(now) {
    if (last !== undefined) log.gaps.push([last, now]);
    last = now;
    requestAnimationFrame(beat);
  });
  const note = (name, start, detail) => log.calls.push([name, start, performance.now() - start, detail]);
  const parse = JSON.parse;
  JSON.parse = function (text) {
    const start = performance.now(), result = parse.apply(this, arguments);
    if (performance.now() - start > 1) note("JSON.parse", start, (text.length >> 10) + " KB");
    return result;
  };
  window.pipelines = [];
  // The same for WebGPU (gpu/wgsl.js writes these heads).
  if (cold && globalThis.GPUDevice) {
    const { createShaderModule } = GPUDevice.prototype;
    GPUDevice.prototype.createShaderModule = function (about) {
      let { code } = about;
      code = code.replace(/@fragment fn main\(i:In\)(->Result)?\{/, (head, result) => `${head}if(i.at.x< -${cold}f){return ${result ? "Result()" : ""};}`);
      code = code.replace(/@vertex fn main\(([^]*?)\)->Out\{/, (head, given) => /\bvid:u32/.test(given) ? `${head}if(vid==${cold}u){return Out();}` : `@vertex fn main(${given}${given ? "," : ""}@builtin(vertex_index)vid:u32)->Out{if(vid==${cold}u){return Out();}`);
      return createShaderModule.call(this, { ...about, code });
    };
  }
  const gl = WebGL2RenderingContext.prototype;
  const sources = new WeakMap(), names = new WeakMap(), seen = new WeakMap();
  const wrap = (name, run) => {
    const original = gl[name];
    gl[name] = function (...args) { return run.call(this, (...a) => original.apply(this, a.length ? a : args), args); };
  };
  const vertexShaders = new WeakSet();
  wrap("createShader", function (run, [type]) {
    const shader = run();
    if (type === this.VERTEX_SHADER) vertexShaders.add(shader);
    return shader;
  });
  wrap("shaderSource", function (run, [shader, text]) {
    sources.set(shader, text);
    if (!cold) return run();
    const vertex = vertexShaders.has(shader);
    const at = text.lastIndexOf("void main");
    const open = text.indexOf("{", at) + 1;
    run(shader, at < 0 ? text : text.slice(0, open) +
      (vertex ? `if(gl_VertexID==-${cold})return;` : `if(gl_FragCoord.x<-${cold}.)return;`) + text.slice(open));
  });
  wrap("attachShader", function (run, [program, shader]) {
    const text = sources.get(shader) ?? "";
    const label = text.match(/#define SHADER_NAME (\S+)/)?.[1];
    // All lit shaders end in the same frame around their own body.
    const body = text.indexOf("void litMain"), main = text.slice(body < 0 ? text.lastIndexOf("void main") : body).replace(/^[^{]*\{/, "").replace(/\s+/g, " ").trim();
    const old = names.get(program);
    names.set(program, [old, label && label !== "ShaderMaterial" && label !== old ? label : null,
      /#version[^]*gl_Position\s*=/.test(text) ? null : main.slice(0, 60)].filter(Boolean).join(" "));
    run();
  });
  // Metal builds one pipeline for each program and way of drawing: formats and
  // samples of the target, blending, colour mask, coverage and vertex layout.
  // The regional map draws in a context of its own.
  const contexts = new WeakMap(), formats = new WeakMap(), attached = new WeakMap(), layouts = new WeakMap();
  const of = (gl) => {
    if (!contexts.has(gl)) contexts.set(gl, { target: null, readTarget: null, vao: null, buffer: null, mask: "", how: "", equation: "", mix: "", unit: 0, state: new Set(), units: new Map(), canvas: {} });
    return contexts.get(gl);
  };
  const kinds = new Map([[gl.BLEND, "blended"], [gl.SAMPLE_ALPHA_TO_COVERAGE, "coverage"]]);
  const mixed = (c) => { c.mix = [...c.state].sort().join(" ") + (c.state.has("blended") ? ` ${c.how} ${c.equation}` : "") + c.mask; };
  wrap("enable", function (run, [kind]) { if (kinds.has(kind)) { of(this).state.add(kinds.get(kind)); mixed(of(this)); } run(); });
  wrap("disable", function (run, [kind]) { if (of(this).state.delete(kinds.get(kind))) mixed(of(this)); run(); });
  wrap("colorMask", function (run, on) { of(this).mask = on.every(Boolean) ? "" : " writes " + on.map(Number).join(""); mixed(of(this)); run(); });
  for (const name of ["blendFunc", "blendFuncSeparate", "blendEquation", "blendEquationSeparate"])
    wrap(name, function (run, args) {
      const two = args.length < 3 ? args.flatMap(n => name === "blendFunc" ? [n] : [n, n]) : args;
      const c = of(this);
      if (/Func/.test(name)) c.how = (two.length === 2 ? [...two, ...two] : two).join("/"); else c.equation = two.slice(0, 2).join("/");
      mixed(c);
      run();
    });
  wrap("useProgram", function (run, [p]) { of(this).program = p; run(); });
  wrap("bindFramebuffer", function (run, [kind, f]) {
    if (kind !== this.READ_FRAMEBUFFER) of(this).target = f;
    if (kind !== this.DRAW_FRAMEBUFFER) of(this).readTarget = f;
    run();
  });
  wrap("bindVertexArray", function (run, [v]) { of(this).vao = v; run(); });
  const vertex = ({ vao, canvas }, at, change) => {
    const key = vao ?? canvas, row = layouts.get(key) ?? { slots: [], text: "" };
    layouts.set(key, row);
    row.slots[at] = { ...row.slots[at], ...change };
    row.text = null;
  };
  wrap("vertexAttribPointer", function (run, [at, size, type, fixed, stride]) { vertex(of(this), at, { form: [size, type, +fixed, stride].join("/") }); run(); });
  wrap("vertexAttribIPointer", function (run, [at, size, type, stride]) { vertex(of(this), at, { form: ["i" + size, type, stride].join("/") }); run(); });
  wrap("vertexAttribDivisor", function (run, [at, step]) { vertex(of(this), at, { step }); run(); });
  wrap("enableVertexAttribArray", function (run, [at]) { vertex(of(this), at, { on: true }); run(); });
  wrap("disableVertexAttribArray", function (run, [at]) { vertex(of(this), at, { on: false }); run(); });
  const layout = ({ vao, canvas }) => {
    const row = layouts.get(vao ?? canvas);
    if (!row) return "";
    return row.text ??= row.slots.map((slot, at) => slot?.on ? `${at}:${slot.form}${slot.step ? "+" + slot.step : ""}` : "").filter(Boolean).join(" ");
  };
  // The format of an image is known when its memory is ordered.
  wrap("activeTexture", function (run, [n]) { of(this).unit = n; run(); });
  wrap("bindTexture", function (run, [kind, t]) { const c = of(this); c.units.set(c.unit + "/" + kind, t); run(); });
  wrap("bindRenderbuffer", function (run, [, r]) { of(this).buffer = r; run(); });
  const image = ({ unit, units }, kind) => units.get(unit + "/" + (kind >= 0x8515 && kind <= 0x851a ? 0x8513 : kind));
  const order = (thing, format) => { if (thing) formats.set(thing, format.toString(16)); };
  wrap("texImage2D", function (run, [kind, , format]) { order(image(of(this), kind), format); run(); });
  for (const name of ["texStorage2D", "texStorage3D"]) wrap(name, function (run, [kind, , format]) { order(image(of(this), kind), format); run(); });
  wrap("renderbufferStorage", function (run, [, format]) { order(of(this).buffer, format); run(); });
  wrap("renderbufferStorageMultisample", function (run, [, samples, format]) { if (of(this).buffer) formats.set(of(this).buffer, format.toString(16) + "x" + samples); run(); });
  const attach = ({ target, readTarget }, kind, point, thing) => {
    const place = kind === 0x8ca8 ? readTarget : target;
    if (!place) return;
    if (!attached.has(place)) attached.set(place, new Map());
    if (thing) attached.get(place).set(point, thing); else attached.get(place).delete(point);
  };
  wrap("framebufferTexture2D", function (run, [kind, point, , t]) { attach(of(this), kind, point, t); run(); });
  wrap("framebufferTextureLayer", function (run, [kind, point, t]) { attach(of(this), kind, point, t); run(); });
  wrap("framebufferRenderbuffer", function (run, [kind, point, , r]) { attach(of(this), kind, point, r); run(); });
  const place = ({ target }) => target ? [...attached.get(target) ?? []].sort(([a], [b]) => a - b)
    .map(([point, thing]) => (point < 0x8d00 ? "colour " : "depth ") + (formats.get(thing) ?? "?")).join(", ") : "canvas";
  wrap("linkProgram", function (run, [p]) {
    const start = performance.now(); run(); note("link", start, names.get(p));
  });
  const met = window.pipelines, drawnTo = new WeakSet();
  let targets = 0;
  for (const name of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"])
    wrap(name, function (run, [topology]) {
      const c = of(this), { program, target, canvas } = c;
      if (!program) return run();
      if (exact && !drawnTo.has(target ?? canvas)) {
        drawnTo.add(target ?? canvas);
        note("target", performance.now(), `[${targets++}] ${this.getParameter(this.VIEWPORT).slice(2).join("x")} ${place(c)}`);
      }
      let used = seen.get(program);
      if (!used) seen.set(program, used = []);
      // Points, lines and triangles.
      const now = [place(c), c.mix, layout(c), topology > 3 ? "triangles" : topology ? "lines" : "points"], key = now.join("|");
      if (used.some(row => row.key === key)) return run();
      const near = used.map(row => now.filter((part, i) => part !== row.now[i])).sort((x, y) => x.length - y.length)[0];
      used.push({ key, now });
      // Any answer from the driver means it has finished all before it.
      if (exact) this.getError();
      const start = performance.now();
      run();
      if (exact) this.getError();
      const detail = `${names.get(program)} [${(near ?? now.slice(0, 2)).filter(Boolean).join("; ").slice(0, 160)}]`;
      met.push([program, start, near ? "new state" : "first draw", detail]);
      note(near ? "new state" : "first draw", start, detail);
    });
  const bytes = args => {
    for (const a of args) {
      if (ArrayBuffer.isView(a) || a instanceof ArrayBuffer) return a.byteLength;
      if (a && typeof a === "object" && a.width) return a.width * a.height * 4;
    }
    return 0;
  };
  for (const name of ["texImage2D", "texSubImage2D", "texSubImage3D", "texImage3D", "compressedTexSubImage2D",
    "bufferData", "bufferSubData", "texStorage2D", "texStorage3D", "renderbufferStorageMultisample", "generateMipmap"])
    if (gl[name]) wrap(name, function (run, args) {
      const start = performance.now();
      run();
      const size = /Storage/.test(name) ? args.filter(n => typeof n === "number").slice(-2).join("x") : bytes(args);
      if (typeof size === "string" || size > 65536 || performance.now() - start > .5)
        note(name, start, size);
    });
  for (const name of ["getProgramParameter", "getProgramInfoLog", "getUniformLocation", "getActiveUniform", "readPixels",
    "finish", "getError", "checkFramebufferStatus", "clientWaitSync", "getQueryParameter", "getBufferSubData"])
    wrap(name, function (run, args) {
      const start = performance.now(), result = run();
      if (performance.now() - start > 1) note("wait " + name, start, names.get(args[0]));
      return result;
    });
}

// The same for WebGPU, where shaders and pipelines are asked for on the device.
function watchCard() {
  const device = globalThis.GPUDevice?.prototype, codes = new WeakMap(), met = window.pipelines, log = window.frameLog;
  if (!device) return;
  const { createShaderModule } = device;
  device.createShaderModule = function (asked) {
    const { code } = asked, module = createShaderModule.call(this, asked);
    // Named after its last functions of its own.
    codes.set(module, asked.label || [...code.matchAll(/^fn (\w+?)_?\(/gm)].map(([, name]) => name).filter((name) => name !== "main").slice(-3).join(" ") || code.slice(0, 60).replace(/\s+/g, " "));
    return module;
  };
  for (const name of ["createRenderPipelineAsync", "createRenderPipeline", "createComputePipelineAsync", "createComputePipeline"]) {
    const make = device[name];
    device[name] = function (asked) {
      const start = performance.now(), made = make.call(this, asked);
      const detail = [asked.vertex, asked.fragment, asked.compute].filter(Boolean).map(({ module }) => codes.get(module)).join(" / ") +
        ` [${(asked.fragment?.targets ?? []).map((t) => t?.format + (t?.blend ? " blended" : "")).join(", ")}, ${asked.multisample?.count ?? 1} samples]`;
      const row = [made, start, "pipeline", detail];
      met.push(row);
      const ready = () => {
        const ms = performance.now() - start;
        row[2] = `pipeline, ready after ${ms.toFixed(0)} ms`;
        log.calls.push([/Async/.test(name) ? "pipeline" : "wait " + name, start, ms, detail]);
      };
      if (made.then) made.then(ready, () => { row[2] = "pipeline that was refused"; }); else ready();
      return made;
    };
  }
  // How many draws the last picture went without.
  const gone = window.leftOut = [];
  requestAnimationFrame(function look(now) {
    const missing = window.drawnCity?.renderer.getContext().missing ?? 0;
    gone.push([now, missing]);
    requestAnimationFrame(look);
  });
}

async function climb(page, size, way, count) {
  await page.mouse.move(size.width * .5, size.height * .55);
  // Plain wheel steps pan. Control turns them into a pinch.
  await page.keyboard.down("Control");
  for (let i = 0; i < count; i++) {
    await page.mouse.wheel(0, way * 20);
    await page.waitForTimeout(16);
  }
  await page.keyboard.up("Control");
  await page.waitForTimeout(4000);
}
// A button may be folded away on a narrow page.
const tap = async (page, name) => {
  await page.waitForSelector(name, { state: "attached" });
  await page.evaluate((name) => document.querySelector(name).click(), name);
};
// Where the opening view shows the station square.
const station = ({ width, height }) => width > height ? [.407, .539] : [.33, .545];
async function pinch(page, size, [u, v], way, count) {
  await page.mouse.move(size.width * u, size.height * v);
  await page.keyboard.down("Control");
  for (let i = 0; i < count; i++) {
    await page.mouse.wheel(0, way * 20);
    await page.waitForTimeout(24);
  }
  await page.keyboard.up("Control");
}
async function hail(page, seed) {
  await page.evaluate(seed => {
    // Seed only the synchronous choice of mode and vehicle.
    window.addEventListener("keydown", () => {
      const random = Math.random;
      let left = 2;
      Math.random = () => { if (!--left) Math.random = random; return seed; };
      setTimeout(() => { Math.random = random; }, 0);
    }, { capture: true, once: true });
  }, seed);
  await page.keyboard.press("r");
}
async function press(page, day) {
  const now = await page.evaluate(() => document.body.classList.contains("day"));
  assert.notEqual(now, day, "The map already shows " + (day ? "day" : "night"));
  // Reduced motion changes the light at once.
  if (has("still")) await page.emulateMedia({ reducedMotion: "reduce" });
  // The profiler can hold up a throttled page for a moment when it starts.
  await page.waitForTimeout(700);
  await page.evaluate(() => { window.frameLog.gaps.length = 0; });
  await page.evaluate(() => {
    const { classList } = document.body, was = classList.contains("day"), start = window.pressedAt = performance.now();
    new MutationObserver((_, seen) => {
      if (classList.contains("day") === was) return;
      window.lightShown = performance.now() - start;
      seen.disconnect();
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  });
  await page.click("#lighting");
  await page.waitForTimeout(14000);
  assert.equal(await page.evaluate(() => document.body.classList.contains("day")), day);
}

const steps = {
  async open(page, url) {
    await page.goto(url);
    if (has("press")) {
      await page.waitForTimeout(1000 * value("press"));
      await page.mouse.click(700, 400);
    }
    await page.waitForFunction(() => window.titleLeft, null, { timeout: 100000 });
    await page.waitForTimeout(6000);
  },
  // Look at the city without touching it: the time for work ahead.
  async rest(page) {
    await page.waitForTimeout(15000);
  },
  async zoom(page, _, size) {
    await page.click("#home").catch(() => {});
    await page.waitForTimeout(600);
    await page.mouse.move(size.width * .5, size.height * .55);
    for (const [dir, count] of [[1, 45], [-1, 90], [1, 60], [-1, 60]]) {
      for (let i = 0; i < count; i++) {
        await page.mouse.wheel(0, dir * 45);
        await page.waitForTimeout(10);
      }
      await page.waitForTimeout(700);
    }
  },
  // Where the light is switched: just above the roofs, on foot, or high up.
  async low(page, _, size) { await climb(page, size, -1, 23); },
  async street(page) {
    // A narrow page hides the button.
    await page.evaluate(() => document.querySelector("#mode-walk").click());
    await page.waitForTimeout(6000);
  },
  async high(page, _, size) { await climb(page, size, 1, 4); },
  // Press the switch and look on until the new light has settled.
  day: (page) => press(page, true),
  night: (page) => press(page, false),
  async pan(page, _, size) {
    for (let k = 0; k < 6; k++) {
      const x = size.width * (k % 2 ? .3 : .7), y = size.height * .6;
      await page.mouse.move(x, y);
      await page.mouse.down();
      for (let i = 0; i <= 24; i++) {
        await page.mouse.move(x + (k % 2 ? 1 : -1) * size.width * .4 * i / 24, y + (k > 2 ? 6 : -4) * i);
        await page.waitForTimeout(12);
      }
      await page.mouse.up();
      await page.waitForTimeout(250);
    }
    await page.waitForTimeout(800);
  },
  async walk(page) {
    await page.click("#mode-walk");
    await page.waitForTimeout(1200);
    await page.keyboard.down("Shift");
    for (const turn of ["d", "a", "a"]) {
      await page.keyboard.down("w");
      await page.waitForTimeout(1700);
      await page.keyboard.down(turn);
      await page.waitForTimeout(700);
      await page.keyboard.up(turn);
    }
    await page.waitForTimeout(800);
    await page.keyboard.up("w");
    await page.keyboard.up("Shift");
    await page.keyboard.press("Escape");
  },
  async ride(page) {
    for (const seed of [.48, 0, .95]) {
      await hail(page, seed);
      await page.waitForTimeout(2800);
    }
  },
  // Board a tram, look on, and leave it again.
  async board(page) {
    await tap(page, "#home");
    await page.waitForTimeout(3000);
    await hail(page, .48);
    await page.waitForTimeout(7000);
    await tap(page, "#ride-leave");
    await page.waitForTimeout(6000);
  },
  // Choose a metro under the centre, look at it, take a seat in the rock, leave.
  async metro(page) {
    await tap(page, "#home");
    await page.waitForTimeout(3000);
    await tap(page, "#search");
    await page.waitForSelector("#finder:not([hidden]) input");
    await page.fill("#finder input", "metro ");
    await page.locator("#results [data-mode=metro]", { hasText: value("train", "50-207") }).first().click();
    await page.waitForTimeout(6000);
    console.log("  boards at", ((await page.evaluate(() => performance.now())) / 1000).toFixed(1), "s");
    await tap(page, "#seat");
    await page.waitForTimeout(12000);
    await tap(page, "#ride-leave");
    await page.waitForTimeout(5000);
  },
  // Out of the rock into the open: --query="ride=metro&line=M2&view=seat".
  async rock(page) {
    await page.waitForTimeout(48000);
  },
  // From the opening view down to the station square in one pinch.
  async dive(page, _, size) {
    await tap(page, "#home");
    await page.waitForTimeout(3000);
    await pinch(page, size, station(size), -1, 58);
    await page.waitForTimeout(5000);
  },
  // Over the city to a district that nobody has looked at yet, and down.
  async away(page, _, size, place = value("place", "Pasila")) {
    await tap(page, "#home");
    await page.waitForTimeout(2000);
    await tap(page, "#search");
    await page.waitForSelector("#finder:not([hidden]) input");
    await page.fill("#finder input", place);
    await page.waitForTimeout(900);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(7000);
    await pinch(page, size, [.5, .5], -1, 30);
    await page.waitForTimeout(5000);
  },
  // To the ferries and the market.
  harbour: (page, url, size) => steps.away(page, url, size, "Kauppatori"),
  // Its cameras see places and lenses that no visitor chooses.
  async film(page) {
    await page.evaluate(() => document.querySelector("#flyover").click());
    await page.waitForTimeout(20000);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(1500);
  },
  // Through all lights of a day with the sky dial.
  async twilight(page) {
    await tap(page, "#clock");
    await page.waitForSelector("#sky-dial .sky-presets button");
    await page.waitForTimeout(2500);
    for (const name of ["Golden hour", "Blue hour", "Night", "Noon"]) {
      await page.evaluate((name) => [...document.querySelectorAll("#sky-dial .sky-presets button")].find((b) => b.textContent === name).click(), name);
      await page.waitForTimeout(7000);
    }
    await tap(page, "#clock");
  },
  async rain(page) {
    await tap(page, "#trips");
    await tap(page, '#excursion [data-go="weather"]');
    await page.waitForSelector("#excursion.wx");
    for (const mode of ["rain", "off"]) {
      await tap(page, `#excursion [data-go="${mode}"]`);
      await page.waitForTimeout(6000);
    }
  },
  async snow(page) {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(600);
    await page.keyboard.press("g");
    await page.click('#excursion [data-go="weather"]');
    await page.waitForSelector("#excursion.wx");
    for (const mode of ["snow", "off"]) {
      await tap(page, `#excursion [data-go="${mode}"]`);
      await page.waitForTimeout(6000);
    }
  },
};

async function traced(session, page, run) {
  const events = [];
  const collect = ({ value }) => { for (const e of value) events.push(e); };
  session.on("Tracing.dataCollected", collect);
  await session.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: {
    recordMode: "recordAsMuchAsPossible",
    includedCategories: ["toplevel", "devtools.timeline", "v8", "gpu", "gpu.angle", "blink.user_timing",
      "disabled-by-default-v8.cpu_profiler", "disabled-by-default-gpu.angle"],
  } });
  // Drop what happened between two scenes, and the start of the profiler.
  // It can stop a throttled page for a third of a second.
  await page.waitForTimeout(phone || has("slow") ? 1200 : 300);
  await page.evaluate(() => { if (window.frameLog) window.frameLog.gaps.length = window.frameLog.calls.length = 0; });
  let failure;
  try { await run(); } catch (error) { failure = error; }
  const end = await page.evaluate(() => {
    performance.mark("frame-clock:" + performance.now());
    const { calls, gaps } = window.frameLog;
    return { calls: calls.splice(0), gaps: gaps.splice(0) };
  });
  const done = new Promise(resolve => session.once("Tracing.tracingComplete", resolve));
  await session.send("Tracing.end");
  await done;
  session.off("Tracing.dataCollected", collect);
  if (failure) throw failure;
  return { events, ...end };
}

const outDir = has("built") ? resolve(value("built")) : await mkdtemp(join(tmpdir(), "hsl-frames-"));
let server, browser;
try {
  if (!existsSync(join(outDir, "index.html"))) await bundle(outDir);
  if (has("words")) await writeFile(join(outDir, "__words"), await readFile(value("words")));
  server = await serve(outDir);
  const url = `http://127.0.0.1:${server.address().port}/?` + [value("query"), gpu && "webgpu"].filter(Boolean).join("&");
  const size = phone ? { width: 390, height: 844 } : { width: 1512, height: 945 };
  const report = [], faults = new Set();
  for (let k = 0; k < runs && scenes[0]; k++) {
    // A new process per run also empties Chrome's own store of programs.
    const start = { args: ["--ignore-gpu-blocklist",
      // The opening shot stays away from automated browsers.
      "--disable-blink-features=AutomationControlled"] };
    // Only a touch screen gets what phones get.
    const shape = { viewport: size, deviceScaleFactor: phone ? 3 : 2, isMobile: phone, hasTouch: phone };
    browser = has("profile") ? await chromium.launchPersistentContext(resolve(value("profile")), { ...start, ...shape }) : await chromium.launch(start);
    const page = await browser.newPage(has("profile") ? undefined : shape);
    page.setDefaultTimeout(15000);
    await page.route(/digitraffic\.fi/, route => route.abort());
    await page.routeWebSocket(/digitraffic\.fi/, socket => socket.close());
    // Said at once, because a page that fails may never leave the title.
    page.on("pageerror", error => { console.log("FAULT " + error.message); faults.add(error.stack ?? error.message); });
    page.on("console", message => {
      if (/Shader Error|VALIDATE_STATUS|WebGL: INVALID|GL_INVALID|GPUValidationError|WGSL|\[Invalid |device (?:was|is) lost/i.test(message.text())) faults.add(message.text().slice(0, 300));
    });
    const session = await page.context().newCDPSession(page);
    if (phone || has("slow")) {
      await session.send("Emulation.setHardwareConcurrencyOverride", { hardwareConcurrency: 4 });
      await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    }
    await page.addInitScript(() => {
      new MutationObserver((_, seen) => {
        const c = document.body?.classList;
        // Gone by itself, clicked away, or never there.
        if (!c || document.readyState === "loading" || (c.contains("first") && !c.contains("open"))) return;
        window.titleLeft = performance.now();
        seen.disconnect();
      }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    });
    if (has("words")) await page.addInitScript(() => { globalThis.__hslWords = fetch("/__words").then((answer) => answer.json()); });
    if (has("before")) await page.addInitScript(value("before"));
    await page.addInitScript(watch, { cold: has("cold") ? Number(value("cold")) || seed : 0, night, exact: has("exact"), release: has("release") });
    if (gpu) await page.addInitScript(watchCard);
    for (const scene of scenes) {
      assert(steps[scene], "Unknown scene " + scene);
      const trace = await traced(session, page, () => steps[scene](page, url, size));
      if (value("trace")) await writeFile(`${value("trace")}-${scene}-${k}.json`, JSON.stringify(trace));
      if (value("shots")) await page.screenshot({ path: `${value("shots")}-${scene}-${k}.png` });
      const frames = blame(trace, limit);
      report.push({ run: k, scene, ...frames });
      console.log(summarise(scene, frames));
      if (has("exact")) for (const [name, start, , detail] of trace.calls) if (name === "target") console.log(`TARGET ${start.toFixed(0)} ms ${detail}`);
      const gaps = frames.late.map(f => f.gap);
      console.log(`== ${scene}: worst ${Math.max(0, ...gaps).toFixed(0)} ms, late time ${gaps.reduce((a, b) => a + b, 0).toFixed(0)} ms, longest frame ${Math.max(0, ...trace.gaps.map(([a, b]) => b - a)).toFixed(0)} ms, on the screen ${frames.stops.length} stops of ${frames.shown} pictures, longest ${Math.max(0, ...frames.stops.map(s => s.gap)).toFixed(0)} ms` +
        (/^(day|night)$/.test(scene) ? `, pressed at ${(await page.evaluate(() => window.pressedAt / 1000)).toFixed(2)} s, new light after ${(await page.evaluate(() => window.lightShown))?.toFixed(0)} ms` : "") +
        (scene === "open" ? `, title left at ${(await page.evaluate(() => window.titleLeft))?.toFixed(0)} ms, busy in all: page ${(frames.busy.page / 1000).toFixed(1)} s, driver ${(frames.busy.driver / 1000).toFixed(1)} s` : ""));
    }
    const stages = await page.evaluate(() => performance.getEntriesByType("mark").filter(({ name }) => name.startsWith("hsl-ahead"))
      .map(({ name, startTime }) => `${name.slice(11)} ${(startTime / 1000).toFixed(1)}`));
    if (stages.length) console.log("Under the title, from second: " + stages.join(", "));
    // What the driver built while somebody looked on, and for which object.
    const met = await page.evaluate((gpu) => {
      if (gpu) return window.pipelines.filter(([, at]) => at > window.titleLeft).map(([, at, kind, detail]) => [at, kind, "", detail]);
      const { renderer, scene } = window.drawnCity, owners = new Map();
      scene.traverse((o) => {
        const up = [];
        for (let q = o; q && q !== scene; q = q.parent) if (q.name) up.push(q.name);
        for (const m of [o.material].flat())
          for (const p of m ? renderer.properties.get(m).programs?.values() ?? [] : [])
            if (!owners.has(p.program)) owners.set(p.program, up.join(" < ") || Object.keys(o.geometry.attributes).join());
      });
      return window.pipelines.filter(([, at]) => at > window.titleLeft).map(([p, at, kind, detail]) => [at, kind, owners.get(p) ?? "not in the scene", detail]);
    }, gpu);
    console.log(`${met.length} pipelines after the title`);
    for (const [at, kind, owner, detail] of met) console.log(`  ${(at / 1000).toFixed(2)} s ${kind}${owner && ", " + owner}: ${detail}`);
    if (gpu) {
      const { asked, holes } = await page.evaluate(() => {
        const holes = [];
        let since;
        for (const [at, missing] of window.leftOut) {
          if (at < window.titleLeft) continue;
          if (missing && !since) holes.push(since = { at, until: at, pictures: 0, most: 0 });
          if (!missing) { if (since) since.until = at; since = undefined; } else { since.until = at; since.pictures++; since.most = Math.max(since.most, missing); }
        }
        return { asked: !!window.drawnCity?.renderer.getContext().device, holes };
      });
      if (!asked) faults.add("Was asked for WebGPU and drew without it");
      console.log(`${holes.reduce((sum, h) => sum + h.pictures, 0)} pictures after the title without something, longest for ${Math.max(0, ...holes.map((h) => h.until - h.at)).toFixed(0)} ms`);
      for (const { at, until, pictures, most } of holes) console.log(`  ${(at / 1000).toFixed(2)} s, ${pictures} pictures in ${(until - at).toFixed(0)} ms without up to ${most} draws`);
    }
    await browser.close();
    browser = undefined;
  }
  if (value("json")) await writeFile(value("json"), JSON.stringify(report));
  const worst = Math.max(0, ...report.flatMap(r => [...r.late, ...r.stops].map(f => f.gap)));
  const total = report.reduce((sum, r) => sum + r.late.length, 0);
  console.log(`${total} late frames in ${runs} run${runs > 1 ? "s" : ""}, longest ${worst.toFixed(0)} ms`);
  assert.deepEqual([...faults], []);
  if (value("gate")) assert(worst <= Number(value("gate")), "A frame took " + worst.toFixed(0) + " ms");
} finally {
  await browser?.close();
  server?.close();
  server?.closeAllConnections();
  if (!has("built")) await rm(outDir, { recursive: true });
}
