import { previewDir, timing } from "../release-timing.js";
import { opticsLab, reportOptics } from "../optics-lab.js";
import { countDraws, sampleDevice, joinLoad } from "../gesture-load.js";
import { beginTrace, finishTrace } from "./gesture-trace.js";
import { regionalTimer } from "../regional-timer.js";
import { measure, checkBudget, gestureGpu, limits } from "../perf-budget.js";
import { chromium } from "playwright";
import { gpuStages, stageNames } from "../gpu-stages.js";
import { gunzipSync } from "node:zlib";
import { mkdtemp, rm, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build, createServer, preview } from "vite";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
const flags = process.argv.slice(2),
  slow = flags.includes("--slow"),
  profile = flags.includes("--profile");
const stageTiming = flags.includes("--gpu-stages");
const costs = ["--survey-depth-cost", "--survey-light-cost", "--survey-cost", "--world-cost", "--tree-cost", "--optics", "--raster-cost"].filter(k => flags.includes(k));
assert(costs.length + Number(stageTiming) <= 1, "Choose one GPU experiment");
const handoff = flags.includes("--handoff");
if (handoff)
  assert(slow && flags.includes("--stress") && costs.length, "Handoff requires --stress --slow and a scene cost experiment");
let outDir;
if (stageTiming || costs.length) {
  const sceneCost = costs.includes("--survey-depth-cost") || costs.includes("--survey-light-cost") || costs.includes("--survey-cost") || costs.includes("--world-cost") || costs.includes("--tree-cost");
  assert(flags.includes("--monitor") && (!slow || sceneCost) && !profile && !flags.includes("--gate") &&
    !flags.includes("--temporal"), "Use --monitor outside release checks. Only survey, world and tree experiments support --slow");
  outDir = await mkdtemp(join(tmpdir(), "hsl-gestures-"));
  await build({
    build: {outDir, emptyOutDir: true},
    logLevel: "error",
    plugins: [{ name: "gesture-gpu", enforce: "pre", transform: stageTiming ? gpuStages : opticsLab }],
  });
}
const packaged = flags.includes("--pages");
const aliases = new Map(), assets = new Map();
function recordTransfer(path, bytes) {
  const name = aliases.get(path) ?? path;
  const a = assets.get(name) || [0, 0];
  a[0] += bytes;
  a[1]++;
  assets.set(name, a);
}
// A Pages fetch can emit browser response events for the network leg
// and the worker reply, even for cached replies. Count local HTTP bodies
// at the server, including speculative reads made only by the worker.
const transferMeter = {
  name: "pages-transfer-meter",
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      // Vite strips the base path in its subsequent middleware. Observe
      // the original URL and compressed body chunks, including responses
      // with no Content-Length. Preserve Node's callback overloads.
      const path = req.url.split("?")[0];
      let bytes = 0;
      for (const method of ["write", "end"]) {
        const send = res[method];
        res[method] = function (chunk, encoding) {
          if (typeof chunk === "string")
            bytes += Buffer.byteLength(chunk, typeof encoding === "string" ? encoding : undefined);
          else if (chunk?.byteLength) bytes += chunk.byteLength;
          return send.apply(this, arguments);
        };
      }
      res.once("finish", () => {
        if (req.method !== "GET" || res.statusCode !== 200) return;
        recordTransfer(path, bytes);
      });
      next();
    });
  },
};
const artifactDir = packaged && previewDir === "dist" ? "dist-pages" : previewDir;
if (packaged) {
  assert(!profile && !outDir, "Pages needs an unmodified artifact");
  // Resolve the hashed URLs outside Chrome so the same photo coverage
  // and transfer checks apply to both the standalone and Pages builds.
  const manifest = (await readdir(artifactDir + "/assets")).find(f => f.startsWith("data-"));
  const text = readFileSync(join(artifactDir, "assets", manifest), "utf8");
  const paths = JSON.parse(text.slice("export default ".length, -1));
  const photos = {};
  for(const name of ["/ground.pack","/west-ground.pack","/east-ground.pack"])
    if(paths[name]) Object.assign(photos,JSON.parse(gunzipSync(readFileSync(join(artifactDir,paths[name])))));
  for (const [name, path] of Object.entries({...paths, ...photos}))
    aliases.set("/hsl-3d/" + path, name);
}
const server = profile
  ? await createServer({
      server: { port: 4186, hmr: false },
      plugins: [
        {
          name: "measure-map",
          enforce: "pre",
          transform(src, id) {
            if (!id.endsWith("/main.js")) return;
            const marks = [
              "const feed = read(now,",
              "let v = vehicles.find((a) => a.id === selected);",
              "if (rideFrame !== 1 && now - lastTiles > tileInterval)",
              "const bearing = cab",
              "updateStops(street.x, street.z, street.range);",
              "const pedestrians = updateCrowd(street.x",
              "cars = updateTraffic",
              "if (!regional) updateStreet",
              "if (!regional) updateSun",
              "models.instruments(",
              "renderCity(renderer",
              "draw(activePath, v, inRange);",
              "if (now > 2700",
            ];
            const start = src.indexOf("function frame(now) {");
            let body = src
              .slice(start)
              .replace(
                "function frame(now) {",
                "function frame(now) {const point=window.markStage;point(0);",
              );
            marks.forEach((s, i) => {
              assert.ok(body.includes(s), s);
              body = body.replace(s, "point(" + (i + 1) + ");" + s);
            });
            return src.slice(0, start) + body;
          },
        },
      ],
    })
  : await preview({
      ...(packaged ? { configFile: false, base: "/hsl-3d/", plugins: [transferMeter] } : {}),
      build: { outDir: outDir ?? artifactDir },
      preview: { port: 4186 },
    });
if (profile) await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1512, height: 945 },
    deviceScaleFactor: 2,
  });
  const context = page.context(),
    session = await context.newCDPSession(page),
    cdp = (key, p) => session.send(key, p);
  const errors = [];
  const previewOrigin = new URL(server.resolvedUrls.local[0]).origin;
  context.on("response", (r) => {
    const url = new URL(r.url());
    if (!r.ok() || url.protocol === "data:") return;
    if (packaged && url.origin === previewOrigin) return;
    recordTransfer(url.pathname, Number(r.headers()["content-length"] || 0));
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (/Shader Error|Tile unavailable|WebGL: INVALID/.test(m.text()))
      errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript(rush => {
    globalThis.__HSL_REPLAY__ = true;
    if (rush) {
      const morning = Date.parse("2026-02-02T06:00:00Z");
      Date.now = () => morning + Math.floor(performance.now());
    }
  }, flags.includes("--rush"));
  if (slow) {
    await cdp("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  function monitorInput() {
    let current, previous, firstWheel, pinchDelta = 0;
    window.records = [];
    window.uploads = [];
    window.longTasks = [];
    new PerformanceObserver(list=>{
      for (const {startTime,duration} of list.getEntries()) window.longTasks.push([startTime,duration]);
    }).observe({type:"longtask",buffered:true});
    if (location.search.includes("inspect")) {
      // Identify stalls without extra synchronous GL calls during a gesture.
      const proto = WebGL2RenderingContext.prototype;
      const source = proto.shaderSource, attach = proto.attachShader;
      const snippets = new WeakMap(), programs = new WeakMap();
      proto.shaderSource = function(shader, code) {
        const flags = code.match(/^#define (?:CABIN|CARRIAGE|GLAZING|ROUTE_SIGN|EMU|ARTICULATED|VESSEL|PREVIEW|USE_INSTANCING|PORT_APRON|DECK)\b.*/gm) ?? [];
        snippets.set(shader, flags.join(" ") + " " + code.split("void main").at(-1).replace(/\s+/g," ").slice(0,100));
        return source.call(this, shader, code);
      };
      proto.attachShader = function(program, shader) {
        programs.set(program, [...(programs.get(program) ?? []), snippets.get(shader)]);
        return attach.call(this, program, shader);
      };
      for (const k of [
        "texSubImage2D",
        "texImage2D",
        "generateMipmap",
        "bufferData",
        "compileShader",
        "getProgramInfoLog",
        "getProgramParameter",
        "getActiveUniform",
        "getUniformLocation",
        "texStorage2D",
        "drawElementsInstanced",
        "drawArraysInstanced",
        "drawArrays",
        "drawElements",
      ]) {
        const gl = WebGL2RenderingContext.prototype,
          orig = gl[k];
        gl[k] = function (...args) {
          const s = performance.now(),
            r = orig.apply(this, args),
            dt = performance.now() - s;
          if (dt > 1 || k === "getProgramInfoLog")
            window.uploads.push([
              window.phase,
              k,
              Math.round(s),
              +dt.toFixed(2),
              args.at(-1)?.width || args.at(-1)?.byteLength || args[4],
              args.at(-1)?.src?.split("/").pop(),
              programs.get(args[0]),
            ]);
          return r;
        };
      }
    }
    window.markStage = (n) => {
      const t = performance.now();
      if (!n) current = new Array(14).fill(0);
      else current[n - 1] = +(t - previous).toFixed(2);
      previous = t;
    };
    window.addEventListener(
      "wheel",
      (e) => {
        firstWheel ??= e.timeStamp;
        if (e.ctrlKey) pinchDelta += e.deltaY * 0.01;
      },
      { capture: true, passive: true },
    );
    const raf = requestAnimationFrame;
    window.requestAnimationFrame = (f) =>
      raf((t) => {
        const start = performance.now();
        f(t);
        if (
          current ||
          (String(f).includes("requestAnimationFrame(") &&
            String(f).includes("#fps"))
        ) {
          const end = performance.now();
          window.records.push({
            t,
            start,
            phase: window.phase,
            ms: end - start,
            delay: firstWheel ? end - firstWheel : 0,
            pinchDelta,
            stages: current,
          });
          pinchDelta = 0;
          current = firstWheel = null;
        }
      });
  }
  // Install the regional timer first so the gesture recorder still sees
  // the original frame callback. Separate init scripts have no order guarantee.
  if (flags.includes("--atlas")) {
    await page.addInitScript({ content: `(${regionalTimer})(); (${monitorInput})();` });
  } else await page.addInitScript(monitorInput);
  const load = flags.includes("--load");
  if (load) {
    assert(flags.includes("--monitor") && !flags.includes("--gate"), "Draw tracing requires --monitor outside the release gate");
    await page.addInitScript(countDraws);
  }
  await page.goto(
    server.resolvedUrls.local[0] +
      "?flyover=day" +
      (flags.includes("--temporal") ? "&temporal" : "") +
      (flags.includes("--inspect") ? "&inspect" : "") +
      (flags.includes("--monitor") ? "&perf" : ""),
  );
  if (flags.includes("--temporal")) {
    assert(!slow && !flags.includes("--gate") && flags.includes("--monitor"),
      "Temporal diagnostics require --monitor and run separately from the native release gate");
    await page.waitForFunction(() => performance.getEntriesByType("resource")
      .some(r => /\/temporal[-.]/.test(r.name)));
  }
  await page.click("#home");
  await page.waitForTimeout(5000);
  assert.match(await page.evaluate(() => navigator.platform), /Mac/);
  const heap = async () => {
    const { usedSize, backingStorageSize } = await cdp("Runtime.getHeapUsage");
    return [usedSize, backingStorageSize].map((n) => Math.round(n / 1048576));
  };
  await cdp("HeapProfiler.collectGarbage");
  const heapStart = await heap();
  console.log("heap start MB", heapStart);
  if (profile) {
    await cdp("Profiler.enable");
    await cdp("Profiler.start");
    await cdp("HeapProfiler.startSampling", {
      samplingInterval: 32768,
      includeObjectsCollectedByMajorGC: true,
      includeObjectsCollectedByMinorGC: true,
    });
  }
  let origin;
  const trace = flags.includes("--trace");
  if (trace) {
    assert(!flags.includes("--gate"), "Run task tracing separately from release timings");
    origin = await beginTrace(page, cdp);
  }
  if (flags.includes("--hot")) {
    await cdp("Performance.enable");
    await cdp("Profiler.enable");
    await cdp("Profiler.setSamplingInterval", {interval:500});
    await cdp("Profiler.start");
    origin = (await cdp("Performance.getMetrics")).metrics.find(m=>m.name==="NavigationStart").value;
  }
  const stopLoad = load && process.platform === "darwin"
    ? sampleDevice(await page.evaluate(() => performance.timeOrigin)) : () => [];
  const wheel = (dx, dy, pinch) =>
    cdp("Input.dispatchMouseEvent", {
      type: "mouseWheel",
      x: flags.includes("--stress") ? 946 : 756,
      y: flags.includes("--stress") ? 525 : 472,
      deltaX: dx,
      deltaY: dy,
      modifiers: pinch ? 2 : 0,
    });
  for (const [phase, x, y] of [
    ["pan", 1300, 360],
    ["back", -1300, -360],
    ["pinch", 0, -285],
    ...(flags.includes("--stress")
      ? [
          ["reverse", 0, 285],
          ["dive", 0, -285],
          ["reverse2", 0, 285],
          ["dive2", 0, -285],
        ]
      : []),
    ["street", 340, -60],
    ["out", 0, 285],
    ["region", 0, 158],
    ["return", 0, -158],
    ["repeat", 0, 158],
    ["reenter", 0, -158],
  ]) {
    await page.evaluate((p) => (window.phase = p), phase);
    const start = performance.now(),
      events = [];
    let prev = 0;
    for (let i = 1; i <= 90; i++) {
      const u = i / 90,
        v = 1 - (1 - u) ** 3 * (1 + 3 * u),
        d = v - prev;
      prev = v;
      events.push(
        wheel(d * x, d * y * (flags.includes("--deep") && !x ? 2 : 1), !x),
      );
      await new Promise((r) =>
        setTimeout(r, Math.max(0, start + (i * 1000) / 90 - performance.now())),
      );
    }
    await Promise.all(events);
    await page.waitForTimeout(380);
    console.log(
      phase,
      await page.evaluate(() => [
        document.querySelector("#scale").innerText,
        document.body.classList.contains("regional"),
      ]),
      await heap(),
    );
  }
  const device = stopLoad();
  const { rows, uploads, longTasks, timeOrigin } = await page.evaluate(() => ({
    timeOrigin: performance.timeOrigin,
    rows: window.records,
    uploads: window.uploads,
    longTasks: window.longTasks,
  }));
  if (trace) await finishTrace(session,cdp,origin,rows);
  if (flags.includes("--atlas")) {
    const frames = await page.evaluate(() => window.regionalSamples.filter(r => r.gpu > 0));
    writeFileSync("/tmp/atlas-" + (slow ? "slow" : "desktop") + ".json", JSON.stringify(frames));
    assert(frames.length > 40, "Insufficient regional GL timings");
    for (const phase of ["region", "return", "repeat", "reenter"]) {
      const group = frames.filter(r => r.phase === phase);
      const q = (k, p) => group.map(r => r[k]).sort((a,b) => a-b)[Math.floor(group.length*p)];
      console.log("atlas", phase, group.length, "hidden", group.filter(r => !r.visible).length,
        "GPU median/p95/max", q("gpu", .5), q("gpu", .95), q("gpu", .999), "CPU p95", q("cpu", .95));
    }
  }
  const stalled = [];
  const firstActive = rows.find(row=>row.phase)?.t;
  for (const [at,duration] of longTasks) if(at >= firstActive) console.log("Long task", Math.round(at),duration);
  let csv;
  if (flags.includes("--hot")) {
    const {profile:cpu} = await cdp("Profiler.stop");
    const nodes = new Map(cpu.nodes.map(n=>[n.id,n.callFrame]));
    const targets = rows.filter(r=>r.phase && r.ms > 16);
    let stamp = cpu.startTime/1000 - origin*1000;
    const stacks = targets.map(()=>new Map());
    cpu.samples.forEach((id,i)=>{
      stamp += cpu.timeDeltas[i] / 1000;
      const frame = targets.findIndex(r=>stamp>=r.start && stamp<r.start+r.ms);
      if(frame<0)return;
      const f=nodes.get(id);
      const key=(f.functionName||"anon")+"@"+(f.lineNumber+1);
      const stack=stacks[frame];
      stack.set(key,(stack.get(key)||0)+1);
    });
    for(const [i,r] of targets.entries())console.log("hot",r.phase,Math.round(r.start),Math.round(r.ms),JSON.stringify([...stacks[i]].sort((a,b)=>b[1]-a[1]).slice(0,6)));
  }
  if (flags.includes("--monitor")) {
    const pending = page.waitForEvent("download");
    await page.click("#frame-monitor");
    const file = "/tmp/trackpad-monitor.csv";
    await (await pending).saveAs(file);
    csv = readFileSync(file, "utf8");
    if (load) {
      const draws = await page.evaluate(() => window.cityDraws);
      writeFileSync("/tmp/trackpad-load.csv", joinLoad(csv, draws, device));
      console.log("GPU workload", draws.length, "frames,", device.length, "device samples");
    }
    const [header, ...lines] = csv.trim().split("\n");
    const columns = header.split(",");
    const distance = columns.indexOf("distance");
    assert.ok(distance > 0);
    const samples = new Map(
      lines.map((line) => {
        const fields = line.split(",");
        return [Number(fields[0]).toFixed(2), Number(fields[distance])];
      }),
    );
    if (costs.length) {
      const starts = new Set(rows.filter(r => r.phase === "pan" || r.phase === "back").map(r => r.t.toFixed(3)));
      const active = lines.map(line => line.split(",").map(Number))
        .filter(row => starts.has(row[0].toFixed(3)));
      assert(active.length >= 156, "Missing aerial pan frames");
      await reportOptics(page, active, "opening pan");
      if (slow) {
        const far = new Set(rows.filter(r => r.phase && r.phase !== "pan" &&
          r.phase !== "back").map(r => r.t.toFixed(3)));
        const wide = lines.map(line => line.split(",").map(Number))
          .filter(row => far.has(row[0].toFixed(3)) && !row[16] && row[distance] > 850);
        await reportOptics(page, wide, "wide zoom");
        if (handoff) {
          const phases = new Set(["region", "return", "repeat", "reenter"]);
          const times = new Set(rows.filter(r => phases.has(r.phase)).map(r => r.t.toFixed(3)));
          await reportOptics(page, wide.filter(r => times.has(r[0].toFixed(3))), "3D handoff");
        }
      }
    }
    if (stageTiming) {
      const frameStage = new Map(await page.evaluate(() =>
        window.stageLog.map(([t,k]) => [t.toFixed(3), k])));
      const gpuColumn = columns.indexOf("gpu");
      assert(gpuColumn > 0);
      const gestures = new Map(rows.filter(r => r.phase).map(r => [r.t.toFixed(3), r.phase]));
      const groups = new Map();
      for (const line of lines) {
        const fields = line.split(",");
        const t = Number(fields[0]).toFixed(3), gpu = Number(fields[gpuColumn]);
        const label = gestures.get(t), k = frameStage.get(t);
        if (!label || k === undefined || !fields[gpuColumn] || !Number.isFinite(gpu)) continue;
        if (!groups.has(label)) groups.set(label, stageNames.map(() => []));
        groups.get(label)[k].push(gpu);
      }
      assert(groups.has("pan") && groups.has("street"), "Missing stage samples");
      console.log("GPU ms [n, median, p95]", ...stageNames);
      for (const [label, group] of groups) {
        console.log(label, JSON.stringify(group.map(v => {
          v.sort((a,b) => a-b);
          assert(v.length >= 4, "Missing " + label + " GPU interval");
          return [v.length, v[Math.floor(.5*v.length)], v[Math.floor(.95*v.length)]];
        })));
      }
    }
    // A regular rAF cadence can hide a camera stalled between wheel events.
    // Compare the middle of the scale change, away from either end stop.
    for (const phase of [
      "pinch",
      "reverse",
      "dive",
      "reverse2",
      "dive2",
      "out",
    ]) {
      const values = rows
        .filter((r) => r.phase === phase)
        .map((r) => samples.get(r.t.toFixed(2)))
        .filter(Number.isFinite);
      if (
        !values.length &&
        !flags.includes("--stress") &&
        phase !== "pinch" &&
        phase !== "out"
      )
        continue;
      assert.ok(values.length > 10, phase + " missing distance samples");
      const direction = phase.startsWith("reverse") || phase === "out" ? 1 : -1;
      const start = values[0],
        end = values.at(-1);
      assert.ok(
        direction * Math.log(end / start) > 1,
        phase + " insufficient zoom",
      );
      let held = 0;
      for (let i = 1; i < values.length; i++) {
        const progress = Math.log(values[i] / start) / Math.log(end / start);
        if (progress < 0.1 || progress > 0.9) continue;
        if (values[i] === values[i - 1]) held++;
        assert.ok(
          direction * (values[i] - values[i - 1]) >= 0,
          phase + " reversed",
        );
      }
      if (held) stalled.push([phase,held]);
      console.log(phase, "distance", start, end, "held frames", held);
    }
  }
  const stages = [
    "begin",
    "feed",
    "camera",
    "tiles",
    "hud",
    "stops",
    "crowd",
    "traffic",
    "lights",
    "sun",
    "fleet",
    "render",
    "overlay",
  ];
  for (const phase of new Set(rows.map((r) => r.phase))) {
    if (!phase) continue;
    const list = rows
      .slice(1)
      .map((r, i) => ({ ...r, dt: r.t - rows[i].t }))
      .filter((r) => r.phase === phase);
    const q = (k, p) =>
      Math.round(
        list.map((r) => r[k]).sort((a, b) => a - b)[
          Math.floor(list.length * p)
        ],
      );
    console.log(
      phase,
      list.length,
      "gaps",
      list.filter((r) => r.dt > 25).length,
      "p95/max",
      q("dt", 0.95),
      q("dt", 0.999),
      "input95",
      q("delay", 0.95),
      "cpu95",
      q("ms", 0.95),
      profile
        ? stages
            .map((s, i) => [
              s,
              Math.round(Math.max(...list.map((r) => r.stages?.[i] || 0))),
            ])
            .filter((a) => a[1] >= 5)
        : "",
    );
  }
  assert.ok(rows.length > 150);
  for (const phase of [
    "pan",
    "pinch",
    "street",
    "out",
    "return",
    "repeat",
    "reenter",
  ])
    assert.ok(
      rows.some((r) => r.phase === phase && r.delay > 0),
      phase + " missing input",
    );
  if (profile) {
    const { profile: alloc } = await cdp("HeapProfiler.stopSampling"),
      { profile: cpu } = await cdp("Profiler.stop");
    function top(nodes, field) {
      const totals = new Map();
      for (const n of nodes) {
        let f = n.callFrame,
          k =
            f.functionName +
            " " +
            f.url.split("/").pop().split("?")[0] +
            ":" +
            (f.lineNumber + 1);
        totals.set(k, (totals.get(k) || 0) + n[field]);
      }
      return [...totals].sort((a, b) => b[1] - a[1]).slice(0, 18);
    }
    const flat = (n) => [n, ...n.children.flatMap(flat)];
    console.log(
      "allocation bytes",
      top(flat(alloc.head), "selfSize"),
      "cpu samples",
      top(cpu.nodes, "hitCount"),
    );
  }
  await page.waitForTimeout(2200);
  await cdp("HeapProfiler.collectGarbage");
  const heapEnd = await heap();
  console.log("heap end MB", heapEnd);
  const groups = {};
  for (const [path, [bytes]] of assets) {
    const k = path
      .split("/")
      .slice(0, path.startsWith("/city/") && path.split("/").length > 3 ? 3 : 2)
      .join("/");
    groups[k] = (groups[k] || 0) + bytes;
  }
  console.log(
    "request bytes",
    Object.values(groups).reduce((a, b) => a + b, 0),
    Object.entries(groups)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12),
  );
  writeFileSync(
    "/tmp/trackpad-" +
      (flags.find((s) => !s.startsWith("--")) || "run") +
      ".json",
    JSON.stringify({ rows, uploads, longTasks, timeOrigin, assets: [...assets], errors, stages, heapStart, heapEnd }),
  );
  assert.deepEqual(errors, []);
  if (flags.includes("--gate") || flags.includes("--temporal")) {
    const preset = slow ? "throttled" : "desktop";
    const label = flags.includes("--temporal") ? "temporal" : preset;
    writeFileSync("/tmp/trackpad-"+label+".csv", csv);
    const gestures = {};
    const metrics = measure({rows,assets,errors,heapStart,heapEnd},csv,(phase,frames)=>{
      gestures[phase] = gestureGpu(frames, limits[preset].gpu95);
    });
    console.log("Gesture GPU", label, JSON.stringify(gestures));
    console.log("performance",label,JSON.stringify(metrics));
    checkBudget(metrics,preset,timing);
    assert.deepEqual(stalled, [],"Stopped during pinch");
  }
} finally {
  await browser.close();
  if (profile) await server.close();
  else server.httpServer.close();
  if (outDir) await rm(outDir, { recursive: true, force: true });
}
