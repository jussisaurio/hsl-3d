import * as T from "three";
import { municipal } from "./municipal.worker.js";
import { surveyGPU, chunk } from "./survey-gpu.js";
import {
  clipSurvey,
  surveyBounds,
  surveyClusterIndices as stride,
} from "./survey-view.js";

const shader = /* wgsl */ `
@group(0) @binding(0) var<uniform> mvp:mat4x4f;
@group(0) @binding(1) var photo:texture_2d<f32>;
@group(0) @binding(2) var linear:sampler;
struct Vertex {
  @builtin(position) clip:vec4f,
  @location(0) uv:vec2f,
  @location(1) normal:vec3f,
}
@vertex fn vertex(@location(0) p:vec3f,@location(1) uv:vec2f,@location(2) n:vec4f)->Vertex{
  var clip=mvp*vec4f(p,1.);
  clip.z=(clip.z+clip.w)*.5;
  return Vertex(clip,uv,n.xyz);
}
@fragment fn fragment(v:Vertex,@builtin(front_facing) front:bool)->@location(0) vec4f{
  let c=textureSample(photo,linear,v.uv).rgb;
  let n=select(-v.normal,v.normal,front);
  let light=.73+.38*max(0.,dot(n,vec3f(.5,.8,.3)));
  return vec4f(select(c,vec3f(.65,.62,.56),v.uv.x<0.)*light,1.);
}`;

const w = 1152,
  h = 720;
export async function check() {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter || adapter.info.isFallbackAdapter)
    throw Error("Hardware WebGPU required");
  console.log(adapter.info.vendor, adapter.info.architecture);
  const device = await adapter.requestDevice({
    requiredFeatures: ["timestamp-query"],
  });
  const failures = [];
  device.onuncapturederror = (e) => {
    failures.push(e.error.message);
    console.error(e.error.message);
  };
  const B = GPUBufferUsage,
    U = GPUTextureUsage;
  const engine = await surveyGPU(device);
  const module = device.createShaderModule({ code: shader });
  const format = "rgba8unorm",
    depthFormat = "depth32float";
  const pipeline = await device.createRenderPipelineAsync({
    layout: "auto",
    vertex: {
      module,
      entryPoint: "vertex",
      buffers: [
        {
          arrayStride: 20,
          attributes: [
            { shaderLocation: 0, offset: 0, format: "float32x3" },
            { shaderLocation: 1, offset: 12, format: "float32x2" },
          ],
        },
        {
          arrayStride: 4,
          attributes: [{ shaderLocation: 2, offset: 0, format: "snorm8x4" }],
        },
      ],
    },
    fragment: { module, entryPoint: "fragment", targets: [{ format }] },
    depthStencil: {
      depthWriteEnabled: true,
      depthCompare: "less-equal",
      format: depthFormat,
    },
  });
  const matrix = device.createBuffer({
    size: 64,
    usage: B.UNIFORM | B.COPY_DST,
  });
  const sampler = device.createSampler({
    minFilter: "linear",
    magFilter: "linear",
  });
  const pages = [];
  let total = 0;
  function upload(array) {
    const buffer = device.createBuffer({
      size: array.byteLength,
      usage: B.VERTEX | B.COPY_DST,
    });
    device.queue.writeBuffer(buffer, 0, array);
    return buffer;
  }
  for (const key of Object.keys(
    await (await fetch("/city/index.json")).json(),
  )) {
    const { parts } = await municipal(key, true);
    for (const part of parts) {
      const { bitmap, vertices, normals, indices, boxes } = part;
      const photo = device.createTexture({
        size: [bitmap.width, bitmap.height],
        format,
        usage: U.TEXTURE_BINDING | U.COPY_DST | U.RENDER_ATTACHMENT,
      });
      device.queue.copyExternalImageToTexture(
        { source: bitmap },
        { texture: photo },
        [bitmap.width, bitmap.height],
      );
      bitmap.close();
      const bind = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: matrix } },
          { binding: 1, resource: photo.createView() },
          { binding: 2, resource: sampler },
        ],
      });
      const mesh = new T.Mesh();
      mesh.geometry.setIndex(new T.BufferAttribute(indices, 1));
      clipSurvey(mesh, boxes);

      total += indices.length / 3;
      pages.push({
        mesh,

        bind,
        positions: upload(vertices),
        normals: upload(normals),
        part,
      });
    }
  }
  const gpu = engine.batch(pages.map((p) => p.part));
  console.log(total, "triangles", pages.length, "sheets");
  const color = device.createTexture({
    size: [w, h],
    format,
    usage: U.RENDER_ATTACHMENT | U.COPY_SRC,
  });
  const depth = device.createTexture({
    size: [w, h],
    format: depthFormat,
    usage: U.RENDER_ATTACHMENT,
  });
  const attachments = {
    colorAttachments: [
      {
        view: color.createView(),
        loadOp: "clear",
        storeOp: "store",
        clearValue: [0, 0, 0, 0],
      },
    ],
    depthStencilAttachment: {
      view: depth.createView(),
      depthLoadOp: "clear",
      depthStoreOp: "discard",
      depthClearValue: 1,
    },
  };
  const projection = new T.Matrix4(),
    frustum = new T.Frustum();
  const camera = new T.PerspectiveCamera(45, w / h, 1, 90000);
  function view(distance, yaw, pitch, x, z) {
    camera.position.set(
      x + distance * Math.cos(pitch) * Math.sin(yaw),
      5 + distance * Math.sin(pitch),
      z + distance * Math.cos(pitch) * Math.cos(yaw),
    );
    camera.lookAt(x, 5, z);
    camera.updateMatrixWorld();
    projection.multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    );
    frustum.setFromProjectionMatrix(projection);
    device.queue.writeBuffer(matrix, 0, new Float32Array(projection.elements));
  }
  function encode(pass, mode) {
    pass.setPipeline(pipeline);
    pass.setIndexBuffer(gpu.source, "uint32");
    for (const [
      i,
      { bind, positions, normals, mesh, part },
    ] of pages.entries()) {
      const first = gpu.spans[i].box * stride;
      pass.setBindGroup(0, bind);
      pass.setVertexBuffer(0, positions);
      pass.setVertexBuffer(1, normals);
      if (mode === "gpu") gpu.draw(pass, i);
      else {
        if (mode === "all") pass.drawIndexed(part.indices.length, 1, first);
        else {
          const draw = () => {
            const { start, count } = mesh.geometry.drawRange;
            if (count) pass.drawIndexed(count, 1, first + start);
          };
          mesh.onBeforeRender(null, null, camera);
          draw();
          mesh.onAfterRender({ renderBufferDirect: draw }, null, camera);
        }
      }
    }
  }
  const bundles = {};
  for (const mode of ["all", "gpu"]) {
    const enc = device.createRenderBundleEncoder({
      colorFormats: [format],
      depthStencilFormat: depthFormat,
    });
    encode(enc, mode);
    bundles[mode] = [enc.finish()];
  }
  const repeats = 8;
  const querySet = device.createQuerySet({
    type: "timestamp",
    count: 4 * repeats,
  });
  const resolve = device.createBuffer({
    size: 32 * repeats,
    usage: B.QUERY_RESOLVE | B.COPY_SRC,
  });
  const read = (size) =>
    device.createBuffer({ size, usage: B.MAP_READ | B.COPY_DST });
  const timer = read(32 * repeats),
    pixels = read(w * h * 4);
  const commands = read(gpu.indirect.size);
  const scratch = read(gpu.scratchBytes);
  console.log("Scratch bytes", scratch.size);
  const stamps = (i) => ({
    querySet,
    beginningOfPassWriteIndex: i,
    endOfPassWriteIndex: i + 1,
  });
  async function frame(mode, verify = false) {
    const start = performance.now();
    const enc = device.createCommandEncoder();
    const indirect = mode === "gpu" || mode === "interval";
    const runs = verify ? 1 : repeats;
    if (indirect) engine.update(frustum);
    for (let i = 0; i < runs; i++) {
      if (indirect)
        gpu.dispatch(enc, { timestampWrites: stamps(4 * i) }, mode === "gpu");
      const pass = enc.beginRenderPass({
        ...attachments,
        timestampWrites: stamps(4 * i + 2),
      });
      if (mode === "cpu") encode(pass, mode);
      else pass.executeBundles(bundles[indirect ? "gpu" : mode]);
      pass.end();
    }
    const recorded = (performance.now() - start) / runs;
    if (verify) {
      enc.copyTextureToBuffer(
        { texture: color },
        { buffer: pixels, bytesPerRow: w * 4 },
        [w, h],
      );
      if (indirect) {
        enc.copyBufferToBuffer(gpu.indirect, 0, commands, 0, gpu.indirect.size);
        enc.copyBufferToBuffer(
          gpu.source,
          gpu.sourceBytes,
          scratch,
          0,
          scratch.size,
        );
      }
    }
    enc.resolveQuerySet(querySet, 0, 4 * runs, resolve, 0);
    enc.copyBufferToBuffer(resolve, 0, timer, 0, 32 * runs);
    device.queue.submit([enc.finish()]);
    await timer.mapAsync(GPUMapMode.READ);
    const t = new BigUint64Array(timer.getMappedRange());
    const time = Number(t[runs * 4 - 1] - t[indirect ? 0 : 2]) / 1e6 / runs;
    timer.unmap();
    let image,
      triangles = total;
    if (verify) {
      await pixels.mapAsync(GPUMapMode.READ);
      image = new Uint32Array(pixels.getMappedRange().slice(0));
      pixels.unmap();
      if (indirect) {
        await Promise.all([
          commands.mapAsync(GPUMapMode.READ),
          scratch.mapAsync(GPUMapMode.READ),
        ]);
        const output = new Uint32Array(scratch.getMappedRange());
        const ids = new Uint32Array(commands.getMappedRange());
        triangles = 0;
        // Check every cluster, including occluded triangles and the final
        // partial row that would not be caught by an image-only test.
        const box = new T.Box3();
        for (const [page, { part }] of pages.entries()) {
          const { first, box: offset, length } = gpu.spans[page];
          let j = first * 5;
          for (let base = 0; base < length; base += chunk, j += 5) {
            const n = ids[j],
              end = Math.min(base + chunk, length);
            const compact = ids[j + 2] >= gpu.sourceBytes / 4;
            const start = compact ? base : ids[j + 2] - offset * stride;
            if (
              n % 3 ||
              start < base ||
              start + n > end ||
              (compact &&
                (mode === "interval" ||
                  ids[j + 2] + n > gpu.source.size / 4)) ||
              ids[j + 1] !== 1 ||
              ids[j + 3] ||
              ids[j + 4]
            )
              throw Error("Invalid draw bounds");
            triangles += n / 3;
            let used = 0;
            for (let k = base; k < end; k += stride) {
              const b = (k / stride) * 6;
              box.min.fromArray(part.boxes, b);
              box.max.fromArray(part.boxes, b + 3);
              const size = Math.min(stride, end - k);
              let present;
              if (compact) {
                present = used + size <= n;
                const src = ids[j + 2] - gpu.sourceBytes / 4 + used;
                for (let l = 0; present && l < size; l++)
                  present = output[src + l] === part.indices[k + l];
                if (present) used += size;
              } else present = start <= k && start + n >= k + size;
              if (!present && frustum.intersectsBox(box))
                throw Error("Clipped visible cluster " + page + "/" + k);
            }
            if (compact && used !== n)
              throw Error("Invalid compacted index order");
          }
        }
        scratch.unmap();
        commands.unmap();
      }
    }
    if (failures.length) throw Error(failures[0]);
    return { image, triangles, time, recorded };
  }
  const results = [];
  for (const [name, ...args] of [
    ["home", 1370, -2.38, 0.55, 185, 515],
    ["approach", 400, -2.2, 0.35, 185, 515],
    ["street", 10, 0, 0.12, 185, 515],
    ["reverse", 60, 2.4, 0.16, 220, 407],
    ["empty", 10, 0, 0.1, 10000, -10000],
  ]) {
    view(...args);
    const ref = await frame("all", true);
    if ((name === "empty") === ref.image.some((v) => v !== 0))
      throw Error("Invalid reference " + name);
    const row = { view: name, total };
    for (const mode of ["cpu", "interval", "gpu"]) {
      const test = await frame(mode, true);
      let changed = 0;
      for (let i = 0; i < test.image.length; i++)
        changed += Number(test.image[i] !== ref.image[i]);
      if (changed)
        throw Error(name + " " + mode + " differs at " + changed + " pixels");
      if (mode === "interval") row.intervalTriangles = test.triangles;
      if (mode === "gpu") row.visible = test.triangles;
    }
    if (name === "empty" && row.visible !== 0) throw Error("Stale draw");
    if (row.visible > row.intervalTriangles)
      throw Error("Compaction increased triangle count");
    const times = { all: [], cpu: [], interval: [], gpu: [] };
    const submission = { cpu: 0, gpu: 0 };
    for (let i = 0; i < 36; i++) {
      for (const mode of i % 2
        ? ["all", "cpu", "interval", "gpu"]
        : ["gpu", "interval", "cpu", "all"]) {
        const sample = await frame(mode);
        if (i >= 6) {
          times[mode].push(sample.time);
          if (mode in submission) submission[mode] += sample.recorded;
        }
      }
    }
    for (const mode of Object.keys(times)) {
      times[mode].sort((a, b) => a - b);
      row[mode] = times[mode][15];
    }
    for (const mode in submission)
      row[mode + "EncodeUs"] = Math.round((submission[mode] * 1000) / 30);
    results.push(row);
  }
  // Exercise an existing render bundle through a stable material split
  // and restoration. Refit in the new order, leaving vertex data untouched.
  const part = pages[0].part;
  const original = part.indices;
  const split = new Uint32Array(original.length);
  for (let i = 0, k = 0; i < 2; i++)
    for (let j = 3 * i; j < original.length; j += 6, k += 3)
      split.set(original.subarray(j, j + 3), k);
  let checked = 0;
  for (let i = 0; i < 36; i++) {
    if (i === 12 || i === 24) {
      part.indices = i === 12 ? split : original;
      part.boxes = surveyBounds(part.vertices, 5, part.indices);
      gpu.refit(0, part);
    }
    const t = i / 35;
    view(
      14 + 1250 * t * t,
      -2.38 + Math.sin(t * 7) * 2,
      0.1 + 0.45 * t,
      185 + 300 * t,
      515 - 150 * t,
    );
    const ref = await frame("all", true);
    const actual = await frame("gpu", true);
    if (ref.image.some((pixel, j) => pixel !== actual.image[j]))
      throw Error("Camera sweep mismatch at " + i);
    checked++;
  }
  if (
    results[2].visible >= results[2].intervalTriangles * 0.8 ||
    results[2].visible >= total * 0.5
  )
    throw Error("Street draw failed to reject half the geometry");
  if (failures.length) throw Error(failures[0]);
  console.log(
    checked,
    "moving views matched including index reorder and restoration",
  );
  gpu.destroy();
  engine.destroy();
  device.destroy();
  return results;
}
