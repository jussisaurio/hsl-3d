// Run each camera twice in a fresh Chrome context, sharing HTTP and SW caches.
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const dir = process.env.HSL_PAN_BUILD;
const server =
  dir &&
  (await preview({
    configFile: false,
    base: "/hsl-3d/",
    build: { outDir: dir },
    preview: { host: "127.0.0.1", port: 4199 },
  }));
const root =
  server?.resolvedUrls.local[0] ||
  process.argv.slice(2).find((a) => a.startsWith("http")) ||
  "https://jussisaurio.github.io/hsl-3d/";
const opening = process.argv.includes("--opening");
const sample = process.argv.includes("--sample");
// Align CDP's monotonic clock to the navigation epoch, then aggregate leaf
// samples in individual missed frames. Parent stacks identify the caller
// when the leaf is native or a shared Three.js utility.
function attribute(profile, epoch, gaps) {
  const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
  for (const n of profile.nodes)
    for (const child of n.children || []) nodes.get(child).parent = n;
  let t = profile.startTime / 1000 - epoch;
  const samples = profile.samples.map((id, i) => [
    (t += profile.timeDeltas[i] / 1000),
    id,
  ]);
  return gaps
    .filter(([ms]) => ms > 25)
    .map(([ms, start]) => {
      const hits = new Map();
      for (const [at, id] of samples)
        if (at >= start && at < start + ms)
          hits.set(id, 1 + (hits.get(id) || 0));
      const top = [...hits]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([id, count]) => {
          const chain = [];
          for (let n = nodes.get(id); n && chain.length < 6; n = n.parent) {
            const f = n.callFrame;
            chain.push(
              (f.functionName || "anonymous") +
                "@" +
                (f.lineNumber + 1) +
                ":" +
                (f.columnNumber + 1),
            );
          }
          return [
            count,
            nodes.get(id).callFrame.url.split("/").pop(),
            chain.join("<"),
          ];
        });
      return { start, ms, top };
    });
}
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const query of opening || process.argv.includes("--station")
    ? [""]
    : ["", "?district=day&view=wood"]) {
    const ctx = await browser.newContext({
      viewport: { width: 1512, height: 945 },
      deviceScaleFactor: 2,
    });
    for (const visit of ["cold", "repeat"]) {
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (/Shader Error|GL_INVALID|Tile unavailable/i.test(m.text()))
          errors.push(m.text().slice(-300));
      });
      const dev = await ctx.newCDPSession(page);
      if (process.argv.includes("--slow"))
        await dev.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      if (sample) {
        await dev.send("Performance.enable");
        await dev.send("Profiler.enable");
        await dev.send("Profiler.start");
      }
      const { promise: dispatched, resolve } = Promise.withResolvers();
      if (opening)
        await page.exposeFunction("__stationDispatch", () => resolve());
      await page.addInitScript(() => {
        performance.setResourceTimingBufferSize(4000);
        const frames = [],
          events = [];
        const wheels = [],
          scripts = [];
        // The worker returns transferable bitmaps. Track the exact same
        // objects through the renderer instead of guessing by dimensions.
        const stationTrace = [],
          sheets = new WeakMap();
        const mark = (kind, index) =>
          stationTrace.push([kind, Math.round(performance.now()), index]);
        const post = Worker.prototype.postMessage;
        Worker.prototype.postMessage = function (data, ...args) {
          if (data?.key === "9327-4742") {
            mark("dispatch");
            window.__stationDispatch?.();
            const received = ({ data }) => {
              if (data?.key !== "9327-4742") return;
              this.removeEventListener("message", received);
              mark("prepared", data.parts?.length);
              data.parts?.forEach((part, i) => sheets.set(part.bitmap, i));
            };
            this.addEventListener("message", received);
          }
          return post.call(this, data, ...args);
        };
        window.report = { frames, events, wheels, scripts, stationTrace };
        addEventListener(
          "wheel",
          (e) => wheels.push([performance.now(), e.timeStamp, e.ctrlKey]),
          { capture: true, passive: true },
        );
        new PerformanceObserver((list) => {
          for (const frame of list.getEntries())
            for (const s of frame.scripts) {
              scripts.push([
                Math.round(s.startTime),
                Math.round(s.duration),
                s.invoker,
                s.sourceURL.split("/").pop(),
                s.sourceFunctionName,
                s.sourceCharPosition,
                Math.round(s.forcedStyleAndLayoutDuration),
              ]);
            }
        }).observe({ type: "long-animation-frame" });
        new PerformanceObserver((list) => {
          for (const t of list.getEntries())
            events.push([t.startTime, "task", Math.round(t.duration)]);
        }).observe({ type: "longtask" });
        const gl = WebGL2RenderingContext.prototype;
        // Observe first-use synchronization without querying driver state.
        const sources = new WeakMap(),
          programs = new WeakMap();
        const source = gl.shaderSource,
          attach = gl.attachShader,
          info = gl.getProgramInfoLog;
        const links = (window.report.links = []);
        gl.shaderSource = function (shader, code) {
          sources.set(shader, code);
          return source.call(this, shader, code);
        };
        gl.attachShader = function (program, shader) {
          const code = sources.get(shader);
          if (code?.includes("gl_FragColor")) programs.set(program, code);
          return attach.call(this, program, shader);
        };
        gl.getProgramInfoLog = function (program) {
          const t = performance.now(),
            result = info.call(this, program),
            ms = performance.now() - t;
          const code = programs.get(program) || "";
          const kind = code.includes("uniform float roofLimit")
            ? "survey"
            : code.includes("varying float halfWidth")
              ? "street"
              : code.includes("varying vec3 terrainNormal")
                ? "ground"
                : code.includes("flat varying vec2 info")
                  ? "building"
                  : "other";
          if (ms > 2) {
            links.push([
              Math.round(t),
              +ms.toFixed(1),
              code.length,
              kind,
              code.slice(-105).trim(),
            ]);
          }
          return result;
        };
        for (const k of [
          "texSubImage2D",
          "texImage2D",
          "generateMipmap",
          "linkProgram",
          "bufferData",
          "getProgramParameter",
          "drawElements",
        ]) {
          const fn = gl[k];
          gl[k] = function (...args) {
            const t = performance.now(),
              v = fn.apply(this, args),
              ms = performance.now() - t;
            if (k === "texSubImage2D" && sheets.has(args.at(-1)))
              mark("upload", sheets.get(args.at(-1)));
            if (ms > 1) events.push([t, k, +ms.toFixed(1), args.at(-1)?.width]);
            return v;
          };
        }
        requestAnimationFrame(function tick(t) {
          frames.push([t, performance.now()]);
          requestAnimationFrame(tick);
        });
      });
      await page.goto(root + query, { waitUntil: "domcontentloaded" });
      if (opening) {
        let timer;
        try {
          await Promise.race([
            dispatched,
            new Promise((_, reject) => {
              timer = setTimeout(
                () => reject(Error("Station tile was never requested")),
                20000,
              );
            }),
          ]);
        } finally {
          clearTimeout(timer);
        }
        await page.waitForTimeout(70);
      } else {
        await page.waitForSelector("#city", { timeout: 20000 });
        await page.waitForTimeout(1000);
      }
      const start = await page.evaluate(() => performance.now());
      for (const [x, y] of [
        [15, 4],
        [0, -4],
        [-15, -4],
        [0, 4],
      ]) {
        // Awaiting each CDP acknowledgement serializes wheel events behind
        // rendering and artificially turns a swipe into a string of taps.
        const pending = [],
          begin = performance.now();
        for (let i = 0; i < 55; i++) {
          pending.push(
            dev.send("Input.dispatchMouseEvent", {
              type: "mouseWheel",
              x: 750,
              y: 470,
              deltaX: x,
              deltaY: y,
              modifiers: x ? 0 : 2,
            }),
          );
          await page.waitForTimeout(
            Math.max(0, begin + (i + 1) * 13 - performance.now()),
          );
        }
        await Promise.all(pending);
      }
      await page.waitForTimeout(1800);
      if (opening)
        await page.waitForFunction(
          () => performance.getEntriesByName("hsl-station").length > 0,
          null,
          { timeout: 15000 },
        );
      const results = await page.evaluate((start) => {
        const { events, frames, wheels, scripts } = window.report;
        const latency = wheels
          .map(([t, input]) => t - input)
          .sort((a, b) => a - b);
        if (!latency.length) throw Error("No wheel input received");
        const res = performance
          .getEntriesByType("resource")
          .filter((r) => r.name.startsWith(location.origin + "/"));
        const gaps = frames
          .slice(1)
          .map(([t, now], i) => [
            Math.round(t - frames[i][0]),
            Math.round(frames[i][0]),
            events
              .filter((e) => e[0] + e[2] > frames[i][0] && e[0] < now)
              .map((e) => e.slice(1).join("/"))
              .slice(0, 5),
          ])
          .sort((a, b) => b[0] - a[0]);
        const end = wheels.at(-1)[0] + 100;
        const active = gaps.filter((g) => g[1] + g[0] > start && g[1] <= end);
        const settle = gaps.filter((g) => g[1] > end);
        const topScripts = (from, to) =>
          scripts
            .filter((s) => s[0] + s[1] > from && s[0] < to)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);
        return {
          stationTrace: window.report.stationTrace,
          station:
            Math.round(
              performance.getEntriesByName("hsl-station")[0]?.startTime,
            ) || null,
          slowLinkMs: Math.round(
            window.report.links.reduce((n, a) => n + a[1], 0),
          ),
          tileLinkMs: Math.round(
            window.report.links.reduce(
              (n, a) => n + (a[3] === "other" ? 0 : a[1]),
              0,
            ),
          ),
          links: window.report.links,
          start: Math.round(start),
          end: Math.round(end),
          wheels: wheels.length,
          input95: +latency[Math.floor(latency.length * 0.95)].toFixed(1),
          inputMax: +latency.at(-1).toFixed(1),
          startupScripts: topScripts(0, start),
          activeScripts: topScripts(start, end),
          settleScripts: topScripts(end, Infinity),
          settle: settle.slice(0, 2),
          bytes: res.reduce((n, r) => n + r.transferSize, 0),
          resources: res.length,
          frames: active.length,
          late: active.filter((g) => g[0] > 25).length,
          worst: active.slice(0, 4),
          startup: gaps.filter((g) => g[1] + g[0] <= start).slice(0, 3),
          long: events.filter((e) => e[1] === "task").length,
        };
      }, start);
      if (sample) {
        const { profile } = await dev.send("Profiler.stop");
        const epoch =
          (await dev.send("Performance.getMetrics")).metrics.find(
            (m) => m.name === "NavigationStart",
          ).value * 1000;
        results.stacks = attribute(profile, epoch, [
          ...results.startup,
          ...results.worst,
          ...results.settle,
        ]);
      }
      if (opening) {
        const uploads = results.stationTrace.filter(
          ([name]) => name === "upload",
        );
        assert.deepEqual(
          uploads.map((row) => row[2]),
          [0, 1, 2, 3, 4, 5, 6, 7],
        );
        const prepared = results.stationTrace.find(
          (row) => row[0] === "prepared",
        )[1];
        results.stageMs = results.station - prepared;
        assert(
          results.start < prepared,
          "Station finished preparing before gesture started",
        );
        if (process.argv.includes("--gate")) {
          assert(!sample, "Sampling overhead invalidates the opening gate");
          assert(
            results.stageMs > 0 && results.stageMs < 1200,
            "Opening tile stalled in the upload queue",
          );
        }
      }
      assert.deepEqual(errors, []);
      console.log(query, visit, JSON.stringify(results));
      await page.close();
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
