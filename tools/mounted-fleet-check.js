import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { openingModes, vehicleProfiles } from "../domain/fleet-assets.js";

// Force the worst apparent distance for the ridden vehicle only. The camera
// must still see its own model. Count primary-camera draws, excluding mirrors
// and preview renders, while keeping the normal rail clipping hooks intact.
const server = await createServer({
  server: { host: "127.0.0.1", hmr: false },
  plugins: [
    {
      name: "mounted-fleet",
      enforce: "pre",
      transform(source, id) {
        if (!id.endsWith("/vehicles.js")) return;
        assert.equal(source.split("range: apparent,").length, 2);
        return source
          .replace(
            "range: apparent,",
            "range: v === selected ? Infinity : apparent,",
          )
          .replace(
            "if (mesh.count < mesh.instanceMatrix.count) {",
            `
          if (v === selected && mount?.interior) {
            const state = window.mounted ??= {mode:v.mode, body:0, glass:0, faults:[]};
            if (mesh.count !== 0 || waiting || (profile.cabin && !open) ||
                (profile.deck && mesh.material !== vesselPaint)) state.faults.push(mount.view);
            function observe(layer,key) {
              if (layer.userData.observed) return;
              layer.userData.observed=true;
              const after=layer.onAfterRender;
              layer.onAfterRender=function(...args){
                after.apply(this,args);
                const [, , camera] = args;
                if (camera===lens && layer.count>0 && layer.visible) state[key]++;
              };
            }
            observe(mesh,"body");
            if (mesh.glazing) observe(mesh.glazing,"glass");
          }
          if (mesh.count < mesh.instanceMatrix.count) {`,
          );
      },
    },
  ],
});
await server.listen();
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      for (const mode of openingModes) {
        const mobile = engine === webkit;
        const page = await browser.newPage(
          mobile
            ? {
                isMobile: true,
                hasTouch: true,
                viewport: { width: 390, height: 844 },
              }
            : {},
        );
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (msg) => {
          if (
            /Shader Error|VALIDATE_STATUS|GL_INVALID|Cabin detail unavailable|WebGL: INVALID/.test(
              msg.text(),
            )
          )
            errors.push(msg.text().slice(0, 700));
        });
        try {
          await page.goto(
            server.resolvedUrls.local[0] +
              "?ride=" +
              mode +
              "&view=" +
              (mobile ? "operator" : "passenger") +
              "&light=day",
          );
          await page.waitForFunction(
            (glass) =>
              window.mounted?.body >= 3 &&
              (!glass || window.mounted.glass >= 3),
            !!vehicleProfiles[mode].cabin,
            { timeout: 20000 },
          );
          const result = await page.evaluate(() => window.mounted);
          assert.equal(result.mode, mode);
          assert.deepEqual(result.faults, []);
          assert.deepEqual(errors, []);
          console.log(engine.name(), mode, result);
        } finally {
          if (errors.length) console.log(errors);
          await page.close();
        }
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
