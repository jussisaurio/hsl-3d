import { webkit, chromium, devices } from "playwright";
import { build, preview } from "vite";
import { readFile, writeFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const passes = process.argv.includes("--passes");
const packaged = process.argv.includes("--pages");
assert(!(passes && packaged), "--passes rebuilds the app and cannot inspect packaged files");
const pair = process.argv.includes("--pair");
const seconds = Number(process.env.PROFILE_SECONDS || (pair ? 1 : 54));
const runs = Number(process.env.RUNS || (pair ? 8 : 1));
assert(Number.isInteger(runs) && runs >= 1 && (!pair || runs % 4 === 0));
assert(
  seconds > 0 && seconds <= 54,
  "Keep startup within the 3600-frame monitor ring",
);
const outDir = passes ? await mkdtemp(join(tmpdir(), "ride-phases-")) : packaged ? "dist-pages" : "dist";
if (passes)
  await build({
    logLevel: "error",
    build: { outDir, emptyOutDir: true },
    plugins: [
      {
        name: "ride-stages",
        enforce: "pre",
        transform(src, id) {
          const stages = id.endsWith("/main.js")
            ? [
                "streetFocus(street,",
                "updateStops(street.",
                "updateSignals(street.",
                "const mirrorView = planGlazing",
                "const pedestrians = updateCrowd",
                "cars = updateTraffic",
                "updateAmbience(now, camera",
                "if (!regional) updateStreet",
                "if (!regional) updateSun",
                "monitor?.mark(6)",
                "models.instruments(",
                "models(inRange,",
                "monitor?.mark(7)",
                "bindTile(renderer, camera)",
                "monitor?.mark(8)",
              ]
            : id.endsWith("/stops.js")
              ? [
                  "updateIslands(x, z, dist);",
                  "nearby = (grid ?",
                  "const next = new Set(nearby);",
                  "updateGuides(nearby, x, z, dist, labels);\n  const mirrors",
                  "setGlass(group, mirrors);",
                  "for (const row of nearby) furniture",
                  "if (changed) atlas.needsUpdate",
                ]
              : null;
          if (!stages) return;
          for (const stage of stages) {
            assert.equal(src.split(stage).length, 2, stage);
            src = src.replace(
              stage,
              "if (window.phaseTimes.length < 110) window.phaseTimes.push([" +
                JSON.stringify(stage.slice(0, 23)) +
                ",performance.now()]); " +
                stage,
            );
          }
          return src;
        },
      },
    ],
  });
const server = await preview({
  ...(packaged ? { configFile: false, base: "/hsl-3d/" } : {}),
  build: { outDir },
  preview: { host: "127.0.0.1", port: 4294 },
});
let browser;
try {
  const chrome = process.argv.includes("--chrome");
  browser = chrome
    ? await chromium.launch({ channel: "chrome" })
    : await webkit.launch();

  for (let run = 0; run < runs; run++) {
    const out = await mkdtemp(join(tmpdir(), "ride-stalls-"));
    const page = await browser.newPage(
      chrome ? devices["Pixel 7"] : devices["iPhone 13"],
    );
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    const control = pair && [0, 3].includes(run % 4);
    if (control) {
      await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, opts) {
          if (type === "2d" && opts?.willReadFrequently) {
            const { willReadFrequently, ...rest } = opts;
            return get.call(this, type, rest);
          }
          return get.apply(this, arguments);
        };
      });
    }
    await page.addInitScript((probe) => {
      globalThis.__HSL_REPLAY__ = true;
      window.phaseTimes = [];
      performance.setResourceTimingBufferSize(2000);
      const events = (window.slowCalls = []);
      if (!probe) return;
      const ctx = CanvasRenderingContext2D.prototype;
      for (const name of ["fillText", "getImageData", "fillRect"]) {
        const fn = ctx[name];
        ctx[name] = function () {
          const start = performance.now();
          const result = fn.apply(this, arguments);
          const ms = performance.now() - start;
          if (ms >= 2) events.push([start, ms, name, this.font, this.canvas.width]);
          return result;
        };
      }
      let last = performance.now();
      setInterval(() => {
        const now = performance.now();
        if (now - last > 22) events.push([last, now - last, "event loop"]);
        last = now;
      }, 8);
      const used = new WeakSet();
      const seen = new Set();
      const gl = WebGL2RenderingContext.prototype;
      const programs = new WeakMap();
      const attach = gl.attachShader;
      gl.attachShader = function (program, shader) {
        const src = this.getShaderSource(shader);
        if (src.includes("gl_FragColor"))
          programs.set(
            program,
            src.slice(
              src.indexOf("void main()"),
              src.indexOf("void main()") + 85,
            ),
          );
        return attach.apply(this, arguments);
      };
      let active;
      for (const name of [
        "linkProgram",
        "getProgramParameter",
        "getUniformLocation",
        "getAttribLocation",
        "getActiveUniform",
        "texImage2D",
        "texSubImage2D",
        "texSubImage3D",
        "generateMipmap",
        "bufferData",
        "bufferSubData",
        "drawElements",
        "drawElementsInstanced",
        "drawArrays",
        "useProgram",
        "clear",
        "finish",
        "readPixels",
        "texStorage2D",
      ]) {
        const fn = gl[name];
        gl[name] = function () {
          if (name === "useProgram") active = arguments[0];
          const start = performance.now();
          if (name === "useProgram" && active && !used.has(active)) {
            used.add(active);
            events.push([start, 0, "first program", programs.get(active)]);
          }
          if (name.startsWith("draw") && !seen.has(arguments[1])) {
            seen.add(arguments[1]);
            events.push([
              start,
              0,
              "first count " + arguments[1],
              programs.get(active),
            ]);
          }
          const result = fn.apply(this, arguments);
          const ms = performance.now() - start;
          if (ms >= 3)
            events.push([
              start,
              ms,
              name,
              programs.get(arguments[0]) ?? programs.get(active),
            ]);
          return result;
        };
      }
    }, process.argv.includes("--gl"));
    await page.goto(
      server.resolvedUrls.local[0] + "?ride=bus&view=seat&light=day&perf",
    );
    await page.waitForFunction(() =>
      document.querySelector("#line")?.textContent.includes("67"),
    );
    await page.waitForTimeout(1000 * seconds);
    const [file] = await Promise.all([
      page.waitForEvent("download"),
      page.click("#frame-monitor"),
    ]);
    const csv = await readFile(await file.path(), "utf8");
    const trace = await page.evaluate(() => ({
      calls: window.slowCalls,
      phases: window.phaseTimes,
      resources: performance
        .getEntriesByType("resource")
        .map((r) => [r.responseEnd, new URL(r.name).pathname, r.transferSize]),
      marks: performance
        .getEntriesByType("mark")
        .map((r) => [r.startTime, r.name]),
    }));
    await writeFile(join(out, "frames.csv"), csv);
    await writeFile(join(out, "events.json"), JSON.stringify(trace));
    const [fields, ...data] = csv.trim().split("\n");
    const frames = data.map((line) => line.split(",").map(Number));
    assert(frames.length >= 2 && frames[0][1] === 0, "Missing first frame");
    if (passes)
      console.log(
        trace.phases
          .map(
            ([key, t], i, a) =>
              key + " " + ((a[i + 1]?.[1] ?? t) - t).toFixed(1),
          )
          .join("\n"),
      );
    console.log(out, frames.length, fields);
    console.log(
      "start",
      run,
      control ? "control" : "current",
      frames[0].slice(0, 11).join(","),
      frames[1][1],
      frames.filter((row) => row[1] > 25).length,
    );
    for (let i = 1; i < frames.length; i++) {
      const prev = frames[i - 1],
        row = frames[i];
      if (row[1] < 29 && prev[10] < 25) continue;
      const near = ([t]) => t >= prev[0] - 1 && t < row[0] + row[24];
      console.log(
        "gap",
        row[1],
        "previous",
        prev.slice(0, 11).join(","),
        "delay",
        row[24],
        "at",
        prev.slice(21, 23).join(","),
        JSON.stringify(
          trace.calls
            .filter(near)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4),
        ),
        JSON.stringify(trace.resources.filter(near).slice(-3)),
      );
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser?.close();
  server.httpServer.close();
  if (passes) await rm(outDir, { recursive: true, force: true });
}
