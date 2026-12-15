import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

// Borrow the live station material, including shadow maps and lighting.
// The two comparison meshes live in private scenes on the same renderer.
const site = await createServer({
  plugins: [
    {
      name: "detail-light-fixture",
      enforce: "pre",
      transform(src, id) {
        if (id.endsWith("/city-detail.js"))
          return src.replace(
            "if (result) installPage",
            `
      if(result && page.key===shopPage) window.stationTest={entry,renderer,installPage,indexed:!!result.prepared.indices,T};
      if (result) installPage`,
          );
      },
    },
  ],
  server: { host: "127.0.0.1", port: 4293, hmr: false },
});
await site.listen();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning")
      console.log(m.text().slice(0, 320));
    if (m.type() === "error") errors.push(m.text());
  });
  await page.addInitScript(() => {
    window.__HSL_REPLAY__ = true;
  });
  await page.goto(
    site.resolvedUrls.local[0] + "?esplanadi=night&view=kirjatalo",
  );
  await page.waitForFunction(() => window.stationTest, undefined, {
    timeout: 45000,
  });
  const result = await page.evaluate(async () => {
    const { entry, renderer, installPage, indexed, T } = window.stationTest;
    if (!indexed) throw Error("Worker did not deliver indexed geometry");
    const { bindWalls } = await import("/native-walls.js");
    const { preparePage } = await import("/detail-mesh.js");
    const { flatDetail } = await import("/detail-flat.js");
    const key = "17-74617-37940";
    const source = await (await fetch("/city/detail/" + key + ".bin")).blob();
    const raw = await preparePage({ source, key, centre: true });
    const groups = (await (await fetch("/city/walls/index.json")).json())[key];
    async function texture(path) {
      const bitmap = await createImageBitmap(await (await fetch(path)).blob());
      const t = new T.Texture(bitmap);
      t.flipY = false;
      t.needsUpdate = true;
      t.anisotropy = 4;
      return t;
    }
    const photo = await texture("/city/detail/" + key + ".webp");
    const walls = await Promise.all(
      groups.slice(0, 5).map((g) => texture("/city/walls/" + g.key + ".webp")),
    );
    const scenes = [new T.Scene(), new T.Scene()];
    const items = scenes.map((group, i) => {
      const state = { active: new Map(), wanted: new Set() };
      const page = { key, ranges: [] };
      state.wanted.add(page);
      const prepared = {
        ...raw,
        boxes: raw.boxes.slice(),
        bookshop: false,
        ...(i ? flatDetail(raw, true) : {}),
      };
      const city = [
        { geometry: new T.BufferGeometry(), material: entry.city[0].material },
      ];
      installPage({ city, group }, state, page, { prepared, photo });
      const mesh = state.active.get(page);
      const loaded = walls.map((t, j) => {
        const m = mesh.material;
        const material = new T.ShaderMaterial({
          defines: m.defines,
          side: m.side,
          vertexShader: m.vertexShader,
          fragmentShader: m.fragmentShader,
          uniforms: { ...m.uniforms, photo: { value: t } },
        });
        return { group: groups[j], material };
      });
      return { mesh, loaded, light: mesh.material.uniforms.daylight };
    });
    const target = new T.WebGLRenderTarget(640, 400);
    const camera = new T.PerspectiveCamera(60, 1.6, 0.2, 3000);
    const gl = renderer.getContext(),
      pv = gl.getExtension("WEBGL_provoking_vertex");
    const old = renderer.getRenderTarget(),
      day = items[0].light.value;
    const pixels = new Uint8Array(640 * 400 * 4),
      ref = pixels.slice();
    let changed = 0,
      max = 0,
      matched = 0,
      swaps = 0;
    const captures = new Map();
    try {
      renderer.setRenderTarget(target);
      for (const light of [false, true]) {
        for (const [step, count] of [0, 5, 2, 0].entries()) {
          for (const { mesh, loaded, light: uniform } of items) {
            uniform.value = light;
            bindWalls(mesh, loaded.slice(0, count));
          }
          for (let j = 0; j < 8; j++) {
            const span = groups[j % 5].spans[0];
            const x = (span[6] + span[9]) / 2,
              z = (span[8] + span[11]) / 2;
            camera.position.set(x + 25 * Math.sin(j), 9, z + 25 * Math.cos(j));
            camera.lookAt(x, 14, z);
            for (const [i, scene] of scenes.entries()) {
              renderer.render(scene, camera);
              renderer.readRenderTargetPixels(
                target,
                0,
                0,
                640,
                400,
                i ? pixels : ref,
              );
              if (
                gl.getError() !== gl.NO_ERROR ||
                gl.getParameter(pv.PROVOKING_VERTEX_WEBGL) !==
                  pv.LAST_VERTEX_CONVENTION_WEBGL
              )
                throw Error("Leaked WebGL state");
            }
            const id = light + "." + j;
            if (!step) captures.set(id, ref.slice());
            else if (ref.some((x, k) => x !== captures.get(id)[k])) {
              if (!count) throw Error("Photo eviction failed");
              swaps++;
            }
            for (let k = 0; k < ref.length; k++)
              if (ref[k] !== pixels[k]) {
                changed++;
                max = Math.max(max, Math.abs(ref[k] - pixels[k]));
              }
            matched++;
          }
        }
      }
    } finally {
      items[0].light.value = day;
      renderer.setRenderTarget(old);
    }
    return { matched, changed, max, swaps };
  });
  console.log(result);
  assert(result.swaps > 0);
  assert.equal(result.changed, 0);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await site.close();
}
