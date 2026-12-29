import { readFrames, frameTable } from "./frame-csv.js";
import { beginTrace, finishTrace } from "./gesture-trace.js";
import { previewDir, timing } from "../release-timing.js";
import assert from "node:assert/strict";
import { countDraws, sampleDevice, joinLoad } from "../gesture-load.js";
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "./browser.js";
import { createServer, preview } from "vite";

const profile = process.argv.includes("--profile");
const programs = process.argv.includes("--programs");
if (programs) assert(profile, "Program inspection requires --profile");
const load = process.argv.includes("--load");
if (load) assert(!profile && !["--gate","--gc","--allocation-budget","--passes"].some(f => process.argv.includes(f)),
  "Run draw counting separately from gates, pass and heap measurements");
const desktop = process.argv.includes("--desktop");
const packaged = process.argv.includes("--pages");
assert(!packaged || !profile, "Pages requires a built artifact");
const outDir = packaged && previewDir === "dist" ? "dist-pages" : previewDir;
const port = 4197;
const site = profile
  ? await createServer({ server: { port, hmr: false } })
  : await preview({
      ...(packaged ? {configFile:false, base:"/hsl-3d/"} : {}),
      build: { outDir }, preview: { port },
    });
if (profile) await site.listen();
const browser = await chromium.launch({
  args: ["--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  // Rush-hour pedestrian density even on weekend and overnight runs.
  // Leave performance.now(), timers and animation frames on the real clock.
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (/Shader Error|WebGL: INVALID/.test(m.text())) errors.push(m.text());
  });
  await page.addInitScript((compact) => {
    globalThis.__HSL_REPLAY__ = true;
    const start = Date.parse("2026-02-02T06:00:00Z");
    Date.now = () => start + Math.floor(performance.now());
    if (compact)
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
  }, !desktop);
  const inspect = process.argv.includes("--inspect");
  if (inspect) {
    assert(
      !profile &&
        !load &&
        !["--gate", "--trace", "--passes", "--gc", "--allocation-budget"].some(
          (k) => process.argv.includes(k),
        ),
      "Inspect program queries separately",
    );
    await page.addInitScript(() => {
      const proto = WebGL2RenderingContext.prototype;
      const events = [],
        sources = new WeakMap(),
        programs = new WeakMap();
      const source = proto.shaderSource,
        attach = proto.attachShader;
      proto.shaderSource = function (shader, code) {
        sources.set(
          shader,
          code
            .match(
              /^#define (?:CABIN|CARRIAGE|GLAZING|ROUTE_SIGN|EMU|ARTICULATED|VESSEL|PREVIEW|USE_INSTANCING|PORT_APRON|DECK|SHADER_NAME)\b.*/gm,
            )
            ?.join(" ") +
            " " +
            code.split("void main").at(-1).slice(0, 70),
        );
        return source.apply(this, arguments);
      };
      proto.attachShader = function (program, shader) {
        let texts = programs.get(program);
        if (!texts) programs.set(program, (texts = []));
        texts.push(sources.get(shader));
        return attach.apply(this, arguments);
      };
      for (const key of [
        "linkProgram",
        "getProgramParameter",
        "getProgramInfoLog",
        "getShaderInfoLog",
      ]) {
        const original = proto[key];
        proto[key] = function (object, pname) {
          const t = performance.now(),
            result = original.apply(this, arguments),
            dt = performance.now() - t;
          if (dt >= 0.5 || key === "linkProgram")
            events.push({ t, dt, key, pname, object });
          return result;
        };
      }
      window.programEvents = () =>
        events.map(({ object, ...event }) => ({
          ...event,
          shaders: programs.get(object) ?? [sources.get(object)],
        }));
    });
  }
  if (process.argv.includes("--passes")) {
    assert(
      !process.argv.includes("--gate"),
      "WebGL wrappers affect the release budget",
    );
    await page.addInitScript(() => {
      // Match the frame monitor's TIME_ELAPSED_EXT queries. No readbacks
      // or nested queries. Infer auxiliary passes by their target sizes.
      const proto = WebGL2RenderingContext.prototype;
      const viewport = proto.viewport,
        begin = proto.beginQuery,
        end = proto.endQuery;
      let active = false,
        mask = 0,
        mirror = false,
        triangles = 0;
      const elements = proto.drawElementsInstanced;
      proto.drawElementsInstanced = function (
        mode,
        count,
        type,
        offset,
        instances,
      ) {
        if (active && mirror && this.canvas.id === "city" && mode === 4)
          triangles += (count * instances) / 3;
        return elements.call(this, mode, count, type, offset, instances);
      };
      window.gpuPasses = [];
      proto.beginQuery = function (target, query) {
        if (this.canvas.id === "city" && target === 0x88bf) {
          active = true;
          mask = triangles = 0;
          mirror = false;
        }
        return begin.call(this, target, query);
      };
      proto.viewport = function (x, y, w, h) {
        if (active && this.canvas.id === "city") {
          mirror = (w === 640 && h === 384) || (w === 320 && h === 192);
          if (w === 640 && h === 384) mask |= 1;
          if (w === 2048 && h === 2048) mask |= 2;
          if (w === 320 && h === 192) mask |= 4;
          if (w === 1024 && h === 1024) mask |= 8;
        }
        return viewport.call(this, x, y, w, h);
      };
      proto.endQuery = function (target) {
        if (active && this.canvas.id === "city" && target === 0x88bf) {
          window.gpuPasses.push([
            document.timeline.currentTime,
            mask,
            triangles,
          ]);
          active = false;
        }
        return end.call(this, target);
      };
    });
  }
  if (load) await page.addInitScript(countDraws);
  const dev = await page.context().newCDPSession(page);
  const cdp = dev.send.bind(dev);
  let hooked = false;
  if (programs) {
    await page.route("**/deps/chunk-*.js*", async (route) => {
      const response = await route.fetch();
      const src = await response.text();
      const hook =
        "function getParameters(material, lights, shadows, scene, object, lightProbeGrids) {";
      hooked ||= src.includes(hook);
      await route.fulfill({
        response,
        body: src.replace(
          hook,
          hook +
            `
        if (window.programStats) {
          const stats = window.programStats;
          const key = [material.id,material.type,material.name,object.type,
            !!object.instanceColor,!!scene.fog,material.version,
            material.vertexShader?.slice(0,55)].join("/");
          stats[key] = (stats[key] ?? 0) + 1;
        }`,
        ),
      });
    });
  }
  await page.goto(
    site.resolvedUrls.local[0] + "?perf&station=day&view=forecourt",
  );
  await page.waitForFunction(
    () => performance.getEntriesByName("hsl-station")[0]?.detail === 8,
  );
  await page.waitForTimeout(6000);
  if (!desktop) await cdp("Emulation.setCPUThrottlingRate", { rate: 4 });
  const memory = async () => {
    await cdp("HeapProfiler.collectGarbage");
    const { usedSize, backingStorageSize } = await cdp("Runtime.getHeapUsage");
    return [usedSize, backingStorageSize].map((n) => +(n / 1048576).toFixed(2));
  };
  const motion = (rounds) =>
    page.evaluate(async (n) => {
      const target = document.querySelector("#overlay");
      const start = performance.now();
      for (let i = 0; i < n * 240; i++) {
        target.dispatchEvent(
          new WheelEvent("wheel", {
            deltaX: i % 240 < 120 ? 8 : -8,
            deltaY: 0,
            clientX: 720,
            clientY: 450,
            cancelable: true,
            bubbles: true,
          }),
        );
        await new Promise(requestAnimationFrame);
      }
      return [start, performance.now()];
    }, rounds);
  await motion(1);
  if (programs) {
    assert(hooked, "Missing Three.js program parameter hook");
    await page.evaluate(() => {
      window.programStats = {};
    });
    await motion(1);
    const stats = await page.evaluate(() => {
      const result = window.programStats;
      delete window.programStats;
      return result;
    });
    console.log(
      "Program parameter lookups",
      Object.entries(stats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20),
    );
  }
  const before = await memory();
  if (profile) {
    await cdp("Profiler.enable");
    await cdp("Profiler.start");
    await cdp("HeapProfiler.startSampling", {
      samplingInterval: 16384,
      includeObjectsCollectedByMajorGC: true,
      includeObjectsCollectedByMinorGC: true,
    });
  }
  // Separate production tracing from the intrusive development heap sampler.
  const traceGC = process.argv.includes("--gc") || process.argv.includes("--allocation-budget");
  const tracing = process.argv.includes("--trace");
  if (tracing) assert(!profile && !traceGC && !load && !process.argv.includes("--gate"),
    "Run the street trace separately from release, load and profiler checks");
  const traceOrigin = tracing && await beginTrace(page, cdp);
  const collections = [];
  if (traceGC) {
    assert(!profile && !process.argv.includes("--gate"), "Run GC tracing separately");
    dev.on("Tracing.dataCollected", ({ value }) => {
      for (const e of value)
        if (e.name === "MinorGC" || e.name === "MajorGC" || e.name === "thread_name")
          collections.push(e);
    });
    await cdp("Tracing.start", { categories: "devtools.timeline" });
  }
  const stop = load && process.platform === "darwin"
    ? sampleDevice(await page.evaluate(() => performance.timeOrigin)) : () => [];
  const [start, end] = await motion(5);
  const device = stop();
  if (inspect) {
    const events = await page.evaluate(() => window.programEvents());
    for (const { t, dt, key, pname, shaders } of events)
      if (
        (t >= start ||
          (key === "linkProgram" &&
            shaders.some((s) => s.includes("modelMatrix;")))) &&
        t < end
      )
        console.log(
          "Program",
          Math.round(t - start),
          key,
          pname,
          dt.toFixed(2),
          JSON.stringify(shaders),
        );
  }
  if (traceGC) {
    const done = new Promise(resolve => dev.once("Tracing.tracingComplete", resolve));
    await cdp("Tracing.end");
    await done;
    const threads = new Set(collections.filter(e => e.args.name === "CrRendererMain").map(e => e.tid));
    const pauses = collections.filter(e => e.dur && threads.has(e.tid));
    assert.equal(threads.size, 1, "Expected one renderer main thread");
    assert(pauses.length, "No garbage collection events captured");
    let totalReclaimed = 0;
    for (const kind of ["MinorGC", "MajorGC"]) {
      const events = pauses.filter(e => e.name === kind);
      const reclaimed = events.reduce(
        (sum, e) => sum + e.args.usedHeapSizeBefore - e.args.usedHeapSizeAfter, 0,
      );
      totalReclaimed += reclaimed;
      console.log(kind, {
        count: events.length,
        totalMs: events.reduce((s,e) => s + e.dur, 0) / 1000,
        maxMs: Math.max(0, ...events.map(e => e.dur)) / 1000,
        reclaimed,
      });
    }
    if (process.argv.includes("--allocation-budget")) {
      assert(totalReclaimed > 0 && totalReclaimed <= (desktop ? 215e6 : 185e6),
        "Street GC volume outside budget");
    }
  }
  if (profile) {
    const { profile: cpu } = await cdp("Profiler.stop");
    const { profile: heap } = await cdp("HeapProfiler.stopSampling");
    const flatten = (node) => [node, ...node.children.flatMap(flatten)];
    // Include samples below the top-16 cutoff. Splitting a hot function can
    // redistribute attributed bytes without reducing total allocation.
    const allocations = flatten(heap.head);
    if (process.argv.includes("--callers")) {
      // Attribute engine and Three.js allocations to the application call site.
      const byCaller = new Map();
      function attribute({ callFrame: f, selfSize, children }, owner) {
        const path = f.url.split("?")[0];
        if (path && !path.includes("/node_modules/") && !path.includes("/deps/"))
          owner = path.split("/").pop() + ":" + (f.lineNumber + 1) + " " + f.functionName;
        if (selfSize) byCaller.set(owner, (byCaller.get(owner) ?? 0) + selfSize);
        for (const child of children) attribute(child, owner);
      }
      attribute(heap.head, "unattributed");
      console.table([...byCaller].sort((a, b) => b[1] - a[1]).slice(0, 30)
        .map(([caller, bytes]) => ({ caller, bytesPerTick: Math.round(bytes / 1200) })));
    }
    const sampledBytes = allocations.reduce(
      (sum, node) => sum + node.selfSize,
      0,
    );
    console.log("Sampled allocation", {
      sampledBytes,
      bytesPerTick: Math.round(sampledBytes / 1200),
      interval: 16384,
    });
    for (const [nodes, field] of [
      [cpu.nodes, "hitCount"],
      [allocations, "selfSize"],
    ]) {
      const totals = new Map();
      for (const node of nodes) {
        const f = node.callFrame;
        const key =
          f.functionName +
          " " +
          f.url.split("/").pop().split("?")[0] +
          ":" +
          (f.lineNumber + 1);
        totals.set(key, (totals.get(key) || 0) + node[field]);
      }
      console.log(field, [...totals].sort((a, b) => b[1] - a[1]).slice(0, 16));
    }
  }
  const after = await memory();
  const file = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const csv = await readFile(await (await file).path(), "utf8");
  if (load) {
    const draws = await page.evaluate(() => window.cityDraws);
    const {header, lines, timestamp} = frameTable(joinLoad(csv, draws, device));
    const measured = lines.filter(line => {
      const t = timestamp(line);
      return t >= start && t < end;
    });
    assert(measured.length >= 1180, "Incomplete street draw samples");
    await writeFile("/tmp/hsl-street-load.csv", [header,...measured,""].join("\n"));
  }
  const rows = readFrames(csv).filter((r) => +r.timestamp >= start && +r.timestamp < end);
  if (inspect || tracing) {
    for (const {timestamp:t, gap} of rows)
      if (+gap > 25)
        console.log(
          "Late frame (ms from motion start)",
          Math.round(+t - start),
          "gap",
          +gap,
        );
  }
  if (tracing) {
    assert(rows.every((r) => Number.isFinite(r.callbackDelay)));
    await finishTrace(
      dev,
      cdp,
      traceOrigin,
      rows.map((r) => ({
        phase: "street",
        t: +r.timestamp,
        start: +r.timestamp + Number(r.callbackDelay),
      })),
    );
  }
  const trace = process.env.HSL_GPU_TRACE_DIR, trial = process.env.HSL_STREET_TRIAL;
  if (trace && trial) {
    const { rideStats } = await import("../gpu-residency.js");
    const [header,...lines] = (await readFile(trace+"/gpu.csv","utf8")).split("\n").slice(0,-1);
    assert(header.startsWith("fromMs,toMs,gpuNanojoules,OFF,P1"));
    const samples = lines.map(line => line.split(",").map(Number));
    const origin = await page.evaluate(() => performance.timeOrigin);
    const frames = rows.map(r => [origin + Number(r.timestamp), Number(r.gpu)]);
    const energy = rideStats(samples, frames);
    assert(energy.sampledMs >= end-start-900, "Partial street energy trace");
    await writeFile(trace+"/"+trial+".json", JSON.stringify({origin,start,end,energy,frames}));
    console.log("Street energy",trial,JSON.stringify(energy));
  }
  if (process.argv.includes("--passes")) {
    console.log(
      "Reflected indexed instance triangles",
      await page.evaluate(
        ([start, end]) => {
          let n = 0,
            total = 0;
          for (const [t, mask, triangles] of window.gpuPasses)
            if (t >= start && t < end && mask & 5) {
              n++;
              total += triangles;
            }
          return { frames: n, mean: n ? Math.round(total / n) : 0 };
        },
        [start, end],
      ),
    );
    const passes = new Map(
      await page.evaluate(() =>
        window.gpuPasses.map(([t, m]) => [t.toFixed(2), m]),
      ),
    );
    const groups = new Map();
    for (const row of rows) {
      if (!row.gpu) continue;
      const key = passes.get(Number(row.timestamp).toFixed(2));
      assert.notEqual(key, undefined, "Unmatched GPU sample");
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(+row.gpu);
    }
    for (const [mask, values] of groups) {
      values.sort((a, b) => a - b);
      console.log(
        "GPU passes",
        mask,
        values.length,
        [0.5, 0.95, 0.99].map(
          (q) => values[Math.floor(q * (values.length - 1))],
        ),
      );
    }
  }
  assert.deepEqual(errors, []);
  const q = (i, p) => {
    const a = rows
      .filter((r) => Number.isFinite(r[i]))
      .map((r) => +r[i])
      .sort((a, b) => a - b);
    return a[Math.floor((a.length - 1) * p)];
  };
  const mean = (i) =>
    +(rows.reduce((s, r) => s + Number(r[i]), 0) / rows.length).toFixed(3);
  const travel = Math.hypot(
    q("focusX", 0.99) - q("focusX", 0.01),
    q("focusZ", 0.99) - q("focusZ", 0.01),
  );
  const stats = {
    before,
    after,
    travel,
    frames: rows.length,
    pan: rows.filter((r) => r.gesture === "pan").length,
    distance: q("distance", 0.5),
    width: q("width", 0.01),
    gaps: rows.filter((r) => +r.gap > 25).length,
    longestGap: q("gap", 1),
    cpu50: q("cpu", 0.5),
    cpu95: q("cpu", 0.95),
    gpuSamples: rows.filter((r) => +r.gpu > 0).length,
    gpu50: q("gpu", 0.5),
    gpu95: q("gpu", 0.95),
    feed: mean("feed"),
    street: mean("street"),
    fleet: mean("fleet"),
    render: mean("render"),
    overlay: mean("overlay"),
    cpu: mean("cpu"),
  };
  console.log(stats);
  assert(
    stats.frames >= 1180 && stats.pan >= 1170 && stats.distance === 30,
    "Incomplete street pan",
  );
  assert(travel > 15, "Camera did not traverse the forecourt");
  if (process.argv.includes("--gate")) {
    assert(!profile, "Sampling overhead invalidates the production budget");
    assert(
      rows.every((r) => +r.targetFPS === 60 && +r.width >= (desktop ? 2160 : 1131)),
      "Reduced render target",
    );
    assert(
      stats.gpuSamples > 1150,
      "Insufficient GPU coverage",
    );
    assert(
      stats.street <= (desktop ? 1 : 2.5) &&
        stats.feed <= (desktop ? 0.35 : 0.6),
      "Street or feed CPU regression",
    );
    assert(stats.gaps <= 4 && stats.longestGap <= 51, "Sustained frame stalls");
    timing("street.cpu95", stats.cpu95, desktop ? 5 : 10);
    timing("street.gpu95", stats.gpu95, desktop ? 7 : 4.5);
    assert(
      after[0] - before[0] <= 3 && after[1] - before[1] <= 6,
      "Retained memory growth",
    );
  }
} finally {
  await browser.close();
  if (profile) await site.close();
  else site.httpServer.close();
}
