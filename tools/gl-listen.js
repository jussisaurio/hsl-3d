// Runs in the page before the app and writes down what is asked of WebGL2: every method,
// and what state, layout, texture and target it meets. tools/gl-calls.js reads it.
// It keeps the state by itself, because asking WebGL would wait for the card.
export function listen() {
  const P = WebGL2RenderingContext.prototype, words = new Map();
  for (const key of Object.keys(Object.getOwnPropertyDescriptors(P))) if (/^[A-Z][A-Z0-9_]+$/.test(key) && P[key] >= 256 && !words.has(P[key])) words.set(P[key], key);
  for (const [key, value] of Object.entries({ COMPLETION_STATUS_KHR: 0x91b1, TEXTURE_MAX_ANISOTROPY_EXT: 0x84fe, MAX_TEXTURE_MAX_ANISOTROPY_EXT: 0x84ff, TIME_ELAPSED_EXT: 0x88bf, GPU_DISJOINT_EXT: 0x8fbb, UNMASKED_VENDOR_WEBGL: 0x9245, UNMASKED_RENDERER_WEBGL: 0x9246 })) words.set(value, key);
  const word = (value) => words.get(value) ?? String(value), modes = ["POINTS", "LINES", "LINE_LOOP", "LINE_STRIP", "TRIANGLES", "TRIANGLE_STRIP", "TRIANGLE_FAN"];
  const factor = (value) => ["ZERO", "ONE"][value] ?? word(value);
  const bits = (mask) => [[0x4000, "COLOR"], [0x100, "DEPTH"], [0x400, "STENCIL"]].filter(([bit]) => mask & bit).map(([, name]) => name).join("+");

  // sections[name] is a map from what was met to how often.
  let sections, passes, numbers, pipelines;
  const fresh = () => { sections = {}; passes = []; numbers = {}; pipelines = new Set(); };
  fresh();
  const met = (section, what, n = 1) => { const s = sections[section] ??= new Map(); s.set(what, (s.get(what) ?? 0) + n); };
  const add = (name, n = 1) => { numbers[name] = (numbers[name] ?? 0) + n; };
  globalThis.GLCALLS = { take() {
    for (const g of contexts) close(g);
    const out = { sections: Object.fromEntries(Object.entries(sections).map(([name, map]) => [name, Object.fromEntries(map)])), passes, numbers: { ...numbers, pipelines: pipelines.size } };
    fresh();
    return out;
  } };

  const contexts = new Set(), states = new WeakMap(), about = new WeakMap();
  const info = (thing, make = () => ({})) => { let i = about.get(thing); if (!i) about.set(thing, (i = make())); return i; };
  const vertexArray = () => ({ at: [], index: null });
  function state(gl) {
    let s = states.get(gl);
    if (s) return s;
    states.set(gl, (s = {
      on: new Set([P.DITHER]), blend: { rgb: [P.FUNC_ADD, 1, 0], a: [P.FUNC_ADD, 1, 0] }, depth: P.LESS, depthMask: true, mask: "rgba", cull: P.BACK, front: P.CCW, offset: [0, 0],
      unit: 0, units: [], buffers: {}, vao: vertexArray(), own: null, draw: null, read: null, rb: null, viewport: null, scissor: null, store: {}, program: null, pass: null, constants: [], canvas: gl.canvas,
    }));
    s.own = s.vao;
    contexts.add(s);
    return s;
  }
  const single = new Set("getParameter getExtension enable disable isEnabled activeTexture getShaderParameter getProgramParameter createShader hint cullFace frontFace depthFunc blendEquation fenceSync checkFramebufferStatus readBuffer".split(" "));
  const imageOf = (source) => source === null || source === undefined ? "nothing" : typeof source === "number" ? "a pixel buffer" : source.constructor.name;
  const TARGET = { 0x8515: P.TEXTURE_CUBE_MAP, 0x8516: P.TEXTURE_CUBE_MAP, 0x8517: P.TEXTURE_CUBE_MAP, 0x8518: P.TEXTURE_CUBE_MAP, 0x8519: P.TEXTURE_CUBE_MAP, 0x851a: P.TEXTURE_CUBE_MAP };
  const bound = (s, target) => s.units[s.unit]?.[TARGET[target] ?? target];
  const storage = (s) => [["flip y", s.store[0x9240]], ["premultiply", s.store[0x9241]], ["no color conversion", s.store[0x9243] === 0], ["alignment " + s.store[0xcf5], s.store[0xcf5] && s.store[0xcf5] !== 4],
    ["row length", s.store[0xcf2]], ["image height", s.store[0x806e]], ["skip", s.store[0xcf3] || s.store[0xcf4] || s.store[0x806d]]].filter(([, on]) => on).map(([name]) => name).join(", ");
  const sizeOf = (thing) => { const i = thing && about.get(thing); return i ? [i.w, i.h] : [0, 0]; };

  // What a draw goes into, in words.
  function target(s, frame) {
    if (!frame) return { text: "canvas", w: s.canvas.width, h: s.canvas.height, samples: 0 };
    const f = info(frame, () => ({ at: {}, draw: [P.COLOR_ATTACHMENT0] })), parts = [];
    let w = 0, h = 0, samples = 0;
    for (const [at, { thing, level, layer }] of Object.entries(f.at).sort()) {
      if (!thing) continue;
      const i = info(thing);
      [w, h, samples] = [Math.max(1, i.w >> level), Math.max(1, i.h >> level), i.samples || 0];
      parts.push(word(+at).replace("_ATTACHMENT", "").toLowerCase() + ":" + word(i.format) + (level ? " level>0" : "") + (layer !== undefined ? " layer" : "") + (i.target && i.target !== P.TEXTURE_2D ? " of " + word(i.target) : ""));
    }
    const drawn = f.draw.filter(Boolean).length;
    return { text: parts.join(" ") + (samples ? ` x${samples}` : "") + (drawn !== parts.filter((p) => p.startsWith("color")).length ? `, draws into ${drawn}` : ""), w, h, samples };
  }
  function open(s) {
    if (s.pass) return s.pass;
    const t = target(s, s.draw);
    return (s.pass = { target: t.text, size: t.w + "x" + t.h, clears: "", draws: 0, triangles: 0, used: new Set() });
  }
  function close(s, why = "the end") {
    if (!s.pass) return;
    const { used, ...pass } = s.pass;
    passes.push({ ...pass, end: why });
    met("passes", `${pass.target}, ${pass.clears || "not cleared"}`);
    s.pass = null;
  }
  // WebGPU has to end a pass for a write to what the pass has read already.
  const written = (s, thing, how) => { if (thing && s.pass?.used.has(thing)) { add("writes to what the pass has used"); met("writes to what the pass has used", how); } };

  const types = { 0x1406: ["float", 4], 0x8b50: ["vec2", 8], 0x8b51: ["vec3", 12], 0x8b52: ["vec4", 16], 0x1404: ["int", 4], 0x8b53: ["ivec2", 8], 0x8b54: ["ivec3", 12], 0x8b55: ["ivec4", 16], 0x1405: ["uint", 4], 0x8dc6: ["uvec2", 8], 0x8dc7: ["uvec3", 12], 0x8dc8: ["uvec4", 16],
    0x8b56: ["bool", 4], 0x8b57: ["bvec2", 8], 0x8b58: ["bvec3", 12], 0x8b59: ["bvec4", 16], 0x8b5a: ["mat2", 32], 0x8b5b: ["mat3", 48], 0x8b5c: ["mat4", 64], 0x8b65: ["mat2x3", 32], 0x8b66: ["mat2x4", 32], 0x8b67: ["mat3x2", 48], 0x8b68: ["mat3x4", 48], 0x8b69: ["mat4x2", 64], 0x8b6a: ["mat4x3", 64] };
  const samplers = { 0x8b5e: P.TEXTURE_2D, 0x8b62: P.TEXTURE_2D, 0x8b5f: P.TEXTURE_3D, 0x8b60: P.TEXTURE_CUBE_MAP, 0x8dc1: P.TEXTURE_2D_ARRAY, 0x8dc4: P.TEXTURE_2D_ARRAY, 0x8dc5: P.TEXTURE_CUBE_MAP, 0x8dca: P.TEXTURE_2D, 0x8dcb: P.TEXTURE_3D, 0x8dcc: P.TEXTURE_CUBE_MAP, 0x8dcf: P.TEXTURE_2D_ARRAY, 0x8dd2: P.TEXTURE_2D, 0x8dd3: P.TEXTURE_3D, 0x8dd4: P.TEXTURE_CUBE_MAP, 0x8dd7: P.TEXTURE_2D_ARRAY };
  let programs = 0;
  // Once for each program, when it is drawn with for the first time.
  function learn(gl, program) {
    const p = info(program);
    if (p.known) return p;
    Object.assign(p, { known: true, id: programs++, attributes: [], samplers: [], bytes: 0, units: p.units ?? {}, dirty: true });
    for (let i = 0, n = own.getProgramParameter.call(gl, program, gl.ACTIVE_ATTRIBUTES); i < n; i++) {
      const { name, type, size } = own.getActiveAttrib.call(gl, program, i), at = own.getAttribLocation.call(gl, program, name);
      if (at < 0) { met("vertex shader inputs", name); continue; }
      const columns = { 0x8b5a: 2, 0x8b5b: 3, 0x8b5c: 4 }[type] ?? 1;
      for (let c = 0; c < columns * size; c++) p.attributes.push({ at: at + c, type: types[type]?.[0] ?? word(type) });
    }
    for (let i = 0, n = own.getProgramParameter.call(gl, program, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const { name, type, size } = own.getActiveUniform.call(gl, program, i), base = name.replace(/\[0\]$/, "");
      if (samplers[type]) { p.samplers.push({ name: base, type, size }); met("uniforms of the programs", word(type) + (size > 1 ? `[${size}]` : "")); continue; }
      p.bytes += size > 1 ? size * Math.max(16, types[type][1]) : types[type][1];
      met("uniforms of the programs", types[type][0] + (size > 1 ? `[${size}]` : "") + (/[.\]]./.test(base) ? " in a struct" : ""));
    }
    const blocks = own.getProgramParameter.call(gl, program, gl.ACTIVE_UNIFORM_BLOCKS);
    if (blocks) met("uniforms of the programs", "uniform blocks", blocks);
    met("textures of one program", String(p.samplers.reduce((n, { size }) => n + size, 0)).padStart(2));
    met("bytes of uniforms of one program", ["up to 256", "up to 1024", "up to 4096", "up to 16384", "more"][[256, 1024, 4096, 16384, Infinity].findIndex((n) => p.bytes <= n)]);
    return p;
  }
  function filters(i) {
    return i.text ??= `${word(i.format)}, ${word(i.set?.[P.TEXTURE_MIN_FILTER] ?? P.NEAREST_MIPMAP_LINEAR)}/${word(i.set?.[P.TEXTURE_MAG_FILTER] ?? P.LINEAR)}, ${[P.TEXTURE_WRAP_S, P.TEXTURE_WRAP_T, ...i.target === P.TEXTURE_3D ? [P.TEXTURE_WRAP_R] : []].map((w) => word(i.set?.[w] ?? P.REPEAT)).join("/")}` +
      (i.set?.[P.TEXTURE_COMPARE_MODE] === P.COMPARE_REF_TO_TEXTURE ? `, compare ${word(i.set[P.TEXTURE_COMPARE_FUNC] ?? P.LEQUAL)}` : "") + (i.set?.[0x84fe] > 1 ? ", anisotropy" : "") + (i.set?.[P.TEXTURE_MAX_LEVEL] !== undefined ? ", max level set" : "") + (i.set?.[P.TEXTURE_BASE_LEVEL] ? ", base level set" : "");
  }
  function draw(gl, s, { method, mode, count, first = 0, type = 0, instances = 1 }) {
    if (!s.program) return met("draws", "without a program");
    const p = learn(gl, s.program), pass = open(s), on = (what) => s.on.has(what);
    const triangles = mode === 4 ? count / 3 : mode === 5 || mode === 6 ? count - 2 : 0;
    pass.draws++;
    pass.triangles += triangles * instances;
    add("draws");
    add("triangles", triangles * instances);
    add("bytes of uniforms, all of every draw", p.bytes);
    if (p.dirty) { add("draws with changed uniforms"); add("bytes of uniforms, all of changed draws", p.bytes); p.dirty = false; }
    if (s.last !== s.program) { add("changes of program at a draw"); s.last = s.program; }
    met("draws", `${method} ${modes[mode]}${type ? " " + word(type) : ""}${first ? ", not from the start" : ""}${instances === 1 && /Instanced/.test(method) ? ", one instance" : ""}${count === 0 || instances === 0 ? ", empty" : ""}`);
    const { rgb, a } = s.blend, blend = on(P.BLEND) ? `${word(rgb[0])} ${factor(rgb[1])} ${factor(rgb[2])}` + (String(rgb) === String(a) ? "" : ` | alpha ${word(a[0])} ${factor(a[1])} ${factor(a[2])}`) : "off";
    const depth = on(P.DEPTH_TEST) ? `${word(s.depth)}, ${s.depthMask ? "writes" : "does not write"}` : "off";
    const raster = `cull ${on(P.CULL_FACE) ? word(s.cull) : "none"}, front ${word(s.front)}`, offset = on(P.POLYGON_OFFSET_FILL) ? s.offset.join(", ") : "none";
    met("blend", blend); met("depth", depth); met("raster", raster); met("polygon offset (factor, units)", offset); met("color mask", s.mask || "nothing");
    const more = [["SAMPLE_ALPHA_TO_COVERAGE", P.SAMPLE_ALPHA_TO_COVERAGE], ["SAMPLE_COVERAGE", P.SAMPLE_COVERAGE], ["SCISSOR_TEST", P.SCISSOR_TEST], ["STENCIL_TEST", P.STENCIL_TEST], ["RASTERIZER_DISCARD", P.RASTERIZER_DISCARD]].filter(([, flag]) => on(flag)).map(([name]) => name).join(" ");
    met("other state at a draw", more || "none");
    met("targets of draws", pass.target);
    const [vw, vh] = pass.size.split("x").map(Number), v = s.viewport;
    met("viewport at a draw", !v || !v[0] && !v[1] && v[2] === vw && v[3] === vh ? "whole target" : v[0] < 0 || v[1] < 0 || v[0] + v[2] > vw || v[1] + v[3] > vh ? "reaches over the edge" : "part of the target");
    // Vertices.
    const layout = [], buffers = new Set();
    for (const { at, type: wants } of p.attributes) {
      const f = s.vao.at[at];
      let text;
      if (!f?.on) text = `${wants} <- constant ${s.constants[at] ?? "0, 0, 0, 1"}`;
      else {
        const tight = f.size * ({ 0x1400: 1, 0x1401: 1, 0x1402: 2, 0x1403: 2, 0x140b: 2 }[f.type] ?? (f.type === 0x8d9f || f.type === 0x8368 ? 4 / f.size : 4)), stride = f.stride || tight;
        const odd = [stride % 4 && `stride ${stride}`, f.offset % Math.min(4, tight) && `offset ${f.offset}`].filter(Boolean).join(", ");
        text = `${wants} <- ${f.size} x ${word(f.type)}${f.whole ? " as whole numbers" : f.normal ? " normalised" : ""}${f.divisor ? `, per ${f.divisor === 1 ? "instance" : f.divisor + " instances"}` : ""}${odd ? ", ODD " + odd : ""}`;
        buffers.add(f.buffer);
        pass.used.add(f.buffer);
        layout.push(f.at, stride);
      }
      layout.push(text);
      met("vertex attributes", text);
    }
    met("vertex buffers of one draw", String(buffers.size).padStart(2));
    met("vertex attributes of one draw", String(p.attributes.length).padStart(2));
    if (type) pass.used.add(s.vao.index);
    // Textures.
    for (const { name, type: kind, size } of p.samplers) for (let i = 0; i < size; i++) {
      const unit = p.units[name]?.[i] ?? 0, texture = s.units[unit]?.[samplers[kind]];
      if (!texture) { met("textures at a draw", `${word(kind)} <- NOTHING BOUND`); continue; }
      const t = info(texture);
      pass.used.add(texture);
      const min = t.set?.[P.TEXTURE_MIN_FILTER] ?? P.NEAREST_MIPMAP_LINEAR, short = min >= 0x2700 && !t.mips && !(t.levels > 1) && Math.max(t.w, t.h) > 1;
      met("textures at a draw", `${word(kind)} <- ${filters(t)}${short ? ", MIP LEVELS MISSING" : ""}`);
      if (s.draw && Object.values(info(s.draw).at ?? {}).some(({ thing }) => thing === texture)) met("textures at a draw", `${word(kind)} <- IS ALSO THE TARGET`);
    }
    pipelines.add([p.id, blend, depth, raster, offset, s.mask, more.replace("SCISSOR_TEST", ""), pass.target, modes[mode], ...layout].join());
  }

  const own = {};
  // One call with many pieces of one buffer: a draw for WebGL, as many as there are pieces for WebGPU.
  function pieces(gl, s, method, a) {
    const elements = /Elements/.test(method), instanced = /Instanced/.test(method), n = a.at(-1), sum = (list, from = 0) => { let t = 0; for (let i = 0; i < n; i++) t += list[from + i]; return t; };
    add("draws in one call for many pieces"); add("pieces of them", n);
    met("pieces of one multi draw", n < 2 ? String(n) : n < 5 ? "2 to 4" : n < 17 ? "5 to 16" : n < 65 ? "17 to 64" : "more");
    draw(gl, s, { method, mode: a[0], count: elements ? sum(a[1], a[2]) : sum(a[3], a[4]), type: elements ? a[3] : 0, instances: instanced ? sum(elements ? a[6] : a[5], elements ? a[7] : a[6]) / Math.max(1, n) : 1 });
  }
  const setBlend = (s, rgb, a) => { s.blend = { rgb, a }; };
  // Each gets the state and the arguments, and runs before the call itself.
  const on = {
    enable: (s, [what]) => s.on.add(what), disable: (s, [what]) => s.on.delete(what),
    blendFunc: (s, [x, y]) => setBlend(s, [s.blend.rgb[0], x, y], [s.blend.a[0], x, y]),
    blendFuncSeparate: (s, [x, y, u, v]) => setBlend(s, [s.blend.rgb[0], x, y], [s.blend.a[0], u, v]),
    blendEquation: (s, [e]) => setBlend(s, [e, ...s.blend.rgb.slice(1)], [e, ...s.blend.a.slice(1)]),
    blendEquationSeparate: (s, [e, f]) => setBlend(s, [e, ...s.blend.rgb.slice(1)], [f, ...s.blend.a.slice(1)]),
    blendColor: (s, a) => met("other values", "blendColor " + a), depthRange: (s, a) => met("other values", "depthRange " + a), lineWidth: (s, a) => met("other values", "lineWidth " + a),
    clearDepth: (s, a) => met("other values", "clearDepth " + a), clearStencil: (s, a) => met("other values", "clearStencil " + a), sampleCoverage: (s, a) => met("other values", "sampleCoverage " + a),
    depthFunc: (s, [f]) => { s.depth = f; }, depthMask: (s, [f]) => { s.depthMask = !!f; }, colorMask: (s, a) => { s.mask = [..."rgba"].filter((_, i) => a[i]).join(""); },
    cullFace: (s, [f]) => { s.cull = f; }, frontFace: (s, [f]) => { s.front = f; }, polygonOffset: (s, a) => { s.offset = [...a]; },
    viewport: (s, a) => { s.viewport = [...a]; }, scissor: (s, a) => { s.scissor = [...a]; },
    pixelStorei: (s, [name, value]) => { s.store[name] = +value; met("pixelStorei", `${word(name)} = ${name === 0x9243 && value ? word(value) : +value}`); },
    activeTexture: (s, [unit]) => { s.unit = unit - 0x84c0; },
    bindTexture: (s, [to, texture]) => { (s.units[s.unit] ??= {})[to] = texture; if (texture) info(texture).target = to; },
    bindSampler: () => met("other values", "bindSampler"),
    bindBuffer: (s, [to, buffer]) => { if (to === P.ELEMENT_ARRAY_BUFFER) s.vao.index = buffer; else s.buffers[to] = buffer; },
    bindVertexArray: (s, [array]) => { s.vao = array ? info(array, vertexArray) : s.own; },
    enableVertexAttribArray: (s, [i]) => { (s.vao.at[i] ??= {}).on = true; }, disableVertexAttribArray: (s, [i]) => { (s.vao.at[i] ??= {}).on = false; },
    vertexAttribPointer: (s, [i, size, type, normal, stride, offset]) => { Object.assign((s.vao.at[i] ??= {}), { size, type, normal, stride, offset, whole: false, buffer: s.buffers[P.ARRAY_BUFFER] }); },
    vertexAttribIPointer: (s, [i, size, type, stride, offset]) => { Object.assign((s.vao.at[i] ??= {}), { size, type, normal: false, stride, offset, whole: true, buffer: s.buffers[P.ARRAY_BUFFER] }); },
    vertexAttribDivisor: (s, [i, divisor]) => { (s.vao.at[i] ??= {}).divisor = divisor; },
    bufferData(s, [to, data, usage]) {
      const buffer = to === P.ELEMENT_ARRAY_BUFFER ? s.vao.index : s.buffers[to], bytes = typeof data === "number" ? data : data?.byteLength ?? 0;
      written(s, buffer, "bufferData " + word(to));
      met("buffer uploads", `bufferData ${word(to)} ${word(usage)} from ${typeof data === "number" ? "a size" : imageOf(data)}${bytes % 4 ? ", ODD length" : ""}`);
      add("bytes into buffers", typeof data === "number" ? 0 : bytes);
    },
    bufferSubData(s, [to, at, data, from = 0, length]) {
      const buffer = to === P.ELEMENT_ARRAY_BUFFER ? s.vao.index : s.buffers[to], bytes = length ? length * (data.BYTES_PER_ELEMENT ?? 1) : data.byteLength - from * (data.BYTES_PER_ELEMENT ?? 1);
      written(s, buffer, "bufferSubData " + word(to));
      met("buffer uploads", `bufferSubData ${word(to)} from ${imageOf(data)}${at % 4 || bytes % 4 ? ", ODD place or length" : ""}`);
      add("bytes into buffers", bytes);
    },
    copyBufferSubData: (s, [from, to]) => met("buffer uploads", `copyBufferSubData ${word(from)} -> ${word(to)}`),
    getBufferSubData: (s, [from]) => met("reading back", "getBufferSubData " + word(from)),
    texParameteri: (s, a) => param(s, a), texParameterf: (s, a) => param(s, a),
    texStorage2D: (s, [to, levels, format, w, h]) => made(s, to, { format, w, h, levels }, "texStorage2D"),
    texStorage3D: (s, [to, levels, format, w, h, d]) => made(s, to, { format, w, h, d, levels }, "texStorage3D"),
    texImage2D(s, a) {
      const short = a.length < 8, [to, level, format] = a, source = short ? a[5] : a[8], [w, h] = short ? [source.width, source.height] : [a[3], a[4]];
      upload(s, "texImage2D", to, level, format, short ? a[3] : a[6], short ? a[4] : a[7], source, false);
      if (!level) made(s, to, { format, w, h, levels: 1 });
    },
    texImage3D(s, [to, level, format, w, h, d, , f, type, source]) { upload(s, "texImage3D", to, level, format, f, type, source, false); if (!level) made(s, to, { format, w, h, d, levels: 1 }); },
    texSubImage2D(s, a) {
      const short = a.length < 8, [to, level, x, y] = a, source = short ? a[6] : a[8], t = info(bound(s, to) ?? {}), [w, h] = short ? [source.width, source.height] : [a[4], a[5]];
      upload(s, "texSubImage2D", to, level, t.format, short ? a[4] : a[6], short ? a[5] : a[7], source, x || y || w < t.w >> level || h < t.h >> level);
    },
    texSubImage3D(s, [to, level, x, y, z, w, h, d, f, type, source]) { const t = info(bound(s, to) ?? {}); upload(s, "texSubImage3D", to, level, t.format, f, type, source, x || y || z || w < t.w >> level || h < t.h >> level || d < t.d); },
    compressedTexSubImage2D: () => met("texture uploads", "COMPRESSED"), compressedTexImage2D: () => met("texture uploads", "COMPRESSED"),
    copyTexSubImage2D: (s, [to]) => { met("copies", `copyTexSubImage2D ${target(s, s.read).text} -> ${word(info(bound(s, to) ?? {}).format)}`); written(s, bound(s, to), "copyTexSubImage2D"); },
    copyTexSubImage3D: (s, [to]) => { met("copies", `copyTexSubImage3D ${target(s, s.read).text} -> ${word(info(bound(s, to) ?? {}).format)}`); written(s, bound(s, to), "copyTexSubImage3D"); },
    copyTexImage2D: () => met("copies", "copyTexImage2D"),
    generateMipmap: (s, [to]) => { const t = bound(s, to), i = info(t ?? {}); met("mip levels made", `${word(to)} ${word(i.format)}${i.w & (i.w - 1) || i.h & (i.h - 1) ? ", size no power of two" : ""}`); i.mips = true; written(s, t, "generateMipmap"); },
    bindRenderbuffer: (s, [, b]) => { s.rb = b; },
    renderbufferStorage: (s, [, format, w, h]) => { Object.assign(info(s.rb), { format, w, h, samples: 0 }); met("render buffers", word(format)); },
    renderbufferStorageMultisample: (s, [, samples, format, w, h]) => { Object.assign(info(s.rb), { format, w, h, samples }); met("render buffers", `${word(format)} x${samples}`); },
    bindFramebuffer(s, [to, frame]) {
      if (to !== P.READ_FRAMEBUFFER && s.draw !== frame) { close(s, "another target"); s.draw = frame; }
      if (to !== P.DRAW_FRAMEBUFFER) s.read = frame;
    },
    framebufferTexture2D: (s, [to, at, , thing, level]) => attach(s, to, at, { thing, level }),
    framebufferTextureLayer: (s, [to, at, thing, level, layer]) => attach(s, to, at, { thing, level, layer }),
    framebufferRenderbuffer: (s, [to, at, , thing]) => attach(s, to, at, { thing, level: 0 }),
    drawBuffers: (s, [list]) => { if (s.draw) info(s.draw, () => ({ at: {}, draw: [] })).draw = [...list]; met("other values", "drawBuffers " + list.map((b) => b ? word(b) : "NONE").join(" ")); },
    clear(s, [mask]) {
      const pass = open(s), what = bits(mask), limits = [s.mask !== "rgba" && mask & 0x4000 && "color mask " + (s.mask || "nothing"), !s.depthMask && mask & 0x100 && "depth mask off", s.on.has(P.SCISSOR_TEST) && "scissor"].filter(Boolean).join(", ");
      met("clears", `clear ${what}${limits ? ", " + limits : ""}${pass.draws ? ", after draws" : ""}`);
      if (pass.draws) pass.again = (pass.again ?? 0) + 1; else pass.clears = [...new Set([...pass.clears.split(" "), "clear", what])].filter(Boolean).join(" ");
    },
    clearColor: (s, a) => met("clear colors", [...a].map((n) => +n.toFixed(3)).join(", ")),
    invalidateFramebuffer: (s, [to, list]) => met("thrown away", `${word(to)} ${[...list].map((a) => word(a)).join(" ")}, of ${target(s, to === P.READ_FRAMEBUFFER ? s.read : s.draw).text}`),
    blitFramebuffer(s, [a, b, c, d, e, f, g, h, mask, filter]) {
      const from = target(s, s.read), to = target(s, s.draw), same = c - a === g - e && d - b === h - f, whole = !a && !b && c === from.w && d === from.h && !e && !f && g === to.w && h === to.h;
      met("blits", `${bits(mask)} ${word(filter)}, ${from.text} -> ${to.text}, ${same ? "same size" : "SCALED"}${whole ? "" : ", a part"}${(c - a) * (g - e) < 0 || (d - b) * (h - f) < 0 ? ", MIRRORED" : ""}`);
      close(s, "a blit");
    },
    readPixels: (s, [, , w, h, format, type, into]) => { met("reading back", `readPixels ${word(format)} ${word(type)} into ${typeof into === "number" ? "a pixel buffer" : imageOf(into)}, from ${target(s, s.read).text}`); },
    useProgram: (s, [program]) => { s.program = program; },
    shaderSource: (s, [, text]) => glsl(text),
    uniformBlockBinding: () => met("other values", "uniformBlockBinding"),
    beginQuery: (s, [t]) => met("other values", "beginQuery " + word(t)), clientWaitSync: (s, [, flags, wait]) => met("other values", `clientWaitSync ${flags} ${wait}`),
    drawArrays: (s, [mode, first, count], gl) => draw(gl, s, { method: "drawArrays", mode, first, count }),
    drawArraysInstanced: (s, [mode, first, count, instances], gl) => draw(gl, s, { method: "drawArraysInstanced", mode, first, count, instances }),
    drawElements: (s, [mode, count, type, first], gl) => draw(gl, s, { method: "drawElements", mode, count, type, first }),
    drawElementsInstanced: (s, [mode, count, type, first, instances], gl) => draw(gl, s, { method: "drawElementsInstanced", mode, count, type, first, instances }),
    drawRangeElements: (s, [mode, , , count, type, first], gl) => draw(gl, s, { method: "drawRangeElements", mode, count, type, first }),
  };
  function param(s, [to, name, value]) {
    const t = bound(s, to);
    if (t) { const i = info(t); (i.set ??= {})[name] = value; i.text = undefined; }
    met("texture parameters", `${word(name)} = ${value > 255 ? word(value) : value}`);
  }
  function made(s, to, what, how) {
    const t = bound(s, to);
    if (t) Object.assign(info(t), what, { text: undefined, mips: false });
    if (how) met("textures made", `${how} ${word(to)} ${word(what.format)}${what.levels > 1 ? ", with levels" : ""}${what.w & (what.w - 1) || what.h & (what.h - 1) ? ", size no power of two" : ""}`);
  }
  function upload(s, method, to, level, internal, format, type, source, part) {
    const how = storage(s);
    met("texture uploads", `${method} ${word(TARGET[to] ?? to)} ${word(internal)} from ${word(format)} ${word(type)} in ${imageOf(source)}${level ? ", level>0" : ""}${part ? ", a part" : ""}${how ? "; " + how : ""}`);
    if (source?.byteLength || source?.width) add("texture uploads");
    written(s, bound(s, to), method);
  }
  function attach(s, to, at, what) {
    const frame = to === P.READ_FRAMEBUFFER ? s.read : s.draw;
    if (!frame) return;
    if (frame === s.draw && s.pass?.draws) close(s, "another attachment");
    info(frame, () => ({ at: {}, draw: [P.COLOR_ATTACHMENT0] })).at[at] = what;
    if (!s.pass?.draws) s.pass = null;
  }
  const seen = new Set();
  // Text that the compiler may throw away counts too.
  function glsl(text) {
    if (seen.has(text)) return;
    seen.add(text);
    const plain = text.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "");
    for (const name of new Set(plain.match(/\b(gl_\w+|texture\w*|texel\w+|dFd[xy]|fwidth|flat|centroid|invariant|discard|highp|mediump|lowp|pack\w+|unpack\w+|floatBits\w+|u?intBits\w+|bitfield\w+|outerProduct|inverse|transpose|determinant|[iu]?sampler\w+|u?int|uvec\d|ivec\d|mat\dx\d|struct|do|while|switch|layout|precision|matrixCompMult|roundEven|trunc|modf|frexp|ldexp|fma|isnan|isinf|const)\b/g) ?? [])) met("words in the shaders (different texts)", name);
  }
  for (const [name, { value }] of Object.entries(Object.getOwnPropertyDescriptors(P))) {
    if (typeof value !== "function" || name === "constructor") continue;
    own[name] = value;
    const before = on[name], uniform = /^uniform(Matrix)?\d/.test(name);
    P[name] = function (...a) {
      met("methods", name);
      const s = state(this);
      if (single.has(name)) met("values of " + name, name === "fenceSync" ? word(a[0]) : [...a].filter((v) => typeof v !== "object").map((v) => typeof v === "number" ? word(v) : v).join(" "));
      if (uniform) {
        const place = a[0] && about.get(a[0]);
        if (place) {
          const p = info(place.program), value = a.at(-1);
          if (name === "uniform1i" || name === "uniform1iv") (p.units ??= {})[place.name] = typeof value === "object" ? [...value] : [+value];
          p.dirty = true;
        }
        const list = a.at(-1), array = typeof list === "object" && list;
        add("bytes given to uniforms", array ? (a[3] || array.length) * 4 : (a.length - 1) * 4);
        met("uniform calls", name + (array ? ` of ${imageOf(array)}` : "") + (/Matrix/.test(name) && a[1] ? ", TRANSPOSED" : "") + (a[0] ? "" : ", no such uniform"));
      } else if (/^vertexAttribI?\d/.test(name)) s.constants[a[0]] = [...(typeof a[1] === "object" ? a[1] : a.slice(1))].join(", ");
      else before?.(s, a, this);
      const result = value.apply(this, a);
      if (name === "getUniformLocation" && result) info(result, () => ({ program: a[0], name: a[1].replace(/\[0\]$/, "") }));
      if (name === "getExtension" && result) for (const key in result) {
        const gl = this, call = result[key];
        if (typeof call !== "function" || call.counted) continue;
        result[key] = Object.assign(function (...b) { met("methods", `${a[0]}.${key}`); if (/^multiDraw/.test(key)) pieces(gl, state(gl), key, b); return call.apply(this, b); }, { counted: true });
      }
      if (name === "getExtension") met("extensions", `${a[0]}: ${result ? "there" : "not there"}`);
      return result;
    };
  }
  for (const Canvas of [HTMLCanvasElement, OffscreenCanvas]) {
    const { getContext } = Canvas.prototype;
    Canvas.prototype.getContext = function (kind, wish) { if (/webgl|webgpu/.test(kind)) met("other values", `getContext ${kind} ${JSON.stringify(wish ?? {})}`); return getContext.call(this, kind, wish); };
  }
}
