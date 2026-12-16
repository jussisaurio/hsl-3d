import { previewDir, timing } from "../release-timing.js";
import { rideRenderLab, reportRideRender } from "../ride-render-lab.js";
import { opticsLab, reportOptics } from "../optics-lab.js";
import { gpuStages, stageNames } from "../gpu-stages.js";
import { chromium } from "playwright";
import { build, preview } from "vite";
import assert from "node:assert/strict";
import { appendFile, readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Time the individual passes on a hard camera cut without shipping instrumentation.
const passes = process.argv.includes("--passes");
const stages = process.argv.includes("--gpu-stages");
const costModes = ["--survey-depth-cost", "--optics", "--scene-cost", "--world-cost", "--tree-cost", "--grove-pair", "--near-grove-pair", "--branch-pair"].filter(k => process.argv.includes(k));
assert(costModes.length <= 1, "Choose one ride cost experiment");
const optics = costModes.length === 1;
assert(!optics || !(passes || stages || ["--trace","--inspect","--targets"].some(k => process.argv.includes(k))));
const compare = process.argv.find(s => s.startsWith("--compare-render="));
const images = process.argv.includes("--images");
if (compare) assert(!optics && !passes && !stages && !["--trace","--inspect","--targets"].some(k => process.argv.includes(k)));
const rendererLab = compare && rideRenderLab(compare.split("=")[1],images);
const instrumented = Boolean(compare) || passes || stages || optics;
const energyDir = process.env.HSL_GPU_TRACE_DIR;
if (energyDir) assert(!instrumented && !["--gate","--trace","--inspect","--targets"].some(k => process.argv.includes(k)), "Meter only uninstrumented rides");
assert(!stages || !(passes || ["--trace", "--inspect", "--targets"].some(k => process.argv.includes(k))));
if (instrumented) {
  assert(
    !process.argv.includes("--gate"),
    "Gate requires an unmodified production build",
  );
}
const packaged = process.argv.includes("--pages");
assert(!packaged || !instrumented, "Pages needs an unmodified artifact");
const outDir = instrumented ? await mkdtemp(join(tmpdir(), "hsl-rides-")) :
  packaged && previewDir === "dist" ? "dist-pages" : previewDir;
if (instrumented) {
  await build({
    build: { outDir, emptyOutDir: true },
    logLevel: "error",
    plugins: [
      {
        name: "ride-passes",
        enforce: "pre",
        transform(src, id) {
          if (rendererLab) return rendererLab(src,id);
          if (optics) return opticsLab(src, id);
          if (stages) return gpuStages(src, id);
          if (id.endsWith("/stops.js"))
            return src.replace("const cached = prepared.get(row[4]);", `$&
              const stats = window.labelStats ??= [];
              const entry = stats[window.starts?.length ?? 0] ??= [0,0];
              entry[cached ? 0 : 1]++;`);
          if (id.endsWith("/carriage-view.js"))
            return src.replace("    g.setDrawRange(used ?", `
              if (window.starts?.length) {
                const cuts = window.cabinDraws ??= [];
                const row = cuts[window.starts.length-1] ??= [0,0,0];
                row[0]++;
                row[1] += g.index.count * mesh.count / 3;
                for(let j=0;j<used;j++) row[2] += counts[j] * mesh.count / 3;
              }
              g.setDrawRange(used ?`);
          if (id.endsWith("/street-irradiance.js")) {
            return src
              .replace(
                "  sums.fill(0);",
                "  const begin = performance.now(); sums.fill(0);",
              )
              .replace(
                "  data.fill(0);",
                "  const mid = performance.now(); data.fill(0);",
              )
              .replace(
                "  map.needsUpdate = true;",
                `
                (window.lampSamples ??= []).push([Math.round(x), Math.round(z), count,
                  +(mid-begin).toFixed(2), +(performance.now()-mid).toFixed(2)]);
                map.needsUpdate = true;`,
              );
          }
          if (!id.endsWith("/main.js")) return;
          let code = src.replace(
            "  let cars;\n  if (!regional) {",
            `  let cars;
  const timings = rideFrame && !regional ? {} : null;
    let passStamp = performance.now();
    function lap(key) {
      if (!timings) return;
      const end = performance.now();
      timings[key] = +(end-passStamp).toFixed(2);
      passStamp = end;
    }
    if(timings) (window.rideTimings ??= []).push(timings);
  if (!regional) {`,
          );
          for (const [key, needle] of Object.entries({
            stops: "updateSignals(street.",
            signals: "const mirrorView = planGlazing",
            glassPlan: "const pedestrians = updateCrowd",
            crowd: "cars = updateTraffic",
            traffic: "updateAmbience(now, camera",
            sound: "if (!regional) updateStreet",
            lights: "if (!regional) updateSun",
            sun: "monitor?.mark(6)",
            fleet: "monitor?.mark(7)",
            birds: "updateReflection(\n      renderer",
            water: "renderGlazing(renderer",
            glass: "forwardCrowd();",
            tiles: "renderCity(renderer, scene, camera, quality, parked",
            city: "monitor?.mark(8)",
          })) {
            assert.equal(code.split(needle).length, 2, needle);
            code = code.replace(needle, `lap("${key}"); ` + needle);
          }
          return code.replace(
            "function frame(now) {",
            `
            const submit = renderer.renderBufferDirect;
            renderer.renderBufferDirect = function(camera,scene,geometry,material,object,group) {
              if (!window.rideDraws || window.rideDraws.length >= 32)
                return submit.apply(this, arguments);
              const t = performance.now();
              const ret = submit.apply(this, arguments);
              const elapsed = performance.now()-t;
              if(elapsed >= .25) window.rideDraws.push([
                +(elapsed.toFixed(2)),object.name || material.type,
                Object.keys(geometry.attributes).join(","),
                Object.keys(material.uniforms || {}).slice(0,5).join(",")
              ]);
              return ret;
            };
            function frame(now) {
              window.rideDraws = null;
              if (rideFrame === 1) (window.firstDraws ??= []).push(window.rideDraws=[]);
          `,
          );
        },
      },
    ],
  });
}
const site = await preview({
  ...(packaged ? { configFile: false, base: "/hsl-3d/" } : {}),
  build: { outDir },
  preview: { host: "127.0.0.1", port: 4198 },
});
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist"],
});
const gate = process.argv.includes("--gate");
const inspect = process.argv.includes("--inspect");
const trace = process.argv.includes("--trace");
const targets = process.argv.includes("--targets");
assert(
  !targets || !(gate || inspect || passes || trace),
  "Measure ride targets on a separate run",
);
const day = process.argv.includes("--day");
try {
  assert(!trace || !(gate || inspect || passes), "Run tracing separately");
  const train = process.argv.includes("--train");
  const tram = process.argv.includes("--tram");
  const bus = process.argv.includes("--bus");
  assert(Number(train) + Number(tram) + Number(bus) <= 1, "Select one repeated ride");
  assert(!(train || tram || bus) || !gate, "The release gate requires all ride types");
  for (const seed of bus ? [0, 0, 0] : train ? [0.95, 0.95, 0.95] : tram ? [0.48, 0.48, 0.48] : [0, 0.48, 0.95]) {
    const page = await browser.newPage({
      viewport: { width: 1512, height: 945 },
      deviceScaleFactor: 2,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (message) => {
      if (
        /Shader Error|WebGL: INVALID|GL_INVALID|Using base municipal detail/.test(
          message.text(),
        )
      )
        errors.push(message.text());
    });
    await page.addInitScript(
      ({ seed, inspect, gate, day }) => {
        globalThis.__HSL_REPLAY__ = true;
        localStorage.setItem("hsl3d-light", day ? "day" : "night");
        window.starts = [];
        window.boarded = [];
        window.slow = [];
        window.uploads = [];
        if (inspect || gate) {
          window.stalls = [];
          new PerformanceObserver((list) => {
            for (const frame of list.getEntries()) {
              if (
                !starts.length ||
                frame.startTime + frame.duration < starts[0]
              )
                continue;
              const round = Math.round;
              stalls.push({
                at: round(frame.startTime - starts[0]),
                duration: round(frame.duration),
                blocking: round(frame.blockingDuration),
                scripts: frame.scripts.map((s) => [
                  s.invoker,
                  round(s.duration),
                  round(s.forcedStyleAndLayoutDuration),
                ]),
              });
            }
          }).observe({ type: "long-animation-frame" });
        }
        window.addEventListener(
          "keydown",
          (e) => {
            if (e.key !== "r") return;
            starts.push(performance.now());
            const start = performance.now();
            const current = document.querySelector("#line").dataset.id;
            function ready() {
              const id = document.querySelector("#line").dataset.id;
              if (
                id &&
                id !== current &&
                document.body.classList.contains("chasing")
              )
                window.boarded.push(performance.now() - start);
              else if (performance.now() - start < 1000)
                requestAnimationFrame(ready);
            }
            requestAnimationFrame(ready);
            // Seed only the synchronous mode and vehicle draws in board().
            const orig = Math.random;
            let remaining = 2;
            Math.random = () => {
              if (!--remaining) Math.random = orig;
              return seed;
            };
            setTimeout(() => (Math.random = orig), 0);
          },
          true,
        );
        if (inspect)
          for (const k of [
            "getProgramInfoLog",
            "getProgramParameter",
            "texImage2D",
            "texSubImage2D",
            "texSubImage3D",
            "texStorage3D",
            "generateMipmap",
            "bufferData",
            "bufferSubData",
            "drawElements",
            "drawElementsInstanced",
            "drawArrays",
            "drawArraysInstanced",
          ]) {
            const p = WebGL2RenderingContext.prototype,
              orig = p[k];
            p[k] = function (...a) {
              const t = performance.now(),
                r = orig.apply(this, a),
                dt = performance.now() - t;
              if (
                starts.length &&
                (t - starts.at(-1) < 60 || k.endsWith("3D")) &&
                /^(buffer|tex)/.test(k)
              ) {
                const data =
                  k === "bufferData"
                    ? a[1]
                    : k === "bufferSubData"
                      ? a[2]
                      : a.at(-1);
                const size =
                  k === "bufferSubData" && a[4]
                    ? a[4] * data.BYTES_PER_ELEMENT
                    : (data?.byteLength ??
                      (data?.width ? data.width + "x" + data.height : null));
                uploads.push([
                  starts.length,
                  Math.round(t - starts.at(-1)),
                  k,
                  +dt.toFixed(2),
                  size,
                ]);
              }
              if (dt > 2 && starts.length)
                slow.push([
                  k,
                  Math.round(t - starts[0]),
                  dt.toFixed(1),
                  k === "getProgramInfoLog"
                    ? this.getAttachedShaders(a[0])
                        .map((sh) =>
                          this.getShaderSource(sh)
                            .split("void main")
                            .at(-1)
                            .slice(0, 95),
                        )
                        .join("")
                    : a.at(-1)?.width,
                ]);
              return r;
            };
          }
      },
      { seed, inspect, gate, day },
    );
    if (targets)
      await page.addInitScript(() => {
        const p = WebGL2RenderingContext.prototype;
        const { beginQuery, endQuery, viewport } = p;
        let active = false,
          mask = 0;
        window.rideTargets = [];
        p.beginQuery = function (target, q) {
          if (this.canvas.id === "city" && target === 0x88bf) {
            active = true;
            mask = 0;
          }
          return beginQuery.call(this, target, q);
        };
        p.viewport = function (x, y, w, h) {
          if (active && this.canvas.id === "city") {
            if (w === 640 && h === 384) mask |= 1;
            if (w === 256 && h === 256) mask |= 2;
            if (w === 2048 && h === 2048) mask |= 4;
          }
          return viewport.call(this, x, y, w, h);
        };
        p.endQuery = function (target) {
          if (this.canvas.id === "city" && target === 0x88bf && active) {
            window.rideTargets.push([
              document.timeline.currentTime.toFixed(2),
              mask,
            ]);
            active = false;
          }
          return endQuery.call(this, target);
        };
      });
    await page.goto(site.resolvedUrls.local[0] + "?perf");
    await page.waitForSelector("#frame-monitor");
    await page.waitForTimeout(3300);
    assert.equal(
      await page.locator("body.day").count(),
      Number(day),
      "Unexpected ride lighting",
    );
    await page.evaluate(() => {
      window.handlers = [];
      window.addEventListener("keydown", (e) => {
        if (e.key === "r") handlers.push(performance.now() - starts.at(-1));
      });
    });
    const names = [];
    const traces = [];
    const dev = trace && (await page.context().newCDPSession(page));
    if (trace) {
      await page.evaluate(() => {
        window.addEventListener(
          "keydown",
          (e) => {
            if (e.key === "r") performance.mark("ride-key");
          },
          true,
        );
      });
      dev.on("Tracing.dataCollected", ({ value }) =>
        traces.at(-1).push(...value),
      );
    }
    for (let i = 0; i < 2; i++) {
      if (trace) {
        traces.push([]);
        await dev.send("Tracing.start", {
          categories:
            "devtools.timeline,blink.user_timing,toplevel,disabled-by-default-devtools.timeline.frame,gpu",
        });
      }
      await page.keyboard.press("r");
      if (trace) {
        await page.waitForTimeout(500);
        const done = new Promise((resolve) =>
          dev.once("Tracing.tracingComplete", resolve),
        );
        await dev.send("Tracing.end");
        await done;
      }
      await page.waitForTimeout(trace ? 2500 : 3000);
      names.push(await page.locator("#line").innerText());
    }
    const [starts, slow, boarded, handlers] = await page.evaluate(() => [
      window.starts,
      window.slow,
      window.boarded,
      window.handlers,
    ]);
    if (inspect || gate)
      console.log(
        "Long frames",
        JSON.stringify(await page.evaluate(() => window.stalls)),
      );
    assert.deepEqual(errors, []);
    assert.equal(starts.length, 2);
    assert.equal(boarded.length, 2);
    const file = page.waitForEvent("download");
    await page.click("#frame-monitor");
    const csv = await readFile(await (await file).path(), "utf8");
    const rows = csv
      .trim()
      .split("\n")
      .slice(1)
      .map((s) => s.split(",").map((v) => (v === "" ? NaN : Number(v))));
    // The animation clock can predate the keydown even for the first
    // submitted ride frame. Use the actual camera cut, not a time guess.
    const cuts = rows.filter((r) => r[23] === 1);
    assert.equal(cuts.length, starts.length, "Missing boarding frame");
    for (const [i, t] of starts.entries()) {
      const active = rows
        .slice(rows.indexOf(cuts[i]))
        .filter((r) => r[0] < t + 2800 && r[18] === 60);
      assert.equal(active[0], cuts[i], "Boarding frame missed the ride window");
      const gaps = active.slice(1).map((r) => r[1]);
      // rAF timestamps describe the animation clock. Include callback
      // delay and CPU time to see when JS actually submits each frame.
      const submitted = active.map((r) => r[0] + r[24] + r[10] - t);
      const intervals = submitted.slice(1).map((end, j) => end - submitted[j]);
      const longest = Math.max(...intervals);
      if (trace) {
        const events = traces[i];
        const key = events.find((e) => e.name === "ride-key");
        assert(key, "Missing keydown trace");
        // A submission gap can occur between callbacks. Include browser
        // tasks in the trace even when the frame handler itself was short.
        const tasks = events.filter(e => e.tid === key.tid && e.pid === key.pid &&
          /RunTask$/.test(e.name) && e.ts >= key.ts && e.ts < key.ts + 500000 && e.dur);
        assert(tasks.length, "Missing renderer main-thread task events");
        const stalls = tasks.filter(e => e.dur > 16000).map(task => {
          const nested = events.filter(e => e.pid === key.pid && e.tid === key.tid &&
            e.ts >= task.ts && e.ts < task.ts + task.dur && e.dur && e !== task);
          const longest = nested.sort((a,b) => b.dur-a.dur).slice(0,6);
          return [(task.ts-key.ts)/1000,task.dur/1000,...longest.map(e => [e.name,e.dur/1000])];
        });
        console.log("Boarding main-thread tasks", tasks.length, JSON.stringify(stalls));
        const calls = events.filter(
          (e) =>
            e.name === "FunctionCall" &&
            e.tid === key.tid &&
            e.ts >= key.ts &&
            e.ts < key.ts + 500000 &&
            e.dur &&
            e.args.data?.url?.includes("/assets/overview-"),
        );
        const worst = calls.sort((a, b) => b.dur - a.dur)[0];
        const waits = events.filter(
          (e) =>
            e.name === "ImplementationBase::WaitForCmd" &&
            e.tid === key.tid &&
            worst &&
            e.ts >= worst.ts &&
            e.ts < worst.ts + worst.dur,
        );
        console.log("Regional callbacks during boarding", {
          count: calls.length,
          totalMs: calls.reduce((s, e) => s + e.dur, 0) / 1000,
          longestMs: (worst?.dur ?? 0) / 1000,
          atMs: worst ? (worst.ts - key.ts) / 1000 : null,
          gpuWaitInLongestMs: waits.reduce((s, e) => s + e.dur, 0) / 1000,
        });
      }
      if (train || tram || bus || gaps.some((g) => g > 25) || longest > 25) {
        const timings = active.flatMap((r, j) =>
          j < 5 ||
          r[1] > 25 ||
          gaps[j] > 25 ||
          intervals[j - 1] > 25 ||
          intervals[j] > 25
            ? [[j, +(r[0] - t).toFixed(1), r[1], r[24], r[10], r[11]]]
            : [],
        );
        console.log(
          "Ride timing [frame, clock-key, gap, delay, cpu, gpu]",
          JSON.stringify(timings),
        );
      }
      if (energyDir) {
        const origin = await page.evaluate(() => performance.timeOrigin);
        const frames = active.map(r => [origin + r[0], r[11]]);
        await appendFile(join(energyDir, "rides.jsonl"),
          JSON.stringify({name:names[i],frames})+"\n");
      }
      if (compare) {
        await reportRideRender(page,active,names[i],i,images);
        continue;
      }
      if (optics) {
        await reportOptics(page, active, names[i]);
        continue;
      }
      if (stages) {
        const phases = new Map(await page.evaluate(() => window.stageLog.map(([t,k]) => [t.toFixed(3), k])));
        for (const [k, label] of stageNames.entries()) {
          const values = active.filter(r => phases.get(r[0].toFixed(3)) === k && r[11] >= 0)
            .map(r => r[11]).sort((a,b) => a-b);
          assert(values.length >= 36, "Missing " + label + " GPU samples");
          console.log("GPU stage", names[i], label, values.length, values[Math.floor(values.length*.5)], values[Math.floor(values.length*.95)]);
        }
        continue;
      }
      if (targets) {
        const groups = new Map(),
          samples = new Map(await page.evaluate(() => window.rideTargets));
        for (const row of active) {
          if (!(row[11] > 0)) continue;
          const key = samples.get(row[0].toFixed(2));
          assert.notEqual(key, undefined);
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(row[11]);
        }
        for (const [key, values] of groups) {
          values.sort((a, b) => a - b);
          console.log(
            "Ride targets",
            names[i],
            key,
            values.length,
            values[Math.floor(values.length * 0.5)],
            values[Math.floor(values.length * 0.95)],
          );
        }
      }
      const p95 = (j) =>
        active
          .map((r) => r[j])
          .filter(Number.isFinite)
          .sort((a, b) => a - b)[Math.floor(0.95 * active.length)];
      const worstCPU = Math.max(...active.map((r) => r[10]));
      const firstCPU = active[0]?.[10];
      const late = gaps.filter((g) => g > 25).length;
      console.log(
        seed,
        i,
        names[i],
        active.length,
        "boarded",
        Math.round(boarded[i]),
        "handler",
        +handlers[i].toFixed(1),
        "submitted",
        +submitted[0].toFixed(1),
        "maxInterval",
        +longest.toFixed(1),
        "firstStreet",
        active[0][6],
        "firstCPU",
        firstCPU,
        "late",
        late,
        "max",
        Math.max(...gaps),
        "cpu/gpu95",
        p95(10),
        p95(11),
        "worst",
        active
          .slice()
          .sort((a, b) => b[10] - a[10])
          .slice(0, 3)
          .map((r) => [Math.round(r[0] - t), ...r.slice(3, 12)].join(" ")),
      );
      if (gate) {
        assert(names[i] && names[i] !== names[i - 1], "Ride did not switch");
        assert(
          active.length >= 162 &&
            active.every((r) => r[15] >= 1766 && r[17] < 100),
          "Incomplete or downscaled ride",
        );
        assert(
          active.filter((r) => r[11] > 0).length >= 0.95 * active.length,
          "Insufficient GPU coverage",
        );
        assert(
          boarded[i] < 65 && firstCPU <= 30 && worstCPU <= 32,
          "Slow boarding frame",
        );
        assert(
          handlers[i] < 5 && submitted[0] >= 0 && submitted[0] < 50,
          "Input or submission latency regression",
        );
        assert(longest <= 45, "Ride submissions stalled");
        assert(
          active[0][6] <= (i ? 5.5 : 8),
          "Boarding street update regression",
        );
        assert(late <= 2 && Math.max(...gaps) <= 34, "Ride stalled");
        timing(names[i] + ".cpu95", p95(10), 9);
        timing(names[i] + ".gpu95", p95(11), 10);
      }
    }
    if (passes) {
      const timings = await page.evaluate(() => window.rideTimings);
      assert.equal(timings.length, 4);
      console.log("passes", JSON.stringify(timings));
      console.log("Cabin draws [vehicle, batches, full triangles, submitted triangles]",
        await page.evaluate(names => window.cabinDraws?.map((row,i) => [names[i], ...row]), names));
      console.log(
        "Lighting [x,z,count,splat,pack]",
        JSON.stringify(await page.evaluate(() => window.lampSamples)),
      );
      console.log(
        "draws",
        JSON.stringify(await page.evaluate(() => window.firstDraws)),
      );
    }
    if (passes) console.log("Stop layers [prepared, fallback]", JSON.stringify(await page.evaluate(() => window.labelStats)));
    if (inspect) {
      console.log(
        "uploads",
        JSON.stringify(await page.evaluate(() => window.uploads)),
      );
      console.log(slow.slice(0, 14));
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  await site.close();
  if (instrumented) await rm(outDir, { recursive: true });
}
