// The same drawing in WebGPU. The shaders are the city's own, turned into WGSL.
import { translate } from "./wgsl.js";
const kinds = { rgba8: "rgba8unorm", rg8: "rg8unorm", r8: "r8unorm", srgb8: "rgba8unorm-srgb", rgba32f: "rgba32float", rgba16f: "rgba16float", r16f: "r16float", rg16f: "rg16float", r32f: "r32float", rg32f: "rg32float", depth: "depth16unorm" };
const compare = { 0x0200: "never", 0x0201: "less", 0x0202: "equal", 0x0203: "less-equal", 0x0204: "greater", 0x0205: "not-equal", 0x0206: "greater-equal", 0x0207: "always" };
const factor = { 0: "zero", 1: "one", 0x0300: "src", 0x0301: "one-minus-src", 0x0302: "src-alpha", 0x0303: "one-minus-src-alpha", 0x0304: "dst-alpha", 0x0305: "one-minus-dst-alpha", 0x0306: "dst", 0x0307: "one-minus-dst", 0x0308: "src-alpha-saturated" };
const operation = { 0x8006: "add", 0x800a: "subtract", 0x800b: "reverse-subtract", 0x8007: "min", 0x8008: "max" };
const wrap = { 0x2901: "repeat", 0x812f: "clamp-to-edge", 0x8370: "mirror-repeat" };
const vertexKinds = { 0x1406: ["float32", 4], 0x1400: ["snorm8", 1], 0x1401: ["unorm8", 1], 0x1402: ["snorm16", 2], 0x1403: ["unorm16", 2], 0x140b: ["float16", 2] };
const dimension = { 0x0de1: "2d", 0x8c1a: "2d-array", 0x806f: "3d", 0x8513: "cube" };

export async function makeGPU(scene, draws, canvas) {
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" }), limits = {};
  for (const name of ["maxBufferSize", "maxStorageBufferBindingSize", "maxSampledTexturesPerShaderStage", "maxVertexAttributes", "maxInterStageShaderVariables", "maxVertexBuffers", "maxStorageBuffersPerShaderStage", "maxComputeInvocationsPerWorkgroup", "maxComputeWorkgroupSizeX"]) limits[name] = adapter.limits[name];
  const features = ["float32-filterable", "timestamp-query", "indirect-first-instance", "subgroups", "primitive-index", "chromium-experimental-multi-draw-indirect", "chromium-experimental-primitive-id"].filter((f) => adapter.features.has(f));
  const device = await adapter.requestDevice({ requiredFeatures: features, requiredLimits: limits });
  const faults = [];
  device.addEventListener("uncapturederror", ({ error }) => { if (faults.length < 20) faults.push(error.message.slice(0, 1500)); });
  const { width: w, height: h } = scene;
  canvas.width = w; canvas.height = h;
  const context = canvas.getContext("webgpu");
  context.configure({ device, format: "rgba8unorm", usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_DST, alphaMode: "opaque" });
  const made = { buffers: [], textures: [], samplers: new Map(), modules: new Map(), pipelines: new Map() };
  const upload = (data, usage) => { const b = device.createBuffer({ size: Math.ceil(data.byteLength / 4) * 4, usage: usage | GPUBufferUsage.COPY_DST, mappedAtCreation: true }); new Uint8Array(b.getMappedRange()).set(new Uint8Array(data)); b.unmap(); return b; };
  const buffer = (i) => made.buffers[i] ??= upload(scene.buffers[i], GPUBufferUsage.VERTEX | GPUBufferUsage.INDEX | GPUBufferUsage.STORAGE);
  const wider = new Map();
  function widened(a, bytes) {
    const key = [a.buffer, a.offset, a.size, a.type, a.normalized].join();
    if (wider.has(key)) return wider.get(key);
    const from = new { 0x1400: Int8Array, 0x1401: Uint8Array, 0x1402: Int16Array, 0x1403: Uint16Array }[a.type](scene.buffers[a.buffer]), most = a.normalized ? { 0x1400: 127, 0x1401: 255, 0x1402: 32767, 0x1403: 65535 }[a.type] : 1, step = (a.stride || a.size * bytes) / bytes, n = Math.ceil((from.length - a.offset / bytes) / step), to = new Float32Array(n * a.size);
    for (let i = 0; i < n; i++) for (let c = 0; c < a.size; c++) to[i * a.size + c] = Math.max(-1, (from[a.offset / bytes + i * step + c] ?? 0) / most);
    if (!a.normalized) for (let i = 0; i < n * a.size; i++) to[i] = from[a.offset / bytes + Math.floor(i / a.size) * step + i % a.size] ?? 0;
    const made = upload(to.buffer, GPUBufferUsage.VERTEX | GPUBufferUsage.STORAGE);
    wider.set(key, made);
    return made;
  }
  function texture(i) {
    if (made.textures[i]) return made.textures[i];
    const t = scene.textures[i], cube = t.target === 0x8513, layers = cube ? 6 : t.d, volume = t.target === 0x806f;
    const tex = device.createTexture({ size: [t.w, t.h, layers], dimension: volume ? "3d" : "2d", mipLevelCount: t.levels, format: kinds[t.kind], usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST });
    t.parts.forEach((part, n) => { const level = Math.floor(n / layers), layer = n % layers, lw = Math.max(1, t.w >> level), lh = Math.max(1, t.h >> level); device.queue.writeTexture({ texture: tex, mipLevel: level, origin: [0, 0, layer] }, part, { bytesPerRow: lw * t.texel, rowsPerImage: lh }, [lw, lh, 1]); });
    return made.textures[i] = tex.createView({ dimension: dimension[t.target] });
  }
  function sampler(i) {
    const t = scene.textures[i], linear = t.min !== 0x2600 && t.min !== 0x2700 && t.min !== 0x2702, mips = t.min >= 0x2700, smooth = t.min === 0x2703 || t.min === 0x2702, mag = t.mag === 0x2601;
    const about = { addressModeU: wrap[t.s], addressModeV: wrap[t.t], minFilter: linear ? "linear" : "nearest", magFilter: mag ? "linear" : "nearest", mipmapFilter: smooth ? "linear" : "nearest", lodMaxClamp: mips ? 32 : 0, ...(t.compare ? { compare: compare[t.func] } : {}), maxAnisotropy: linear && mag && smooth ? Math.max(1, t.aniso) : 1 };
    const key = JSON.stringify(about);
    if (!made.samplers.has(key)) made.samplers.set(key, device.createSampler(about));
    return made.samplers.get(key);
  }
  const spoken = new Map();
  function words(i, change, like) {
    const { vertex, fragment } = scene.programs[i], key = i + change.toString();
    if (spoken.has(key)) return spoken.get(key);
    // Bytes that count, rather than stand for 0 to 1, arrive as whole numbers.
    const ints = new Set((like ?? draws.find((d) => d.program === i)).attributes.filter((a) => a.type === 0x1401 && !a.normalized && (a.stride || a.size) % 4 === 0).map((a) => a.name));
    return spoken.set(key, translate(vertex, change(fragment), { ints })).get(key);
  }
  function modules(i, change = (x) => x, like) {
    const key = i + change.toString();
    if (made.modules.has(key)) return made.modules.get(key);
    const w = words(i, change, like);
    w.v = device.createShaderModule({ code: w.vertex }); w.f = device.createShaderModule({ code: w.fragment });
    w.bindings = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 3, buffer: {} }, ...w.slots.flatMap((s) => {
      const type = s.type.replace(/^sampler/, "").replace("Shadow", ""), viewDimension = { "2D": "2d", "3D": "3d", Cube: "cube", "2DArray": "2d-array" }[type];
      if (!viewDimension) throw Error("Sampler " + s.type);
      if (s.type.endsWith("Shadow")) return [{ binding: s.texture, visibility: 3, texture: { sampleType: "depth", viewDimension } }, { binding: s.sampler, visibility: 3, sampler: { type: "comparison" } }];
      return [{ binding: s.texture, visibility: 3, texture: { sampleType: "float", viewDimension } }, { binding: s.sampler, visibility: 3, sampler: { type: "filtering" } }];
    })] });
    w.pipelineLayout = device.createPipelineLayout({ bindGroupLayouts: [w.bindings] });
    made.modules.set(key, w);
    return w;
  }
  // WebGPU promises eight vertex buffers, and a few of our meshes use more. Those
  // get all of a corner in one buffer and all of a copy in another.
  const joined = new Map();
  function join(d) {
    const next = new Map();
    for (const rate of [0, 1]) {
      const list = d.attributes.filter((a) => a.buffer !== undefined && a.divisor === rate), key = list.map((a) => [a.buffer, a.offset]).join(";") + rate;
      const size = (a) => a.size * vertexKinds[a.type][1], room = (a) => Math.ceil(size(a) / 4) * 4, wide = list.reduce((n, a) => n + room(a), 0);
      if (!joined.has(key)) {
        const count = Math.min(...list.map((a) => Math.floor((scene.buffers[a.buffer].byteLength - a.offset - size(a)) / (a.stride || size(a))) + 1)), to = new Uint8Array(wide * count);
        let at = 0;
        for (const a of list) { const from = new Uint8Array(scene.buffers[a.buffer]), step = a.stride || size(a); for (let i = 0; i < count; i++) for (let c = 0; c < size(a); c++) to[i * wide + at + c] = from[a.offset + i * step + c]; at += room(a); }
        joined.set(key, scene.buffers.push(to.buffer) - 1);
      }
      let at = 0;
      for (const a of list) { next.set(a, { ...a, buffer: joined.get(key), offset: at, stride: wide }); at += room(a); }
    }
    return { ...d, attributes: d.attributes.map((a) => next.get(a) ?? a) };
  }
  const plan = (d, m = modules(d.program)) => { const p = lay(d, m); return p.groups.length > 8 ? lay(join(d), m) : p; };
  const lay = (d, m) => {
    // Attributes that share a buffer and a stride share a slot.
    const groups = [], bound = [];
    for (const { name, location, columns } of m.attributes) for (let c = 0; c < columns; c++) {
      const a = d.attributes.find((x) => x.name === name && x.column === c) ?? { value: [0, 0, 0, 1] };
      if (a.buffer === undefined) { groups.push({ arrayStride: 0, stepMode: "vertex", attributes: [{ shaderLocation: location + c, offset: 0, format: "float32x4" }], zero: true }); bound.push({ buffer: upload(new Float32Array([...a.value, 0, 0, 0].slice(0, 4)).buffer, GPUBufferUsage.VERTEX), offset: 0 }); continue; }
      let [kind, bytes] = vertexKinds[a.type], stride = a.stride || a.size * bytes, { size } = a;
      // WebGPU wants steps of four bytes, so the few others go over as floats.
      if (stride % 4) {
        const place = widened(a, bytes);
        groups.push({ arrayStride: 4 * size, stepMode: a.divisor ? "instance" : "vertex", attributes: [{ shaderLocation: location + c, offset: 0, format: "float32" + (size > 1 ? "x" + size : "") }] }); bound.push({ buffer: place, offset: 0 });
        continue;
      }
      if (bytes < 4 && size === 3) size = 4;
      if (a.type === 0x1401 && !a.normalized) kind = "uint8"; else if (bytes < 4 && !a.normalized && a.type !== 0x140b) throw Error("Plain integers in " + name);
      const format = kind + (size > 1 ? "x" + size : ""), base = Math.floor(a.offset / stride) * stride;
      let slot = groups.findIndex((g, i) => !g.zero && bound[i].index === a.buffer && g.arrayStride === stride && bound[i].offset === base && (g.stepMode === "instance") === a.divisor > 0);
      if (slot < 0) { slot = groups.push({ arrayStride: stride, stepMode: a.divisor ? "instance" : "vertex", attributes: [] }) - 1; bound.push({ buffer: buffer(a.buffer), index: a.buffer, offset: base }); }
      groups[slot].attributes.push({ shaderLocation: location + c, offset: a.offset - base, format });
    }
    return { groups: groups.map(({ zero, ...g }) => g), bound };
  };
  function describe(d, m, groups) {
    const s = d.state, blend = s.blend && { color: { srcFactor: factor[s.blend[0]], dstFactor: factor[s.blend[1]], operation: operation[s.blend[2]] }, alpha: { srcFactor: factor[s.blend[3]], dstFactor: factor[s.blend[4]], operation: operation[s.blend[5]] } };
    return {
      layout: m.pipelineLayout, vertex: { module: m.v, buffers: groups },
      fragment: { module: m.f, targets: [{ format: "rgba8unorm", ...(blend ? { blend } : {}), writeMask: s.colour.reduce((n, on, i) => n | (on ? 1 << i : 0), 0) }] },
      // The picture stands on its head, so the front turns with it.
      primitive: { topology: "triangle-list", frontFace: s.front === 0x0901 ? "cw" : "ccw", cullMode: { 0: "none", 0x0405: "back", 0x0404: "front" }[s.cull] },
      depthStencil: { format: "depth24plus", depthCompare: s.depth ? compare[s.depth] : "always", depthWriteEnabled: !!(s.depth && s.write), depthBias: s.offset ? Math.round(s.offset[1]) : 0, depthBiasSlopeScale: s.offset ? s.offset[0] : 0 },
      multisample: { count: 4, alphaToCoverageEnabled: !!s.coverage },
    };
  }
  const target = (format, sampleCount, usage) => device.createTexture({ size: [w, h], format, sampleCount, usage });
  const { RENDER_ATTACHMENT, TEXTURE_BINDING, COPY_SRC } = GPUTextureUsage;
  const colour4 = target("rgba8unorm", 4, RENDER_ATTACHMENT), depth4 = target("depth24plus", 4, RENDER_ATTACHMENT | TEXTURE_BINDING);
  const colour = target("rgba8unorm", 1, RENDER_ATTACHMENT | TEXTURE_BINDING | COPY_SRC), depth1 = target("depth24plus", 1, RENDER_ATTACHMENT | TEXTURE_BINDING);
  // WebGPU cannot resolve depth by itself, and the shade in corners needs it.
  const flatten = device.createShaderModule({ code: `@group(0)@binding(0)var d:texture_depth_multisampled_2d;
    @vertex fn v(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(select(-1f,3f,i==1u),select(-1f,3f,i==2u),0f,1f);}
    @fragment fn f(@builtin(position)p:vec4f)->@builtin(frag_depth)f32{return textureLoad(d,vec2i(p.xy),0);}` });
  const resolve = await device.createRenderPipelineAsync({ layout: "auto", vertex: { module: flatten }, fragment: { module: flatten, targets: [] }, depthStencil: { format: "depth24plus", depthCompare: "always", depthWriteEnabled: true } });
  const resolveGroup = device.createBindGroup({ layout: resolve.getBindGroupLayout(0), entries: [{ binding: 0, resource: depth4.createView() }] });
  const pass = (keepDepth) => ({ colorAttachments: [{ view: colour4.createView(), resolveTarget: colour.createView(), loadOp: "clear", storeOp: "discard", clearValue: [.5, .6, .7, 1] }], depthStencilAttachment: { view: depth4.createView(), depthLoadOp: "clear", depthStoreOp: keepDepth ? "store" : "discard", depthClearValue: 1 } });
  function record(p, list, swap) {
    let pipeline;
    for (const d of list) {
      const next = swap?.has(d.key) ? swap.get(d.key) : d.pipeline;
      if (!next) continue;
      if (pipeline !== next) p.setPipeline(pipeline = next);
      p.setBindGroup(0, d.group);
      d.bound.forEach((b, i) => p.setVertexBuffer(i, b.buffer, b.offset));
      if (d.index) { p.setIndexBuffer(d.index, d.wide ? "uint32" : "uint16"); for (const [offset, count] of d.ranges) p.drawIndexed(count, d.instances, offset / d.bytes); }
      else for (const [first, count] of d.ranges) p.draw(count, d.instances, first);
    }
  }
  // Draws with their pipelines, uniforms and groups, and a bundle of them all.
  async function arrange(draws) {
    const list = draws.map((d) => {
      const m = modules(d.program, undefined, d), { groups, bound } = plan(d), key = d.program + JSON.stringify([d.state, groups]);
      if (!made.pipelines.has(key)) made.pipelines.set(key, device.createRenderPipelineAsync(describe(d, m, groups)));
      return { ...d, raw: d.index, m, bound, key, groups, wide: d.type === 0x1405, bytes: d.type === 0x1405 ? 4 : 2 };
    });
    for (const [key, promise] of made.pipelines) made.pipelines.set(key, await promise);
    // One buffer for all uniforms, written anew for every picture.
    const step = device.limits.minUniformBufferOffsetAlignment;
    let room = 0;
    for (const d of list) { d.at = room; room += Math.ceil(d.m.size / step) * step; }
    const memory = new ArrayBuffer(Math.max(room, step)), floats = new Float32Array(memory), ints = new Int32Array(memory), words = new Uint32Array(memory);
    const uniforms = device.createBuffer({ size: memory.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    function fill(d) {
      for (const { name, type, size, offset, stride } of d.m.layout) {
        const value = d.uniforms[name], at = (d.at + offset) / 4;
        if (value === undefined) continue;
        const list = Array.isArray(value) ? value : [value], to = /^(int|ivec)/.test(type) ? ints : /^(bool|uint|bvec|uvec)/.test(type) ? words : floats;
        const each = { mat3: 9, mat2: 4, mat4: 16 }[type] ?? +(type.match(/vec(\d)/)?.[1] ?? 1);
        for (let k = 0; k < Math.max(1, size); k++) for (let i = 0; i < each; i++) to[at + k * stride / 4 + (type === "mat3" ? i + Math.floor(i / 3) : i)] = list[k * each + i] ?? 0;
      }
    }
    for (const d of list) {
      d.pipeline = made.pipelines.get(d.key);
      d.index = d.index < 0 ? null : buffer(d.index);
      fill(d);
      d.matrix = d.m.layout.find((u) => u.name === "projectionMatrix")?.offset;
      d.group = device.createBindGroup({ layout: d.m.bindings, entries: [{ binding: 0, resource: { buffer: uniforms, offset: d.at, size: d.m.size } }, ...d.m.slots.flatMap((s) => {
        const i = d.textures[s.uniform]?.[s.index] ?? Object.values(d.textures).flat()[0];
        return [{ binding: s.texture, resource: texture(i) }, { binding: s.sampler, resource: sampler(i) }];
      })] });
    }
    list.turn = (turn) => {
      for (const d of list) if (d.matrix !== undefined) floats[(d.at + d.matrix) / 4 + 8] = d.uniforms.projectionMatrix[8] + turn;
      device.queue.writeBuffer(uniforms, 0, memory);
    };
    list.turn(0);
    const encoder = device.createRenderBundleEncoder({ colorFormats: ["rgba8unorm"], depthStencilFormat: "depth24plus", sampleCount: 4 });
    record(encoder, list);
    list.bundle = encoder.finish();
    return list;
  }
  const all = await arrange(draws);
  const flattenDepth = (e) => { const p = e.beginRenderPass({ colorAttachments: [], depthStencilAttachment: { view: depth1.createView(), depthLoadOp: "clear", depthStoreOp: "store", depthClearValue: 1 } }); p.setPipeline(resolve); p.setBindGroup(0, resolveGroup); p.draw(3); p.end(); };
  function draw({ turn = 0, depth = true, bundled = true, swap, list = all } = {}) {
    list.turn(turn);
    const e = device.createCommandEncoder(), p = e.beginRenderPass(pass(depth));
    if (bundled && !swap) p.executeBundles([list.bundle]); else record(p, list, swap);
    p.end();
    if (depth) flattenDepth(e);
    device.queue.submit([e.finish()]);
  }
  return {
    device, adapter, features, list: all, arrange, made, widened, words, modules, plan, describe, draw, faults, upload, buffer, colour, colour4, depth4, depth1, pass, flattenDepth, record, translate,
    done: () => device.queue.onSubmittedWorkDone(),
    show() { const e = device.createCommandEncoder(); e.copyTextureToTexture({ texture: colour }, { texture: context.getCurrentTexture() }, [w, h]); device.queue.submit([e.finish()]); },
    async pixels(from = colour) {
      const row = Math.ceil(w * 4 / 256) * 256, b = device.createBuffer({ size: row * h, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), e = device.createCommandEncoder();
      e.copyTextureToBuffer({ texture: from }, { buffer: b, bytesPerRow: row }, [w, h]);
      device.queue.submit([e.finish()]);
      await b.mapAsync(1);
      const all = new Uint8Array(w * h * 4), got = new Uint8Array(b.getMappedRange());
      for (let y = 0; y < h; y++) all.set(got.subarray(y * row, y * row + w * 4), y * w * 4);
      b.destroy();
      return all;
    },
  };
}
