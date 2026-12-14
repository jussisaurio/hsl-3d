// Local production-build ablations. The probe is injected at build time,
// so Pages and the normal Vite build have no benchmark hooks.
import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const outDir = await mkdtemp(join(tmpdir(), "hsl-lab-"));
const plugin = {
  name: "lab",
  enforce: "pre",
  transform(src, id) {
    if (id.endsWith("/vegetation.js") && process.argv.includes("--groves"))
      return src.replace("camera === primary", 'camera === primary && window.cut !== "whole"');
    if (id.endsWith("/main.js"))
      return src
        .replace(
          "function frame(now) {",
          `
      const counts = {draws:0,tri:0};
      const submit = renderer.renderBufferDirect;
      renderer.renderBufferDirect = function(...args) {
        const material = args[3], object = args[4], geo = args[2];
        const kind = object.renderOrder === .5 ? "terrain" :
          (material.uniforms?.foliage || material.uniforms?.bough || material.uniforms?.leaves) ? "trees" :
          object.isInstancedMesh ? "instances" :
          material.uniforms?.facades ? "walls" : "rest";
        if (window.cut === kind) return;
        counts.draws++;
        const instances=object.isInstancedMesh ? object.count : geo.isInstancedBufferGeometry ? geo.instanceCount : 1;
        const vertices=Math.min(geo.drawRange.count,(geo.index || geo.attributes.position)?.count);
        counts.tri += vertices / 3 * instances;
        if(window.capture) window.capture.push([Math.round(vertices * instances / 3),kind,instances,vertices,object.name||material.name||material.type,Object.keys(geo.attributes).join(",")]);
        return submit.apply(this,args);
      };
      function frame(now) {
        counts.draws = counts.tri = 0;
      `,
        )
        .replace("clockRate.rate(now, moving, dist)", "60")
        .replace("if (now > 2700 && !regional)", "if (false)")
        .replace(
          "    renderCity(renderer, scene, camera, quality, parked ? now : 0);",
          '    if(window.cut!=="city") renderCity(renderer, scene, camera, window.cut==="post"?0:quality);',
        )
        .replace(
          "  draw(activePath, v, inRange);",
          '  if(window.cut!=="overlay") draw(activePath, v, inRange); window.work = [counts.draws,Math.round(counts.tri/1000)];',
        );
    if (id.endsWith("/frame-monitor.js"))
      return src.replace(
        "  function event(e) {",
        "  window.lab = () => ({n, ring, stride}); function event(e) {",
      );
    if (id.endsWith("/optics.js"))
      return src
        .replace(
          "float contact(){",
          "uniform bool skipContact; float contact(){ if(skipContact)return 0.;",
        )
        .replace("    daylight,", "    daylight,skipContact:{value:false},")
        .replace(
          "    full.setSize",
          '    uniforms.skipContact.value=window.cut==="ao"; full.setSize',
        );
  },
};
let browser, server;
try {
  await build({ logLevel: "error", plugins: [plugin], build: { outDir } });
  server = await preview({
    build: { outDir },
    preview: { host: "127.0.0.1", port: 4196 },
  });
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--ignore-gpu-blocklist"],
  });
  const compact = process.argv.includes("--compact");
  const order = process.argv.includes("--groves")
    ? Array.from({ length: 12 }, (_, i) => i % 2 ? "whole" : "full")
    : process.argv.includes("--short")
    ? ["full"]
    : [
        "full",
        "post",
        "ao",
        "terrain",
        "walls",
        "trees",
        "instances",
        "rest",
        "overlay",
        "city",
      ];
  for (const [view, query] of Object.entries({
    home: "",
    overview: "flyover=day",
    street: "station=day&view=forecourt",
    market: "harbor=day&view=market",
    cab: "ride=bus&view=driver&light=day",
  })) {
    if (process.env.VIEWS && !process.env.VIEWS.split(",").includes(view))
      continue;
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    if (compact)
      await page.addInitScript(() =>
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 }),
      );
    page.on("pageerror", (e) => console.error(e.message));
    page.on("console", (m) => {
      if (m.text().includes("Shader Error"))
        console.error(m.text().slice(-300));
    });
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    await page.goto(server.resolvedUrls.local[0] + "?perf&" + query);
    if (view === "overview") await page.click("#home");
    await page.waitForFunction(() => window.lab && window.lab().n > 300);
    if (process.argv.includes("--draws")) {
      const draws = await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        window.capture = [];
        await new Promise(requestAnimationFrame);
        const result = window.capture;
        delete window.capture;
        return result.sort((a,b) => b[0]-a[0]);
      });
      console.log(view, "draws", draws.length);
      for (const row of draws.slice(0,20)) console.log(...row);
    }
    const summary = await page.evaluate(async (order) => {
      const groups = {};
      const wait = async (n) => {
        while (n-- > 0) await new Promise(requestAnimationFrame);
      };
      for (const key of [...order, ...order.slice().reverse()]) {
        window.cut = key;
        await wait(9);
        const start = window.lab().n;
        await wait(order.length > 1 ? 34 : 90);
        const end = window.lab().n;
        await wait(5);
        const { ring, stride } = window.lab();
        const rows = (groups[key] ??= []);
        for (let i = start; i < end; i++)
          rows.push([
            ...ring.slice(i * stride, (i + 1) * stride),
            ...window.work,
          ]);
      }
      const result = {};
      for (const [key, rows] of Object.entries(groups)) {
        const q = (i, k = 0.5) => {
          const a = rows
            .map((r) => r[i])
            .filter(Number.isFinite)
            .sort((a, b) => a - b);
          return +a[Math.floor(a.length * k)]?.toFixed(2);
        };
        result[key] = [
          q(11), q(11, 0.95), q(17),
          q(10),
          q(10, 0.95),
          q(rows[0].length - 2),
          q(rows[0].length - 1),
          ...Array.from(
            { length: 7 },
            (_, i) =>
              +(rows.reduce((s, r) => s + r[i + 3], 0) / rows.length).toFixed(
                2,
              ),
          ),
        ];
      }
      return result;
    }, order);
    console.log(
      view,
      "GPU GPU95 distance CPU CPU95 calls kTri feed camera tiles street fleet draw overlay",
    );
    for (const [name, values] of Object.entries(summary))
      console.log(name, values.join(" "));
    await page.close();
  }
} finally {
  await browser?.close();
  await server?.close();
  await rm(outDir, { recursive: true, force: true });
}
