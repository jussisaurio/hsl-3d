import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Compare both resolves using the very same source, depth and history
// before capture overwrites it. Only the fragment shader is substituted.
const pair = process.argv.includes("--pair");
const reference =
  pair &&
  execFileSync("git", ["show", "cdc1c8e:temporal.js"], { encoding: "utf8" })
    .split("const resolve = `")[1]
    .split("`;")[0];
if (pair) assert(reference.includes("previousImage"));

const outDir = await mkdtemp(join(tmpdir(), "hsl-temporal-"));
const plugin = {
  name: "temporal-lab",
  enforce: "pre",
  transform(src, id) {
    if (id.endsWith("/main.js"))
      return src
        .replace("clockRate.rate(now, moving, dist)", "60")
        .replace("if (next !== quality && !navigating())", "if (false)");
    if (id.endsWith("/frame-monitor.js"))
      return src.replace(
        "  function event(e) {",
        "  window.lab = () => ({n,ring,stride}); function event(e) {",
      );
    if (id.endsWith("/temporal.js")) {
      if (pair) {
        assert(src.includes("renderer.render(combine, camera);"));
        src = src
          .replace(
            "const combine = pass(resolve),",
            "const control=pass(" +
              JSON.stringify(reference) +
              "),combine=pass(resolve),",
          )
          .replace(
            "renderer.render(combine, camera);",
            `
           if(window.mode==="compare"){
             renderer.render(control,camera);
             window.readCity(renderer.getContext(),1);
           }
           renderer.render(window.mode==="native"?control:combine,camera);
          `,
          );
      }
      return src
        .replace(
          "scale = 0.75",
          process.argv.includes("--two-thirds")
            ? "scale = 2/3"
            : "scale = 0.75",
        )
        .replace(
          /u.valid.value\s*=\s*valid;/,
          "$& if(valid)window.reused++; if(stationary)window.direct++;",
        );
    }
    if (!id.endsWith("/optics.js")) return;
    const a = src.indexOf("  if (temporal && effects");
    assert(a > 0);
    return (
      'import { temporalCity } from "./temporal.js";\nlet smaller,spatial;\n' +
      src.slice(0, a) +
      `
    if(!temporal || !effects || idle) throw Error("Unexpected lab configuration");
    smaller??=createPipeline(renderer.sceneSamples);
    spatial??=temporalCity();
    const mode=window.mode;
    if(window.cameraPan){
       camera.updateProjectionMatrix();
       camera.projectionMatrix.elements[8]+=Math.sin(window.panIndex++*.03)*.105;
       camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    if((!${pair} && mode==="native") || mode==="compare"){
      pipeline(renderer,scene,camera,0,true,width,height);
      if(mode==="native")return;
      window.readCity(renderer.getContext(),0);
    }
    if(!${pair} && mode==="compare"){
      spatial.reset();
      spatial(smaller,renderer,scene,camera,width,height);
      window.readCity(renderer.getContext(),1);
    }
    temporal(smaller,renderer,scene,camera,width,height);
    if(mode==="compare")window.readCity(renderer.getContext(),2);
  }`
    );
  },
};

let browser, site;
try {
  await build({ plugins: [plugin], logLevel: "error", build: { outDir } });
  site = await preview({
    build: { outDir },
    preview: { host: "127.0.0.1", port: 4199 },
  });
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--ignore-gpu-blocklist"],
  });
  for (const [name, path] of Object.entries({
    station: "station=day&view=forecourt",
    ride: "ride=bus&view=seat&light=day",
    night: "ride=tram&line=12&view=side&light=night",
    home: "light=day",
  })) {
    if (process.env.VIEWS && !process.env.VIEWS.split(",").includes(name))
      continue;
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (/Shader Error|INVALID_|GL_INVALID/.test(m.text()))
        errors.push(m.text().slice(0, 200));
    });
    await page.addInitScript(() => {
      window.__HSL_REPLAY__ = true;
      window.mode = "native";
      window.reused = window.direct = 0;
    });
    await page.addInitScript(
      (pan) => {
        window.cameraPan = pan;
        window.panIndex = 0;
      },
      name === "home" || process.argv.includes("--pan"),
    );
    await page.goto(site.resolvedUrls.local[0] + "?temporal&perf&" + path);
    await page.waitForTimeout(4500);
    assert.deepEqual(errors, []);
    if (!process.argv.includes("--images")) {
      const stats = await page.evaluate(async () => {
        const wait = async (n) => {
          while (n-- > 0) await new Promise(requestAnimationFrame);
        };
        const samples = { native: [], temporal: [] };
        for (const mode of [
          "native",
          "temporal",
          "temporal",
          "native",
          "temporal",
          "native",
          "native",
          "temporal",
        ]) {
          window.mode = mode;
          await wait(14);
          const first = lab().n;
          await wait(36);
          const end = lab().n;
          await wait(6);
          const { ring, stride } = lab();
          for (let i = first; i < end; i++) {
            const value = ring[i * stride + 11];
            if (value > 0) samples[mode].push(value);
          }
        }
        const result = {};
        for (const [mode, values] of Object.entries(samples)) {
          values.sort((a, b) => a - b);
          result[mode] = [
            values.length,
            values[Math.floor(values.length * 0.5)],
            values[Math.floor(values.length * 0.95)],
          ];
        }
        return { ...result, reused, direct };
      });
      const { native, ...other } = stats;
      console.log(name, "[GPU samples, median, p95]", {
        [pair ? "prior" : "native"]: native,
        ...other,
      });
      assert(
        stats.native[0] > 126 &&
          stats.temporal[0] > 126 &&
          stats.reused + stats.direct > 115,
      );
    }
    const metrics = await page.evaluate(async () => {
      const buffers = [[], []],
        scores = [];
      let frame = 0;
      window.reused = window.direct = 0;
      window.readCity = (gl, i) => {
        const w = gl.drawingBufferWidth,
          h = gl.drawingBufferHeight;
        const now = buffers[frame % 2],
          old = buffers[1 - (frame % 2)];
        const buf = (now[i] ??= new Uint8Array(w * h * 4));
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf);
        if (i !== 2) return;
        if (frame >= 4) {
          const score = [];
          for (let mode = 1; mode <= 2; mode++) {
            let error = 0,
              large = 0,
              change = 0,
              count = 0,
              motion = 0,
              moving = 0,
              edges = 0,
              edgeError = 0;
            const ref = now[0],
              previous = old[0],
              candidate = now[mode],
              prior = old[mode];
            // Stagger the sampled pixels across the full image and skip alpha.
            for (let k = 4 * (frame % 7); k < ref.length; k += 28) {
              for (let c = k; c < k + 3; c++) {
                const diff = ref[c] - candidate[c];
                error += Math.abs(diff);
                if (Math.abs(diff) > 32) large++;
                change += Math.abs(diff - (previous[c] - prior[c]));
                if (Math.abs(ref[c] - previous[c]) > 40) {
                  moving++;
                  motion += Math.abs(diff);
                }
                // Label edges from the native image alone so neither
                // reconstruction can change the set of evaluated pixels.
                if (
                  (k % (4 * w) >= 4 && Math.abs(ref[c] - ref[c - 4]) > 32) ||
                  (k >= 4 * w && Math.abs(ref[c] - ref[c - 4 * w]) > 32)
                ) {
                  edges++;
                  edgeError += Math.abs(diff);
                }
                count++;
              }
            }
            score.push([
              error / count,
              large / count,
              change / count,
              motion / Math.max(1, moving),
              moving / count,
              edgeError / Math.max(1, edges),
            ]);
          }
          scores.push(score);
        }
        frame++;
      };
      window.mode = "compare";
      while (frame < 14) await new Promise(requestAnimationFrame);
      window.mode = "native";
      return {
        width: document.querySelector("#city").width,
        reused,
        direct,
        values: [0, 1].map((m) =>
          scores[0][m].map(
            (_, j) =>
              +(
                scores.reduce((a, s) => a + s[m][j], 0) / scores.length
              ).toFixed(5),
          ),
        ),
      };
    });
    console.log(
      name,
      pair ? "prior / current" : "spatial / temporal",
      "[MAE, >32, frame delta MAE, high-change MAE, high-change fraction, edge MAE]",
      metrics,
    );
    assert(metrics.reused + metrics.direct >= 8);
    if (name === "home" || process.argv.includes("--pan"))
      assert(metrics.reused >= 8);
    const [spatial, temporal] = metrics.values;
    if (pair) {
      assert(temporal[0] <= spatial[0] * 1.01, "Higher reconstruction error");
      assert(temporal[1] <= spatial[1] * 1.02, "More large errors");
      assert(temporal[5] <= spatial[5] * 1.01, "Excess edge error");
    }
    assert(temporal[0] < 4 && temporal[1] < 0.012);
    assert(
      temporal[2] < spatial[2] * 1.05 + 0.025,
      "Excess frame-to-frame error",
    );
    if (spatial[4] > 0.001)
      assert(temporal[3] < spatial[3] * 1.05, "Excess moving-edge error");
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser?.close();
  await site?.close();
  await rm(outDir, { recursive: true, force: true });
}
