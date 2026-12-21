import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createServer } from "vite";

// Street eye x,z, look x,z, tilt. Then first visible photo, native width
// and height, minimum linear-equivalent texels/metre, range, pane floor and optional retail floor.
// prettier-ignore
export const views = {
  karhu:           [[727.75, -1054.85, -0.842, 0.539, 0.22], "9327-4741-15-18655-9482-corridor-0", 650, 865, 12, 17.68, 31],
  hanken:          [[-721.18, 342.28, -0.016, -0.999, 0.25], "9326-4742-15-18652-9484-corridor-0", 1012, 790, 12, 13.18, 13, 4],
  toolo:           [[-853.08, -599.1, -0.957, -0.289, 0.2], "9326-4741-15-18652-9483-corridor-0", 658, 825, 12, 8.46, 9, 5],
  toolo2:          [[-822.27, -662.9, -0.982, -0.187, 0.23], "9326-4741-15-18652-9482-corridor-0", 778, 734, 12, 10.73, 14, 6],
  kallio:          [[688.73, -1370.4, 0.9995, -0.032, 0.22], "9327-4740-15-18655-9481-corridor-2", 807, 830, 13, 16.9, 20, 5],
  kallio2:         [[886.46, -1434.49, -0.033, -0.999, 0.25], "9327-4740-15-18655-9481-corridor-1", 1024, 709, 13, 11.76, 6],
  "fred-n":        [[-25, 1230, -0.8, 0.58, 0.23], "9326-4743-17-74615-37944-3", 1535, 921, 17, 7.05, 0],
  "iso-west-n":    [[-54, 1366, 0.18, -0.98, 0.33], "9326-4743-17-74615-37944-7", 1513, 1475, 14, 13.21, 0],
  "iso-central-s": [[64, 1278, 0.95, 0.31, 0.25], "9327-4743-17-74616-37944-6", 1523, 1242, 19, 12.82, 21],
  "iso-tree":      [[95, 1258, 0.45, -0.89, 0.23], "9327-4743-17-74616-37944-2", 1518, 1086, 17, 13.03, 11],
  "iso-east-s":    [[144, 1224, 0.57, 0.82, 0.16], "9327-4743-17-74617-37944-0", 1485, 1117, 19, 7.49, 0],
  "viis-east":     [[139, 1470, 0.82, -0.57, 0.14], "9327-4743-17-74617-37945-1", 1436, 1035, 12, 11.2, 7],
  "viis-corner":   [[167, 1504, 0.97, 0.22, 0.21], "9327-4743-16-37308-18973-2", 1486, 1526, 15, 19.21, 3],
  "viis-south":    [[162, 1509, 0.57, 0.82, 0.24], "9327-4743-16-37308-18973-1", 1472, 1390, 18, 35.28, 19],
};

// Injected into a temporary Vite dev server only. Never imported by the app.
export function probe(
  T,
  scene,
  camera,
  renderer,
  heightAt,
  roofAt,
  env = window,
) {
  const [view, key, width, height, minDensity, range, minPanes, minStreet = 0] =
    env.wallCase;
  const [x, z, dx, dz, tilt] = view;
  const yaw = Math.atan2(-dx, -dz);
  const state = (env.wallState = { frames: 0 });
  const ray = new T.Raycaster();
  const point = new T.Vector3(),
    matrix = new T.Matrix4();
  let texture,
    lockedUV,
    mesh,
    start,
    next = 0;
  const draw = renderer.renderBufferDirect;
  const ranges = [];
  let glazing = false,
    hardware = false,
    lastTime = -Infinity;
  function finish(error) {
    renderer.renderBufferDirect = draw;
    state.done = true;
    state.error = error;
  }
  function watch(cam, s, g, mat, obj, group) {
    if (cam === camera) {
      if (obj.parent === mesh && obj.name === "Street doors" && obj.count > 0)
        hardware = true;
      if (obj === mesh && mat.uniforms?.photo?.value === texture) {
        const r = g.drawRange;
        ranges.push([
          Math.max(r.start, group.start),
          Math.min(r.start + r.count, group.start + group.count),
        ]);
      }
      if (
        obj.parent === mesh &&
        obj.name === "Recessed windows" &&
        obj.count > 0
      )
        glazing = true;
    }
    return draw.call(this, cam, s, g, mat, obj, group);
  }
  // Hold the original ray fixed in the world as the camera turns, so an
  // adjacent bay entering screen centre cannot mask an eviction.
  function hit(all) {
    const targets = [];
    if (all)
      scene.traverseVisible((m) => {
        if (m.isMesh && (m.material[0] ?? m.material).uniforms?.photo)
          targets.push(m);
      });
    else targets.push(mesh);
    return ray
      .intersectObjects(targets, false)
      .find(
        (h) =>
          !h.object.geometry.userData.hidden?.some(
            ([, first, n]) =>
              3 * h.faceIndex >= first && 3 * h.faceIndex < first + n,
          ),
      );
  }
  function inspect(h) {
    const m = h.object,
      g = m.geometry,
      mat = m.material[h.face.materialIndex] ?? m.material;
    const photo = mat.uniforms.photo.value;
    const item = m.userData.wallGroups?.find((item) => item.material === mat);
    state.photo = item?.group.key ?? m.name;
    if (state.photo !== key) return;
    const ids = [h.face.a, h.face.b, h.face.c];
    const vertices = ids.map((i) =>
      new T.Vector3().fromBufferAttribute(g.attributes.position, i),
    );
    const [a, b, c] = ids.map((i) =>
      new T.Vector2().fromBufferAttribute(g.attributes.uv, i),
    );
    const density = Math.sqrt(
      (Math.abs(b.sub(a).cross(c.sub(a))) *
        photo.image.width *
        photo.image.height) /
        (2 * new T.Triangle(...vertices).getArea()),
    );
    let panes = 0,
      street = 0;
    const centres = new Set();
    m.traverseVisible((child) => {
      if (child.name !== "Recessed windows") return;
      for (let i = 0; i < child.count; i++) {
        child.getMatrixAt(i, matrix);
        point.setFromMatrixPosition(matrix);
        if (
          point.distanceTo(camera.position) > 50 ||
          Math.hypot(point.x - h.point.x, point.z - h.point.z) > 16
        )
          continue;
        if (
          Math.abs(
            (point.x - h.point.x) * h.face.normal.x +
              (point.z - h.point.z) * h.face.normal.z,
          ) > 0.44
        )
          continue;
        const centre = point
          .toArray()
          .map((c) => Math.round(c * 100))
          .join(",");
        point.project(camera);
        if (
          Math.max(Math.abs(point.x), Math.abs(point.y), Math.abs(point.z)) <= 1
        ) {
          if (centres.has(centre)) return finish("duplicated window frame");
          centres.add(centre);
          panes++;
          if (child.instanceColor?.getY(i) > 1) street++;
        }
      }
    });
    Object.assign(state, {
      density,
      panes,
      street,
      range: h.distance,
      size: [photo.image.width, photo.image.height],
    });
    if (
      photo.image.width !== width ||
      photo.image.height !== height ||
      !(density >= minDensity) ||
      !(h.uv.x >= 0 && h.uv.x <= 1 && h.uv.y >= 0 && h.uv.y <= 1)
    )
      return finish("native dimensions, UV or density");
    if (
      Math.abs(h.distance - range) > 0.35 ||
      h.face.normal.dot(ray.ray.direction) > -0.3 ||
      roofAt(x, z) !== -Infinity
    )
      return finish("camera or wall plane");
    if (state.done || panes < minPanes || street < minStreet) return;
    if (minStreet && !m.getObjectByName("Street doors")?.count) return;
    return photo;
  }
  return {
    view,
    place() {
      const offset =
        state.frames < 24 ? 0.19 * Math.sin((Math.PI * state.frames) / 12) : 0;
      camera.position.set(x, heightAt(x, z) + 1.72, z);
      camera.rotation.set(tilt, yaw + offset, 0, "YXZ");
      ranges.length = 0;
      glazing = false;
      hardware = false;
    },
    sample(now) {
      if (state.done) return;
      if (now <= lastTime) return finish("duplicate render timestamp");
      lastTime = now;
      if (!texture) {
        if (now < next) return;
        next = now + 150;
        ray.setFromCamera({ x: 0, y: 0 }, camera);
        ray.far = 75;
        const h = hit(true);
        if (!h) return;
        texture = inspect(h);
        if (!texture) return;
        lockedUV = h.uv.clone();
        mesh = h.object;
        renderer.renderBufferDirect = watch;
        start = now;
        return;
      }
      const final = state.frames >= 24 && now - start >= 900;
      const h = hit(final);
      if (
        !h ||
        h.object !== mesh ||
        !ranges.some(([a, b]) => 3 * h.faceIndex >= a && 3 * h.faceIndex < b)
      )
        return finish("wall dropped from draw or changed photo");
      if (h.uv.distanceTo(lockedUV) > 0.0001)
        return finish("native UV moved during the turn");
      const dir = camera.getWorldDirection(point);
      const turn = Math.atan2(-dir.x, -dir.z) - yaw;
      const angle = Math.atan2(Math.sin(turn), Math.cos(turn));
      state.left = Math.min(state.left ?? 0, angle);
      state.right = Math.max(state.right ?? 0, angle);
      if (minPanes && !glazing) return finish("glazing dropped from draw");
      const expected =
        state.frames < 24 ? 0.19 * Math.sin((Math.PI * state.frames) / 12) : 0;
      if (Math.abs(angle - expected) > 0.001)
        return finish("camera skipped or repeated a turn frame");
      if (minStreet && !hardware)
        return finish("street hardware dropped from draw");
      state.frames++;
      if (final) {
        if (state.left > -0.18 || state.right < 0.18 || Math.abs(angle) > 0.001)
          return finish("camera failed to turn and return");
        const same = inspect(h) === texture;
        state.elapsed = now - start;
        if (!state.done)
          finish(same ? null : "wall or panes changed on return");
      }
    },
  };
}
export function inject(src) {
  const replace = (anchor, code) => {
    assert.equal(src.split(anchor).length, 2, "camera hook drift: " + anchor);
    src = src.replace(anchor, () => code);
  };
  replace("// @ride setup", "// @ride setup\nlet wallProbe, wallCase;");
  replace(
    "// @frame begin",
    `// @frame begin
 if (wallCase!==window.wallCase) {
   wallCase=window.wallCase;
   wallProbe=(${probe.toString()})(T,scene,camera,renderer,heightAt,roofAt);
 }
 const [wx,wz,wdx,wdz]=wallProbe.view;
 x=wx;z=wz;dist=targetDist=9;rig.cut();yaw=Math.atan2(-wdx,-wdz);
 `,
  );
  replace(
    "monitor?.mark('camera');",
    "x=wx;z=wz;wallProbe.place();camera.updateMatrixWorld();monitor?.mark('camera');",
  );
  replace("monitor?.mark('render');", "monitor?.mark('render');wallProbe.sample(now);");
  return src;
}

async function run() {
  const options = process.argv.slice(2);
  const selected = options.filter((v) => !v.startsWith("--"));
  const names = selected.length
    ? selected
    : options.includes("--all")
      ? Object.keys(views)
      : ["toolo", "kallio", "viis-east"];
  for (const name of names)
    assert(Object.hasOwn(views, name), "unknown wall camera " + name);
  const dir = options.find((v) => v.startsWith("--out="))?.slice(6);
  if (dir) await mkdir(dir, { recursive: true });
  const cacheDir = await mkdtemp(join(tmpdir(), "hsl-wall-check-"));
  let server, browser;
  try {
    server = await createServer({
      cacheDir,
      server: { host: "127.0.0.1", hmr: false, watch: null },
      plugins: [
        {
          name: "wall-camera",
          enforce: "pre",
          transform(src, id) {
            if (id === resolve("main.js")) return inject(src);
          },
        },
      ],
    });
    await server.listen();
    browser = await chromium.launch({ channel: "chrome" });
    const page = await browser.newPage({
      viewport: { width: 1360, height: 840 },
      serviceWorkers: "block",
    });
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (m) => {
      if (
        /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Native wall unavailable|Tile unavailable|Terrain unavailable/.test(
          m.text(),
        )
      )
        errors.push(m.text().slice(0, 320));
    });
    await page.addInitScript((test) => {
      window.__HSL_REPLAY__ = true;
      window.wallCase = test;
    }, views[names[0]]);
    await page.goto(server.resolvedUrls.local[0] + "?station=day", {
      waitUntil: "domcontentloaded",
    });
    for (const [i, name] of names.entries()) {
      if (i)
        await page.evaluate((test) => {
          window.wallState = null;
          window.wallCase = test;
        }, views[name]);
      await page
        .waitForFunction(() => window.wallState?.done, null, {
          timeout: i ? 11000 : 20000,
        })
        .catch((e) => {
          if (e.name !== "TimeoutError") throw e;
        });
      const result = await page.evaluate(() => window.wallState);
      console.log(name, result);
      if (dir) {
        await writeFile(
          join(dir, name + ".json"),
          JSON.stringify(
            { name, view: views[name][0], result, errors },
            null,
            2,
          ) + "\n",
        );
        await page.screenshot({ path: join(dir, name + ".png") });
      }
      assert.deepEqual(errors, []);
      assert(result?.done, name + " did not acquire the target and panes");
      assert.equal(result.error, null, name + " " + result.error);
    }
  } finally {
    await browser?.close();
    await server?.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
}
if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
)
  await run();
