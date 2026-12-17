// Alternate glow styles inside the same Chrome session. A one-pixel
// readback forces deferred canvas work to finish. It includes synchronization
// and is not an estimate of GPU time or whole-frame latency.
import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const site = await createServer({
  server: { host: "127.0.0.1", port: 4196, hmr: false },
  plugins: [
    {
      name: "route-overlay",
      enforce: "pre",
      transform(src, id) {
        if (id.endsWith("/path.js")) {
          const hook = "strokeRoute(ctx);";
          assert(src.includes(hook));
          return src.replace(
            hook,
            `if(window.useBlur){
            ctx.shadowColor=color; ctx.shadowBlur=9;
            ctx.lineWidth=3.5; ctx.stroke(); ctx.shadowBlur=0;
          }else{strokeRoute(ctx);}`,
          );
        }
        if (!id.endsWith("/main.js")) return;
        return (
          src +
          `\nwindow.overlayTest={project,screen,camera,trace,get regional(){return regional},set regional(value){regional=value}};`
        );
      },
    },
  ],
});

function measure({ data, range, angle, dpr, blur }) {
  const fixture = window.overlayTest;
  const { camera, project, screen, trace } = fixture;
  window.useBlur = blur;
  const path = {
    line: data.line.map(([a, b]) => project(a, b)),
    stops: data.stops.map(([a, b, n]) => [...project(a, b), n]),
  };
  const canvas = document.createElement("canvas");
  const w = innerWidth,
    h = innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const c = canvas.getContext("2d", { willReadFrequently: false });
  c.scale(dpr, dpr);
  c.textAlign = "center";
  c.textBaseline = "middle";
  const [cx, cz] = path.line[Math.floor(path.line.length * 0.4)];
  const orig = camera.clone(),
    was = fixture.regional;
  fixture.regional = range > 5000;
  camera.fov = 45;
  camera.aspect = w / h;
  camera.near = 1;
  camera.far = 90000;
  camera.updateProjectionMatrix();
  function draw(i) {
    const a = angle + i * 0.003;
    camera.position.set(
      cx + range * 0.65 * Math.sin(a),
      range * 0.76,
      cz + range * 0.65 * Math.cos(a),
    );
    camera.lookAt(cx, 0, cz);
    camera.updateMatrixWorld();
    c.clearRect(0, 0, w, h);
    trace(c, screen, path, "#4baaeb", range, range < 850, w, h);
  }
  try {
    const paint = [];
    for (let j = -5; j < 31; j++) {
      const t = performance.now();
      draw(j);
      c.getImageData(0, 0, 1, 1);
      if (j >= 0) paint.push(performance.now() - t);
    }
    draw(0);
    const bytes = c.getImageData(0, 0, canvas.width, canvas.height).data;
    let core = 0,
      stops = 0;
    for (let i = 0; i < bytes.length; i += 4) {
      if (bytes[i + 3] !== 255) continue;
      if (bytes[i] === 75 && bytes[i + 1] === 170 && bytes[i + 2] === 235)
        core++;
      if (bytes[i] === 255 && bytes[i + 1] === 255 && bytes[i + 2] === 255)
        stops++;
    }
    return {
      raster: paint.sort((a, b) => a - b)[15],
      image: canvas.toDataURL(),
      core,
      stops,
    };
  } finally {
    camera.copy(orig);
    fixture.regional = was;
  }
}

await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  await page.addInitScript(() => (globalThis.__HSL_REPLAY__ = true));
  await page.goto(site.resolvedUrls.local[0] + "?station=day");
  await page.waitForFunction(
    () => window.overlayTest && performance.now() > 3500,
  );
  for (const dpr of [1, 1.6]) {
    let before = 0,
      after = 0;
    for (const [key, range, angle] of [
      ["bus67", 450, 0],
      ["bus67", 950, 1],
      ["trainI", 1100, 2],
      ["bus788K", 950, 3],
      ["trainI", 19000, 0],
    ]) {
      const data = JSON.parse(
        readFileSync("public/routes/" + key + ".json"),
      ).sort((a, b) => b.line.length - a.line.length)[0];
      const pair = [];
      for (const blur of dpr === 1 ? [true, false] : [false, true]) {
        const result = await page.evaluate(measure, {
          data,
          range,
          angle,
          dpr,
          blur,
        });
        pair[+blur] = result;
        if (process.argv.includes("--images"))
          writeFileSync(
            "/tmp/" +
              key +
              "-" +
              range +
              "-" +
              dpr +
              (blur ? "-blur" : "-outline") +
              ".png",
            Buffer.from(result.image.split(",")[1], "base64"),
          );
      }
      const [outline, blur] = pair;
      console.log({
        key,
        range,
        dpr,
        blur: blur.raster.toFixed(2),
        outline: outline.raster.toFixed(2),
        core: [blur.core, outline.core],
        stops: [blur.stops, outline.stops],
      });
      if (range < 850) {
        assert.equal(outline.image === blur.image, true);
        continue;
      }
      assert(
        blur.core > 0 && Math.abs(blur.core - outline.core) < 0.02 * blur.core,
      );
      assert.equal(blur.stops, outline.stops);
      before += blur.raster;
      after += outline.raster;
    }
    console.log(
      "Median paint + readback totals",
      dpr,
      before.toFixed(2),
      after.toFixed(2),
    );
    assert(after < before, "Route outline must improve aggregate paint time");
  }
} finally {
  await browser.close();
  await site.close();
}
