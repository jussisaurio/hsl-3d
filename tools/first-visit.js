import { chromium } from "./browser.js";
import { execFileSync } from "node:child_process";
import { createHash, X509Certificate } from "node:crypto";
import { createSecureServer } from "node:http2";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { streamWheel, wheelSummary } from "./wheel-stream.js";
import { recipeReport } from "./recipe-trace.js";

// Where the time of a first visit goes, for one or more Pages builds in turn:
//   node tools/first-visit.js dist-pages [another/dist-pages]
//     [--runs=3] [--mbit=9] [--rtt=85] [--cpu=4] [--phone] [--again] [--light=night] [--wait=16] [--list] [--timeline] [--trace=file] [--json=file] [--query=]
//     [--zoom] dive immediately after reveal, count canvas frames and missed
//       60 Hz refreshes during input, and track pauses for ten seconds.
//       --pan adds a separate phone drag as street furniture arrives.
//       --input records wheel latency, slow events, city callbacks and existing GPU fences.
//       --wheel-hz=90 streams a one-second desktop Ctrl-wheel sweep instead of
//       the serial wheel loop. Implies --input. With --json, seen.wheelStream
//       records host times and seen.wheels records page timestamp, delivery,
//       deltaY and ctrlKey. The fourth callback column is camera distance.
//       --interrupt=7000 starts the zoom 7 s into loading. In this case
//       picture is the start of the interruption, firstDraw the wait after it.
//       (--timeline also collects phase times from a --loading-lab build)
//     [--concurrency=3,6] sets in-flight pipelines for the respective builds
//     [--recipes] for a build made by node build-pages.js --loading-lab --recipes.
//       seen.recipes.entries has sources [packed list index, effective group],
//       first request (even a zero-area warmup), first queued draw, and the
//       share of busy milliseconds up to whole. No --timeline needed.
// The server speaks HTTP/2 as GitHub Pages does, sends at --mbit in all and
// starts each answer one round trip late. Requests take turns by the urgency
// the browser gives them. It leaves out the slow start of a connection.
// Every visit gets a new profile and slightly changed shaders, since macOS
// keeps the compiled ones between runs. `picture` is when the title lifts,
// `station` when the houses around the station stand. Only the page is slowed down by
// --cpu, its workers are not. --list prints the requests of the last visit, --timeline its
// programs, workers and uploads (this costs a little time of its own).
// --again measures a second visit. It has no title, so look at `station`.
// Landmarks stand first as light copies, one batch each, then in full where the eye is near.
// --trace=file writes a recording for the performance panel of Chrome.
const flags = process.argv.slice(2);
const value = (name, fallback) => flags.find((s) => s.startsWith("--" + name + "="))?.slice(name.length + 3) ?? fallback;
const has = (name) => flags.includes("--" + name);
const builds = flags.filter((s) => !s.startsWith("--")).map((dir) => resolve(dir));
if (!builds.length) throw Error("Name a Pages build");
const concurrency = value("concurrency", "").split(",").map(Number);
const runs = +value("runs", 3), mbit = +value("mbit", 9), rtt = +value("rtt", 85), cpu = +value("cpu", 4), wait = +value("wait", 16);
if (has("pan") && !(has("zoom") && has("phone") && !has("again")))
  throw Error("--pan requires --phone --zoom on the first visit");
const wheelHz = Number(value("wheel-hz", 0));
if ((has("wheel-hz") || value("wheel-hz") !== undefined) &&
    (!has("zoom") || has("phone") || has("again") || !Number.isInteger(wheelHz) || wheelHz < 30 || wheelHz > 240))
  throw Error("--wheel-hz=30..240 requires desktop --zoom on the first visit");
const size = has("phone") ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const base = "/hsl-3d/";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".pbf": "application/x-protobuf" };

const scratch = mkdtempSync(join(tmpdir(), "hsl-visit-"));
const [key, cert] = ["key.pem", "cert.pem"].map((name) => join(scratch, name));
execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-subj", "/CN=localhost",
  "-keyout", key, "-out", cert], { stdio: "ignore" });

// Chrome trusts this one key. After waving through any other it would keep nothing in its cache.
const trusted = createHash("sha256").update(new X509Certificate(readFileSync(cert)).publicKey.export({ type: "spki", format: "der" })).digest("base64");

// One link for all answers. A slice about every 4 ms goes to the most urgent ones.
let root, sending = [], log = [], visitStart = 0;
// By the clock, since timers of a busy machine come late. What it missed by
// more than 50 ms is lost.
let pumped = performance.now();
const pump = setInterval(() => {
  const now = performance.now();
  let room = Math.floor(mbit * 125 * Math.min(50, now - pumped));
  pumped = now;
  while (room > 0 && sending.length) {
    const urgent = Math.min(...sending.map((s) => s.urgency));
    const turn = sending.filter((s) => s.urgency === urgent), each = Math.max(1200, Math.ceil(room / turn.length));
    for (const s of turn) {
      if (room <= 0) break;
      const part = s.bytes.subarray(s.at, s.at + Math.min(each, room));
      s.at += part.length;
      room -= part.length;
      s.stream.write(part);
      if (s.at < s.bytes.length) continue;
      s.stream.end();
      s.row.end = performance.now() - visitStart;
    }
    sending = sending.filter((s) => s.at < s.bytes.length && !s.stream.destroyed);
  }
}, 4);
const kept = new Map();
function read(path) {
  const full = join(root, path === base ? "index.html" : path.slice(base.length));
  if (!path.startsWith(base) || !full.startsWith(root) || !existsSync(full)) return;
  if (!kept.has(full)) {
    const type = types[extname(full)] ?? "application/octet-stream", raw = readFileSync(full);
    const zip = /javascript|css|html|json/.test(type);
    kept.set(full, { bytes: zip ? gzipSync(raw) : raw, headers: { "content-type": type, "cache-control": "max-age=600", ...(zip && { "content-encoding": "gzip" }) } });
  }
  return kept.get(full);
}
const server = createSecureServer({ key: readFileSync(key), cert: readFileSync(cert) });
server.on("stream", (stream, headers) => {
  stream.on("error", () => {});
  const path = headers[":path"].split("?")[0], found = read(path);
  const row = { path, start: performance.now() - visitStart, bytes: found?.bytes.length ?? 0, urgency: +(/u=(\d)/.exec(headers.priority)?.[1] ?? 3) };
  log.push(row);
  // The page itself also pays for the connection.
  setTimeout(() => {
    if (stream.destroyed) return;
    if (!found) { stream.respond({ ":status": 404 }); return stream.end(); }
    stream.respond({ ":status": 200, "content-length": found.bytes.length, ...found.headers });
    sending.push({ stream, row, bytes: found.bytes, at: 0, urgency: row.urgency });
  }, path === base ? 3 * rtt : rtt);
});
await new Promise((done) => server.listen(0, "localhost", done));
const origin = "https://localhost:" + server.address().port;

// Runs in the page.
function watch([salt, timeline, light, pipelines, zoom, input, stream]) {
  if (pipelines > 0) globalThis.HSL_AT_ONCE = pipelines;
  globalThis.__HSL_REPLAY__ = true;
  localStorage.setItem("hsl3d-light", light);
  const seen = (window.visit = { late: [], frames: 0 });
  if (zoom) seen.draws = [];
  let last;
  requestAnimationFrame(function beat(now) {
    seen.first ??= document.body?.classList.contains("first") ? undefined : now;
    if (seen.interrupted || document.body?.classList.contains("open")) {
      seen.open ??= now;
      if (last !== undefined && now - last > 33.4 && (zoom ? now - seen.open <= 10000 : !seen.over)) seen.late.push([Math.round(last), Math.round(now - last)]);
    }
    if (seen.open && !document.body.classList.contains("first")) seen.over ??= now;
    last = now;
    requestAnimationFrame(beat);
  });
  const tasks = (seen.tasks = []);
  if (input) {
    seen.events = [];
    seen.longFrames = [];
    seen.wheels = [];
    seen.callbacks = [];
    seen.fences = [];
    addEventListener("wheel", e => seen.wheels.push(stream ? [e.timeStamp, performance.now(), e.deltaY, e.ctrlKey] : [e.timeStamp, performance.now()]), { capture: true, passive: true });
    const request = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = callback => {
      if (!callback[Symbol.for("hsl.mapFrame")]) return request(callback);
      return request(now => {
        const start = performance.now();
        callback(now);
        if (seen.open) {
          const row = [now, start, performance.now()];
          if (stream) row.push(globalThis.hslStart?.pose?.()?.distance);
          seen.callbacks.push(row);
        }
      });
    };
    if (globalThis.GPUQueue) {
      const { onSubmittedWorkDone } = GPUQueue.prototype;
      GPUQueue.prototype.onSubmittedWorkDone = function () {
        const done = onSubmittedWorkDone.call(this);
        if (seen.open) {
          const row = [performance.now()];
          seen.fences.push(row);
          done.then(() => row.push(performance.now()), () => {});
        }
        return done;
      };
    }
    new PerformanceObserver((list) => {
      for (const { name, startTime, processingStart, processingEnd, duration } of list.getEntries())
        seen.events.push({ name, startTime, processingStart, processingEnd, duration });
    }).observe({ type: "event", buffered: true, durationThreshold: 16 });
  }
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      tasks.push([Math.round(e.startTime), Math.round(e.duration), (e.scripts ?? [])
        .filter((s) => s.duration > 15).map((s) => `${s.sourceFunctionName || s.invoker} ${s.sourceURL.split("/").pop()} ${Math.round(s.duration)}`).join(", ")]);
      if (input) seen.longFrames.push(e.toJSON());
    }
  }).observe({ type: "long-animation-frame", buffered: true });
  const gl = WebGL2RenderingContext.prototype, { linkProgram } = gl;
  // browser.js sends even the WebGPU renderer through this WebGL prototype.
  // Salting its GLSL invalidates every shipped key. Salt only the final WGSL,
  // after the normal table lookup, as in long-frames.js.
  if (globalThis.GPUDevice) {
    const { createShaderModule, createRenderPipelineAsync } = GPUDevice.prototype;
    GPUDevice.prototype.createShaderModule = function ({ code, ...rest }) {
      code = code.replace(/@fragment fn main\(i:In\)(->Result)?\{/, (head, result) => `${head}if(i.at.x< -${salt}f){return ${result ? "Result()" : ""};}`);
      code = code.replace(/@vertex fn main\(([^]*?)\)->Out\{/, (head, given) => /\bvid:u32/.test(given) ? `${head}if(vid==${salt}u){return Out();}` : `@vertex fn main(${given}${given ? "," : ""}@builtin(vertex_index)vid:u32)->Out{if(vid==${salt}u){return Out();}`);
      return createShaderModule.call(this, { ...rest, code });
    };
    seen.pipelines = [];
    // Count canvas acquisitions while the title covers the city.
    const { getCurrentTexture } = GPUCanvasContext.prototype;
    GPUCanvasContext.prototype.getCurrentTexture = function () {
      if (!seen.open) seen.frames++;
      else if (zoom) {
        // One timestamp per screen frame, even when multiple passes acquire
        // the canvas. A browser animation callback alone needn't draw the city.
        const at = document.timeline.currentTime - seen.open;
        if (at !== seen.draws.at(-1)) seen.draws.push(at);
      }
      return getCurrentTexture.call(this);
    };
    GPUDevice.prototype.createRenderPipelineAsync = async function (what) {
      const row = [Math.round(performance.now())];
      seen.pipelines.push(row);
      const made = await createRenderPipelineAsync.call(this, what);
      row.push(Math.round(performance.now()));
      return made;
    };
  }
  seen.links = [];
  gl.linkProgram = function (program) { seen.links.push(Math.round(performance.now())); linkProgram.call(this, program); };
  if (!timeline) return;
  // When each program was asked for and when it was there, when each worker
  // answered, and how much went up to the graphics card.
  const at = () => Math.round(performance.now()), { attachShader, linkProgram: link } = gl;
  const texts = new WeakMap(), parts = new WeakMap(), open = new Set();
  const { shaderSource: source } = gl;
  gl.shaderSource = function (shader, text) { texts.set(shader, text); source.call(this, shader, text); };
  gl.attachShader = function (program, shader) { parts.set(program, [...(parts.get(program) ?? []), texts.get(shader) ?? ""]); attachShader.call(this, program, shader); };
  seen.programs = [];
  gl.linkProgram = function (program) {
    link.call(this, program);
    const [v, f] = parts.get(program) ?? ["", ""];
    const own = [...(v + f).matchAll(/uniform \w+ (?:\w+ )?(\w+)/g)].map((m) => m[1])
      .filter((n) => !/^(modelMatrix|modelViewMatrix|projectionMatrix|viewMatrix|normalMatrix|cameraPosition|isOrthographic|toneMapping\w*)$/.test(n));
    const row = { asked: at(), KB: Math.round((v.length + f.length) / 1024), name: /SHADER_NAME (\S+)/.exec(f)?.[1] ?? "", own: [...new Set(own)].slice(0, 6).join(" ") };
    seen.programs.push(row);
    open.add([this, program, row]);
  };
  requestAnimationFrame(function poll() {
    for (const item of open) {
      const [ctx, program, row] = item;
      if (!ctx.isProgram(program) || ctx.getProgramParameter(program, 0x91b1)) { row.there = at(); open.delete(item); }
    }
    requestAnimationFrame(poll);
  });
  seen.uploads = {};
  const count = (kind, bytes) => { const k = Math.floor(performance.now() / 500) * 500; ((seen.uploads[k] ??= {})[kind] ??= 0); seen.uploads[k][kind] += bytes; };
  for (const name of ["texImage2D", "texSubImage2D", "texSubImage3D", "bufferData", "bufferSubData"]) {
    const call = gl[name];
    gl[name] = function (...list) {
      const data = list.find((x) => ArrayBuffer.isView(x)) ?? list.find((x) => x?.width);
      if (data) count(name.startsWith("buffer") ? "buffers" : "textures", data.byteLength ?? data.width * data.height * 4);
      return call.apply(this, list);
    };
  }
  seen.workers = [];
  globalThis.Worker = class extends Worker {
    constructor(url, options) {
      super(url, options);
      const row = { url: String(url).split("/").pop(), made: at(), answers: [] };
      seen.workers.push(row);
      this.addEventListener("message", ({ data }) => row.answers.length < 14 && row.answers.push([at(), data?.key ?? data?.kind ?? data?.mode ?? ""].join(" ")));
    }
  };
}

// What the hashed files hold.
const names = builds.map((dir) => {
  const table = readFileSync(join(dir, "index.html"), "utf8").match(/assets\/(data-\w+\.js)/)[1];
  const files = JSON.parse(readFileSync(join(dir, "assets", table), "utf8").slice("export default ".length, -1));
  return new Map(Object.entries(files).map(([name, file]) => [file, name]));
});
const rows = builds.map(() => []);
try {
  for (let run = 0; run < runs; run++) for (const [b, dir] of builds.entries()) {
    root = dir;
    const profile = mkdtempSync(join(scratch, "profile-"));
    const context = await chromium.launchPersistentContext(profile, { headless: !has("window"),
      viewport: size, deviceScaleFactor: has("phone") ? 3 : 2, hasTouch: has("phone"), isMobile: has("phone"),
      args: ["--ignore-certificate-errors-spki-list=" + trusted, "--disable-blink-features=AutomationControlled", "--use-angle=metal",
        // Playwright's own way of blocking the other hosts turns the cache off, and
        // then the workers fetch what the page already has.
        "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost"] });
    try {
      const page = await context.newPage(), errors = [];
      page.on("pageerror", (e) => errors.push(e.stack || e.message));
      page.on("console", (m) => {
        if (!/error|warn/.test(m.type())) return;
        const { url, lineNumber, columnNumber } = m.location();
        errors.push(m.text() + (url ? " at " + url + ":" + lineNumber + ":" + columnNumber : ""));
      });
      await page.addInitScript(watch, [1e6 + Math.floor(Math.random() * 1e8), has("timeline"), value("light", "day"), concurrency[b], has("zoom"), has("input") || !!wheelHz, !!wheelHz]);
      const cdp = await context.newCDPSession(page);
      const trace = [];
      if (value("trace")) {
        cdp.on("Tracing.dataCollected", ({ value }) => trace.push(...value));
        await cdp.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories:
          ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-v8.cpu_profiler", "gpu", "blink.user_timing", "toplevel"] } });
      }
      if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
      log = [];
      sending = [];
      visitStart = performance.now();
      await page.goto(origin + base + value("query", ""), { waitUntil: "commit" });
      let wheelStream;
      if (has("zoom")) {
        if (value("interrupt")) {
          await page.waitForFunction(at => performance.now() >= at, Number(value("interrupt")), { timeout: 90000 });
          await page.evaluate(() => {
            if (!document.body.classList.contains("first") || window.visit.open) throw Error("Title already gone");
            window.visit.interrupted = true;
            window.visit.open = document.timeline.currentTime;
          });
        } else await page.waitForFunction(() => window.visit?.open, null, { timeout: 90000 });
        await page.evaluate(() => { window.visit.zoomStart = performance.now() - window.visit.open; });
        if (has("phone")) {
          for (let turn = 0; turn < 4; turn++) {
            for (let step = 0; step <= 14; step++) {
              await cdp.send("Input.dispatchTouchEvent", {
                type: step ? "touchMove" : "touchStart",
                touchPoints: [-1, 1].map((sign, i) => ({ id: i + 1, x: size.width / 2 + sign * (40 + 8 * step), y: size.height / 2 })),
              });
              await page.waitForTimeout(15);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await page.waitForTimeout(160);
          }
        } else {
          await page.mouse.move(size.width / 2, size.height / 2);
          await page.keyboard.down("Control");
          try {
            if (wheelHz) wheelStream = await streamWheel(cdp, size, wheelHz);
            else for (let i = 0; i < 100; i++) {
              await page.mouse.wheel(0, -10);
              await page.waitForTimeout(15);
            }
          } finally {
            await page.keyboard.up("Control");
          }
        }
        await page.evaluate(() => { window.visit.zoomEnd = performance.now() - window.visit.open; });
        if (has("pan")) {
          // A second gesture as the street props and metro passages arrive.
          await page.waitForFunction(() => performance.now() - window.visit.open >= 4100);
          await page.evaluate(() => {
            const v = window.visit;
            v.panStart = performance.now() - v.open;
            v.panPose = window.hslStart.pose();
            v.touch = [];
            addEventListener("pointermove", e => {
              if (e.pointerType === "touch") v.touch.push([e.timeStamp, performance.now()]);
            }, { capture: true, passive: true });
          });
          for (let i = 0; i <= 42; i++) {
            await cdp.send("Input.dispatchTouchEvent", {
              type: i ? "touchMove" : "touchStart",
              touchPoints: [{ id: 1, x: size.width * 0.8 - i * 5, y: size.height / 2 }],
            });
            await page.waitForTimeout(15);
          }
          await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
          await page.evaluate(() => {
            const v = window.visit;
            v.panEnd = performance.now() - v.open;
            v.panTo = window.hslStart.pose();
          });
        }
        await page.waitForFunction(() => performance.now() - window.visit.open >= 10000);
      } else await page.waitForFunction(() => window.visit?.over, null, { timeout: 90000 });
      await page.waitForTimeout(wait * 1000);
      if (has("again")) {
        log = [];
        visitStart = performance.now();
        await page.goto(origin + base + value("query", ""), { waitUntil: "commit" });
        await page.waitForFunction(() => performance.getEntriesByName("hsl-station").length, null, { timeout: 60000 });
        await page.waitForTimeout(wait * 1000);
      }
      const seen = await page.evaluate(() => ({ ...window.visit, missingWords: globalThis.HSL_WORDS?.size, pose: globalThis.hslStart?.pose?.(), origin: performance.timeOrigin, stood: performance.getEntriesByName("hsl-monuments").map((m) => Math.round(m.startTime)),
        paint: performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
        marks: Object.fromEntries(performance.getEntriesByType("mark").filter((m) => m.name.startsWith("hsl-")).map((m) => [m.name.slice(4), Math.round(m.startTime)])) }));
      if (has("timeline")) {
        seen.phases = await page.evaluate(() => window.loadTrace);
        seen.mipmaps = await page.evaluate(() => window.mipTrace);
        const gpu = await page.evaluate(() => {
          const gl = globalThis.HSL_GL;
          return gl && {
            built: gl.built,
            drawn: gl.recipes().map(({ key }) => key),
            missed: gl.gaps().map(({ key, skips, listed, missed, there }) => ({ key, skips, listed, missed, there })),
          };
        });
        if (gpu) seen.gpu = gpu;
      }
      if (value("trace")) {
        const over = new Promise((done) => cdp.once("Tracing.tracingComplete", done));
        await cdp.send("Tracing.end");
        await over;
        writeFileSync(value("trace"), JSON.stringify({ traceEvents: trace }));
      }
      if (value("shot")) await page.screenshot({ path: value("shot") + "-" + b + "-" + run + ".png" });
      if (has("recipes")) {
        const path = readFileSync(join(dir, "index.html"), "utf8").match(/assets\/words-[\w-]+\.json/)?.[0];
        if (!path) throw Error("No shipped shader table in " + dir);
        const trace = await page.evaluate(() => globalThis.HSL_GL?.recipeTrace?.());
        seen.recipes = recipeReport(trace, JSON.parse(readFileSync(join(dir, path), "utf8")), seen.marks.whole);
        const { opening, unused, unusedShare, busy } = seen.recipes;
        console.log("Opening pipelines", opening, "unrequested", unused, "share of busy ms", Math.round(unusedShare), "of", Math.round(busy));
      }
      const open = seen.open ?? Infinity, shift = performance.timeOrigin + visitStart - seen.origin;
      for (const r of log) { r.start = Math.round(r.start + shift); r.end = Math.round((r.end ?? Infinity) + shift); }
      if (has("zoom") && !(seen.pose?.distance < 100)) throw Error("The zoom missed street level: " + JSON.stringify(seen.pose));
      const before = seen.pipelines?.filter(([asked]) => asked < open) ?? [];
      const row = { build: b, distance: Math.round(seen.pose?.distance), title: Math.round(seen.paint), skyline: seen.marks.skyline, station: seen.marks.station,
        arrived: seen.marks.arrived, linked: seen.marks.linked, outlines: seen.marks.outlines, landmarks: seen.marks.landmarks, monuments: seen.marks.monuments, picture: Math.round(open), home: Math.round(seen.over),
        requests: log.filter((r) => r.start < open).length, KB: Math.round(log.reduce((sum, r) => sum + (r.end < open ? r.bytes : 0), 0) / 1024),
        whole: seen.marks.whole, surfaces: seen.frames, missingWords: seen.missingWords, firstPipeline: before[0]?.[0],
        lastPipeline: Math.max(0, ...before.map(([, end]) => end < open ? end : 0)), links: seen.links.filter((t) => t < open).length, ...(seen.pipelines?.length && { pipelines: seen.pipelines.filter(([, there]) => there < open).length, "pipelines later": seen.pipelines.filter(([, there]) => !(there < open)).length }), // Pauses of the ten seconds after the title, as far as they exceed 50 ms.
        "over 50": seen.late.reduce((sum, [at, long]) => sum + (at < open + 10000 ? Math.max(0, long - 50) : 0), 0), "late frames": seen.late.length, longest: Math.max(0, ...seen.late.map((l) => l[1])) };
      if (seen.draws?.length) {
        if (seen.interrupted) row.firstDraw = Math.round(seen.draws[0]);
        // Include the frame spanning the first input, exclude the idle tail.
        const gaps = seen.draws.slice(1).flatMap((t, i) =>
          t > seen.zoomStart && seen.draws[i] < seen.zoomEnd ? [t - seen.draws[i]] : []);
        row.zoomFrames = gaps.length;
        row.zoomMissed60 = gaps.reduce((sum, dt) => sum + Math.max(0, Math.round(dt * .06) - 1), 0);
        row.zoomWorst = Math.round(Math.max(0, ...gaps) * 10) / 10;
      }
      if (has("pan")) {
        const { draws, panStart, panEnd, touch, panPose, panTo } = seen;
        const gaps = draws.slice(1).flatMap((t, i) => t > panStart && draws[i] < panEnd ? [t - draws[i]] : []);
        if (!touch.length || !gaps.length || panPose.x === panTo.x && panPose.z === panTo.z)
          throw Error("No street pan recorded");
        const ages = touch.map(([sent, heard]) => heard - sent).sort((a, b) => a - b);
        row.panAge95 = Math.round(ages[Math.ceil(ages.length * .95) - 1] * 10) / 10;
        row.panFrames = gaps.length;
        row.panMissed60 = gaps.reduce((sum, dt) => sum + Math.max(0, Math.round(dt * .06) - 1), 0);
        row.panWorst = Math.round(Math.max(...gaps) * 10) / 10;
      }
      if (wheelStream) {
        seen.wheelStream = wheelStream;
        Object.assign(row, wheelSummary(seen));
      }
      console.log(JSON.stringify(row));
      if (seen.stood.length) console.log("   landmarks stood at", seen.stood.join(", "));
      rows[b].push({ ...row, seen, log, errors });
      // Keep completed visits if a long matrix reaches the shared machine's timeout.
      if (value("json")) writeFileSync(value("json"), JSON.stringify(rows));
      if (errors.length) console.log("  ", [...new Set(errors)].slice(0, 6).join("\n   "));
    } finally { await context.close(); }
  }
} finally {
  clearInterval(pump);
  server.close();
  rmSync(scratch, { recursive: true, force: true });
}
const median = (list) => list.toSorted((a, b) => a - b)[list.length >> 1];
console.table(builds.map((dir, b) => Object.fromEntries(Object.keys(rows[b][0]).filter((k) => typeof rows[b][0][k] === "number" && k !== "build")
  .map((k) => [k, median(rows[b].map((r) => r[k]))]))));
if (has("list")) for (const [b, list] of rows.entries()) {
  const { log, seen } = list.at(-1);
  for (const { path, start, end, bytes, urgency } of log.toSorted((a, b) => a.start - b.start))
    console.log(String(start).padStart(6), String(end).padStart(6), String(Math.round(bytes / 1024)).padStart(5) + " KB", "u" + urgency, names[b].get(path.slice(base.length)) ?? (path.slice(base.length) || "the page"));
  console.log("late", JSON.stringify(seen.late), "\ntasks", seen.tasks.map((t) => t.join(" ")).join("\n      "));
}
if (has("timeline")) for (const [b, list] of rows.entries()) {
  const { seen, picture } = list.at(-1);
  console.log("build", b, "marks", JSON.stringify(seen.marks), "title lifts", picture);
  if (seen.gpu) {
    const { built, drawn, missed } = seen.gpu;
    const early = built.filter(([start, time]) => start + time < picture);
    console.log("WebGPU", early.length, "built before reveal,", drawn.length, "used on visit,",
      missed.filter(({ missed }) => missed >= picture).length, "first missed after reveal");
  }
  for (const p of seen.programs.toSorted((x, y) => x.asked - y.asked)) if (p.asked < picture)
    console.log("program", String(p.asked).padStart(6), String(p.there ?? "-").padStart(6), String(p.KB).padStart(4) + " KB", p.name, p.own);
  for (const w of seen.workers) console.log("worker", String(w.made).padStart(6), w.url, w.answers.join(", "));
  console.log("uploads", Object.entries(seen.uploads).map(([k, v]) => k + ": " + Object.entries(v).map(([n, x]) => n + " " + (x / 1048576).toFixed(1)).join(" ")).join("\n        "));
}
process.exit(0);
