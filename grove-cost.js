import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";

// Compare isolated tree draws in the same context. The historical module
// imports today's shared materials so only vegetation changes are timed.
const control = execFileSync(
  "git",
  ["show", (process.argv[2] ?? "ddef252") + ":vegetation.js"],
  { encoding: "utf8" },
);
const server = await createServer({
  plugins: [
    {
      name: "grove-control",
      enforce: "pre",
      load(id) {
        if (id.endsWith("/vegetation.js?control")) return control;
      },
    },
  ],
  server: { host: "127.0.0.1", port: 4198, hmr: false },
});
await server.listen();
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist"],
});
try {
  for (const compact of [false, true]) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 320));
    });
    await page.route("**/grove-lab", (route) =>
      route.fulfill({ contentType: "text/html", body: "" }),
    );
    await page.goto(server.resolvedUrls.local[0] + "grove-lab");
    const result = await page.evaluate(async (compact) => {
      Object.defineProperty(navigator, "hardwareConcurrency", {
        value: compact ? 4 : 8,
      });
      const versions = [
        await import("/vegetation.js?control"),
        await import("/vegetation.js"),
      ];
      if (versions[0] === versions[1]) throw Error("Identical modules");
      const T = await import("/node_modules/.vite/deps/three.js");
      (await import("/lighting.js")).daylight.value = true;
      const renderer = new T.WebGLRenderer({ antialias: false });
      renderer.sceneSamples = compact ? 0 : 4;
      const gl = renderer.getContext(),
        timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
      if (!timer) throw Error("GPU timers unavailable");
      const target = new T.WebGLRenderTarget(1280, 720, {
        samples: renderer.sceneSamples,
      });
      const camera = new T.PerspectiveCamera(54, 1280 / 720, 0.1, 1400);
      const points = [];
      for (let z = 0; z < 20; z++)
        for (let x = 0; x < 26; x++) {
          const k = z * 26 + x;
          points.push(
            608 + (x - 12.5) * 10 + Math.sin(k) * 3,
            608 - z * 12 + Math.cos(k) * 3,
            3.8 + Math.sin(k),
            5.1 + Math.cos(k),
            [1, 3, 4][k % 3],
          );
        }
      const empty = new Uint8Array(points.length / 5);
      const scenes = versions.map((v) => {
        const scene = new T.Scene();
        v.checkSamples(renderer);
        const select = v.vegetation(
          scene,
          "9327-4742",
          points,
          empty,
          empty.slice().fill(255),
          empty,
        );
        return () => {
          select(camera);
          renderer.render(scene, camera);
        };
      });
      renderer.setRenderTarget(target);
      camera.position.set(608, 3, 627);
      camera.updateMatrixWorld();
      scenes.forEach((draw) => draw());
      await new Promise((resolve) => setTimeout(resolve, 750));
      const samples = [[], []];
      for (let i = -4; i < 32; i++) {
        const queries = [];
        for (let j = 0; j < 12; j++) {
          const index = (j ^ (j >> 1) ^ i) & 1;
          camera.position.x = 608 + 12 * Math.sin(0.11 * (i * 6 + (j >> 1)));
          camera.updateMatrixWorld();
          const q = gl.createQuery();
          gl.beginQuery(timer.TIME_ELAPSED_EXT, q);
          scenes[index]();
          gl.endQuery(timer.TIME_ELAPSED_EXT);
          queries.push([index, q, renderer.info.render.triangles]);
        }
        gl.flush();
        while (
          !gl.getQueryParameter(queries.at(-1)[1], gl.QUERY_RESULT_AVAILABLE)
        )
          await new Promise((r) => setTimeout(r, 4));
        if (gl.getParameter(timer.GPU_DISJOINT_EXT))
          throw Error("Disjoint GPU clock");
        for (const [index, q, tris] of queries) {
          if (i >= 0)
            samples[index].push([
              gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6,
              tris,
            ]);
          gl.deleteQuery(q);
        }
      }
      return samples.map((rows) => {
        const ms = rows.map((r) => r[0]).sort((a, b) => a - b);
        return {
          median: ms[96],
          p95: ms[182],
          triangles: rows.reduce((s, r) => s + r[1], 0),
          count: rows.length,
        };
      });
    }, compact);
    console.log(compact ? "Compact" : "Desktop", result);
    assert.deepEqual(errors, []);
    assert(
      result[0].triangles > 0 &&
        result[1].triangles > 0 &&
        result[1].triangles <= result[0].triangles,
    );
    assert(result.every((r) => r.median > 0));
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
