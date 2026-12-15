import { streamCheck } from "./survey-stream-lab.js";
import * as T from "three";
import { municipal } from "./municipal.worker.js";
import { clipSurvey } from "./survey-view.js";

export async function check() {
  const renderer = new T.WebGLRenderer();
  const gl = renderer.getContext();
  if (!renderer.extensions.has("WEBGL_multi_draw"))
    throw Error("Need WEBGL_multi_draw");
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(45, 1.6, 1, 90000);
  const target = new T.WebGLRenderTarget(960, 600);
  renderer.setRenderTarget(target);
  const scenes = [new T.Scene(), new T.Scene(), scene];
  const types = new Set(), station = [];
  for (const key of Object.keys(
    await (await fetch("/city/index.json")).json(),
  )) {
    const { parts } = await municipal(key, true);
    for (const { bitmap, vertices, indices, boxes } of parts) {
      const g = new T.BufferGeometry(),
        buffer = new T.InterleavedBuffer(vertices, 5);
      g.setAttribute(
        "position",
        new T.InterleavedBufferAttribute(buffer, 3, 0),
      );
      g.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 3));
      g.setIndex(new T.BufferAttribute(indices, 1));
      types.add(indices.BYTES_PER_ELEMENT);
      const map = new T.Texture(bitmap);
      map.needsUpdate = true;
      const material = new T.MeshBasicMaterial({ map, side: T.DoubleSide });
      if (key === "9327-4742") station.push({geometry:g, material, boxes});
      for (let i = 0; i < 3; i++) {
        const mesh = new T.Mesh(g, material);
        if (i) clipSurvey(mesh, boxes, undefined, i === 2);
        scenes[i].add(mesh);
      }
    }
  }
  const pixels = new Uint8Array(960 * 600 * 4),
    ref = pixels.slice();
  const results = [];
  const timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  const median = (v) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)];
  async function measure() {
    if (!timer) return {};
    const queries = [],
      cpu = [[], [], []],
      gpu = [[], [], []];
    const repeats = 6;
    for (let n = 0; n < 36; n++) {
      for (const i of n % 2 ? [1, 2] : [2, 1]) {
        const query = gl.createQuery();
        gl.beginQuery(timer.TIME_ELAPSED_EXT, query);
        const t = performance.now();
        for (let r = 0; r < repeats; r++) renderer.render(scenes[i], camera);
        const elapsed = (performance.now() - t) / repeats;
        gl.endQuery(timer.TIME_ELAPSED_EXT);
        queries.push({ query, i, n, elapsed });
      }
      if (n % 4 === 3) await new Promise(requestAnimationFrame);
    }
    const last = queries.at(-1).query;
    while (!gl.getQueryParameter(last, gl.QUERY_RESULT_AVAILABLE))
      await new Promise(requestAnimationFrame);
    if (gl.getParameter(timer.GPU_DISJOINT_EXT))
      throw Error("GPU timer disjoint");
    for (const { query, i, n, elapsed } of queries) {
      if (n >= 6) {
        gpu[i].push(
          gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e3 / repeats,
        );
        cpu[i].push(elapsed * 1000);
      }
      gl.deleteQuery(query);
    }
    const pair = (samples) =>
      samples
        .slice(1)
        .map((a) => Math.round(median(a)))
        .join(" / ");
    return { gpuUs: pair(gpu), cpuUs: pair(cpu) };
  }
  let saved = 0,
    draws = 0;
  for (const aspect of [1.6, 390 / 844]) {
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    for (const distance of [1370, 400, 60, 10]) {
      const counts = [0, 0, 0],
        calls = [0, 0, 0];
      for (let j = 0; j < 5; j++) {
        const a = -2.38 + j * 1.25;
        camera.position.set(
          185 + distance * 0.85 * Math.sin(a),
          5 + distance * 0.52,
          515 + distance * 0.85 * Math.cos(a),
        );
        camera.lookAt(185, 5, 515);
        for (let i = 0; i < 3; i++) {
          renderer.render(scenes[i], camera);
          counts[i] += renderer.info.render.triangles;
          calls[i] += renderer.info.render.calls;
          renderer.readRenderTargetPixels(
            target,
            0,
            0,
            960,
            600,
            i ? pixels : ref,
          );
          if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL error");
          if (i)
            for (let k = 0; k < ref.length; k++) {
              if (ref[k] !== pixels[k])
                throw Error(
                  JSON.stringify({
                    aspect,
                    distance,
                    j,
                    i,
                    k,
                    expected: ref[k],
                    actual: pixels[k],
                  }),
                );
            }
        }
      }
      saved += counts[1] - counts[2];
      draws += calls[1] - calls[2];
      results.push({
        aspect,
        distance,
        raw: counts[0],
        previous: counts[1],
        batched: counts[2],
        before: calls[1],
        after: calls[2],
        ...(await measure()),
      });
    }
  }
  console.log(
    "index widths",
    Array.from(types).join(","),
    "triangles saved",
    saved,
    "draws saved",
    draws,
  );
  if (saved < 600000 || draws < 150 || types.size !== 2)
    throw Error("Insufficient geometry savings or missing index width");
  await streamCheck(renderer, target, station);
  return results;
}
