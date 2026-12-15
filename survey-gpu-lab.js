import { surveyArena } from "./survey-arena.js";
import { surveyMips } from "./survey-mips.js";
import * as T from "three";
import { municipal } from "./municipal.worker.js";
import { preparePage } from "./detail-mesh.js";
import { faceNormals } from "./survey-normals.js";
import { indexSurvey } from "./survey-index.js";
import { surveyReservation } from "./survey-ranges.js";
import { surveyGPU } from "./survey-gpu.js";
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
export async function check(rides, filter = false, keys, stream = false) {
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
  const buildMips = filter && (await surveyMips(device));
  const sampler = device.createSampler({
    minFilter: "linear",
    magFilter: "linear",
  });
  const filtered =
    filter &&
    device.createSampler({
      minFilter: "linear",
      magFilter: "linear",
      mipmapFilter: "linear",
      maxAnisotropy: 4,
    });
  const pages = [];
  let total = 0;
  function upload(array, arena) {
    if (arena) {
      const slice = arena.vertex(array.byteLength);
      device.queue.writeBuffer(slice.buffer, slice.offset, array);
      return slice;
    }
    const buffer = device.createBuffer({
      size: array.byteLength,
      usage: B.VERTEX | B.COPY_DST,
    });
    device.queue.writeBuffer(buffer, 0, array);
    return {
      buffer,
      offset: 0,
      size: array.byteLength,
      destroy: () => buffer.destroy(),
    };
  }
  function resident(part, arena) {
    const { bitmap, vertices, normals } = part;
    const photo = device.createTexture({
      size: [bitmap.width, bitmap.height],
      format,
      mipLevelCount: filter
        ? 1 + Math.floor(Math.log2(Math.max(bitmap.width, bitmap.height)))
        : 1,
      usage:
        U.TEXTURE_BINDING |
        U.COPY_DST |
        U.RENDER_ATTACHMENT |
        (filter ? U.STORAGE_BINDING : 0),
    });
    device.queue.copyExternalImageToTexture(
      { source: bitmap },
      { texture: photo },
      [bitmap.width, bitmap.height],
    );
    bitmap.close();
    if (filter) buildMips(photo);
    const bind = (sampler, count) =>
      device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: matrix } },
          { binding: 1, resource: photo.createView({ mipLevelCount: count }) },
          { binding: 2, resource: sampler },
        ],
      });
    const positions = upload(vertices, arena),
      packed = upload(normals, arena);
    return {
      bind: bind(sampler, 1),
      filteredBind: filter && bind(filtered, photo.mipLevelCount),
      positions,
      normals: packed,
      destroy() {
        photo.destroy();
        positions.destroy();
        packed.destroy();
      },
    };
  }
  if (keys) {
    const { measureArena } = await import("./survey-arena-lab.js");
    const c = new T.PerspectiveCamera(45, w / h, 1, 90000);
    c.position.set(185, 350, 770);
    c.lookAt(185, 5, 515);
    c.updateMatrixWorld();
    engine.update(
      new T.Frustum().setFromProjectionMatrix(
        new T.Matrix4().multiplyMatrices(
          c.projectionMatrix,
          c.matrixWorldInverse,
        ),
      ),
    );
    const rows = await measureArena(
      device,
      engine,
      upload,
      keys,
      new URLSearchParams(location.search).has("reverse"),
    );
    if (failures.length) throw Error(failures[0]);
    engine.destroy();
    device.destroy();
    return rows;
  }
  const offsets = new Map();
  let station;
  for (const key of Object.keys(
    await (await fetch("/city/index.json")).json(),
  )) {
    offsets.set(key, pages.length);
    if (key === "9327-4742") station = pages.length;
    const { parts } = await municipal(key, true);
    for (const part of parts) {
      const { indices, boxes } = part;
      const mesh = new T.Mesh();
      mesh.geometry.setIndex(new T.BufferAttribute(indices, 1));
      clipSurvey(mesh, boxes);

      total += indices.length / 3;
      pages.push({
        mesh,
        ...resident(part),
        part,
      });
    }
  }
  // Base pages stay resident. Close geometry rents slices only while
  // visible and detail photos still retire individually.
  const arena = surveyArena(device);
  const gpu = engine.batch(
    pages.map((p) => p.part),
    0.25,
    32,
  );
  const details = new Map();
  let cuts = [],
    batches = [gpu],
    separate = [[gpu]];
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
    uploadView();
  }
  function uploadView() {
    projection.multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    );
    frustum.setFromProjectionMatrix(projection);
    device.queue.writeBuffer(matrix, 0, new Float32Array(projection.elements));
  }
  let useMips = false;
  function encode(pass, mode) {
    pass.setPipeline(pipeline);
    let bound;
    for (const [
      i,
      { bind, positions, normals, mesh, part },
    ] of pages.entries()) {
      const { first, format } = gpu.spans[i];
      if (bound !== format) {
        pass.setIndexBuffer(gpu.source, format);
        bound = format;
      }
      pass.setBindGroup(0, useMips ? pages[i].filteredBind : bind);
      pass.setVertexBuffer(
        0,
        positions.buffer,
        positions.offset,
        positions.size,
      );
      pass.setVertexBuffer(1, normals.buffer, normals.offset, normals.size);
      if (mode === "gpu") gpu.draw(pass, i);
      else {
        if (mode === "all") {
          // Direct reference uses the original manifest offsets.
          let start = 0;
          for (const [a, b] of cuts[i] ?? []) {
            if (a > start) pass.drawIndexed(a - start, 1, first + start);
            start = b;
          }
          if (start < part.indices.length)
            pass.drawIndexed(part.indices.length - start, 1, first + start);
        } else {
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
  function record(mode) {
    const enc = device.createRenderBundleEncoder({
      colorFormats: [format],
      depthStencilFormat: depthFormat,
    });
    encode(enc, mode);
    bundles[mode] = [enc.finish()];
  }
  record("all");
  record("gpu");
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
  // Direct and indirect renders share the same index buffer. Compare the
  // actual GPU storage against the CPU originals before trusting either.
  async function checkSource(batch, parts) {
    const buffer = read(batch.sourceBytes);
    const enc = device.createCommandEncoder();
    enc.copyBufferToBuffer(
      batch.source,
      batch.sourceOffset,
      buffer,
      0,
      batch.sourceBytes,
    );
    device.queue.submit([enc.finish()]);
    await buffer.mapAsync(GPUMapMode.READ);
    const mapped = buffer.getMappedRange();
    let expected = 0;
    for (const [i, { indices }] of parts.entries()) {
      const { first, format } = batch.spans[i];
      const bytes = indices.BYTES_PER_ELEMENT;
      if (format !== (bytes === 2 ? "uint16" : "uint32"))
        throw Error("Unexpected index format");
      const actual = new indices.constructor(
        mapped,
        first * bytes,
        indices.length,
      );
      for (let j = 0; j < indices.length; j++)
        if (actual[j] !== indices[j])
          throw Error("Index mismatch " + i + "/" + j);
      expected += Math.ceil(indices.length / stride) * stride * bytes;
    }
    buffer.unmap();
    buffer.destroy();
    if (expected !== batch.sourceBytes) throw Error("Incorrect packed size");
  }
  if (!rides) {
    await checkSource(
      gpu,
      pages.map((p) => p.part),
    );
    // Force a hole between visible clusters in both formats. Use high
    // bits in the wide sheet and odd final triangles in all three.
    const parts = [Uint16Array, Uint32Array, Uint16Array].map((Type, page) => ({
      indices: Type.from(
        { length: stride * 2 + 3 },
        (_, i) => page * 100000 + i,
      ),
      boxes: new Float32Array([
        0, 0, 0, 1, 1, 1, -3, 0, 0, -2, 1, 1, 0, 0, 0, 1, 1, 1,
      ]),
    }));
    const probe = engine.batch(parts, 1);
    await checkSource(probe, parts);
    engine.update({
      planes: Array(6).fill(new T.Plane(new T.Vector3(1, 0, 0), 0)),
    });
    const result = read(probe.source.size + probe.indirect.size);
    const enc = device.createCommandEncoder();
    engine.dispatch(enc, [probe]);
    enc.copyBufferToBuffer(probe.source, 0, result, 0, probe.source.size);
    enc.copyBufferToBuffer(
      probe.indirect,
      0,
      result,
      probe.source.size,
      probe.indirect.size,
    );
    device.queue.submit([enc.finish()]);
    await result.mapAsync(GPUMapMode.READ);
    const mapped = result.getMappedRange();
    const draws = new Uint32Array(mapped, probe.source.size);
    for (const [i, { indices }] of parts.entries()) {
      const offset = draws[i * 5 + 2] * indices.BYTES_PER_ELEMENT;
      if (draws[i * 5] !== stride + 3 || offset < probe.sourceBytes)
        throw Error("Expected compacted draw");
      const actual = new indices.constructor(mapped, offset, stride + 3);
      for (let j = 0; j < actual.length; j++)
        if (actual[j] !== indices[j < stride ? j : j + stride])
          throw Error("Incorrect mixed-width scratch copy");
    }
    result.unmap();
    result.destroy();
    probe.destroy();
    const tiny = surveyArena(device, 512, 512);
    const spilled = engine.batch(parts, 1, 0, tiny);
    await checkSource(spilled, parts);
    if (!tiny.stats.spills) throw Error("No dedicated buffer exercised");
    spilled.destroy();
    const recycled = engine.batch(parts, 1, 0, tiny);
    for (const action of [
      () => spilled.refit(0, parts[0]),
      () => spilled.replace(),
      () => spilled.draw(null, 0),
    ]) {
      try {
        action();
        throw Error("Evicted batch still writable");
      } catch (e) {
        if (e.message !== "Retired survey batch") throw e;
      }
    }
    await checkSource(recycled, parts);
    recycled.destroy();
    tiny.destroy();
    console.log(
      "Verified mixed index uploads and compaction",
      gpu.sourceBytes,
      gpu.scratchBytes,
    );
  }
  console.log("Scratch bytes", scratch.size);
  const stamps = (i) => ({
    querySet,
    beginningOfPassWriteIndex: i,
    endOfPassWriteIndex: i + 1,
  });
  async function frame(mode, verify = false, splitPass = false) {
    const start = performance.now();
    const enc = device.createCommandEncoder();
    const reuse = mode === "reuse";
    const indirect = reuse || mode === "gpu" || mode === "interval";
    let refresh = indirect;
    const runs = verify ? 1 : repeats;
    if (indirect && !reuse) engine.update(frustum);
    for (let i = 0; i < runs; i++) {
      if (indirect) {
        const descriptor = { timestampWrites: stamps(4 * i) };
        if (reuse) {
          // Repeat the first decision for the entire timestamp sample.
          // Otherwise seven hits would dilute the cost of a miss.
          if (i && refresh) engine.invalidate();
          refresh = engine.dispatchVisible(enc, batches, frustum, descriptor);
        } else if (splitPass) {
          for (let j = 0; j < separate.length; j++)
            engine.dispatch(
              enc,
              separate[j],
              j === 0 ? descriptor : undefined,
              mode === "gpu",
            );
        } else engine.dispatch(enc, batches, descriptor, mode === "gpu");
      }
      const pass = enc.beginRenderPass({
        ...attachments,
        timestampWrites: stamps(4 * i + 2),
      });
      if (mode === "cpu") encode(pass, mode);
      else pass.executeBundles(bundles[indirect ? "gpu" : mode]);
      for (const d of details.values())
        pass.executeBundles(indirect ? d.indirect : d.all);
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
    const time = Number(t[runs * 4 - 1] - t[refresh ? 0 : 2]) / 1e6 / runs;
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
        const mapped = scratch.getMappedRange();
        const ids = new Uint32Array(commands.getMappedRange());
        triangles = 0;
        // Check every cluster, including occluded triangles and the final
        // partial row that would not be caught by an image-only test.
        const box = new T.Box3();
        for (const [page, { part }] of pages.entries()) {
          const { box: offset, first: startIndex, bytes } = gpu.spans[page];
          const output =
            bytes === 2 ? new Uint16Array(mapped) : new Uint32Array(mapped);
          const { first, end: stop } = gpu.plan.sheets[page];
          for (let index = first; index < stop; index++) {
            const j = index * 5,
              n = ids[j];
            const base = (gpu.plan.words[index * 2] - offset) * stride;
            const packed = gpu.plan.words[index * 2 + 1];
            if (!packed) {
              if (ids.subarray(j, j + 5).some(Boolean))
                throw Error("Stale draw in spare command slot");
              continue;
            }
            const begin = base + (packed >>> 16),
              end = base + (packed & 65535);
            const compact = ids[j + 2] >= gpu.sourceBytes / bytes;
            const start = compact ? begin : ids[j + 2] - startIndex;
            if (
              n % 3 ||
              (n > 0 && start < begin) ||
              start + n > end ||
              (compact &&
                (mode === "interval" ||
                  ids[j + 2] + n > gpu.source.size / bytes)) ||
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
              const left = Math.max(k, begin);
              const size = Math.min(k + stride, end) - left;
              let present;
              if (compact) {
                present = used + size <= n;
                const src = ids[j + 2] - gpu.sourceBytes / bytes + used;
                for (let l = 0; present && l < size; l++)
                  present = output[src + l] === part.indices[left + l];
                if (present) used += size;
              } else present = start <= left && start + n >= left + size;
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
    return { image, triangles, time, recorded, refresh };
  }
  async function motion(name, path, move) {
    let nonempty = 0;
    const row = { name, frames: path.length, gpu: 0, reuse: 0, cpu: 0 };
    engine.invalidate();
    let refreshes = 0;
    for (const [i, args] of path.entries()) {
      move(...args);
      const ref = await frame("all", true);
      const actual = await frame("reuse", true);
      if (ref.image.some(Boolean)) nonempty++;
      if (actual.refresh) refreshes++;
      if (ref.image.some((pixel, j) => pixel !== actual.image[j]))
        throw Error("Stale visibility at " + i);
    }
    if (name === "synthetic" && (refreshes >= path.length / 2 || refreshes < 2))
      throw Error("Unexpected visibility reuse " + refreshes);
    console.log("Moving views", path.length, "refreshes", refreshes);
    if (!nonempty) throw Error("No survey coverage for " + name);
    const modes = ["gpu", "reuse", "cpu"];
    for (let turn = 0; turn < 4; turn++) {
      if (turn % 2) path.reverse();
      if (turn === 2) modes.reverse();
      for (const mode of modes) {
        engine.invalidate();
        let ms = 0,
          rebuilt = 0;
        for (const args of path) {
          move(...args);
          const sample = await frame(mode);
          ms += sample.time;
          rebuilt += Number(sample.refresh);
        }
        row[mode] += ms / path.length / 4;
        console.log("Motion", turn, mode, rebuilt, ms / path.length);
      }
    }

    if (failures.length) throw Error(failures[0]);
    return { ...row, refreshes, nonempty };
  }
  let uploads = 0,
    rewrites = 0,
    changedViews = 0,
    rebuilds = 0;
  const manifest = [];
  if (!rides || stream) {
    const districts = stream ? [...offsets.keys()] : ["9327-4742"];
    for (const district of districts) {
      const centre = district === "9327-4742";
      const r = await fetch(
        "/city/detail/" + (centre ? "index" : district) + ".json",
      );
      if (!r.ok) throw Error(district + " " + r.status);
      for (const page of await r.json())
        manifest.push({ ...page, centre, offset: offsets.get(district) });
    }
  }
  if (rides) {
    function move(projection, inverse) {
      camera.projectionMatrix.fromArray(projection);
      camera.matrixWorldInverse.fromArray(inverse);
      uploadView();
    }
    const rows = [];
    if (stream) {
      const { streamRides } = await import("./survey-stream-rides.js");
      rows.push(
        ...(await streamRides({
          rides,
          manifest,
          move,
          frustum,
          frame,
          details,
          load,
          toggle,
          arena,
        })),
      );
    } else
      for (const [name, path] of Object.entries(rides)) {
        console.log("Captured camera", name);
        rows.push(await motion(name, path, move));
      }
    gpu.destroy();
    arena.destroy();
    engine.destroy();
    device.destroy();
    return rows;
  }
  const schedule = [
    "17-74617-37939",
    "17-74616-37939",
    "18-149234-75875",
    "17-74617-37938",
    "17-74616-37938",
  ];
  const pending = pages.map(() => []);
  for (const key of schedule)
    for (const [i, s, n] of manifest.find((p) => p.key === key).ranges)
      pending[station + i].push([s, s + n]);
  for (const ranges of pending) ranges.sort((a, b) => a[0] - b[0]);
  const reservation = surveyReservation(gpu.spans, pending);
  if (filter) {
    const { compareMips, checkMips, uploadCost } =
      await import("./survey-mip-lab.js");
    await checkMips(device, buildMips);
    await uploadCost(device, [await surveyMips(device, false), buildMips]);
    const compare = (detail) =>
      compareMips(
        {
          move(args, x, y) {
            view(...args);
            camera.projectionMatrix.elements[8] = (2 * x) / w;
            camera.projectionMatrix.elements[9] = (2 * y) / h;
            uploadView();
          },
          select(enabled) {
            useMips = enabled;
            record("gpu");
            for (const d of details.values()) d.indirect = d.detailBundle(true);
          },
          draw: (verify) => frame("gpu", verify),
        },
        detail,
      );
    const rows = await compare(false);
    if (gpu.replace([], reservation)) record("gpu");
    for (const key of schedule) await toggle(key);
    rows.push(...(await compare(true)));
    for (const key of schedule) await toggle(key);
    if (details.size || failures.length)
      throw Error(failures[0] || "Leaked detail");

    gpu.destroy();
    arena.destroy();
    engine.destroy();
    device.destroy();
    return rows;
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
  // Measure repeated passes across a moving camera. Alternate traversal
  // direction and mode order to include refresh costs at each turn.
  const path = Array.from({ length: 96 }, (_, i) => [
    10,
    i < 40 ? 0 : i < 70 ? (i - 40) * 0.00015 : 0.6 + (i - 70) * 0.024,
    0.12,
    185 + i * 0.09,
    515 - i * 0.18,
  ]);
  await motion("synthetic", path, view);
  // Same pose and topology. Even identical-looking refits must invalidate
  // old scratch contents, as must a change to the set of clipped ranges.
  await frame("reuse", true);
  if ((await frame("reuse", true)).refresh)
    throw Error("Stationary cache miss");
  gpu.refit(0, pages[0].part);
  if (!(await frame("reuse", true)).refresh) throw Error("Stale refit");
  if (gpu.replace([[[0, 3]]])) record("gpu");
  if (!(await frame("reuse", true)).refresh) throw Error("Stale clipped range");
  if (gpu.replace([])) record("gpu");
  if (!(await frame("reuse", true)).refresh)
    throw Error("Stale restored range");
  // Exercise an existing render bundle through a stable material split
  // and restoration. Refit in the new order, leaving vertex data untouched.
  const part = pages[0].part;
  const original = part.indices;
  const split = new original.constructor(original.length);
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
  async function load({ key, centre }) {
    const [source, image] = await Promise.all(
      ["bin", "webp"].map(async (suffix) => {
        const r = await fetch("/city/detail/" + key + "." + suffix);
        if (!r.ok) throw Error(key + " " + r.status);
        return r.blob();
      }),
    );
    const { vertices, boxes } = await preparePage({
      source,
      key,
      centre,
    });
    const geometry = {
      ...indexSurvey(vertices, faceNormals(vertices, true)),
      boxes,
    };
    return {
      ...geometry,
      bitmap: await createImageBitmap(image, {
        resizeWidth: 1024,
        resizeQuality: "high",
      }),
    };
  }
  async function toggle(key, pool = arena, prepared) {
    const page = manifest.find((p) => p.key === key);
    if (details.has(key)) {
      const d = details.get(key);
      d.batch.destroy();
      d.mesh.destroy();
      details.delete(key);
    } else {
      const geometry = prepared ?? (await load(page));
      const mesh = resident(geometry, pool);
      const batch = engine.batch([geometry], 0.25, 0, pool);
      function detailBundle(indirect) {
        const enc = device.createRenderBundleEncoder({
          colorFormats: [format],
          depthStencilFormat: depthFormat,
        });
        enc.setPipeline(pipeline);
        enc.setIndexBuffer(
          batch.source,
          batch.spans[0].format,
          batch.sourceOffset,
          batch.sourceBytes + batch.scratchBytes,
        );
        enc.setBindGroup(0, useMips ? mesh.filteredBind : mesh.bind);
        enc.setVertexBuffer(
          0,
          mesh.positions.buffer,
          mesh.positions.offset,
          mesh.positions.size,
        );
        enc.setVertexBuffer(
          1,
          mesh.normals.buffer,
          mesh.normals.offset,
          mesh.normals.size,
        );
        if (indirect) batch.draw(enc, 0);
        else enc.drawIndexed(batch.spans[0].length);
        return [enc.finish()];
      }
      details.set(key, {
        page,
        batch,
        mesh,
        detailBundle,
        all: detailBundle(false),
        indirect: detailBundle(true),
      });
    }
    batches = [gpu, ...Array.from(details.values(), (d) => d.batch)];
    separate = batches.map((batch) => [batch]);
    cuts = pages.map(() => []);
    for (const { page } of details.values())
      for (const [i, s, n] of page.ranges)
        cuts[page.offset + i].push([s, s + n]);
    for (const ranges of cuts) ranges.sort((a, b) => a[0] - b[0]);
    if (gpu.replace(cuts)) {
      record("gpu");
      rebuilds++;
    }
    record("all");
    uploads += gpu.rangeBytes;
    for (const i of cuts.keys()) {
      if (page.ranges.some(([id]) => page.offset + id === i))
        rewrites += pages[i].part.indices.byteLength;
    }
  }
  // A failed admission must leave both the old plan and the recorded
  // draws usable. Reserve far more splits than the base batch allows.
  const prior = gpu.plan;
  const holes = Array.from({ length: 64 }, (_, i) => [i * 6, i * 6 + 3]);
  try {
    gpu.replace([holes]);
    throw Error("Expected capacity rejection");
  } catch (e) {
    if (!e.message.includes("range budget exceeded")) throw e;
  }
  if (prior !== gpu.plan)
    throw Error("Failed residency update changed live ranges");
  view(310, -0.16, 0.52, 150, 430);
  const base = (await frame("all", true)).image;
  // Empty work lists must not replay old commands. Also exercise two
  // disjoint spans within the same cluster and across a 128-cluster seam.
  for (const ranges of [
    gpu.spans.map(({ length }) => [[0, length]]),
    [
      [
        [3, 9],
        [15, 21],
        [128 * stride - 3, 128 * stride + 3],
      ],
    ],
    [],
  ]) {
    cuts = ranges;
    if (gpu.replace(cuts)) record("gpu");
    record("all");
    const reference = await frame("all", true);
    if (ranges.length === gpu.spans.length && reference.image.some(Boolean))
      throw Error("Nonempty blank reference");
    for (const mode of ["reuse", "interval", "gpu"]) {
      const actual = await frame(mode, true);
      if (reference.image.some((pixel, j) => pixel !== actual.image[j]))
        throw Error("Stale or misaligned clipped command");
    }
  }
  if (gpu.replace([], null)) record("gpu");
  if (gpu.replace([], reservation)) {
    record("gpu");
    rebuilds++;
  }
  uploads += gpu.rangeBytes;
  const predicted = await frame("gpu", true);
  if (base.some((pixel, j) => pixel !== predicted.image[j]))
    throw Error("Prediction hid live geometry");
  for (const key of [...schedule, ...schedule]) {
    await toggle(key);
    const ref = await frame("all", true);
    if (ref.image.some((pixel, j) => pixel !== base[j])) changedViews++;
    if (details.size === schedule.length) {
      const separateReference = await frame("gpu", true, true);
      if (ref.image.some((pixel, j) => pixel !== separateReference.image[j]))
        throw Error("Separate pass reference mismatch");
      const samples = [[], []];
      for (let i = 0; i < 36; i++)
        for (const split of i % 2 ? [true, false] : [false, true]) {
          const sample = await frame("gpu", false, split);
          if (i >= 6) samples[+split].push(sample.time);
        }
      console.log(
        "Resident detail GPU ms shared / separate",
        ...samples.map((a) => a.sort((x, y) => x - y)[15]),
      );
    }
    for (const mode of ["reuse", "interval", "gpu"]) {
      const actual = await frame(mode, true);
      if (ref.image.some((pixel, j) => pixel !== actual.image[j]))
        throw Error("Detail transition mismatch " + key + " " + mode);
    }
  }
  if (
    details.size ||
    changedViews !== schedule.length * 2 - 1 ||
    uploads >= 11720 ||
    rebuilds !== 1
  )
    throw Error("Invalid detail sweep");
  const restored = await frame("gpu", true);
  if (base.some((pixel, j) => pixel !== restored.image[j]))
    throw Error("Detail eviction left stale draws");
  console.log(
    "Detail transitions",
    schedule.length * 2,
    "changed",
    changedViews,
    "range bytes",
    uploads,
    "sheet index bytes avoided",
    rewrites,
    "bundle changes",
    rebuilds,
  );
  // Recycle holes out of order while neighbouring commands remain live.
  // Compare to standalone buffers so stale vertices cannot hide behind
  // a direct and indirect draw that happen to alias the same bad slice.
  const churn = [0, 2, 4, 0, 1, 2, 3, 0, 4, 1, 0, 3];
  const hashes = [];
  for (const pool of [null, arena]) {
    for (const [i, id] of churn.entries()) {
      await toggle(schedule[id], pool);
      const { image } = await frame(pool ? "reuse" : "all", true);
      const bytes = new Uint8Array(
        await crypto.subtle.digest("SHA-256", image),
      );
      if (!pool) hashes.push(bytes);
      else if (bytes.some((v, j) => v !== hashes[i][j]))
        throw Error("Recycled page mismatch at transition " + i);
    }
    if (details.size || arena.stats.liveBytes)
      throw Error("Resident page leak");
  }
  console.log("Detail arena", JSON.stringify(arena.stats));
  if (arena.stats.allocations !== 2 || arena.stats.spills)
    throw Error("Unexpected detail buffer churn");
  arena.trim();
  if (arena.stats.reservedBytes) throw Error("Arena trim retained buffers");
  const slots = gpu.plan.words.length / 2;
  const padded = bundles.gpu;
  const retained = gpu.plan;
  if (gpu.replace([], null)) record("gpu");
  const dense = bundles.gpu;
  const minimum = gpu.plan.words.length / 2;
  // With no replacements resident, compare the cost of retaining slots
  // against the tightly packed bundle at the same camera.
  const timings = [[], []];
  for (let i = 0; i < 36; i++) {
    for (const pad of i % 2 ? [true, false] : [false, true]) {
      if (pad) {
        gpu.replace([], reservation);
        if (
          gpu.plan.words.length !== retained.words.length ||
          retained.words.some((w, j) => gpu.plan.words[j] !== w)
        )
          throw Error("Lost slot layout");
      } else gpu.replace([], null);
      bundles.gpu = pad ? padded : dense;
      const sample = await frame("gpu", i === 0);
      if (i === 0 && base.some((pixel, j) => pixel !== sample.image[j]))
        throw Error("Bundle replay mismatch");
      if (i >= 6) timings[+pad].push(sample.time);
    }
  }
  console.log(
    "Dense / retained slots",
    minimum,
    slots,
    "GPU ms",
    ...timings.map((a) => a.sort((x, y) => x - y)[15]),
  );
  if (failures.length) throw Error(failures[0]);
  gpu.destroy();
  arena.destroy();
  engine.destroy();
  device.destroy();
  return results;
}
