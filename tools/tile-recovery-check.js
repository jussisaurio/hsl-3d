import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
import { createServer } from "vite";

// Throw from Three's actual child-added event, after the parent link and
// spatial registrations are live. Only the test skips the retry cooldown.
const server = await createServer({
  server: { host: "127.0.0.1", port: 4193, hmr: false },
  plugins: [{
    name: "station-fault",
    enforce: "pre",
    transform(source, id) {
      if (id.endsWith("/infrastructure/tile-scheduler.js")) {
        return source.replace("const slots = [];", `
          const slots = [];
          window.tileHeld = entry => slots.some(slot => slot.entry === entry);
        `);
      }
      if (!id.endsWith("/world.js")) return;
      // Change the draw order before mounting. Material and visibility must
      // follow the worker records through both rollback and re-entry.
      return source.replace("    if (data.error) throw Error(data.error);", `
        if (data.error) throw Error(data.error);
        if (data.station) data.station.push(data.station.shift());
      `).replace("    publish(entry, data);", `
        if (entry.key === stationTile && !window.failedTile) {
          function fault({ child }) {
            if (child !== entry.group) return;
            terrainLayer.removeEventListener("childadded", fault);
            const images = [data.bitmap, data.sun, ...data.parts.map(p => p.bitmap)].filter(Boolean);
            const models = [...entry.surveyModels.values()].map(item => item.mesh);
            const {minX, minZ} = data.poles.bounds;
            trafficSignals.update(minX, minZ, 1, 0);
            const [lights] = signalLayer.children;
            let lightsReleased = 0;
            lights.geometry.addEventListener("dispose", () => lightsReleased++);
            let signsReleased = 0;
            const plates = entry.concourse[0].material.uniforms.signs.value;
            plates.addEventListener("dispose", () => signsReleased++);
            entry.updateConcourse(new T.Vector3(5000, 0, 5000));
            const sectionRoles = data.station.every((section, i) => {
              const mesh = entry.concourse[i];
              return mesh.material.transparent === (section.role === "glazing")
                && mesh.visible === (section.role !== "entrance");
            });
            window.failedTile = () => ({
              sectionRoles, signsReleased, lightsReleased, lightsDetached: !lights.parent,
              models: models.length,
              modelsReleased: !entry.surveyModels && models.every(mesh => !mesh.parent),
              detached: !entry.group.parent && !terrainLayer.children.includes(entry.group),
              removed: active.get(stationTile) !== entry,
              released: !entry.grid && !window.tileHeld(entry),
              images: images.length,
              closed: images.filter(image => image.width === 0).length,
            });
            throw Error("Injected station publication failure");
          }
          terrainLayer.addEventListener("childadded", fault);
        }
        publish(entry, data);`).replace("createTileScheduler({", `
          createTileScheduler({
            now: () => performance.now() + (window.stationError ? 60000 : 0),
        `).replace('console.warn("Tile unavailable", entry.key, error)', `
          {
            if (entry.key === stationTile) window.stationError = error.message;
            console.warn("Tile unavailable", entry.key, error);
          }`) + `
        window.lightsVisible = () => signalLayer.children.length === 1 && signalLayer.children[0].visible;
        window.evictStation = () => {
          const entry = active.get(stationTile);
          const images = entry.city.map(m => m.material.uniforms.photo.value.image);
          const [lights] = signalLayer.children;
          let released = 0;
          lights.geometry.addEventListener("dispose", () => released++);
          drop(entry);
          return !lights.parent && released === 1 && !active.has(stationTile) && !entry.group.parent && images.every(image => !image.width);
        };`;
    },
  }],
});
await server.listen();
let browser;
try {
  for (const engine of [chromium, webkit]) {
    browser = await engine.launch(engine === chromium ? { channel: "chrome" } : {});
    const page = await browser.newPage();
    const errors = [];
    page.on("console", message => {
      if (/Shader Error|VALIDATE_STATUS|GL_INVALID/.test(message.text())) errors.push(message.text());
    });
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(server.resolvedUrls.local[0] + "?recording&station=day&view=junction");
    await page.waitForFunction(() => window.stationError);
    assert.equal(await page.evaluate(() => window.stationError), "Injected station publication failure");
    const state = await page.evaluate(() => window.failedTile());
    assert(state.sectionRoles && state.lightsDetached);
    assert.equal(state.lightsReleased, 1);
    assert.equal(state.signsReleased, 1);
    assert(state.detached && state.removed && state.released);
    assert(state.modelsReleased && state.models > 0);
    assert(state.images > 0);
    assert.equal(state.closed, state.images);
    await page.waitForFunction(() => performance.getEntriesByName("hsl-station").length);
    await page.waitForFunction(() => window.lightsVisible());
    assert(await page.evaluate(() => window.evictStation()));
    await page.waitForFunction(() => performance.getEntriesByName("hsl-station").length >= 2);
    await page.waitForFunction(() => window.lightsVisible());
    assert.deepEqual(errors, []);
    console.log(engine.name(), "Central Station rolled back, loaded, evicted and loaded again", state);
    await browser.close();
    browser = null;
  }
} finally {
  await browser?.close();
  await server.close();
}
