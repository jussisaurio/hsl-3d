import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 4194, hmr: false },
  plugins: [
    {
      name: "fleet-audit",
      enforce: "pre",
      transform(src, id) {
        if (id.endsWith("/vehicles.js"))
          return src
            .replace("signs.begin();", "signs.begin(); window.drawn.clear();")
            .replace(
              "mesh.setMatrixAt(mesh.count++, obj.matrix);",
              "window.drawn.set(v.id,mesh.geometry.attributes.position.count); mesh.setMatrixAt(mesh.count++, obj.matrix);",
            );
        if (id.endsWith("/main.js"))
          return src.replace(
            "monitor?.mark('fleet');",
            `if(window.audit){
 const result=window.audit;
 result.frames++;
 for (const v of vehicles) {
 if(v.mode==='metro') continue;
 const d=Math.hypot(v.x-camera.position.x,v.z-camera.position.z);
 if(d>900) continue;
 const p=screen(v.x,v.z,2);
 if(!p.visible||p.x<5||p.x>w-5||p.y<5||p.y>h-5)continue;
 if(hiddenByBuilding(camera.position,v.x,heightAt(v.x,v.z)+2,v.z,roofAt))continue;
 result.expected++;
 if(!window.drawn.has(v.id)){
 result.missing++;result.example??=[v.id,v.mode,Math.round(d),dist];
 }
 if(d>dist*3)result.beyond++;
 result.modes[v.mode]=(result.modes[v.mode]||0)+1;
 }
 } monitor?.mark('fleet');`,
          );
      },
    },
  ],
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 822 },
  });
  await page.addInitScript(() => {
    window.drawn = new Map();
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (/Shader Error|WebGL: INVALID|VALIDATE_STATUS/.test(m.text()))
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  let misses = 0,
    beyond = 0;
  for (const view of ["shelter", "lights", "easttracks"]) {
    await page.goto(server.resolvedUrls.local[0] + "?station=day&view=" + view);
    await page.waitForTimeout(4100);
    await page.evaluate(
      () =>
        (window.audit = {
          frames: 0,
          expected: 0,
          missing: 0,
          beyond: 0,
          modes: {},
        }),
    );
    await page.screenshot({ path: "/tmp/fleet-" + view + ".jpg", quality: 94 });
    for (const [x, y, button] of [
      [880, 404, "left"],
      [1260, 410, "right"],
      [1120, 404, "right"],
    ]) {
      await page.mouse.move(600, 405);
      await page.mouse.down({ button });
      await page.mouse.move(x, y, { steps: 48 });
      await page.mouse.up({ button });
      await page.waitForTimeout(250);
    }
    const stats = await page.evaluate(() => window.audit);
    console.log(view, stats);
    misses += stats.missing;
    beyond += stats.beyond;
  }
  assert.deepEqual(errors, []);
  assert.ok(beyond > 100);
  assert.equal(misses, 0);
} finally {
  await browser.close();
  await server.close();
}
