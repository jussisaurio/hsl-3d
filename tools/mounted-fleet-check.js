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
        if (id.endsWith("/renderer.js"))
          return (
            source +
            `
          if (new URLSearchParams(location.search).get("ride") === "bus") {
            const probe = window.cabinRecovery = { attempts: 0, disposed: 0, publishedEarly: false };
            const compile = renderer.compileAsync.bind(renderer);
            renderer.compileAsync = function(object,...rest) {
              const bus = object.children.find(child =>
                child.material?.defines?.BUS_BODY && child.material.defines.CABIN);
              if (!bus || ++probe.attempts !== 1) return compile(object,...rest);
              for (const layer of [bus,bus.glazing])
                for (const resource of [layer,layer.material,layer.geometry])
                  resource.addEventListener("dispose",()=>probe.disposed++);
              return compile(object,...rest).then(()=>{
                probe.publishedEarly = !!object.parent;
                throw Error("Injected link rejection");
              });
            };
          }`
          );
        if (!id.endsWith("/vehicles.js")) return;
        assert.equal(source.split("range: apparent,").length, 2);
        // A second actor at the same location has a saturated batch.
        // It must exit before any shadow or lamp projection.
        assert.equal(source.split("const braking = slowing(v);").length, 2);
        return source
          .replace(
            "range: apparent,",
            "range: v === selected ? Infinity : apparent,",
          )
          .replace(
            "visitFleet(vehicles, selected, v => {",
            `visitFleet(mount?.interior && selected
              ? [{...selected, overflowProbe:true}, ...vehicles]
              : vehicles, selected, v => {`,
          )
          .replace(
            "const mesh = batch(v.mode, waiting ? detail.distant : tier);",
            `
          const mesh = v.overflowProbe
            ? {count:1, instanceMatrix:{count:1}}
            : batch(v.mode, waiting ? detail.distant : tier);
          if (v.overflowProbe) window.mounted.probes++;
          if (v === selected && mount?.interior) {
            const state = window.mounted ??= {mode:v.mode, probes:0, body:0, glass:0, faults:[]};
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
          `,
          )
          .replace(
            "const braking = slowing(v);",
            `if (v.overflowProbe) throw Error("Full batch reached lighting");
             const braking = slowing(v);`,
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
        let expectedFailures = 0;
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (msg) => {
          if (
            mode === "bus" &&
            msg.text().includes("Cabin detail unavailable bus")
          ) {
            expectedFailures++;
            return;
          }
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
            { timeout: 45000 },
          );
          const result = await page.evaluate(() => window.mounted);
          if (mode === "bus") {
            assert.equal(expectedFailures, 1);
            const recovery = await page.evaluate(() => window.cabinRecovery);
            assert.deepEqual(recovery, {
              attempts: 2,
              disposed: 6,
              publishedEarly: false,
            });
            console.log(engine.name(), "bus cabin rollback", recovery);
          }
          assert.equal(result.mode, mode);
          assert.ok(result.probes > 0, "exercised full batch");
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
