// Takes one drawing of the running city apart: every draw of its main pass with
// programs, buffers, textures, uniforms and state, so that webgpu-trial/index.html
// can repeat the same drawing in WebGL2 and in WebGPU.
//   node webgpu-trial/capture.js <folder for the captures> --views street,rooftop --keep <folder for builds>
// --version <commit> takes another version of the city, --only builds it and stops.
// Not part of the release build.
import { createWriteStream, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { alone, buildVersion, openPage, pin, serve, settle, skies, versionOf } from "../tools/stage.js";

const views = { street: "245,420,22,.225,1.53", rooftop: "300,500,260,.42,.43", aerial: "300,500,1800,.6,.3", coast: "804,752,30,.16,-1.72" };
const text = { type: "string" };
const { values: say, positionals: [out] } = parseArgs({ allowPositionals: true, options: { version: { ...text, default: resolve(import.meta.dirname, "..") }, only: { type: "boolean" }, views: { ...text, default: "street,rooftop,aerial" }, sky: { ...text, default: "day" }, keep: text, size: { ...text, default: "1440x900" } } });

// Runs before the app.
function listen() {
  const gl = WebGL2RenderingContext.prototype, own = {}, sources = new WeakMap(), formats = new WeakMap(), ids = new WeakMap();
  const keep = (name, before) => { own[name] = gl[name]; gl[name] = function (...a) { before.call(this, ...a); return own[name].apply(this, a); }; };
  keep("shaderSource", function (shader, text) { sources.set(shader, text); });
  const boundTo = { 0x0de1: 0x8069, 0x8c1a: 0x8c1d, 0x806f: 0x806a, 0x8513: 0x8514 };
  const remember = function (target, format, w, h, d, levels) {
    const face = target >= 0x8515 && target <= 0x851a ? 0x8513 : target, texture = this.getParameter(boundTo[face]);
    if (texture) formats.set(texture, { target: face, format, w, h, d, levels });
  };
  keep("texStorage2D", function (t, levels, f, w, h) { remember.call(this, t, f, w, h, 1, levels); });
  keep("texStorage3D", function (t, levels, f, w, h, d) { remember.call(this, t, f, w, h, d, levels); });
  keep("texImage2D", function (t, level, f, ...a) { if (!level) a.length > 4 ? remember.call(this, t, f, a[0], a[1], 1, 0) : remember.call(this, t, f, a[2].width, a[2].height, 1, 0); });
  keep("texImage3D", function (t, level, f, w, h, d) { if (!level) remember.call(this, t, f, w, h, d, 0); });
  let taken = null;
  const list = (map, thing) => { if (!thing) return -1; let i = map.indexOf(thing); if (i < 0) i = map.push(thing) - 1; return i; };
  const plain = (v) => typeof v === "object" && v !== null ? Array.from(v, Number) : Number(v);
  function draw(ctx, call) {
    if (!taken || ctx !== taken.gl) return;
    const { gl: g } = taken, target = g.getParameter(g.DRAW_FRAMEBUFFER_BINDING), program = g.getParameter(g.CURRENT_PROGRAM);
    let p = taken.programs.find((q) => q.program === program);
    if (!p) {
      const [vertex, fragment] = [g.VERTEX_SHADER, g.FRAGMENT_SHADER].map((type) => sources.get(g.getAttachedShaders(program).find((s) => g.getShaderParameter(s, g.SHADER_TYPE) === type)));
      p = { program, vertex, fragment, uniforms: [], attributes: [] };
      for (let i = 0; i < g.getProgramParameter(program, g.ACTIVE_UNIFORMS); i++) {
        const { name, type, size } = g.getActiveUniform(program, i);
        const base = name.replace(/\[0\]$/, ""), places = Array.from({ length: size }, (_, k) => g.getUniformLocation(program, size > 1 || name.endsWith("[0]") ? `${base}[${k}]` : name));
        if (places[0]) p.uniforms.push({ name: base, type, size, places });
      }
      for (let i = 0; i < g.getProgramParameter(program, g.ACTIVE_ATTRIBUTES); i++) {
        const { name, type } = g.getActiveAttrib(program, i), at = g.getAttribLocation(program, name);
        if (at >= 0) p.attributes.push({ name, type, at });
      }
      taken.programs.push(p);
    }
    const uniforms = {}, textures = {}, unit = g.getParameter(g.ACTIVE_TEXTURE);
    for (const { name, type, places } of p.uniforms) {
      const kind = { 0x8b5e: 0x8069, 0x8b62: 0x8069, 0x8dc1: 0x8c1d, 0x8b5f: 0x806a, 0x8b60: 0x8514, 0x8dd2: 0x8069, 0x8dca: 0x8069 }[type];
      const values = places.map((place) => plain(g.getUniform(program, place)));
      if (!kind) { uniforms[name] = values.flat(); continue; }
      textures[name] = values.map((n) => { g.activeTexture(g.TEXTURE0 + n); return list(taken.textures, g.getParameter(kind)); });
    }
    g.activeTexture(unit);
    const attributes = p.attributes.flatMap(({ name, type, at }) => Array.from({ length: type === g.FLOAT_MAT4 ? 4 : type === g.FLOAT_MAT3 ? 3 : 1 }, (_, k) => {
      const ask = (what) => g.getVertexAttrib(at + k, what), on = ask(g.VERTEX_ATTRIB_ARRAY_ENABLED);
      return on ? { name, column: k, buffer: list(taken.buffers, ask(g.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING)), size: ask(g.VERTEX_ATTRIB_ARRAY_SIZE), type: ask(g.VERTEX_ATTRIB_ARRAY_TYPE), stride: ask(g.VERTEX_ATTRIB_ARRAY_STRIDE), normalized: ask(g.VERTEX_ATTRIB_ARRAY_NORMALIZED), integer: ask(g.VERTEX_ATTRIB_ARRAY_INTEGER), divisor: ask(g.VERTEX_ATTRIB_ARRAY_DIVISOR), offset: g.getVertexAttribOffset(at + k, g.VERTEX_ATTRIB_ARRAY_POINTER) }
        : { name, column: k, value: plain(ask(g.CURRENT_VERTEX_ATTRIB)) };
    }));
    const get = (name) => g.getParameter(g[name]);
    const state = {
      cull: get("CULL_FACE") ? get("CULL_FACE_MODE") : 0, front: get("FRONT_FACE"), depth: get("DEPTH_TEST") ? get("DEPTH_FUNC") : 0, write: get("DEPTH_WRITEMASK"), colour: plain(get("COLOR_WRITEMASK")),
      blend: get("BLEND") ? [get("BLEND_SRC_RGB"), get("BLEND_DST_RGB"), get("BLEND_EQUATION_RGB"), get("BLEND_SRC_ALPHA"), get("BLEND_DST_ALPHA"), get("BLEND_EQUATION_ALPHA")] : 0,
      coverage: get("SAMPLE_ALPHA_TO_COVERAGE"), offset: get("POLYGON_OFFSET_FILL") ? [get("POLYGON_OFFSET_FACTOR"), get("POLYGON_OFFSET_UNITS")] : 0, stencil: get("STENCIL_TEST"), scissor: get("SCISSOR_TEST"),
    };
    taken.draws.push({ target: list(taken.targets, target), program: taken.programs.indexOf(p), index: list(taken.buffers, g.getParameter(g.ELEMENT_ARRAY_BUFFER_BINDING)), attributes, uniforms, textures, state, viewport: plain(get("VIEWPORT")), samples: get("SAMPLES"), object: window.LAB?.drawing, ...call });
  }
  keep("drawArrays", function (mode, first, count) { draw(this, { mode, ranges: [[first, count]], instances: 1 }); });
  keep("drawElements", function (mode, count, type, offset) { draw(this, { mode, type, ranges: [[offset, count]], instances: 1 }); });
  keep("drawArraysInstanced", function (mode, first, count, instances) { draw(this, { mode, ranges: [[first, count]], instances }); });
  keep("drawElementsInstanced", function (mode, count, type, offset, instances) { draw(this, { mode, type, ranges: [[offset, count]], instances }); });
  const { getExtension } = gl;
  gl.getExtension = function (name) {
    const got = getExtension.call(this, name);
    if (name === "WEBGL_multi_draw" && got && !got.heard) {
      const { multiDrawElementsWEBGL } = got, ctx = this;
      got.heard = true;
      got.multiDrawElementsWEBGL = function (mode, counts, a, type, offsets, b, n) {
        draw(ctx, { mode, type, ranges: Array.from({ length: n }, (_, i) => [offsets[b + i], counts[a + i]]), instances: 1 });
        return multiDrawElementsWEBGL.call(got, mode, counts, a, type, offsets, b, n);
      };
    }
    return got;
  };
  // Depth cannot be read back, so a small program copies it to floats.
  function depths(g, texture, w, h) {
    const make = (type, text) => { const s = g.createShader(type); own.shaderSource.call(g, s, text); g.compileShader(s); return s; };
    const p = g.createProgram(), copy = g.createTexture(), frame = g.createFramebuffer(), vao = g.createVertexArray(), sampler = g.createSampler();
    g.attachShader(p, make(g.VERTEX_SHADER, "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}"));
    g.attachShader(p, make(g.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;uniform highp sampler2D t;out vec4 c;void main(){c=vec4(texelFetch(t,ivec2(gl_FragCoord.xy),0).r);}"));
    g.linkProgram(p); g.useProgram(p); g.bindVertexArray(vao); g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, copy); own.texStorage2D.call(g, g.TEXTURE_2D, 1, g.R32F, w, h);
    g.bindFramebuffer(g.FRAMEBUFFER, frame); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, copy, 0);
    g.bindTexture(g.TEXTURE_2D, texture); g.bindSampler(0, sampler);
    for (const c of [g.BLEND, g.DEPTH_TEST, g.CULL_FACE, g.SCISSOR_TEST, g.STENCIL_TEST]) g.disable(c);
    g.colorMask(true, true, true, true); g.viewport(0, 0, w, h); own.drawArrays.call(g, g.TRIANGLES, 0, 3);
    const bytes = new Float32Array(w * h);
    g.readPixels(0, 0, w, h, g.RED, g.FLOAT, bytes);
    g.bindSampler(0, null);
    return bytes;
  }
  window.TAKE = async (to) => {
    const g = LAB.renderer.getContext(), { renderBufferDirect } = LAB.renderer;
    LAB.renderer.renderBufferDirect = function (camera, scene, geometry, material, object, group) { LAB.drawing = [object.name, material.name || material.type, geometry.name].join("|"); renderBufferDirect.call(this, camera, scene, geometry, material, object, group); LAB.drawing = undefined; };
    taken = { gl: g, programs: [], buffers: [], textures: [], targets: [], draws: [] };
    const work = LAB.work(), it = taken;
    taken = null;
    LAB.renderer.renderBufferDirect = renderBufferDirect;
    // Only the pass with the most draws matters: the city itself.
    const count = {};
    for (const d of it.draws) count[d.target] = (count[d.target] ?? 0) + 1;
    const main = Number(Object.keys(count).sort((a, b) => count[b] - count[a])[0]), draws = it.draws.filter((d) => d.target === main);
    const send = async (name, bytes) => { const r = await fetch(to + "?" + name, { method: "POST", body: bytes }); if (!r.ok) throw Error(name); };
    const buffers = [], textures = [];
    const usedBuffers = new Set(draws.flatMap((d) => [d.index, ...d.attributes.map((a) => a.buffer ?? -1)])), usedTextures = new Set(draws.flatMap((d) => Object.values(d.textures).flat()));
    g.bindVertexArray(null);
    for (const i of usedBuffers) {
      if (i < 0) continue;
      g.bindBuffer(g.COPY_READ_BUFFER, it.buffers[i]);
      const bytes = new Uint8Array(g.getBufferParameter(g.COPY_READ_BUFFER, g.BUFFER_SIZE));
      g.getBufferSubData(g.COPY_READ_BUFFER, 0, bytes);
      buffers[i] = bytes.length;
      await send("b" + i, bytes);
    }
    const frame = g.createFramebuffer();
    g.bindBuffer(g.PIXEL_PACK_BUFFER, null);
    g.pixelStorei(g.PACK_ALIGNMENT, 1);
    for (const i of usedTextures) {
      if (i < 0) continue;
      const texture = it.textures[i], about = formats.get(texture);
      if (!about) { textures[i] = { missing: true }; continue; }
      const { target, format, w, h, d } = about;
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(target, texture);
      const ask = (what) => g.getTexParameter(target, what), aniso = g.getExtension("EXT_texture_filter_anisotropic");
      const min = ask(g.TEXTURE_MIN_FILTER), most = Math.floor(Math.log2(Math.max(w, h))) + 1, levels = min === g.NEAREST || min === g.LINEAR ? 1 : Math.floor(about.levels || most);
      const t = textures[i] = { target, format, w, h, d, levels, min, mag: ask(g.TEXTURE_MAG_FILTER), s: ask(g.TEXTURE_WRAP_S), t: ask(g.TEXTURE_WRAP_T), compare: ask(g.TEXTURE_COMPARE_MODE), func: ask(g.TEXTURE_COMPARE_FUNC), aniso: aniso ? ask(aniso.TEXTURE_MAX_ANISOTROPY_EXT) : 1, sizes: [] };
      const isDepth = [g.DEPTH_COMPONENT16, g.DEPTH_COMPONENT24, g.DEPTH_COMPONENT32F].includes(format);
      if (isDepth) { const bytes = depths(g, texture, w, h); t.as = "depth"; t.sizes.push(bytes.byteLength); await send("t" + i, new Uint8Array(bytes.buffer)); continue; }
      const parts = [];
      for (let level = 0; level < levels; level++) for (let layer = 0; layer < (target === g.TEXTURE_CUBE_MAP ? 6 : d); layer++) {
        g.bindFramebuffer(g.FRAMEBUFFER, frame);
        if (target === g.TEXTURE_2D) g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, target, texture, level);
        else if (target === g.TEXTURE_CUBE_MAP) g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_CUBE_MAP_POSITIVE_X + layer, texture, level);
        else g.framebufferTextureLayer(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, texture, level, layer);
        const status = g.checkFramebufferStatus(g.FRAMEBUFFER);
        if (status !== g.FRAMEBUFFER_COMPLETE) { t.failed = status; break; }
        const float = [g.RGBA32F, g.RGBA16F, g.R16F, g.RG16F, g.R32F, g.RG32F, g.R11F_G11F_B10F].includes(format), lw = Math.max(1, w >> level), lh = Math.max(1, h >> level);
        const pixels = float ? new Float32Array(lw * lh * 4) : new Uint8Array(lw * lh * 4);
        g.readPixels(0, 0, lw, lh, g.RGBA, float ? g.FLOAT : g.UNSIGNED_BYTE, pixels);
        t.as = float ? "float" : "bytes";
        t.sizes.push(pixels.byteLength);
        parts.push(pixels);
      }
      await send("t" + i, new Blob(parts));
    }
    // What the whole pass looks like, before any of the later passes.
    const programs = it.programs.map(({ vertex, fragment, attributes, uniforms }) => ({ vertex, fragment, attributes, uniforms: uniforms.map(({ name, type, size }) => ({ name, type, size })) }));
    return JSON.stringify({ work, passes: count, main, error: g.getError(), draws, programs, buffers, textures });
  };
}

const keep = resolve(say.keep ?? join(out, "builds")), version = versionOf(say.version);
version.built = await buildVersion(version, keep);
if (say.only) process.exit();
const browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist", alone] }), server = await serve(version, version.built);
let folder;
const store = createServer((req, res) => {
  const head = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" };
  if (req.method !== "POST") return res.writeHead(200, head).end();
  req.pipe(createWriteStream(join(folder, req.url.split("?")[1] + ".bin"))).on("finish", () => res.writeHead(200, head).end());
});
await new Promise((done) => store.listen(0, "127.0.0.1", done));
const to = `http://127.0.0.1:${store.address().port}/`;
try {
  for (const name of say.views.split(",")) {
    // The page may be reading the last one meanwhile.
    const last = join(out, name + (say.sky === "day" ? "" : "-" + say.sky));
    folder = last + ".new";
    rmSync(folder, { recursive: true, force: true });
    mkdirSync(folder, { recursive: true });
    const [x, z, distance, elevation, yaw] = views[name].split(",").map(Number);
    const visit = await openPage({ newContext: async (options) => { const c = await browser.newContext(options); await c.addInitScript(listen); return c; } }, server.url,
      { size: say.size.split("x").map(Number), density: 2, view: { x, z, distance, elevation, yaw }, query: "sky=" + (skies[say.sky] ?? say.sky) });
    await visit.page.route((url) => url.href.startsWith(to), (route) => route.continue());
    await settle(visit);
    await pin(visit, 60);
    const said = JSON.parse(await visit.page.evaluate((to) => TAKE(to), to));
    writeFileSync(join(folder, "scene.json"), JSON.stringify(said));
    await visit.page.screenshot({ path: join(folder, "app.png") });
    console.log(name, said.work, "error", said.error, "passes", JSON.stringify(said.passes), "faults", [...visit.faults].slice(0, 3));
    const by = new Map();
    for (const d of said.draws) { const row = by.get(d.program) ?? { draws: 0, triangles: 0, objects: new Set() }; by.set(d.program, row); row.draws++; row.objects.add(d.object); row.triangles += d.ranges.reduce((n, r) => n + r[1] / 3, 0) * d.instances; }
    for (const [i, row] of by) console.log("  program", i, "fragment", said.programs[i].fragment.length, "draws", row.draws, "triangles", Math.round(row.triangles), [...row.objects].slice(0, 3).join(" "));
    for (const [i, t] of said.textures.entries()) if (t && (t.missing || t.failed)) console.log("  texture", i, JSON.stringify(t));
    await visit.close();
    rmSync(last, { recursive: true, force: true });
    renameSync(folder, last);
  }
} finally { await browser.close(); server.close(); store.close(); }
