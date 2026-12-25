// The drawing in WebGL2, with nothing of Three.js in the way.
const kinds = { rgba8: ["RGBA8", "RGBA", "UNSIGNED_BYTE"], rg8: ["RG8", "RG", "UNSIGNED_BYTE"], r8: ["R8", "RED", "UNSIGNED_BYTE"], srgb8: ["SRGB8_ALPHA8", "RGBA", "UNSIGNED_BYTE"], rgba32f: ["RGBA32F", "RGBA", "FLOAT"], rgba16f: ["RGBA16F", "RGBA", "HALF_FLOAT"], r16f: ["R16F", "RED", "HALF_FLOAT"], rg16f: ["RG16F", "RG", "HALF_FLOAT"], r32f: ["R32F", "RED", "FLOAT"], rg32f: ["RG32F", "RG", "FLOAT"], depth: ["DEPTH_COMPONENT16", "DEPTH_COMPONENT", "UNSIGNED_SHORT"] };
const view = (type, buffer) => type === "FLOAT" ? new Float32Array(buffer) : type === "HALF_FLOAT" || type === "UNSIGNED_SHORT" ? new Uint16Array(buffer) : new Uint8Array(buffer);
const setter = { 0x1406: "1f", 0x8b50: "2f", 0x8b51: "3f", 0x8b52: "4f", 0x1404: "1i", 0x8b53: "2i", 0x8b54: "3i", 0x8b55: "4i", 0x8b56: "1i", 0x8b57: "2i", 0x1405: "1ui", 0x8b5a: "Matrix2f", 0x8b5b: "Matrix3f", 0x8b5c: "Matrix4f" };

export function makeGL(scene, draws, canvas) {
  canvas.width = scene.width; canvas.height = scene.height;
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, alpha: false, powerPreference: "high-performance" });
  for (const name of ["EXT_color_buffer_float", "OES_texture_float_linear", "KHR_parallel_shader_compile"]) gl.getExtension(name);
  const multi = gl.getExtension("WEBGL_multi_draw"), aniso = gl.getExtension("EXT_texture_filter_anisotropic"), parallel = gl.getExtension("KHR_parallel_shader_compile");
  const made = { buffers: [], textures: [] };
  function buffer(i, target) {
    if (made.buffers[i]) return made.buffers[i];
    const b = made.buffers[i] = gl.createBuffer();
    gl.bindBuffer(target, b); gl.bufferData(target, new Uint8Array(scene.buffers[i]), gl.STATIC_DRAW);
    return b;
  }
  function texture(i) {
    if (made.textures[i]) return made.textures[i];
    const t = scene.textures[i], tex = made.textures[i] = gl.createTexture(), { target } = t, [inner, format, type] = kinds[t.kind], flat = target === gl.TEXTURE_2D;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(target, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    if (target === gl.TEXTURE_CUBE_MAP || flat) gl.texStorage2D(target, t.levels, gl[inner], t.w, t.h); else gl.texStorage3D(target, t.levels, gl[inner], t.w, t.h, t.d);
    const layers = target === gl.TEXTURE_CUBE_MAP ? 6 : t.d;
    t.parts.forEach((part, n) => {
      const level = Math.floor(n / layers), layer = n % layers, w = Math.max(1, t.w >> level), h = Math.max(1, t.h >> level), data = view(type, part);
      if (flat) gl.texSubImage2D(target, level, 0, 0, w, h, gl[format], gl[type], data);
      else if (target === gl.TEXTURE_CUBE_MAP) gl.texSubImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + layer, level, 0, 0, w, h, gl[format], gl[type], data);
      else gl.texSubImage3D(target, level, 0, 0, layer, w, h, 1, gl[format], gl[type], data);
    });
    for (const [name, value] of [["TEXTURE_MIN_FILTER", t.min], ["TEXTURE_MAG_FILTER", t.mag], ["TEXTURE_WRAP_S", t.s], ["TEXTURE_WRAP_T", t.t], ["TEXTURE_COMPARE_MODE", t.compare], ["TEXTURE_COMPARE_FUNC", t.func]]) if (value) gl.texParameteri(target, gl[name], value);
    if (aniso && t.aniso > 1) gl.texParameterf(target, aniso.TEXTURE_MAX_ANISOTROPY_EXT, t.aniso);
    return tex;
  }
  // `link` only hands it to the driver. Any question waits for the answer.
  function link(vertex, fragment, places) {
    const p = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(p, s); }
    for (const [name, at] of places) gl.bindAttribLocation(p, at, name);
    gl.linkProgram(p);
    return p;
  }
  const programs = new Map();
  function program(i) {
    if (programs.has(i)) return programs.get(i);
    const source = scene.programs[i], p = link(source.vertex, source.fragment, source.attributes.map((a) => [a.name, a.at]));
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error("Does not link: " + gl.getProgramInfoLog(p));
    return programs.set(i, know(p, source)).get(i);
  }
  function know(p, source) {
    let unit = 0;
    const known = { p, uniforms: [], samplers: [], last: new Map() };
    gl.useProgram(p);
    for (const { name, type, size } of source.uniforms) {
      const at = gl.getUniformLocation(p, name);
      if (setter[type]) { const m = setter[type].startsWith("Matrix"), f = `uniform${setter[type]}v`; known.uniforms.push({ name, type, at, set: m ? (v) => gl[f](at, false, v) : (v) => gl[f](at, v) }); }
      else { const units = Array.from({ length: size }, () => unit++); gl.uniform1iv(at, units); known.samplers.push({ name, units }); }
    }
    return known;
  }
  const arrange = (draws) => draws.map((d) => {
    const vao = gl.createVertexArray();
    program(d.program);
    const at = new Map(scene.programs[d.program].attributes.map((a) => [a.name, a.at]));
    const buffers = d.attributes.map((a) => a.buffer === undefined ? null : buffer(a.buffer, gl.ARRAY_BUFFER)), index = d.index < 0 ? null : buffer(d.index, gl.ELEMENT_ARRAY_BUFFER);
    for (const list of Object.values(d.textures)) for (const t of list) texture(t);
    gl.bindVertexArray(vao);
    d.attributes.forEach((a, i) => {
      const place = at.get(a.name) + a.column;
      if (!buffers[i]) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[i]);
      gl.enableVertexAttribArray(place);
      if (a.integer) gl.vertexAttribIPointer(place, a.size, a.type, a.stride, a.offset); else gl.vertexAttribPointer(place, a.size, a.type, a.normalized, a.stride, a.offset);
      gl.vertexAttribDivisor(place, a.divisor);
    });
    if (index) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
    gl.bindVertexArray(null);
    return { ...d, vao, starts: new Int32Array(d.ranges.map((r) => r[0])), counts: new Int32Array(d.ranges.map((r) => r[1])), values: new Map(Object.entries(d.uniforms).map(([k, v]) => [k, Array.isArray(v) ? v : [v]])) };
  });
  const all = arrange(draws);
  // The targets as Three.js makes them.
  const { width: w, height: h } = scene, frames = {}, flat = gl.createFramebuffer();
  function frameOf(samples) {
    if (frames[samples]) return frames[samples];
    gl.bindFramebuffer(gl.FRAMEBUFFER, frames[samples] = gl.createFramebuffer());
    for (const [format, place] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, format, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, place, gl.RENDERBUFFER, r); }
    return frames[samples];
  }
  frameOf(4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, flat);
  for (const [format, place] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h); gl.framebufferTexture2D(gl.FRAMEBUFFER, place, gl.TEXTURE_2D, t, 0); }
  const toggle = (what, on) => on ? gl.enable(what) : gl.disable(what);
  function setState(s) {
    toggle(gl.CULL_FACE, s.cull); if (s.cull) gl.cullFace(s.cull);
    gl.frontFace(s.front); toggle(gl.DEPTH_TEST, s.depth); if (s.depth) gl.depthFunc(s.depth); gl.depthMask(s.write); gl.colorMask(...s.colour.map(Boolean));
    toggle(gl.BLEND, s.blend); if (s.blend) { gl.blendFuncSeparate(s.blend[0], s.blend[1], s.blend[3], s.blend[4]); gl.blendEquationSeparate(s.blend[2], s.blend[5]); }
    toggle(gl.SAMPLE_ALPHA_TO_COVERAGE, s.coverage); toggle(gl.POLYGON_OFFSET_FILL, s.offset); if (s.offset) gl.polygonOffset(...s.offset);
  }
  let last = flat;
  // One picture. `turn` moves the camera a little, as a pan does.
  function draw({ turn = 0, depth = true, swap, list = all, samples = 4, first, resolve = true } = {}) {
    const frame = frameOf(samples);
    last = resolve ? flat : frame;
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.viewport(0, 0, w, h);
    gl.depthMask(true); gl.colorMask(true, true, true, true); gl.clearColor(.5, .6, .7, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    let state, now;
    for (const d of first ? [...first, ...list] : list) {
      const p = swap?.has(d.program) ? swap.get(d.program) : programs.get(d.program);
      if (!p) continue;
      if (now !== p) { gl.useProgram(p.p); now = p; }
      const key = d.key ??= JSON.stringify(d.state);
      if (state !== key) { setState(d.state); state = key; }
      for (const u of p.uniforms) {
        let value = d.values.get(u.name);
        if (u.name === "projectionMatrix" && turn) { value = value.slice(); value[8] += turn; }
        if (p.last.get(u.name) === value) continue;
        p.last.set(u.name, value); u.set(value);
      }
      for (const { name, units } of p.samplers) units.forEach((unit, k) => { const i = d.textures[name][k]; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(scene.textures[i].target, made.textures[i]); });
      gl.bindVertexArray(d.vao);
      const n = d.counts.length;
      if (d.index < 0) for (let i = 0; i < n; i++) gl.drawArraysInstanced(d.mode, d.starts[i], d.counts[i], d.instances);
      else if (n > 1 && multi) multi.multiDrawElementsWEBGL(d.mode, d.counts, 0, d.type, d.starts, 0, n);
      else for (let i = 0; i < n; i++) gl.drawElementsInstanced(d.mode, d.counts[i], d.type, d.starts[i], d.instances);
    }
    gl.bindVertexArray(null);
    if (!resolve) return; // one sample can be used as it is
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, frame); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, flat);
    gl.disable(gl.SCISSOR_TEST); gl.depthMask(true); gl.colorMask(true, true, true, true);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT | (depth ? gl.DEPTH_BUFFER_BIT : 0), gl.NEAREST);
    gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
  }
  // One triangle in the same target, out of sight: the pipeline is built for it.
  function once(p, like) {
    const d = all.find((x) => x.program === like.program && x.index === like.index);
    draw({ list: [{ ...d, program: -1, starts: d.starts.slice(0, 1), counts: new Int32Array([3]) }], swap: new Map([[-1, p]]) });
  }
  const pixel = new Uint8Array(4);
  return {
    gl, list: all, arrange, once, programs, link, know, parallel, draw,
    async done() { gl.bindFramebuffer(gl.FRAMEBUFFER, last); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); },
    show() { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, flat); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); },
    async pixels() { const all = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, last); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, all); return all; },
    error: () => gl.getError(),
  };
}
