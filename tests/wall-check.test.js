import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { loadTerrain, heightAt } from "../terrain.js";
import { clipSurvey } from "../survey-view.js";
import { preparePage } from "../detail-mesh.js";
import { updateWindows, disposeWindows } from "../rooms.js";
import "../doorway.js"; // Ensure the lazy module is resident before the simulated draw.
import { bindWalls, rankWalls } from "../native-walls.js";
import { views, probe, inject } from "../tools/wall-check.js";

// CPU check for the probe, photo calibration and survey clipping. A browser
// is still needed for actual loading and cross-page retention.
inject(read("main.js", "utf8"));
const fetch = global.fetch;
try {
  global.fetch = async (path) => new Response(read("public" + path));
  await loadTerrain();
} finally {
  global.fetch = fetch;
}
const blocks = JSON.parse(read("public/city/walls/blocks.json"));
for (const [name, wallCase] of Object.entries(views)) {
  const key = wallCase[1],
    page = key.replace(/-(corridor-)?\d+$/, "");
  const { vertices, boxes } = await preparePage({
    source: new Blob([read("public/city/detail/" + page + ".bin")]),
    key: page,
  });
  const image = read("public/city/walls/" + key + ".webp");
  assert.equal(image.toString("ascii", 8, 16), "WEBPVP8 ");
  const photo = new T.Texture({
    width: image.readUInt16LE(26),
    height: image.readUInt16LE(28),
  });
  const geometry = new T.BufferGeometry(),
    buffer = new T.InterleavedBuffer(vertices, 5);
  geometry.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(buffer, 3, 0),
  );
  geometry.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 3));
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { photo: { value: photo }, grain: { value: null } },
  });
  const mesh = new T.Mesh(geometry, material.clone());
  mesh.name = page;
  mesh.userData.refitWalls = clipSurvey(mesh, boxes);
  const group = blocks[page].find((g) => g.key === key);
  mesh.userData.wallGroups = [{ material, group }];
  bindWalls(mesh, mesh.userData.wallGroups);
  const [x, z] = wallCase[0];
  try {
    global.fetch = async (path, { signal }) => {
      // Leave optional posters pending until the normal page disposer runs.
      if (path === "/city/prints.webp")
        return new Promise((_, reject) =>
          signal.addEventListener("abort", () => reject(signal.reason), {
            once: true,
          }),
        );
      assert.equal(path, "/city/openings/" + page + ".bin");
      return new Response(read("public" + path));
    };
    updateWindows(mesh, 9, { x, z });
    await new Promise(setImmediate);
  } finally {
    global.fetch = fetch;
  }
  const { panes, doors: hardware } = mesh.userData.windowJob;
  assert(panes?.count > 0, name + " missing glazing");
  if (wallCase[7]) assert(hardware?.count > 0, name + " missing hardware");
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(45, 1360 / 840, 0.1, 90000),
    renderer = { renderBufferDirect() {} };
  scene.add(mesh);

  // Compete even with offscreen pages from the same tile. Require a spot
  // in the smaller two-photo budget before and after the retention bonus.
  const tile = page.split("-").slice(0, 2).join("-") + "-";
  const candidates = Object.entries(blocks)
    .filter(([id]) => id.startsWith(tile))
    .flatMap(([, groups]) => groups.map((group) => ({ group })));
  const target = candidates.find((item) => item.group === group);
  const slot = geometry.groups.find((g) => g.materialIndex === 1);
  function exercise(fault) {
    const env = { wallCase },
      check = probe(T, scene, camera, renderer, heightAt, () => -Infinity, env);
    for (let i = 0; i < 30 && !env.wallState.done; i++) {
      check.place();
      if (fault === "camera" && i === 5)
        camera.rotation.y -=
          0.19 * (Math.sin((Math.PI * 4) / 12) - Math.sin((Math.PI * 3) / 12));
      camera.updateMatrixWorld();
      if (!fault && (i === 0 || i === 7 || i === 19)) {
        const frustum = new T.Frustum().setFromProjectionMatrix(
          new T.Matrix4().multiplyMatrices(
            camera.projectionMatrix,
            camera.matrixWorldInverse,
          ),
        );
        assert(
          rankWalls(candidates, camera, frustum).slice(0, 2).includes(target),
          name + " ranking",
        );
        target.material = material;
      }
      if (i !== 6 || fault !== "wall") {
        mesh.onBeforeRender(renderer, scene, camera, geometry, material, slot);
        renderer.renderBufferDirect(
          camera,
          scene,
          geometry,
          material,
          mesh,
          slot,
        );
        mesh.onAfterRender(renderer, scene, camera, geometry, material, slot);
      }
      if (i !== 8 || fault !== "panes")
        renderer.renderBufferDirect(
          camera,
          scene,
          panes.geometry,
          panes.material,
          panes,
          null,
        );
      if (hardware && (fault !== "hardware" || i !== 6))
        renderer.renderBufferDirect(
          camera,
          scene,
          hardware.geometry,
          hardware.material,
          hardware,
          null,
        );
      check.sample(40 * (fault === "timestamp" && i === 5 ? i - 1 : i));
    }
    assert(env.wallState.done, name + " " + JSON.stringify(env.wallState));
    return env.wallState;
  }
  const result = exercise();
  console.log(
    name,
    result.panes,
    result.street,
    result.density?.toFixed(2),
    result.frames,
  );
  assert.equal(result.error, null, name + " " + result.error);
  if (name === "toolo") {
    assert.match(exercise("wall").error, /wall dropped/);
    assert.match(exercise("panes").error, /glazing dropped/);
    assert.match(exercise("hardware").error, /hardware dropped/);
    assert.match(exercise("camera").error, /repeated a turn/);
    assert.match(exercise("timestamp").error, /duplicate render/);
    const duplicate = panes.clone();
    mesh.add(duplicate);
    assert.match(exercise().error, /duplicated window/);
    mesh.remove(duplicate);
    duplicate.dispose();
    photo.image.width /= 2;
    assert.match(exercise().error, /native dimensions/);
  }

  disposeWindows(mesh);
  assert.equal(mesh.children.length, 0);
}
