import * as T from "three";
import { clipSurvey, setSurveyCuts } from "./survey-view.js";

// Compare the base pass alone so a replacement mesh cannot conceal a stale
// triangle. Keep a separate index attribute for the compacted reference.
export async function streamCheck(renderer, target, station) {
  const pages = await (await fetch("/city/detail/index.json")).json();
  const scenes = [new T.Scene(), new T.Scene(), new T.Scene()];
  const camera = new T.PerspectiveCamera(45, 1.6, 1, 90000);
  const gl = renderer.getContext();
  for (const { geometry, material, boxes } of station) {
    const copy = new T.BufferGeometry();
    copy.setAttribute("position", geometry.attributes.position);
    copy.setAttribute("uv", geometry.attributes.uv);
    copy.setIndex(
      new T.BufferAttribute(geometry.index.array.slice(), 1).setUsage(
        T.DynamicDrawUsage,
      ),
    );
    scenes[0].add(new T.Mesh(copy, material));
    for (let i = 1; i <= 2; i++) {
      const mesh = new T.Mesh(geometry, material);
      clipSurvey(mesh, boxes, undefined, i === 2);
      scenes[i].add(mesh);
    }
  }
  const active = new Set();
  const depth = new T.MeshDepthMaterial({
    side: T.DoubleSide,
    depthPacking: T.RGBADepthPacking,
  });
  const ref = new Uint8Array(target.width * target.height * 4),
    pixels = ref.slice();
  function change(page) {
    if (active.has(page)) active.delete(page);
    else active.add(page);
    const dirty = new Set(page.ranges.map((r) => r[0]));
    setSurveyCuts(scenes[2].children, active, dirty);
    for (const i of dirty) {
      const original = station[i].geometry.index.array;
      const g = scenes[0].children[i].geometry;
      const keep = new Uint8Array(original.length).fill(1);
      for (const p of active)
        for (const [part, start, n] of p.ranges)
          if (part === i) keep.fill(0, start, start + n);
      let end = 0;
      for (let j = 0; j < original.length; j++)
        if (keep[j]) g.index.array[end++] = original[j];
      g.index.needsUpdate = true;
      g.setDrawRange(0, end);
    }
  }
  camera.position.set(150, 320, 720);
  camera.lookAt(150, 0, 410);
  for (const scene of scenes) renderer.render(scene, camera);
  const uploads = [0, 0, 0];
  let mode = 0,
    matched = 0,
    changed = 0;
  const sub = gl.bufferSubData,
    data = gl.bufferData;
  gl.bufferSubData = function (target, offset, src, start = 0, length) {
    if (target === gl.ELEMENT_ARRAY_BUFFER)
      uploads[mode] += (length || src.length - start) * src.BYTES_PER_ELEMENT;
    return sub.apply(this, arguments);
  };
  gl.bufferData = function (target, src) {
    if (target === gl.ELEMENT_ARRAY_BUFFER)
      uploads[mode] += src.byteLength ?? src;
    return data.apply(this, arguments);
  };
  const keys = [
    "17-74617-37939",
    "17-74616-37939",
    "18-149234-75875",
    "17-74617-37938",
    "17-74616-37938",
  ];
  try {
    const original = ref.slice();
    renderer.render(scenes[0], camera);
    renderer.readRenderTargetPixels(
      target,
      0,
      0,
      target.width,
      target.height,
      original,
    );
    for (const key of [...keys, ...keys]) {
      change(pages.find((p) => p.key === key));
      for (const material of [null, depth]) {
        for (mode = 0; mode < 3; mode++) {
          scenes[mode].overrideMaterial = material;
          renderer.render(scenes[mode], camera);
          renderer.readRenderTargetPixels(
            target,
            0,
            0,
            target.width,
            target.height,
            mode ? pixels : ref,
          );
          if (gl.getError() !== gl.NO_ERROR)
            throw Error("Page transition WebGL error");
          if (mode) {
            for (let k = 0; k < ref.length; k++)
              if (ref[k] !== pixels[k])
                throw Error(
                  "Sheet cut mismatch " +
                    [key, mode, !!material, k, ref[k], pixels[k]],
                );
            matched++;
          } else if (!material && ref.some((v, i) => v !== original[i]))
            changed++;
        }
      }
    }
    if (
      active.size ||
      changed !== 9 ||
      uploads[0] < 1000000 ||
      uploads[1] ||
      uploads[2]
    )
      throw Error("Invalid page upload trace " + [changed, ...uploads]);
    console.log(
      "Sheet transitions matched",
      matched,
      "index upload bytes compact / split / multi",
      ...uploads,
    );
  } finally {
    gl.bufferSubData = sub;
    gl.bufferData = data;
    depth.dispose();
  }
}
