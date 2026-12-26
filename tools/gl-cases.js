// Small drawings that each depend on one rule of WebGL2. tools/gl-proof.js draws them
// once with WebGL2 and once with gpu/context.js and compares the pixels.
// A case is made once, `draw` may be called again until every pipeline is there, and
// ends in a target of RGBA8 that is read. Sizes are odd on purpose.
const G = WebGL2RenderingContext.prototype;
const head = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DArray;precision highp sampler2DShadow;precision highp usampler2D;precision highp isampler2D;precision highp samplerCube;\n";
const cover = "in vec2 place;out vec2 at;void main(){at=place*.5+.5;gl_Position=vec4(place,0.,1.);}";
const every = "in vec4 place;uniform vec4 move;out vec3 where;void main(){where=place.xyz;gl_Position=place+move;}";

export function kit(gl) {
  gl.getExtension("EXT_color_buffer_float");
  gl.getExtension("OES_texture_float_linear");
  let last = null, inside = false;
  const k = {
    gl,
    program(vertex, fragment) {
      const p = gl.createProgram();
      for (const [type, text] of [[G.VERTEX_SHADER, vertex], [G.FRAGMENT_SHADER, fragment]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, head + text);
        gl.compileShader(s);
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, G.LINK_STATUS)) throw Error("does not link: " + gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s) ?? "").join(" "));
      return p;
    },
    // 0.5 is a float, { i: 1 } whole, { u } unsigned, [x, y] a vector, { m: [...] } a square matrix, { t: texture, of: target } a texture.
    set(p, values) {
      gl.useProgram(p);
      let unit = 0;
      for (const [name, v] of Object.entries(values)) {
        const at = gl.getUniformLocation(p, name);
        if (typeof v === "number") gl.uniform1f(at, v);
        else if (Array.isArray(v)) gl[`uniform${v.length}fv`](at, v);
        else if ("i" in v) gl.uniform1i(at, v.i);
        else if ("u" in v) gl.uniform1ui(at, v.u);
        else if ("m" in v) gl[`uniformMatrix${Math.sqrt(v.m.length)}fv`](at, !!v.turned, v.m);
        else if ("t" in v) {
          gl.activeTexture(G.TEXTURE0 + unit);
          gl.bindTexture(v.of ?? G.TEXTURE_2D, v.t);
          gl.uniform1i(at, unit++);
        } else throw Error("What is " + name);
      }
      gl.activeTexture(G.TEXTURE0);
    },
    buffer(data, to = G.ARRAY_BUFFER, usage = G.STATIC_DRAW) {
      const b = gl.createBuffer();
      gl.bindBuffer(to, b);
      gl.bufferData(to, data, usage);
      return b;
    },
    // fields: { name: { data, size, type, normal, whole, stride, offset, divisor, buffer } }
    vertices(p, fields, index) {
      const array = gl.createVertexArray();
      gl.bindVertexArray(array);
      for (const [name, f] of Object.entries(fields)) {
        const at = gl.getAttribLocation(p, name);
        if (f.buffer) gl.bindBuffer(G.ARRAY_BUFFER, f.buffer); else k.buffer(f.data);
        for (let c = 0; c < (f.columns ?? 1); c++) {
          gl.enableVertexAttribArray(at + c);
          const from = (f.offset ?? 0) + c * f.size * 4;
          if (f.whole) gl.vertexAttribIPointer(at + c, f.size, f.type, f.stride ?? 0, from);
          else gl.vertexAttribPointer(at + c, f.size, f.type ?? G.FLOAT, !!f.normal, f.stride ?? 0, from);
          if (f.divisor) gl.vertexAttribDivisor(at + c, f.divisor);
        }
      }
      if (index) k.buffer(index, G.ELEMENT_ARRAY_BUFFER);
      gl.bindVertexArray(null);
      return array;
    },
    // One triangle over everything, painted by the fragment shader.
    paint(fragment, vertex = cover) {
      const p = k.program(vertex, fragment), array = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 } });
      return (values = {}) => { k.set(p, values); gl.bindVertexArray(array); gl.drawArrays(G.TRIANGLES, 0, 3); };
    },
    // Any triangles in clip space, as x y z w.
    shape(points, fragment = "in vec3 where;uniform vec4 color;out vec4 c;void main(){c=color;}", vertex = every) {
      const p = k.program(vertex, fragment), array = k.vertices(p, { place: { data: Float32Array.from(points), size: 4 } });
      return (values = {}, mode = G.TRIANGLES) => { k.set(p, { move: [0, 0, 0, 0], ...values }); gl.bindVertexArray(array); gl.drawArrays(mode, 0, points.length / 4); };
    },
    box: (x, y, u, v, z = 0) => [x, y, z, 1, u, y, z, 1, u, v, z, 1, x, y, z, 1, u, v, z, 1, x, v, z, 1],
    texture(format, w, h, { data, as, type = G.UNSIGNED_BYTE, min = G.NEAREST, mag = min === G.LINEAR ? min : G.NEAREST, wrap = G.CLAMP_TO_EDGE, levels = 1, set = {}, of = G.TEXTURE_2D, depth } = {}) {
      const t = gl.createTexture();
      gl.bindTexture(of, t);
      if (!inside && of === G.TEXTURE_2D) last = t;
      if (depth) gl.texStorage3D(of, levels, format, w, h, depth); else gl.texStorage2D(of, levels, format, w, h);
      if (data) if (depth) gl.texSubImage3D(of, 0, 0, 0, 0, w, h, depth, as, type, data); else gl.texSubImage2D(of, 0, 0, 0, w, h, as, type, data);
      for (const [name, value] of Object.entries({ [G.TEXTURE_MIN_FILTER]: min, [G.TEXTURE_MAG_FILTER]: mag, [G.TEXTURE_WRAP_S]: wrap, [G.TEXTURE_WRAP_T]: wrap, ...depth && { [G.TEXTURE_WRAP_R]: wrap }, ...set })) +name === 0x84fe ? gl.texParameterf(of, +name, value) : gl.texParameteri(of, +name, value);
      return t;
    },
    target(w = 33, h = 25, { formats = [G.RGBA8], depth, samples = 0, depthTexture } = {}) {
      const frame = gl.createFramebuffer(), colors = [];
      inside = true;
      gl.bindFramebuffer(G.FRAMEBUFFER, frame);
      const render = (format) => { const b = gl.createRenderbuffer(); gl.bindRenderbuffer(G.RENDERBUFFER, b); if (samples) gl.renderbufferStorageMultisample(G.RENDERBUFFER, samples, format, w, h); else gl.renderbufferStorage(G.RENDERBUFFER, format, w, h); return b; };
      formats.forEach((format, i) => {
        if (samples) gl.framebufferRenderbuffer(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0 + i, G.RENDERBUFFER, render(format));
        else { colors.push(k.texture(format, w, h)); gl.framebufferTexture2D(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0 + i, G.TEXTURE_2D, colors[i], 0); }
      });
      if (formats.length > 1) gl.drawBuffers(formats.map((_, i) => G.COLOR_ATTACHMENT0 + i));
      let deep;
      if (depth && depthTexture) { deep = k.texture(depth, w, h); gl.framebufferTexture2D(G.FRAMEBUFFER, G.DEPTH_ATTACHMENT, G.TEXTURE_2D, deep, 0); }
      else if (depth) gl.framebufferRenderbuffer(G.FRAMEBUFFER, depth === G.DEPTH24_STENCIL8 ? G.DEPTH_STENCIL_ATTACHMENT : G.DEPTH_ATTACHMENT, G.RENDERBUFFER, render(depth));
      // The texture that the case made last stays the one that is bound.
      inside = false;
      gl.bindTexture(G.TEXTURE_2D, last);
      return { frame, colors, color: colors[0], deep, w, h };
    },
    into(t, clear = [0, 0, 0, 0], depth) {
      gl.bindFramebuffer(G.FRAMEBUFFER, t?.frame ?? null);
      gl.viewport(0, 0, t?.w ?? gl.canvas.width, t?.h ?? gl.canvas.height);
      if (!clear) return;
      gl.clearColor(...clear);
      if (depth !== undefined) gl.clearDepth(depth);
      gl.clear(G.COLOR_BUFFER_BIT | (depth === undefined ? 0 : G.DEPTH_BUFFER_BIT));
    },
    // Everything as it is in a new context.
    rest() {
      for (const what of [G.BLEND, G.DEPTH_TEST, G.CULL_FACE, G.POLYGON_OFFSET_FILL, G.SCISSOR_TEST, G.SAMPLE_ALPHA_TO_COVERAGE]) gl.disable(what);
      gl.depthMask(true); gl.colorMask(true, true, true, true); gl.depthFunc(G.LESS); gl.cullFace(G.BACK); gl.frontFace(G.CCW); gl.blendEquation(G.FUNC_ADD); gl.blendFunc(G.ONE, G.ZERO); gl.polygonOffset(0, 0); gl.clearDepth(1);
      for (const name of [G.UNPACK_FLIP_Y_WEBGL, G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, G.UNPACK_ROW_LENGTH, G.UNPACK_SKIP_ROWS, G.UNPACK_SKIP_PIXELS, G.UNPACK_IMAGE_HEIGHT, G.UNPACK_SKIP_IMAGES]) gl.pixelStorei(name, 0);
      gl.pixelStorei(G.UNPACK_ALIGNMENT, 4);
      gl.bindVertexArray(null); gl.bindFramebuffer(G.FRAMEBUFFER, null);
    },
  };
  return k;
}
// Repeatable noise in bytes.
export const noise = (n, seed = 7) => Uint8Array.from({ length: n }, () => (seed = (seed * 48271) % 2147483647) >> 8 & 255);
const half = (v) => { // 16 bit float of a number between 2^-14 and 65504, or 0
  if (!v) return 0;
  const e = Math.floor(Math.log2(Math.abs(v)));
  return (v < 0 ? 0x8000 : 0) | (e + 15) << 10 | Math.round((Math.abs(v) / 2 ** e - 1) * 1024);
};
const smooth = (n, f) => Float32Array.from({ length: n }, (_, i) => f(i));

export const cases = {};
const add = (group, name, make) => { cases[`${group}: ${name}`] = make; };
const show = "in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=texture(t,at);}";
const words = { ZERO: 0, ONE: 1 };
const E = (name) => words[name] ?? G[name];

// ------------------------------------------------------------------ which way is up
add("place", "gl_FragCoord", (k) => { const t = k.target(), p = k.paint("out vec4 c;void main(){c=vec4(gl_FragCoord.xy/40.,gl_FragCoord.z,gl_FragCoord.w);}"); return { t, draw() { k.into(t); p(); } }; });
add("place", "a triangle that is not symmetric", (k) => { const t = k.target(), s = k.shape([-.9, -.8, 0, 1, .7, -.55, 0, 1, -.62, .91, 0, 1]); return { t, draw() { k.into(t, [0, 0, 1, 1]); s({ color: [1, .5, 0, 1] }); } }; });
add("place", "perspective of a varying", (k) => { const t = k.target(), s = k.shape([-1, -1, 0, 1, 3, -3, 0, 3, -2, 2, 0, 2], "in vec3 where;out vec4 c;void main(){c=vec4(where*.25+.5,1.);}"); return { t, draw() { k.into(t); s(); } }; });
add("place", "viewport in a part", (k) => { const t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(at,gl_FragCoord.y/25.,1.);}"); return { t, draw() { k.into(t, [.2, .2, .2, 1]); k.gl.viewport(3, 5, 17, 11); p(); } }; });
add("place", "viewport over the edge", (k) => { const t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(at,0.,1.);}"); return { t, draw() { k.into(t); k.gl.viewport(-9, -4, 60, 40); p(); } }; });
add("place", "scissor", (k) => { const t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(at,1.,1.);}"); return { t, draw() { k.into(t, [.4, 0, 0, 1]); k.gl.enable(G.SCISSOR_TEST); k.gl.scissor(4, 3, 9, 14); p(); k.gl.scissor(20, 18, 40, 40); p(); } }; });
add("place", "dFdx, dFdy, fwidth", (k) => { const t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){vec2 q=at*vec2(8.,5.);c=vec4(dFdx(q.x)+.3,dFdy(q.y)+.3,dFdy(gl_FragCoord.y)*.25+.5,fwidth(q.x+q.y));}"); return { t, draw() { k.into(t); p(); } }; });
for (const [front, cull] of [["CCW", "BACK"], ["CCW", "FRONT"], ["CW", "BACK"]]) add("place", `front ${front}, cull ${cull}`, (k) => {
  const t = k.target(), s = k.shape([-.9, -.9, 0, 1, -.1, -.9, 0, 1, -.5, .9, 0, 1, .1, -.9, 0, 1, .5, .9, 0, 1, .9, -.9, 0, 1]);
  return { t, draw() { k.into(t, [0, 0, .3, 1]); k.gl.enable(G.CULL_FACE); k.gl.frontFace(G[front]); k.gl.cullFace(G[cull]); s({ color: [1, 1, 0, 1] }); } };
});
add("place", "gl_FrontFacing", (k) => { const t = k.target(), s = k.shape([-.9, -.9, 0, 1, -.1, -.9, 0, 1, -.5, .9, 0, 1, .1, -.9, 0, 1, .5, .9, 0, 1, .9, -.9, 0, 1], "out vec4 c;void main(){c=gl_FrontFacing?vec4(1.,0.,0.,1.):vec4(0.,1.,0.,1.);}"); return { t, draw() { k.into(t); s(); } }; });
add("place", "strip and fan", (k) => { const t = k.target(), s = k.shape([-.9, -.9, 0, 1, -.8, .7, 0, 1, 0, -.7, 0, 1, .1, .85, 0, 1, .9, -.6, 0, 1], "out vec4 c;void main(){c=gl_FrontFacing?vec4(1.,0.,0.,1.):vec4(0.,1.,0.,1.);}"); return { t, draw() { k.into(t); s({}, G.TRIANGLE_STRIP); } }; });
add("place", "flat varying, the same at all three corners", (k) => {
  const t = k.target(), p = k.program("in vec2 place;in float shade;flat out float v;void main(){v=shade;gl_Position=vec4(place,0.,1.);}", "flat in float v;out vec4 c;void main(){c=vec4(v,1.-v,0.,1.);}");
  const a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1), size: 2 }, shade: { data: Float32Array.of(.2, .2, .2, .8, .8, .8), size: 1 } });
  return { t, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawArrays(G.TRIANGLES, 0, 6); } };
});
add("place", "flat varying, another value at each corner", (k) => {
  const t = k.target(), p = k.program("in vec2 place;in float shade;flat out float v;void main(){v=shade;gl_Position=vec4(place,0.,1.);}", "flat in float v;out vec4 c;void main(){c=vec4(v,1.-v,0.,1.);}");
  const a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1), size: 2 }, shade: { data: Float32Array.of(.1, .3, .5, .7, .9, 1), size: 1 } });
  return { t, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawArrays(G.TRIANGLES, 0, 6); } };
});
add("place", "points with 4 samples, blended", (k) => {
  const { gl } = k, m = k.target(33, 25, { samples: 4, depth: G.DEPTH_COMPONENT24 }), t = k.target(), p = k.program("in vec3 place;in vec4 ink;out vec4 v;void main(){v=ink;gl_PointSize=7.5+place.x;gl_Position=vec4(place,1.);}", "in vec4 v;out vec4 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;c=vec4(v.rgb,(1.-d*2.)*v.a);}");
  const a = k.vertices(p, { place: { data: Float32Array.of(-.5, -.52, 0, .5, .44, 0, .03, -.04, .5, .9, -.9, 0), size: 3 }, ink: { data: noise(16), size: 4, type: G.UNSIGNED_BYTE, normal: true } });
  return { t, tolerance: 12, rough: .04, draw() { k.into(m, [.1, .1, .3, 1], 1); gl.enable(G.BLEND); gl.enable(G.DEPTH_TEST); gl.depthMask(false); gl.blendFuncSeparate(G.SRC_ALPHA, G.ONE, G.ONE, G.ONE); gl.useProgram(p); gl.bindVertexArray(a); gl.drawArrays(G.POINTS, 0, 4); gl.bindFramebuffer(G.READ_FRAMEBUFFER, m.frame); gl.bindFramebuffer(G.DRAW_FRAMEBUFFER, t.frame); gl.blitFramebuffer(0, 0, 33, 25, 0, 0, 33, 25, G.COLOR_BUFFER_BIT, G.NEAREST); } };
});
add("place", "points: size, gl_PointCoord, cut at the edge", (k) => {
  const t = k.target(), p = k.program("in vec3 place;in float wide;void main(){gl_PointSize=wide;gl_Position=vec4(place,1.);}", "out vec4 c;void main(){c=vec4(gl_PointCoord,.5,1.);}");
  const a = k.vertices(p, { place: { data: Float32Array.of(-.515, -.52, 0, .5151, .44, 0, .0303, -.04, .5, .9, -.9, 0), size: 3 }, wide: { data: Float32Array.of(8, 11, 1, 9), size: 1 } });
  return { t, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawArrays(G.POINTS, 0, 4); } };
});
add("place", "gl_VertexID and gl_InstanceID", (k) => {
  const t = k.target(), p = k.program("in float nothing;flat out int who;void main(){vec2 q=vec2(gl_VertexID%2,gl_VertexID/2)*.4;who=gl_InstanceID;gl_Position=vec4(q-.9+vec2(gl_InstanceID)*.45+nothing,0.,1.);}", "flat in int who;out vec4 c;void main(){c=vec4(float(who)/4.,1.,0.,1.);}");
  const a = k.vertices(p, { nothing: { data: new Float32Array(9), size: 1 } });
  return { t, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawArraysInstanced(G.TRIANGLES, 0, 3, 4); } };
});

// ------------------------------------------------------------------ depth
add("depth", "values in a depth texture", (k) => {
  const d = k.target(33, 25, { depth: G.DEPTH_COMPONENT24, depthTexture: true }), t = k.target(), s = k.shape([-1, -1, -1, 1, 3, -1, 1, 1, -1, 3, .5, 1]), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){float d=texture(t,at).r;c=vec4(d,fract(d*16.),0.,1.);}");
  return { t, tolerance: 2, draw() { k.gl.enable(G.DEPTH_TEST); k.into(d, [0, 0, 0, 0], 1); s({ color: [1, 1, 1, 1] }); k.gl.disable(G.DEPTH_TEST); k.into(t); p({ t: { t: d.deep } }); } };
});
for (const f of ["NEVER", "LESS", "EQUAL", "LEQUAL", "GREATER", "NOTEQUAL", "GEQUAL", "ALWAYS"]) add("depth", "function " + f, (k) => {
  const t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), slope = k.shape([-1, -1, -.5, 1, 3, -1, 1.5, 1, -1, 3, -.5, 1]), flat = k.shape(k.box(-1, -1, 1, 1)), near = k.shape([-1, -1, -.5, 1, 3, -1, 1.5, 1, -1, 3, -.5, 1]);
  return { t, draw() { k.gl.enable(G.DEPTH_TEST); k.gl.depthFunc(G.ALWAYS); k.into(t, [0, 0, 0, 1], 1); slope({ color: [0, 0, 1, 1] }); k.gl.depthFunc(G[f]); k.gl.depthMask(false); flat({ color: [1, 0, 0, .5] }); k.gl.colorMask(false, true, false, false); near({ color: [0, 1, 0, 1] }); } };
});
add("depth", "what lies before and behind the box is cut", (k) => { const t = k.target(), s = k.shape([-1, -1, -3, 1, 3, -1, 3, 1, -1, 3, 0, 1], "in vec3 where;out vec4 c;void main(){c=vec4(gl_FragCoord.z,where.z*.5+.5,0.,1.);}"); return { t, tolerance: 2, draw() { k.into(t); s(); } }; });
add("depth", "without writing", (k) => { const t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), a = k.shape(k.box(-.8, -.8, .3, .3, -.5)), b = k.shape(k.box(-.3, -.3, .8, .8, .5)); return { t, draw() { k.gl.enable(G.DEPTH_TEST); k.into(t, [0, 0, 0, 1], 1); k.gl.depthMask(false); a({ color: [1, 0, 0, 1] }); k.gl.depthMask(true); b({ color: [0, 1, 0, 1] }); } }; });
add("depth", "depth mask holds back a clear", (k) => { const t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), a = k.shape(k.box(-.8, -.8, .3, .3, 0)), b = k.shape(k.box(-.3, -.3, .8, .8, .5)); return { t, draw() { k.gl.enable(G.DEPTH_TEST); k.into(t, [0, 0, 0, 1], 1); a({ color: [1, 0, 0, 1] }); k.gl.depthMask(false); k.gl.clear(G.DEPTH_BUFFER_BIT); k.gl.depthMask(true); b({ color: [0, 1, 0, 1] }); } }; });
add("depth", "gl_FragDepth", (k) => { const t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), a = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(1.,0.,0.,1.);gl_FragDepth=at.x;}"), b = k.shape(k.box(-1, -1, 1, 1, 0)); return { t, draw() { k.gl.enable(G.DEPTH_TEST); k.into(t, [0, 0, 0, 1], 1); a(); b({ color: [0, 1, 0, 1] }); } }; });
for (const [format, name] of [[G.DEPTH_COMPONENT16, "16"], [G.DEPTH_COMPONENT24, "24"], [G.DEPTH_COMPONENT32F, "32F"]]) for (const [factor, units] of [[0, 0], [-1, -1], [1.6, 1], [0, -2], [-1, -4], [1.1, 3], [-2, -4], [-4, -8], [0, 4], [4, 4]]) add("depth", `polygon offset ${factor}, ${units} on ${name}`, (k) => {
  // A plane against steps beside it: how many steps does the offset move it?
  const t = k.target(33, 25, { depth: format }), step = name === "16" ? 2 ** -16 : 2 ** -22;
  const steps = k.program("in vec2 place;flat out float n;void main(){n=float(gl_InstanceID)-12.;gl_Position=vec4(place.x,(place.y+float(gl_InstanceID)*2.+1.)/25.-1.,0.,1.);}", `flat in float n;out vec4 c;void main(){c=vec4(0.,0.,1.,1.);gl_FragDepth=.4+(gl_FragCoord.x-16.5)*${step.toExponential()}+n*${step.toExponential()};}`);
  const a = k.vertices(steps, { place: { data: Float32Array.of(-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1), size: 2 } });
  const z = (x) => .4 * 2 - 1 + 2 * (x * 16.5) * step, plane = k.shape([-1, -1, z(-1), 1, 1, -1, z(1), 1, 1, 1, z(1), 1, -1, -1, z(-1), 1, 1, 1, z(1), 1, -1, 1, z(-1), 1]);
  return { t, rough: .05, draw() { const { gl } = k; gl.enable(G.DEPTH_TEST); gl.depthFunc(G.LEQUAL); k.into(t, [0, 0, 0, 1], 1); gl.useProgram(steps); gl.bindVertexArray(a); gl.drawArraysInstanced(G.TRIANGLES, 0, 6, 25); gl.enable(G.POLYGON_OFFSET_FILL); gl.polygonOffset(factor, units); plane({ color: [1, 1, 0, 1] }); } };
});

for (const [format, name] of [[G.DEPTH_COMPONENT24, "24"], [G.DEPTH_COMPONENT16, "16"]]) add("depth", `polygon offset -4, -3000 on ${name}, how far`, (k) => {
  // The offset pulls a level plane out of a slope behind it.
  const t = k.target(33, 25, { depth: format }), z = name === "16" ? .2 : 1e-3, back = k.shape([-1, -1, 0, 1, 1, -1, -z, 1, 1, 1, -z, 1, -1, -1, 0, 1, 1, 1, -z, 1, -1, 1, 0, 1]), level = k.shape(k.box(-1, -1, 1, 1, 0));
  return { t, rough: .05, draw() { const { gl } = k; gl.enable(G.DEPTH_TEST); gl.depthFunc(G.LEQUAL); k.into(t, [0, 0, 0, 1], 1); back({ color: [0, 0, 1, 1] }); gl.enable(G.POLYGON_OFFSET_FILL); gl.polygonOffset(-4, -3000); level({ color: [1, 1, 0, 1] }); } };
});

// ------------------------------------------------------------------ blending
const blends = [
  // These the city uses.
  ["ONE", "ZERO", "ONE", "ONE"], ["ONE", "ONE", "ZERO", "ONE"], ["SRC_ALPHA", "ONE_MINUS_SRC_ALPHA", "ZERO", "ONE_MINUS_SRC_ALPHA"], ["ONE", "ZERO", "ZERO", "ZERO"], ["ONE", "ZERO", "ZERO", "ONE"], ["ONE", "ONE_MINUS_SRC_ALPHA", "ZERO", "ONE_MINUS_SRC_ALPHA"], ["DST_COLOR", "ONE", "DST_COLOR", "ONE"], ["ONE_MINUS_DST_COLOR", "ONE", "ONE_MINUS_DST_COLOR", "ONE"], ["ONE", "ZERO", "ONE", "ZERO"],
  // And these it may.
  ["SRC_ALPHA", "ONE_MINUS_SRC_ALPHA", "ONE", "ONE_MINUS_SRC_ALPHA"], ["ONE", "ONE", "ONE", "ONE"], ["SRC_ALPHA", "ONE", "ONE", "ONE"], ["ONE", "ONE_MINUS_SRC_ALPHA", "ONE", "ONE_MINUS_SRC_ALPHA"], ["DST_COLOR", "ONE_MINUS_SRC_ALPHA", "ZERO", "ONE"],
  ["ZERO", "SRC_COLOR", "ZERO", "SRC_ALPHA"], ["DST_COLOR", "ZERO", "DST_ALPHA", "ZERO"], ["DST_COLOR", "ONE", "ZERO", "ONE"], ["ZERO", "ONE_MINUS_SRC_COLOR", "ZERO", "ONE_MINUS_SRC_ALPHA"], ["ONE_MINUS_DST_COLOR", "ONE", "ONE", "ONE"], ["ONE_MINUS_DST_ALPHA", "DST_ALPHA", "ONE", "ONE"], ["SRC_ALPHA_SATURATE", "ONE", "ONE", "ONE"], ["ZERO", "ONE", "ONE", "ZERO"], ["ZERO", "ONE", "ZERO", "ONE_MINUS_SRC_ALPHA"],
];
const inks = "in vec2 at;out vec4 c;void main(){c=vec4(at.x,at.y*.7,.6,at.x*.5+at.y*.4);}";
for (const f of blends) add("blend", f.join(" "), (k) => { const t = k.target(), p = k.paint(inks); return { t, draw() { k.into(t, [.3, .6, .2, .7]); k.gl.enable(G.BLEND); k.gl.blendFuncSeparate(...f.map(E)); p(); p(); } }; });
add("blend", "MAX of everything", (k) => { const t = k.target(), p = k.paint(inks); return { t, draw() { k.into(t, [.3, .6, .2, .7]); k.gl.enable(G.BLEND); k.gl.blendFunc(G.ONE, G.ONE); k.gl.blendEquation(G.MAX); p(); } }; });
for (const e of ["FUNC_SUBTRACT", "FUNC_REVERSE_SUBTRACT", "MIN", "MAX"]) add("blend", "equation " + e, (k) => { const t = k.target(), p = k.paint(inks); return { t, draw() { k.into(t, [.3, .6, .2, .7]); k.gl.enable(G.BLEND); k.gl.blendFunc(G.SRC_ALPHA, G.ONE); k.gl.blendEquationSeparate(G[e], G.FUNC_ADD); p(); } }; });
add("blend", "constant color", (k) => { const t = k.target(), p = k.paint(inks); return { t, draw() { k.into(t, [.3, .6, .2, .7]); k.gl.enable(G.BLEND); k.gl.blendColor(.2, .5, .9, .4); k.gl.blendFunc(G.CONSTANT_COLOR, G.ONE_MINUS_CONSTANT_COLOR); p(); } }; });
for (const [name, mask] of [["no color", [0, 0, 0, 0]], ["red and alpha", [1, 0, 0, 1]], ["no alpha", [1, 1, 1, 0]]]) add("blend", "color mask " + name, (k) => { const t = k.target(), p = k.paint(inks); return { t, draw() { k.into(t, [.3, .6, .2, .7]); k.gl.colorMask(...mask.map(Boolean)); p(); k.gl.scissor(0, 0, 9, 9); k.gl.enable(G.SCISSOR_TEST); k.gl.clearColor(1, 1, 1, 1); k.gl.clear(G.COLOR_BUFFER_BIT); } }; });
for (const format of ["RGBA16F", "R11F_G11F_B10F", "RGB10_A2", "SRGB8_ALPHA8", "RG16F", "R8"]) add("blend", "into " + format, (k) => { const m = k.target(33, 25, { formats: [G[format]] }), t = k.target(), p = k.paint(inks), q = k.paint(show); return { t, tolerance: 2, draw() { k.into(m, [.3, .6, .2, .7]); k.gl.enable(G.BLEND); k.gl.blendFunc(G.SRC_ALPHA, G.ONE_MINUS_SRC_ALPHA); p(); k.gl.disable(G.BLEND); k.into(t); q({ t: { t: m.color } }); } }; });

// ------------------------------------------------------------------ textures
const whole = (kind, scale) => `in vec2 at;uniform highp ${kind}sampler2D t;out vec4 c;void main(){c=vec4(texelFetch(t,ivec2(at*vec2(textureSize(t,0))),0))*${scale};}`;
const stored = [
  ["RGBA8", "RGBA", "UNSIGNED_BYTE", 4, 1], ["SRGB8_ALPHA8", "RGBA", "UNSIGNED_BYTE", 4, 1], ["RGB8", "RGB", "UNSIGNED_BYTE", 3, 1], ["SRGB8", "RGB", "UNSIGNED_BYTE", 3, 1], ["RG8", "RG", "UNSIGNED_BYTE", 2, 1], ["R8", "RED", "UNSIGNED_BYTE", 1, 1], ["RGBA8_SNORM", "RGBA", "BYTE", 4, 1], ["RGB565", "RGB", "UNSIGNED_SHORT_5_6_5", 1, 2], ["RGBA4", "RGBA", "UNSIGNED_SHORT_4_4_4_4", 1, 2], ["RGB5_A1", "RGBA", "UNSIGNED_SHORT_5_5_5_1", 1, 2],
  ["R16F", "RED", "HALF_FLOAT", 1, "h"], ["RG16F", "RG", "HALF_FLOAT", 2, "h"], ["RGBA16F", "RGBA", "HALF_FLOAT", 4, "h"], ["R32F", "RED", "FLOAT", 1, "f"], ["RG32F", "RG", "FLOAT", 2, "f"], ["RGBA32F", "RGBA", "FLOAT", 4, "f"], ["RGBA16F", "RGBA", "FLOAT", 4, "f"], ["R16F", "RED", "FLOAT", 1, "f"],
  ["R8UI", "RED_INTEGER", "UNSIGNED_BYTE", 1, 1, "u", 255], ["RG8UI", "RG_INTEGER", "UNSIGNED_BYTE", 2, 1, "u", 255], ["RGBA8UI", "RGBA_INTEGER", "UNSIGNED_BYTE", 4, 1, "u", 255], ["R16UI", "RED_INTEGER", "UNSIGNED_SHORT", 1, 2, "u", 65535], ["RG16UI", "RG_INTEGER", "UNSIGNED_SHORT", 2, 2, "u", 65535], ["RGBA16UI", "RGBA_INTEGER", "UNSIGNED_SHORT", 4, 2, "u", 65535], ["R32UI", "RED_INTEGER", "UNSIGNED_INT", 1, 4, "u", 4294967295], ["RGBA32UI", "RGBA_INTEGER", "UNSIGNED_INT", 4, 4, "u", 4294967295], ["R16I", "RED_INTEGER", "SHORT", 1, 2, "i", 32767],
];
for (const [format, as, type, n, kind, prefix = "", top = 1] of stored) for (const [w, tight] of [[8, 4], [5, 1]]) add("texture", `${format} from ${as} ${type}, ${w} wide`, (k) => {
  const row = kind === 1 && tight === 1 ? w * n : 0, size = w * 7 * n, bytes = noise(size * 4);
  const data = kind === "h" ? Uint16Array.from({ length: size }, (_, i) => half(bytes[i] / 200)) : kind === "f" ? Float32Array.from({ length: size }, (_, i) => bytes[i] / 200) : kind === 1 ? type === "BYTE" ? new Int8Array(bytes.buffer, 0, size) : bytes.slice(0, size) : kind === 2 ? type === "SHORT" ? new Int16Array(bytes.buffer, 0, size) : new Uint16Array(bytes.buffer, 0, size) : new Uint32Array(bytes.buffer, 0, size);
  k.gl.pixelStorei(G.UNPACK_ALIGNMENT, tight);
  const x = k.texture(G[format], w, 7, { data, as: G[as], type: G[type] }), t = k.target(), p = k.paint(whole(prefix, (1 / top).toExponential()));
  return { t, note: row, draw() { k.into(t); p({ t: { t: x } }); } };
});
add("texture", "texImage2D without a size of its own", (k) => {
  const { gl } = k, x = gl.createTexture(), t = k.target(), p = k.paint(show);
  gl.bindTexture(G.TEXTURE_2D, x); gl.texImage2D(G.TEXTURE_2D, 0, G.RGBA8, 4, 4, 0, G.RGBA, G.UNSIGNED_BYTE, noise(64)); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.NEAREST); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.NEAREST);
  gl.texImage2D(G.TEXTURE_2D, 0, G.RGBA, 6, 3, 0, G.RGBA, G.UNSIGNED_BYTE, noise(72, 5));
  return { t, draw() { k.into(t); p({ t: { t: x } }); } };
});
for (const [flip, pre] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
  const how = `${flip ? "flipped" : "upright"}${pre ? ", premultiplied" : ""}`;
  add("texture", `from memory, ${how}`, (k) => { k.gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, flip); k.gl.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pre); const x = k.texture(G.RGBA8, 6, 5, { data: noise(120), as: G.RGBA }), t = k.target(), p = k.paint(show); return { t, draw() { k.into(t); p({ t: { t: x } }); } }; });
  for (const [name, source] of Object.entries({
    canvas: () => picture(), "OffscreenCanvas": () => picture(true), ImageData: () => new ImageData(new Uint8ClampedArray(noise(120)), 6, 5), ImageBitmap: () => createImageBitmap(picture(), { premultiplyAlpha: "none" }), "ImageBitmap that is premultiplied itself": () => createImageBitmap(picture()), "ImageBitmap, not premultiplied": () => createImageBitmap(new ImageData(new Uint8ClampedArray(noise(120)), 6, 5), { premultiplyAlpha: "none", colorSpaceConversion: "none" }), "ImageBitmap, flipped itself": () => createImageBitmap(picture(), { imageOrientation: "flipY", premultiplyAlpha: "none" }),
  })) for (const format of name === "ImageBitmap" ? ["RGBA8", "SRGB8_ALPHA8", "R8", "RG8"] : ["RGBA8"]) add("texture", `${format} from ${name}, ${how}`, async (k) => {
    const from = await source(), { gl } = k;
    gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, flip); gl.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pre);
    const x = k.texture(G[format], 6, 5), t = k.target(), p = k.paint(show);
    gl.bindTexture(G.TEXTURE_2D, x);
    gl.texSubImage2D(G.TEXTURE_2D, 0, 0, 0, 6, 5, { R8: G.RED, RG8: G.RG }[format] ?? G.RGBA, G.UNSIGNED_BYTE, from);
    return { t, tolerance: 2, draw() { k.into(t); p({ t: { t: x } }); } };
  });
}
function picture(off) {
  const c = off ? new OffscreenCanvas(6, 5) : Object.assign(document.createElement("canvas"), { width: 6, height: 5 }), g = c.getContext("2d");
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(${i * 8},${255 - i * 7},${i * 37 % 256},${[1, .5, .75, 1][i % 4]})`; g.fillRect(i % 6, Math.floor(i / 6), 1, 1); }
  return c;
}
// Row length and skipped rows count for pictures too. So the city cuts layers out of one.
for (const flip of [0, 1]) {
  add("texture", `an ImageBitmap for one layer of R8${flip ? ", flipped" : ""}`, async (k) => {
    const { gl } = k, t = k.target(), p = k.paint("in vec2 at;uniform sampler2DArray t;out vec4 c;void main(){c=texture(t,vec3(at,floor(at.x*3.)));}"), x = k.texture(G.R8, 6, 4, { of: G.TEXTURE_2D_ARRAY, depth: 3, min: G.LINEAR, mag: G.LINEAR });
    gl.pixelStorei(G.UNPACK_ALIGNMENT, 1); gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, flip); gl.pixelStorei(G.UNPACK_ROW_LENGTH, 6); gl.pixelStorei(G.UNPACK_IMAGE_HEIGHT, 4);
    for (const z of [2, 0, 1]) gl.texSubImage3D(G.TEXTURE_2D_ARRAY, 0, 0, 0, z, 6, 4, 1, G.RED, G.UNSIGNED_BYTE, await createImageBitmap(new ImageData(new Uint8ClampedArray(noise(96, z + 3)).map((v, i) => i % 4 === 3 ? 255 : v), 6, 4), { premultiplyAlpha: "none", colorSpaceConversion: "none" }));
    return { t, tolerance: 2, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_2D_ARRAY } }); } };
  });
  add("texture", `layers cut out of one ImageBitmap${flip ? ", flipped" : ""}`, async (k) => {
    const { gl } = k, from = await createImageBitmap(new ImageData(new Uint8ClampedArray(noise(4 * 6 * 12)), 6, 12), { premultiplyAlpha: "none", colorSpaceConversion: "none" }), t = k.target(), p = k.paint("in vec2 at;uniform sampler2DArray t;out vec4 c;void main(){c=texture(t,vec3(at,floor(at.x*3.)));}");
    const x = k.texture(G.RGBA8, 6, 4, { of: G.TEXTURE_2D_ARRAY, depth: 3 });
    gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, 0); gl.pixelStorei(G.UNPACK_ROW_LENGTH, 6); gl.pixelStorei(G.UNPACK_IMAGE_HEIGHT, 4);
    gl.texSubImage3D(G.TEXTURE_2D_ARRAY, 0, 0, 0, 0, 6, 4, 3, G.RGBA, G.UNSIGNED_BYTE, from);
    return { t, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_2D_ARRAY } }); } };
  });
  add("texture", `a part of an ImageBitmap by skipped rows${flip ? ", flipped" : ""}`, async (k) => {
    const { gl } = k, from = await createImageBitmap(new ImageData(new Uint8ClampedArray(noise(4 * 6 * 12)), 6, 12), { premultiplyAlpha: "none", colorSpaceConversion: "none" }), t = k.target(), p = k.paint(show), x = k.texture(G.RGBA8, 6, 12);
    gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, flip); gl.pixelStorei(G.UNPACK_ROW_LENGTH, 6); gl.pixelStorei(G.UNPACK_IMAGE_HEIGHT, 12);
    for (const y of [0, 4, 8]) { gl.pixelStorei(G.UNPACK_SKIP_ROWS, y); gl.texSubImage2D(G.TEXTURE_2D, 0, 0, 8 - y, 6, 4, G.RGBA, G.UNSIGNED_BYTE, from); }
    return { t, draw() { k.into(t); p({ t: { t: x } }); } };
  });
}
add("texture", "HTMLImageElement, flipped, premultiplied", async (k) => { const { gl } = k, from = new Image(); from.src = picture().toDataURL(); await from.decode(); gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, 1); gl.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1); const x = k.texture(G.RGBA8, 6, 5), t = k.target(), p = k.paint(show); gl.bindTexture(G.TEXTURE_2D, x); gl.texSubImage2D(G.TEXTURE_2D, 0, 0, 0, G.RGBA, G.UNSIGNED_BYTE, from); return { t, tolerance: 2, draw() { k.into(t); p({ t: { t: x } }); } }; });
for (const [name, of, format, as, n] of [["an array", "TEXTURE_2D_ARRAY", "RGBA8", "RGBA", 4], ["3D RG8", "TEXTURE_3D", "RG8", "RG", 2]]) add("texture", `mip levels made of ${name}`, (k) => { const { gl } = k, x = k.texture(G[format], 16, 16, { of: G[of], depth: 4, levels: 3, min: G.NEAREST_MIPMAP_NEAREST, mag: G.NEAREST, data: noise(1024 * n), as: G[as] }), t = k.target(64, 48), p = k.paint(`in vec2 at;uniform sampler${of === "TEXTURE_3D" ? "3D" : "2DArray"} t;out vec4 c;void main(){float l=floor(at.x*3.);c=textureLod(t,vec3(fract(at.x*3.),fract(at.y*4.),${of === "TEXTURE_3D" ? "at.y" : "floor(at.y*4.)"}),l);}`); gl.bindTexture(G[of], x); gl.generateMipmap(G[of]); return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x, of: G[of] } }); } }; });
for (const most of [2, 4, 8]) add("texture", `anisotropy ${most}`, (k) => { const { gl } = k; gl.getExtension("EXT_texture_filter_anisotropic"); const x = k.texture(G.RGBA8, 64, 64, { levels: 7, min: G.LINEAR_MIPMAP_LINEAR, mag: G.LINEAR, wrap: G.REPEAT, data: noise(16384), as: G.RGBA, set: { 0x84fe: most } }), t = k.target(48, 32), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){float far=1./(1.05-at.y);c=texture(t,vec2((at.x-.5)*far,far*3.));}"); gl.generateMipmap(G.TEXTURE_2D); return { t, tolerance: 8, rough: .02, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("texture", "a shadow that never falls: depth 24, compare ALWAYS", (k) => { const { gl } = k, d = k.target(4, 4, { depth: G.DEPTH_COMPONENT24, depthTexture: true }), t = k.target(), p = k.paint("in vec2 at;uniform sampler2DShadow t;out vec4 c;void main(){c=vec4(texture(t,vec3(at,2.*at.x-.5)),at,1.);}"); gl.bindTexture(G.TEXTURE_2D, d.deep); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_COMPARE_MODE, G.COMPARE_REF_TO_TEXTURE); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_COMPARE_FUNC, G.ALWAYS); return { t, draw() { k.into(t); p({ t: { t: d.deep } }); } }; });
const soft = (n, f = 1) => Uint8Array.from({ length: n }, (_, i) => (Math.sin(i * f) * .5 + .5) * 255);
for (const wrap of ["REPEAT", "CLAMP_TO_EDGE"]) add("texture", `layers with levels, written in parts, anisotropy, ${wrap}`, (k) => {
  const { gl } = k; gl.getExtension("EXT_texture_filter_anisotropic");
  const x = k.texture(G.RGBA8, 16, 16, { of: G.TEXTURE_2D_ARRAY, depth: 3, levels: 5, min: G.LINEAR_MIPMAP_LINEAR, mag: G.LINEAR, wrap: G[wrap], set: { 0x84fe: 4 } }), t = k.target(48, 32), p = k.paint("in vec2 at;uniform sampler2DArray t;out vec4 c;void main(){c=texture(t,vec3((at*1.6-.2)*(1.+at.x*4.),floor(at.y*3.)));}");
  gl.bindTexture(G.TEXTURE_2D_ARRAY, x); gl.pixelStorei(G.UNPACK_ALIGNMENT, 1);
  for (const z of [0, 1, 2]) gl.texSubImage3D(G.TEXTURE_2D_ARRAY, 0, 0, 0, z, 16, 16, 1, G.RGBA, G.UNSIGNED_BYTE, soft(1024, .03 * (z + 1)));
  gl.generateMipmap(G.TEXTURE_2D_ARRAY);
  return { t, tolerance: 8, rough: .02, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_2D_ARRAY } }); } };
});
add("texture", "3D RG8 with levels, linear, REPEAT", (k) => { const { gl } = k; gl.pixelStorei(G.UNPACK_ALIGNMENT, 1); const x = k.texture(G.RG8, 8, 8, { of: G.TEXTURE_3D, depth: 8, levels: 4, min: G.LINEAR_MIPMAP_LINEAR, mag: G.LINEAR, wrap: G.REPEAT, data: soft(1024, .02), as: G.RG }), t = k.target(48, 32), p = k.paint("in vec2 at;uniform sampler3D t;out vec4 c;void main(){c=texture(t,vec3(at*(1.+at.x*5.),at.y*2.3));}"); gl.bindTexture(G.TEXTURE_3D, x); gl.generateMipmap(G.TEXTURE_3D); return { t, tolerance: 6, rough: .02, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_3D } }); } }; });
for (const [format, as, type, n] of [["RGB5_A1", "RGBA", "UNSIGNED_SHORT_5_5_5_1", 1], ["RG8", "RG", "UNSIGNED_BYTE", 2]]) add("texture", `${format} between its pixels`, (k) => { const { gl } = k; gl.pixelStorei(G.UNPACK_ALIGNMENT, 1); const x = k.texture(G[format], 7, 5, { min: G.LINEAR, data: n === 1 ? new Uint16Array(noise(70).buffer) : noise(70), as: G[as], type: G[type] }), t = k.target(), p = k.paint(show); return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("texture", "cube, linear, over its edges", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4, { of: G.TEXTURE_CUBE_MAP, min: G.LINEAR }), t = k.target(66, 33), p = k.paint("in vec2 at;uniform samplerCube t;out vec4 c;void main(){vec2 a=vec2(at.x*6.2832,(at.y-.5)*3.1416);c=texture(t,vec3(cos(a.x)*cos(a.y),sin(a.y),sin(a.x)*cos(a.y)));}"); for (let i = 0; i < 6; i++) gl.texSubImage2D(G.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, 0, 0, 4, 4, G.RGBA, G.UNSIGNED_BYTE, noise(64, i + 2)); return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_CUBE_MAP } }); } }; });
add("texture", "one pixel of each kind, as Three keeps them for places without a texture", (k) => {
  const { gl } = k, make = (of, faces) => { const x = gl.createTexture(); gl.bindTexture(of, x); gl.texParameteri(of, G.TEXTURE_MIN_FILTER, G.NEAREST); gl.texParameteri(of, G.TEXTURE_MAG_FILTER, G.NEAREST); faces(); return x; }, ink = Uint8Array.of(90, 40, 200, 150);
  const flat = make(G.TEXTURE_2D, () => gl.texImage2D(G.TEXTURE_2D, 0, G.RGBA, 1, 1, 0, G.RGBA, G.UNSIGNED_BYTE, ink)), cube = make(G.TEXTURE_CUBE_MAP, () => { for (let i = 0; i < 6; i++) gl.texImage2D(G.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, G.RGBA, 1, 1, 0, G.RGBA, G.UNSIGNED_BYTE, ink); });
  const layers = make(G.TEXTURE_2D_ARRAY, () => gl.texImage3D(G.TEXTURE_2D_ARRAY, 0, G.RGBA, 1, 1, 1, 0, G.RGBA, G.UNSIGNED_BYTE, ink)), solid = make(G.TEXTURE_3D, () => gl.texImage3D(G.TEXTURE_3D, 0, G.RGBA, 1, 1, 1, 0, G.RGBA, G.UNSIGNED_BYTE, ink));
  const t = k.target(), p = k.paint("in vec2 at;uniform sampler2D a;uniform samplerCube b;uniform sampler2DArray d;uniform sampler3D e;out vec4 c;void main(){c=at.x<.5?at.y<.5?texture(a,at):texture(b,vec3(1.,at)):at.y<.5?texture(d,vec3(at,0.)).gbar:texture(e,vec3(at,.5)).barg;}");
  return { t, draw() { k.into(t); p({ a: { t: flat }, b: { t: cube, of: G.TEXTURE_CUBE_MAP }, d: { t: layers, of: G.TEXTURE_2D_ARRAY }, e: { t: solid, of: G.TEXTURE_3D } }); } };
});
add("texture", "SRGB8_ALPHA8 from canvas, flipped, with levels", (k) => { const { gl } = k, x = k.texture(G.SRGB8_ALPHA8, 6, 5, { levels: 3, min: G.LINEAR_MIPMAP_LINEAR }), t = k.target(), p = k.paint(show); gl.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, 1); gl.bindTexture(G.TEXTURE_2D, x); gl.texSubImage2D(G.TEXTURE_2D, 0, 0, 0, G.RGBA, G.UNSIGNED_BYTE, picture()); gl.generateMipmap(G.TEXTURE_2D); return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("target", "targets, buffers and layouts thrown away, and others in their place", (k) => {
  const { gl } = k, t = k.target(), p = k.program("in vec2 place;void main(){gl_Position=vec4(place,0.,1.);}", "uniform vec4 color;out vec4 c;void main(){c=color;}"), q = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=texture(t,at);if(c.a==0.)discard;}");
  return { t, draw() { k.into(t); for (let i = 0; i < 4; i++) {
    const m = k.target(20 + i, 20, { depth: G.DEPTH_COMPONENT24 }), b = k.buffer(Float32Array.of(-.9, -.9 + i * .4, .2 * i, -.9 + i * .4, 0, -.5 + i * .4)), a = k.vertices(p, { place: { buffer: b, size: 2 } });
    k.into(m); k.set(p, { color: [i / 3, .5, 1 - i / 3, 1] }); gl.bindVertexArray(a); gl.drawArrays(G.TRIANGLES, 0, 3); gl.bindVertexArray(null); gl.deleteVertexArray(a); gl.deleteBuffer(b);
    k.into(t, null); q({ t: { t: m.color } }); gl.deleteFramebuffer(m.frame); gl.deleteTexture(m.color);
  } } };
});
add("texture", "thrown away, and another in its place", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4, { data: noise(64), as: G.RGBA }), t = k.target(), p = k.paint(show); return { t, draw() { k.into(t); gl.enable(G.SCISSOR_TEST); gl.scissor(0, 0, 16, 25); const y = k.texture(G.RGBA8, 5, 5, { data: noise(100, 4), as: G.RGBA }); p({ t: { t: y } }); gl.deleteTexture(y); gl.scissor(16, 0, 17, 25); p({ t: { t: x } }); } }; });
add("texture", "a part is written over", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 9, 8, { data: noise(288), as: G.RGBA }), t = k.target(), p = k.paint(show); gl.texSubImage2D(G.TEXTURE_2D, 0, 2, 3, 4, 2, G.RGBA, G.UNSIGNED_BYTE, noise(32, 3)); return { t, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("texture", "row length and skipped rows", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4), t = k.target(), p = k.paint(show); gl.pixelStorei(G.UNPACK_ROW_LENGTH, 7); gl.pixelStorei(G.UNPACK_SKIP_ROWS, 2); gl.pixelStorei(G.UNPACK_SKIP_PIXELS, 1); gl.texSubImage2D(G.TEXTURE_2D, 0, 0, 0, 4, 4, G.RGBA, G.UNSIGNED_BYTE, noise(196)); return { t, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("texture", "nothing bound is black", (k) => { const t = k.target(), p = k.paint(show); return { t, draw() { k.into(t, [1, 1, 1, 0]); p({ t: { t: null } }); } }; });
add("texture", "mip levels missing is black", (k) => { const x = k.texture(G.RGBA8, 8, 8, { data: noise(256), as: G.RGBA }), y = k.gl.createTexture(), t = k.target(), p = k.paint(show); k.gl.bindTexture(G.TEXTURE_2D, y); k.gl.texImage2D(G.TEXTURE_2D, 0, G.RGBA8, 8, 8, 0, G.RGBA, G.UNSIGNED_BYTE, noise(256)); return { t, draw() { k.into(t, [1, 1, 1, 0]); p({ t: { t: y } }); void x; } }; });
add("texture", "new and never written is empty", (k) => { const x = k.texture(G.RGBA8, 8, 8), t = k.target(), p = k.paint(show); return { t, draw() { k.into(t, [1, 1, 1, 1]); p({ t: { t: x } }); } }; });
for (const wrap of ["REPEAT", "MIRRORED_REPEAT", "CLAMP_TO_EDGE"]) for (const filter of ["NEAREST", "LINEAR"]) add("texture", `${wrap}, ${filter}`, (k) => { const x = k.texture(G.RGBA8, 5, 4, { data: noise(80), as: G.RGBA, wrap: G[wrap], min: G[filter], mag: G[filter] }), t = k.target(), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=texture(t,at*3.1-1.07);}"); return { t, tolerance: 2, draw() { k.into(t); p({ t: { t: x } }); } }; });
const levels = "in vec2 at;uniform sampler2D t;out vec4 c;void main(){float l=floor(at.x*4.);c=textureLod(t,vec2(fract(at.x*4.),at.y),l);}";
for (const [format, w, h] of [["RGBA8", 16, 16], ["SRGB8_ALPHA8", 16, 16], ["RGBA16F", 16, 16], ["R8", 16, 8], ["RG16F", 16, 16], ["RGBA8", 13, 10], ["R11F_G11F_B10F", 16, 16]]) add("texture", `mip levels made of ${format}, ${w} x ${h}`, (k) => {
  const float = /F/.test(format), n = { R8: 1, RG16F: 2, R11F_G11F_B10F: 3 }[format] ?? 4, bytes = noise(w * h * n), x = k.texture(G[format], w, h, { levels: 4, min: G.NEAREST_MIPMAP_NEAREST, mag: G.NEAREST, data: float ? Float32Array.from(bytes, (b) => b / 255) : bytes, as: [, G.RED, G.RG, G.RGB, G.RGBA][n], type: float ? G.FLOAT : G.UNSIGNED_BYTE }), t = k.target(64, 16), p = k.paint(levels);
  k.gl.generateMipmap(G.TEXTURE_2D);
  return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x } }); } };
});
for (const min of ["LINEAR_MIPMAP_LINEAR", "LINEAR_MIPMAP_NEAREST", "NEAREST_MIPMAP_LINEAR", "NEAREST_MIPMAP_NEAREST"]) add("texture", `which level: ${min}`, (k) => {
  const { gl } = k, x = k.texture(G.RGBA8, 32, 32, { levels: 6, min: G[min], mag: G.LINEAR, wrap: G.REPEAT }), t = k.target(48, 32), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){vec2 q=at*pow(2.,at.x*6.-1.);c=at.y<.33?texture(t,q):at.y<.66?texture(t,q,1.):textureGrad(t,at,vec2(at.x*.3,0.),vec2(0.,.02));}");
  for (let l = 0; l < 6; l++) { const s = 32 >> l; gl.texSubImage2D(G.TEXTURE_2D, l, 0, 0, s, s, G.RGBA, G.UNSIGNED_BYTE, Uint8Array.from({ length: s * s * 4 }, (_, i) => [l * 50, 255 - l * 50, l % 2 * 200, 255][i % 4])); }
  return { t, tolerance: 12, draw() { k.into(t); p({ t: { t: x } }); } };
});
for (const [format, as, type, n] of [["R8", "RED", "UNSIGNED_BYTE", 1], ["RG8", "RG", "UNSIGNED_BYTE", 2], ["RGBA8", "RGBA", "UNSIGNED_BYTE", 4], ["SRGB8_ALPHA8", "RGBA", "UNSIGNED_BYTE", 4]]) for (const [s, t2] of [["REPEAT", "REPEAT"], ["REPEAT", "CLAMP_TO_EDGE"], ["CLAMP_TO_EDGE", "CLAMP_TO_EDGE"]]) for (const most of [1, 8]) add("texture", `${format} through all levels, ${s} ${t2}${most > 1 ? ", anisotropy" : ""}`, (k) => { const { gl } = k; if (most > 1) gl.getExtension("EXT_texture_filter_anisotropic"); const x = k.texture(G[format], 24, 20, { levels: 5, min: G.LINEAR_MIPMAP_LINEAR, mag: G.LINEAR, data: Uint8Array.from({ length: 480 * n }, (_, i) => (Math.sin(i / n % 24 / 3 + i % n) * Math.cos(Math.floor(i / n / 24) / 4) * .5 + .5) * 255), as: G[as], type: G[type], set: { [G.TEXTURE_WRAP_S]: G[s], [G.TEXTURE_WRAP_T]: G[t2], ...most > 1 && { 0x84fe: most } } }), t = k.target(48, 32), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=texture(t,(at*1.7-.3)*(1.+at.x*5.));}"); gl.pixelStorei(G.UNPACK_ALIGNMENT, 1); gl.generateMipmap(G.TEXTURE_2D); return { t, tolerance: 5, rough: .01, draw() { k.into(t); p({ t: { t: x } }); } }; });
for (const format of ["RGB10_A2", "R16F", "RGBA16F", "RG16F"]) add("texture", `${format} drawn into, then read between its pixels`, (k) => { const { gl } = k, m = k.target(7, 6, { formats: [G[format]] }), t = k.target(), p = k.paint(inks), q = k.paint(show); gl.bindTexture(G.TEXTURE_2D, m.color); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR); return { t, tolerance: 2, draw() { k.into(m, [0, 0, 0, 0]); p(); k.into(t); q({ t: { t: m.color } }); } }; });
add("texture", "a number of levels that is no whole number, as Three asks for", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 24, 10, { levels: Math.log2(24) + 1, min: G.LINEAR_MIPMAP_LINEAR, mag: G.LINEAR, data: noise(960), as: G.RGBA }), t = k.target(), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=textureLod(t,at,at.x*5.);}"); gl.generateMipmap(G.TEXTURE_2D); return { t, tolerance: 4, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("texture", "max level", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 16, 16, { levels: 5, min: G.NEAREST_MIPMAP_NEAREST, data: noise(1024), as: G.RGBA, set: { [G.TEXTURE_MAX_LEVEL]: 1 } }), t = k.target(64, 16), p = k.paint(levels); gl.generateMipmap(G.TEXTURE_2D); return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x } }); } }; });
add("texture", "texelFetch and textureSize of a level", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 16, 8, { levels: 3, min: G.LINEAR_MIPMAP_LINEAR, data: noise(512), as: G.RGBA }), t = k.target(), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){ivec2 s=textureSize(t,1);c=vec4(texelFetch(t,ivec2(at*vec2(s)),1).rgb,float(s.x*s.y)/64.);}"); gl.generateMipmap(G.TEXTURE_2D); return { t, tolerance: 3, draw() { k.into(t); p({ t: { t: x } }); } }; });
for (const wrap of ["REPEAT", "CLAMP_TO_EDGE"]) add("texture", `3D, linear, ${wrap}`, (k) => { const x = k.texture(G.RGBA8, 4, 5, { of: G.TEXTURE_3D, depth: 6, data: noise(480), as: G.RGBA, min: G.LINEAR, mag: G.LINEAR, wrap: G[wrap] }), t = k.target(), p = k.paint("in vec2 at;uniform sampler3D t;out vec4 c;void main(){c=texture(t,vec3(at*1.3,at.x+at.y*.7-.2));}"); return { t, tolerance: 2, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_3D } }); } }; });
add("texture", "array of pictures", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4, { of: G.TEXTURE_2D_ARRAY, depth: 3, data: noise(192), as: G.RGBA }), t = k.target(), p = k.paint("in vec2 at;uniform sampler2DArray t;out vec4 c;void main(){c=texture(t,vec3(at,at.x*2.4));}"); gl.texSubImage3D(G.TEXTURE_2D_ARRAY, 0, 1, 0, 1, 2, 3, 1, G.RGBA, G.UNSIGNED_BYTE, noise(24, 9)); return { t, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_2D_ARRAY } }); } }; });
add("texture", "texelFetch on an array, textureLod in the vertex shader", (k) => {
  const x = k.texture(G.RGBA8, 4, 4, { of: G.TEXTURE_2D_ARRAY, depth: 3, data: noise(192), as: G.RGBA }), y = k.texture(G.RGBA32F, 6, 1, { data: smooth(24, (i) => (i * 37 % 100) / 100), as: G.RGBA, type: G.FLOAT }), t = k.target();
  const p = k.paint("in vec2 at;in vec4 v;uniform sampler2DArray t;out vec4 c;void main(){c=texelFetch(t,ivec3(ivec2(at*4.),int(at.x*3.)),0)*.7+v*.3;}", "in vec2 place;uniform sampler2D u;out vec2 at;out vec4 v;void main(){at=place*.5+.5;v=textureLod(u,vec2((float(gl_VertexID)+.5)/6.,.5),0.);gl_Position=vec4(place,0.,1.);}");
  return { t, tolerance: 2, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_2D_ARRAY }, u: { t: y } }); } };
});
add("texture", "cube", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4, { of: G.TEXTURE_CUBE_MAP }), t = k.target(66, 33), p = k.paint("in vec2 at;uniform samplerCube t;out vec4 c;void main(){vec2 a=vec2(at.x*6.2832,(at.y-.5)*3.1416);c=texture(t,vec3(cos(a.x)*cos(a.y),sin(a.y),sin(a.x)*cos(a.y)));}"); for (let i = 0; i < 6; i++) gl.texSubImage2D(G.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, 0, 0, 4, 4, G.RGBA, G.UNSIGNED_BYTE, noise(64, i + 2)); return { t, draw() { k.into(t); p({ t: { t: x, of: G.TEXTURE_CUBE_MAP } }); } }; });
for (const [format, name] of [[G.DEPTH_COMPONENT16, "16"], [G.DEPTH_COMPONENT24, "24"], [G.DEPTH_COMPONENT32F, "32F"]]) for (const wrap of ["CLAMP_TO_EDGE", "REPEAT"]) add("texture", `shadow lookup, linear, depth ${name}, ${wrap}`, (k) => {
  const d = k.target(16, 16, { depth: format, depthTexture: true }), t = k.target(48, 32), s = k.shape([-1, -1, -.9, 1, 3, -1, .9, 1, -1, 3, .2, 1]), p = k.paint("in vec2 at;uniform sampler2DShadow t;out vec4 c;void main(){c=vec4(texture(t,vec3(at*1.4-.2,.4)),texture(t,vec3(at,.3)),0.,1.);}"), { gl } = k;
  gl.bindTexture(G.TEXTURE_2D, d.deep);
  for (const [name, value] of [[G.TEXTURE_COMPARE_MODE, G.COMPARE_REF_TO_TEXTURE], [G.TEXTURE_COMPARE_FUNC, G.LEQUAL], [G.TEXTURE_MIN_FILTER, G.LINEAR], [G.TEXTURE_MAG_FILTER, G.LINEAR], [G.TEXTURE_WRAP_S, G[wrap]], [G.TEXTURE_WRAP_T, G[wrap]]]) gl.texParameteri(G.TEXTURE_2D, name, value);
  return { t, tolerance: 6, draw() { gl.enable(G.DEPTH_TEST); k.into(d, [0, 0, 0, 0], 1); s({ color: [1, 1, 1, 1] }); gl.disable(G.DEPTH_TEST); k.into(t); p({ t: { t: d.deep } }); } };
});
add("texture", "the filter changes between two draws", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4, { data: noise(64), as: G.RGBA }), t = k.target(), p = k.paint(show); return { t, tolerance: 2, draw() { k.into(t); gl.enable(G.SCISSOR_TEST); for (const [f, at] of [[G.NEAREST, 0], [G.LINEAR, 16]]) { gl.bindTexture(G.TEXTURE_2D, x); gl.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, f); gl.scissor(at, 0, 16, 25); p({ t: { t: x } }); } } }; });
add("texture", "the content changes between two draws", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 4, 4), t = k.target(), p = k.paint(show); return { t, draw() { k.into(t); gl.enable(G.SCISSOR_TEST); for (const [seed, at] of [[3, 0], [4, 11], [5, 22]]) { gl.bindTexture(G.TEXTURE_2D, x); gl.texSubImage2D(G.TEXTURE_2D, 0, 0, 0, 4, 4, G.RGBA, G.UNSIGNED_BYTE, noise(64, seed)); gl.scissor(at, 0, 11, 25); p({ t: { t: x } }); } } }; });

// ------------------------------------------------------------------ vertices
const strips = "in vec4 v;flat in int row;out vec4 c;void main(){c=v;}";
// Six bars across, one for each instance, colored by the attribute.
function bars(k, declare, value, fields, count = 6) {
  const t = k.target(), p = k.program(`${declare}in vec2 place;out vec4 v;flat out int row;void main(){row=gl_InstanceID;v=${value};gl_Position=vec4(place.x,(place.y+float(gl_InstanceID)*2.+1.)/6.-1.,0.,1.);}`, strips);
  const a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1), size: 2 }, ...fields });
  return { t, p, a, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawArraysInstanced(G.TRIANGLES, 0, 6, count); } };
}
const wide = { BYTE: [1, Int8Array], UNSIGNED_BYTE: [1, Uint8Array], SHORT: [2, Int16Array], UNSIGNED_SHORT: [2, Uint16Array], INT: [4, Int32Array], UNSIGNED_INT: [4, Uint32Array] };
for (const [type, [bytes, Kind]] of Object.entries(wide)) for (const size of [1, 2, 3, 4]) {
  const data = new Kind(noise(6 * 4 * bytes * 2).buffer), top = 2 ** (8 * bytes) / 2, fill = ["", "vec4(#,0.,0.,1.)", "vec4(#,0.,1.)", "vec4(#,1.)", "#"][size], signed = !/UNSIGNED/.test(type);
  if (bytes < 4) add("vertex", `${size} x ${type}, normalised`, (k) => bars(k, `in ${["", "float", "vec2", "vec3", "vec4"][size]} give;`, fill.replace("#", "give"), { give: { data, size, type: G[type], normal: true, divisor: 1 } }));
  if (bytes < 4) add("vertex", `${size} x ${type}, as float`, (k) => bars(k, `in ${["", "float", "vec2", "vec3", "vec4"][size]} give;`, `${fill.replace("#", `(give/${top}.*.5+.5)`)}`, { give: { data, size, type: G[type], divisor: 1 } }));
  add("vertex", `${size} x ${type}, whole`, (k) => bars(k, `in ${signed ? ["", "int", "ivec2", "ivec3", "ivec4"][size] : ["", "uint", "uvec2", "uvec3", "uvec4"][size]} give;`, `${fill.replace("#", `(${["", "float", "vec2", "vec3", "vec4"][size]}(give)/${top.toExponential()}*.5+.25)`)}`, { give: { data, size, type: G[type], whole: true, divisor: 1 } }));
}
for (const size of [1, 2, 3, 4]) add("vertex", `vec4 from ${size} floats`, (k) => bars(k, "in vec4 give;", "vec4(give.rgb,give.a*.5)", { give: { data: smooth(24, (i) => (i * 37 % 100) / 100), size, divisor: 1 } }));
add("vertex", "vec2 from 4 floats", (k) => bars(k, "in vec2 give;", "vec4(give,0.,1.)", { give: { data: smooth(24, (i) => (i * 37 % 100) / 100), size: 4, divisor: 1 } }));
add("vertex", "HALF_FLOAT", (k) => bars(k, "in vec2 give;", "vec4(give,0.,1.)", { give: { data: Uint16Array.from({ length: 12 }, (_, i) => half((i * 37 % 100) / 100)), size: 2, type: G.HALF_FLOAT, divisor: 1 } }));
add("vertex", "INT_2_10_10_10_REV", (k) => bars(k, "in vec4 give;", "give*.5+.5", { give: { data: new Uint32Array(noise(24).buffer), size: 4, type: G.INT_2_10_10_10_REV, normal: true, divisor: 1 } }));
for (const [stride, offset] of [[3, 0], [5, 1], [6, 2], [7, 3], [10, 1]]) add("vertex", `bytes with stride ${stride}, offset ${offset}`, (k) => bars(k, "in vec3 give;", "vec4(give,1.)", { give: { data: noise(100), size: 3, type: G.UNSIGNED_BYTE, normal: true, stride, offset, divisor: 1 } }));
add("vertex", "shorts with stride 6", (k) => bars(k, "in vec3 give;", "vec4(give*.5+.5,1.)", { give: { data: new Int16Array(noise(48).buffer), size: 3, type: G.SHORT, normal: true, stride: 6, divisor: 1 } }));
// The layouts of the city, per corner.
const corners = [["vec3", 4, "BYTE", true], ["vec4", 4, "BYTE", true], ["vec4", 4, "BYTE", false], ["vec3", 3, "BYTE", true], ["vec2", 2, "BYTE", true], ["vec2", 2, "UNSIGNED_BYTE", true], ["vec2", 2, "UNSIGNED_BYTE", false], ["vec4", 4, "UNSIGNED_BYTE", false], ["vec4", 4, "UNSIGNED_BYTE", true], ["float", 1, "UNSIGNED_BYTE", false], ["vec2", 2, "HALF_FLOAT", false], ["vec2", 2, "UNSIGNED_SHORT", true]];
for (const [kind, size, type, normal] of corners) for (const Kind of [Uint16Array, Uint32Array]) add("vertex", `${kind} from ${size} x ${type}${normal ? ", normalised" : ""}, per corner, index of ${Kind.BYTES_PER_ELEMENT} bytes`, (k) => {
  const { gl } = k, t = k.target(), n = +kind.slice(3) || 1, data = type === "HALF_FLOAT" ? Uint16Array.from({ length: 16 }, (_, i) => half((i * 37 % 100) / 100)) : type === "UNSIGNED_SHORT" ? new Uint16Array(noise(32).buffer) : type === "BYTE" ? new Int8Array(noise(size * 7).buffer) : noise(size * 7), scale = normal || type === "HALF_FLOAT" ? 1 : 255;
  const p = k.program(`in vec2 place;in ${kind} give;in float none;out vec4 v;void main(){vec4 g=vec4(${n < 2 ? "give,0.,0." : n < 3 ? "give,0." : n < 4 ? "give" : "give"}${n < 4 ? ",1." : ""});v=vec4((g/${scale}.*.5+.5).xyz,g.w/${scale}.+none);gl_Position=vec4(place,0.,1.);}`, "in vec4 v;out vec4 c;void main(){c=v;}");
  const a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, .1, -1, 1, -1, -1, 1, 0, .9, 1, 1, 0, 0), size: 2 }, give: { data, size, type: G[type], normal } }, Kind.of(0, 1, 4, 0, 4, 3, 1, 2, 5, 1, 5, 4));
  return { t, tolerance: 2, draw() { k.into(t); gl.useProgram(p); gl.bindVertexArray(a); gl.vertexAttrib1fv(gl.getAttribLocation(p, "none"), [0]); gl.drawElements(G.TRIANGLES, 6, G[Kind === Uint16Array ? "UNSIGNED_SHORT" : "UNSIGNED_INT"], 0); gl.drawElements(G.TRIANGLES, 6, G[Kind === Uint16Array ? "UNSIGNED_SHORT" : "UNSIGNED_INT"], 6 * Kind.BYTES_PER_ELEMENT); } };
});
add("vertex", "several fields in one buffer", (k) => { const b = k.buffer(noise(200)); return bars(k, "in vec4 one;in vec2 two;in uvec2 three;", "vec4(one.x,two.y,float(three.x)/255.,one.w)", { one: { buffer: b, size: 4, type: G.UNSIGNED_BYTE, normal: true, stride: 12, divisor: 1 }, two: { buffer: b, size: 2, type: G.UNSIGNED_SHORT, normal: true, stride: 12, offset: 4, divisor: 1 }, three: { buffer: b, size: 2, type: G.UNSIGNED_BYTE, whole: true, stride: 12, offset: 8, divisor: 1 } }); });
add("vertex", "the same buffer from another place", (k) => { const b = k.buffer(smooth(60, (i) => (i * 37 % 100) / 100)); return bars(k, "in vec3 give;", "vec4(give,1.)", { give: { buffer: b, size: 3, stride: 12, offset: 96, divisor: 1 } }); });
add("vertex", "matrix for each instance", (k) => bars(k, "in mat4 give;", "give*vec4(1.,.5,.25,.1)", { give: { data: smooth(96, (i) => (i * 37 % 100) / 200), size: 4, columns: 4, stride: 64, divisor: 1 } }));
add("vertex", "a new value every second instance", (k) => bars(k, "in vec3 give;", "vec4(give,1.)", { give: { data: smooth(18, (i) => (i * 37 % 100) / 100), size: 3, divisor: 2 } }));
add("vertex", "no array, the constant (0,0,0,1)", (k) => bars(k, "in vec4 give;", "give+vec4(.5,.2,.1,-.3)*float(row)/6.", {}));
add("vertex", "a constant that was set", (k) => { const b = bars(k, "in vec4 give;", "give*float(row)/6.", {}), at = k.gl.getAttribLocation(b.p, "give"), { draw } = b; return { ...b, draw() { k.gl.vertexAttrib4fv(at, [.9, .3, .6, .8]); draw(); k.gl.vertexAttrib4fv(at, [0, 0, 0, 1]); } }; });
add("vertex", "twelve buffers", (k) => { const names = "abcdefghijk".split(""); return bars(k, names.map((n) => `in float ${n}_;`).join(""), `vec4(${names.slice(0, 4).map((n) => n + "_").join("+")},${names.slice(4, 8).map((n) => n + "_").join("+")},${names.slice(8).map((n) => n + "_").join("+")},1.)`, Object.fromEntries(names.map((n, j) => [n + "_", { data: smooth(6, (i) => ((i + 1) * (j + 3) * 7 % 25) / 100), size: 1, divisor: 1 }]))); });
for (const [name, Kind, type] of [["bytes", Uint8Array, "UNSIGNED_BYTE"], ["shorts", Uint16Array, "UNSIGNED_SHORT"], ["ints", Uint32Array, "UNSIGNED_INT"]]) add("vertex", `index of ${name}, from the middle`, (k) => {
  const t = k.target(), p = k.program("in vec2 place;out vec2 at;void main(){at=place;gl_Position=vec4(place,0.,1.);}", "in vec2 at;out vec4 c;void main(){c=vec4(at*.5+.5,0.,1.);}"), a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, .9, -1, .9, .8, -1, .8), size: 2 } }, Kind.of(0, 0, 0, 0, 1, 2, 0, 2, 3, 1));
  return { t, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawElements(G.TRIANGLES, 6, G[type], 3 * Kind.BYTES_PER_ELEMENT); } };
});
add("vertex", "drawElementsInstanced", (k) => { const b = bars(k, "in vec3 give;", "vec4(give,1.)", { give: { data: smooth(18, (i) => (i * 37 % 100) / 100), size: 3, divisor: 1 } }); k.gl.bindVertexArray(b.a); k.buffer(Uint16Array.of(0, 1, 2, 3, 4, 5), G.ELEMENT_ARRAY_BUFFER); k.gl.bindVertexArray(null); return { ...b, draw() { k.into(b.t); k.gl.useProgram(b.p); k.gl.bindVertexArray(b.a); k.gl.drawElementsInstanced(G.TRIANGLES, 6, G.UNSIGNED_SHORT, 0, 5); } }; });
add("vertex", "a strip that begins again at 65535", (k) => { const t = k.target(), p = k.program("in vec2 place;void main(){gl_Position=vec4(place,0.,1.);}", "out vec4 c;void main(){c=vec4(1.,.5,0.,1.);}"), a = k.vertices(p, { place: { data: Float32Array.of(-.9, -.9, -.9, .9, -.2, -.9, .2, .9, .9, -.9, .9, .9), size: 2 } }, Uint16Array.of(0, 1, 2, 65535, 3, 4, 5)); return { t, draw() { k.into(t); k.gl.useProgram(p); k.gl.bindVertexArray(a); k.gl.drawElements(G.TRIANGLE_STRIP, 7, G.UNSIGNED_SHORT, 0); } }; });
add("vertex", "the buffer changes between two draws", (k) => {
  const { gl } = k, t = k.target(), p = k.program("in vec2 place;void main(){gl_Position=vec4(place,0.,1.);}", "uniform vec4 color;out vec4 c;void main(){c=color;}"), b = k.buffer(new Float32Array(6), G.ARRAY_BUFFER, G.DYNAMIC_DRAW), a = k.vertices(p, { place: { buffer: b, size: 2 } });
  return { t, draw() { k.into(t); [[-.9, -.9, -.3, -.9, -.6, .5], [-.2, -.9, .3, -.7, 0, .9], [.4, -.5, .9, -.9, .7, .8]].forEach((points, i) => { gl.bindBuffer(G.ARRAY_BUFFER, b); gl.bufferSubData(G.ARRAY_BUFFER, 0, Float32Array.from(points)); k.set(p, { color: [i / 2, 1 - i / 3, .5, 1] }); gl.bindVertexArray(a); gl.drawArrays(G.TRIANGLES, 0, 3); }); } };
});
// Three bytes a corner are joined to four, and what they came from leaves the card after a while.
for (const [what, then] of [["another program", () => {}], ["a part written", (gl, b) => { gl.bindBuffer(G.ARRAY_BUFFER, b); gl.bufferSubData(G.ARRAY_BUFFER, 4, Uint8Array.of(255, 0, 255, 9)); }], ["its mesh gone", (gl, b, array) => gl.deleteVertexArray(array)]])
  add("vertex", "a joined source comes back: " + what, async (k) => {
    const { gl } = k, t = k.target(), b = k.buffer(noise(48)), text = (more) => `in vec2 place;in vec3 give;out vec4 tint;void main(){tint=vec4(give${more},1.);gl_Position=vec4(place+vec2(float(gl_InstanceID%4)*.5-1.,float(gl_InstanceID/4)*.5-1.),0.,1.);}`, colour = "in vec4 tint;out vec4 c;void main(){c=tint;}";
    const square = { data: Float32Array.of(0, 0, .5, 0, 0, .5, 0, .5, .5, 0, .5, .5), size: 2 }, fields = (f) => ({ place: square, give: { buffer: b, divisor: 1, ...f } });
    const odd = k.program(text(""), colour), even = k.program(text(".zyx"), colour);
    const first = k.vertices(odd, fields({ size: 3, type: G.UNSIGNED_BYTE, normal: true })), second = k.vertices(even, fields({ size: 3, type: G.UNSIGNED_BYTE, normal: true, stride: 4 }));
    const some = (p, array, n) => { gl.useProgram(p); gl.bindVertexArray(array); gl.drawArraysInstanced(G.TRIANGLES, 0, 6, n); };
    for (let n = 0; n < 200; n++) { if (n % 70 === 0) await new Promise((done) => setTimeout(done, 200)); k.into(t); some(odd, first, 16); gl.flush(); }
    if (b.version && b.gpu) gl.fault("The source is still there");
    return { t, draw() {
      then(gl, b, first);
      k.into(t);
      some(even, second, 12);
      if (what !== "its mesh gone") { gl.enable(G.SCISSOR_TEST); gl.scissor(0, 0, 14, 25); some(odd, first, 16); gl.disable(G.SCISSOR_TEST); }
    } };
  });
add("vertex", "a part of a buffer, odd place and length", (k) => { const { gl } = k, b = k.buffer(noise(40)); gl.bufferSubData(G.ARRAY_BUFFER, 5, Uint8Array.of(255, 0, 255)); gl.bufferSubData(G.ARRAY_BUFFER, 12, noise(12, 5), 3, 5); return bars(k, "in vec3 give;", "vec4(give,1.)", { give: { buffer: b, size: 3, type: G.UNSIGNED_BYTE, normal: true, stride: 4, divisor: 1 } }); });

const three = (k) => k.gl.getExtension("WEBGL_multi_draw");
for (const type of ["UNSIGNED_SHORT", "UNSIGNED_INT"]) add("vertex", `many pieces in one call, ${type}`, (k) => {
  const { gl } = k, t = k.target(), Kind = type === "UNSIGNED_INT" ? Uint32Array : Uint16Array, points = [], order = [], at = [];
  for (let i = 0; i < 6; i++) { const x = i % 3 * .6 - .9, y = (i > 2) * .9 - .9; points.push(x, y, x + .5, y, x + .5, y + .8, x, y + .8); at.push(order.length); order.push(4 * i, 4 * i + 1, 4 * i + 2, 4 * i, 4 * i + 2, 4 * i + 3); }
  const p = k.program("in vec2 place;out vec2 at;void main(){at=place*.5+.5;gl_Position=vec4(place,0.,1.);}", "in vec2 at;out vec4 c;void main(){c=vec4(at,.5,1.);}"), a = k.vertices(p, { place: { data: Float32Array.from(points), size: 2 } }, Kind.from(order)), multi = three(k);
  // The first number is not used, one piece is empty, two are whole and one is half.
  const counts = Int32Array.of(99, 6, 0, 3, 6), from = Int32Array.of(99, at[1], at[2], at[3], at[5]).map((n) => n * Kind.BYTES_PER_ELEMENT);
  return { t, draw() { k.into(t); gl.useProgram(p); gl.bindVertexArray(a); if (multi) multi.multiDrawElementsWEBGL(G.TRIANGLES, counts, 1, G[type], from, 1, 4); else for (let i = 1; i < 5; i++) gl.drawElements(G.TRIANGLES, counts[i], G[type], from[i]); } };
});
add("vertex", "many pieces in one call, each with its instances", (k) => {
  const b = bars(k, "in vec3 give;", "vec4(give,1.)", { give: { data: smooth(18, (i) => (i * 37 % 100) / 100), size: 3, divisor: 1 } }), multi = three(k), { gl } = k;
  gl.bindVertexArray(b.a); k.buffer(Uint16Array.of(0, 1, 2, 3, 4, 5), G.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null);
  const counts = Int32Array.of(3, 3), from = Int32Array.of(0, 6), many = Int32Array.of(5, 3);
  return { ...b, draw() { k.into(b.t); gl.useProgram(b.p); gl.bindVertexArray(b.a); if (multi) multi.multiDrawElementsInstancedWEBGL(G.TRIANGLES, counts, 0, G.UNSIGNED_SHORT, from, 0, many, 0, 2); else for (let i = 0; i < 2; i++) gl.drawElementsInstanced(G.TRIANGLES, counts[i], G.UNSIGNED_SHORT, from[i], many[i]); } };
});
add("vertex", "nothing to draw", (k) => { const { gl } = k, b = bars(k, "in vec3 give;", "vec4(give,1.)", { give: { data: smooth(18, (i) => i / 18), size: 3, divisor: 1 } }), { draw } = b; return { ...b, draw() { draw(); gl.drawArraysInstanced(G.TRIANGLES, 0, 0, 5); gl.drawArrays(G.POINTS, 0, 0); gl.drawArraysInstanced(G.TRIANGLES, 0, 6, 0); gl.drawArrays(G.TRIANGLES, 0, 0); gl.drawArrays(G.TRIANGLES, 0, 2); } }; });

for (const [Kind, type] of [[Uint16Array, G.UNSIGNED_SHORT], [Uint32Array, G.UNSIGNED_INT]]) add("vertex", `indexed by ${Kind.BYTES_PER_ELEMENT} bytes: from the middle, one instance, none, and empty`, (k) => {
  const { gl } = k, w = Kind.BYTES_PER_ELEMENT, multi = three(k), b = bars(k, "in vec2 give;", "vec4(give,.5,1.)", { give: { data: smooth(12, (i) => (i * 37 % 100) / 100), size: 2, divisor: 1 } });
  gl.bindVertexArray(b.a); k.buffer(Kind.of(9, 9, 9, 0, 1, 2, 3, 4, 5), G.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null);
  return { ...b, draw() { k.into(b.t); gl.useProgram(b.p); gl.bindVertexArray(b.a); gl.drawElementsInstanced(G.TRIANGLES, 3, type, 3 * w, 4); gl.drawElementsInstanced(G.TRIANGLES, 3, type, 6 * w, 1); gl.drawElementsInstanced(G.TRIANGLES, 6, type, 3 * w, 0); gl.drawElementsInstanced(G.TRIANGLES, 0, type, 3 * w, 3); gl.drawElements(G.TRIANGLES, 0, type, 3 * w); gl.drawElementsInstanced(G.TRIANGLES, 0, type, 0, 1); multi?.multiDrawElementsInstancedWEBGL(G.TRIANGLES, Int32Array.of(3, 3), 0, type, Int32Array.of(3 * w, 6 * w), 0, Int32Array.of(1, 1), 0, 2); } };
});
// The context gives places of its own. That is enough for Three, which asks for them.
for (const places of [false, true]) add("vertex", places ? "places given by bindAttribLocation" : "what a program says of itself", (k) => {
  const { gl } = k, t = k.target(), p = gl.createProgram();
  for (const [type, text] of [[G.VERTEX_SHADER, "in vec2 place;in vec3 give;uniform vec4 list[3];uniform float one;out vec3 v;void main(){v=give*list[2].x+one;gl_Position=vec4(place,0.,1.);}"], [G.FRAGMENT_SHADER, "in vec3 v;uniform sampler2D t;out vec4 c;void main(){c=vec4(v,1.)+texture(t,v.xy);}"]]) { const s = gl.createShader(type); gl.shaderSource(s, head + text); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
  gl.bindAttribLocation(p, 5, "place"); gl.bindAttribLocation(p, 0, "give"); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, G.LINK_STATUS)) throw Error("does not link " + gl.getProgramInfoLog(p));
  const said = [];
  for (let i = 0; i < gl.getProgramParameter(p, G.ACTIVE_UNIFORMS); i++) { const { name, type, size } = gl.getActiveUniform(p, i); said.push([name, type, size].join()); }
  for (let i = 0; i < gl.getProgramParameter(p, G.ACTIVE_ATTRIBUTES); i++) { const { name, type, size } = gl.getActiveAttrib(p, i); said.push([name, type, size, places && gl.getAttribLocation(p, name)].join()); }
  const a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 }, give: { data: Float32Array.of(0, .2, .9, 1, .4, .1, .3, 1, .5), size: 3 } });
  // What it says is painted too, as a number made of the letters.
  const sum = said.sort().join().split("").reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) / 1994;
  return { t, said, draw() { k.into(t); gl.useProgram(p); gl.uniform4fv(gl.getUniformLocation(p, "list[0]"), Float32Array.of(9, 9, 9, 9, 9, 9, 9, 9, .5, 9, 9, 9)); gl.uniform1f(gl.getUniformLocation(p, "one"), sum); gl.bindVertexArray(a); gl.drawArrays(G.TRIANGLES, 0, 3); } };
});

// ------------------------------------------------------------------ uniforms
add("uniform", "every kind", (k) => {
  const { gl } = k, t = k.target(), p = k.paint("in vec2 at;uniform float a;uniform vec2 b;uniform vec3 d;uniform vec4 e;uniform int f;uniform ivec3 g;uniform uint h;uniform bool i;uniform mat2 j;uniform mat3 l;uniform mat4 m;out vec4 c;void main(){int n=int(at.x*8.);c=n==0?vec4(a,b,1.):n==1?vec4(d,1.):n==2?e:n==3?vec4(float(f)/10.,float(g.y)/10.,float(g.z)/10.,1.):n==4?vec4(float(h>>28)/16.,i?1.:0.,0.,1.):n==5?vec4(j*vec2(1.,.5),0.,1.):n==6?vec4(l*vec3(1.,.5,.25),1.):m*vec4(1.,.5,.25,.1);}");
  const m = (n) => Array.from({ length: n * n }, (_, i) => (i * 37 % 50) / 100);
  return { t, draw() { k.into(t); p({ a: .3, b: [.6, .9], d: [.1, .8, .4], e: [.7, .2, .5, .6], f: { i: 7 }, h: { u: 0xa0000000 }, i: { i: 1 }, j: { m: m(2) }, l: { m: m(3) }, m: { m: m(4) } }); gl.uniform3i(gl.getUniformLocation(gl.getParameter(G.CURRENT_PROGRAM), "g"), 1, 4, 8); gl.drawArrays(G.TRIANGLES, 0, 3); } };
});
add("uniform", "arrays, set whole, in part and one by one", (k) => {
  const { gl } = k, t = k.target(), p = k.program(cover, "in vec2 at;uniform float a[5];uniform vec2 b[5];uniform vec3 d[5];uniform mat3 m[2];uniform int n[5];out vec4 c;void main(){int i=int(at.x*5.);float y=at.y*4.;c=y<1.?vec4(a[i],b[i],1.):y<2.?vec4(d[i],1.):y<3.?vec4(m[i%2]*vec3(.5,.3,.2),1.):vec4(float(n[i])/9.,0.,1.,1.);}");
  const a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 } }), at = (name) => gl.getUniformLocation(p, name), v = (n) => smooth(n, (i) => (i * 37 % 100) / 100);
  return { t, draw() { k.into(t); gl.useProgram(p); gl.uniform1fv(at("a"), v(5)); gl.uniform2fv(at("b[0]"), v(10)); gl.uniform3fv(at("d"), v(6)); gl.uniform3f(at("d[3]"), .9, .1, .5); gl.uniform3fv(at("d[4]"), [.2, .7, .7]); gl.uniformMatrix3fv(at("m"), false, v(18)); gl.uniform1iv(at("n"), [1, 3, 5, 7, 9]); gl.uniform1i(at("n[2]"), 0); gl.bindVertexArray(a); gl.drawArrays(G.TRIANGLES, 0, 3); } };
});
add("uniform", "as Three gives them", (k) => { const { gl } = k, t = k.target(), p = k.program(cover, "in vec2 at;uniform vec4 a[4];uniform mat4 m;uniform float f[3];uniform vec4 b;out vec4 c;void main(){int i=int(at.x*4.);c=at.y<.5?m*a[i]:vec4(f[min(i,2)],b.xyz)*b.w;}"), a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 } }), at = (n) => gl.getUniformLocation(p, n), v = (n) => smooth(n, (i) => (i * 37 % 100) / 100); return { t, draw() { k.into(t); gl.useProgram(p); gl.uniform4fv(at("a"), v(16)); gl.uniformMatrix4fv(at("m"), false, v(16)); gl.uniform1fv(at("f"), [.2, .5, .8]); gl.uniform4f(at("b"), .3, .6, .9, .7); gl.bindVertexArray(a); gl.drawArrays(G.TRIANGLES, 0, 3); } }; });
add("uniform", "structs in an array", (k) => { const { gl } = k, t = k.target(), p = k.program(cover, "in vec2 at;struct Lamp{vec3 color;float power;vec2 place;};uniform Lamp lamps[3];out vec4 c;void main(){Lamp l=lamps[int(at.x*3.)];c=vec4(l.color*l.power+vec3(l.place,0.)*at.y,1.);}"), a = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 } }); return { t, draw() { k.into(t); gl.useProgram(p); for (let i = 0; i < 3; i++) { gl.uniform3f(gl.getUniformLocation(p, `lamps[${i}].color`), i / 2, .5, 1 - i / 2); gl.uniform1f(gl.getUniformLocation(p, `lamps[${i}].power`), .4 + i * .2); gl.uniform2f(gl.getUniformLocation(p, `lamps[${i}].place`), .1 * i, .3); } gl.bindVertexArray(a); gl.drawArrays(G.TRIANGLES, 0, 3); } }; });
add("uniform", "never set is 0", (k) => { const t = k.target(), p = k.paint("in vec2 at;uniform vec3 a;uniform mat4 m;uniform int i;out vec4 c;void main(){c=vec4(a+m[1].xyz+vec3(float(i)),at.x);}"); return { t, draw() { k.into(t, [1, 1, 1, 1]); p(); } }; });
add("uniform", "changes between draws, and each program keeps its own", (k) => { const t = k.target(), s = [k.shape(k.box(-1, -1, -.4, 1)), k.shape(k.box(-.4, -1, .3, 1), "uniform vec4 color;out vec4 c;void main(){c=color.bgra;}")], { gl } = k; return { t, draw() { k.into(t); for (let i = 0; i < 4; i++) s[i % 2]({ color: [i / 4, .5, 1 - i / 4, 1], move: [i * .25, i * .2, 0, 0] }); gl.drawArrays(G.TRIANGLES, 0, 6); } }; });
add("uniform", "a sampler for each of three textures, units not in order", (k) => { const { gl } = k, t = k.target(), xs = [2, 3, 4].map((seed) => k.texture(G.RGBA8, 3, 3, { data: noise(36, seed), as: G.RGBA })), p = k.program(cover, "in vec2 at;uniform sampler2D a,b,d;out vec4 c;void main(){c=at.x<.33?texture(a,at):at.x<.66?texture(b,at):texture(d,at);}"), v = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 } }); return { t, draw() { k.into(t); gl.useProgram(p); [5, 0, 11].forEach((unit, i) => { gl.activeTexture(G.TEXTURE0 + unit); gl.bindTexture(G.TEXTURE_2D, xs[i]); gl.uniform1i(gl.getUniformLocation(p, "abd"[i]), unit); }); gl.activeTexture(G.TEXTURE0); gl.bindVertexArray(v); gl.drawArrays(G.TRIANGLES, 0, 3); } }; });
add("uniform", "an array of samplers", (k) => { const { gl } = k, t = k.target(), xs = [2, 3, 4].map((seed) => k.texture(G.RGBA8, 3, 3, { data: noise(36, seed), as: G.RGBA })), p = k.program(cover, "in vec2 at;uniform sampler2D t[3];out vec4 c;void main(){c=at.x<.33?texture(t[0],at):at.x<.66?texture(t[1],at):texture(t[2],at);}"), v = k.vertices(p, { place: { data: Float32Array.of(-1, -1, 3, -1, -1, 3), size: 2 } }); return { t, draw() { k.into(t); gl.useProgram(p); xs.forEach((x, i) => { gl.activeTexture(G.TEXTURE3 + i); gl.bindTexture(G.TEXTURE_2D, x); }); gl.uniform1iv(gl.getUniformLocation(p, "t[0]"), [3, 4, 5]); gl.activeTexture(G.TEXTURE0); gl.bindVertexArray(v); gl.drawArrays(G.TRIANGLES, 0, 3); } }; });

// ------------------------------------------------------------------ targets
const tilted = [-.93, -.71, 0, 1, .88, -.35, 0, 1, -.21, .94, 0, 1];
for (const format of ["RGBA8", "RGBA16F", "SRGB8_ALPHA8", "R11F_G11F_B10F"]) add("target", `4 samples of ${format} into one`, (k) => { const { gl } = k, m = k.target(33, 25, { formats: [G[format]], samples: 4, depth: G.DEPTH_COMPONENT24 }), one = k.target(33, 25, { formats: [G[format]] }), t = k.target(), s = k.shape(tilted), p = k.paint(show); return { t, tolerance: 10, rough: .02, draw() { gl.enable(G.DEPTH_TEST); k.into(m, [0, .1, .2, 1], 1); s({ color: [1, .6, .2, 1] }); gl.disable(G.DEPTH_TEST); gl.bindFramebuffer(G.READ_FRAMEBUFFER, m.frame); gl.bindFramebuffer(G.DRAW_FRAMEBUFFER, one.frame); gl.blitFramebuffer(0, 0, 33, 25, 0, 0, 33, 25, G.COLOR_BUFFER_BIT, G.NEAREST); k.into(t); p({ t: { t: one.color } }); } }; });
for (const twice of [false, true]) add("target", `4 samples, a pass in two halves${twice ? ", and again" : ""}`, (k) => {
  const { gl } = k, m = k.target(33, 25, { samples: 4, depth: G.DEPTH_COMPONENT24 }), t = k.target();
  const one = k.shape([-.9, -.8, .2, 1, .8, -.6, .2, 1, -.2, .9, .2, 1]), two = k.shape([-.7, .7, .6, 1, .9, .8, -.4, 1, .1, -.95, .1, 1]);
  return { t, draw() {
    for (let n = 0; n < (twice ? 2 : 1); n++) {
      k.into(m, [0, 0, .3, 1], 1);
      gl.enable(G.DEPTH_TEST);
      one({ color: [1, .5, 0, 1] });
      gl.flush(); // what is drawn so far has to stay, colours and depth
      two({ color: [0, .8, .6, 1] });
      gl.disable(G.DEPTH_TEST);
      gl.bindFramebuffer(G.READ_FRAMEBUFFER, m.frame);
      gl.bindFramebuffer(G.DRAW_FRAMEBUFFER, t.frame);
      gl.blitFramebuffer(0, 0, 33, 25, 0, 0, 33, 25, G.COLOR_BUFFER_BIT, G.NEAREST);
      gl.bindFramebuffer(G.FRAMEBUFFER, t.frame);
    }
  } };
});
add("target", "4 samples, deleted before their pass is sent", (k) => {
  const { gl } = k, t = k.target(), one = k.shape([-.9, -.8, .2, 1, .8, -.6, .2, 1, -.2, .9, .2, 1]);
  return { t, draw() {
    const frame = gl.createFramebuffer(), parts = [[G.COLOR_ATTACHMENT0, G.RGBA8], [G.DEPTH_ATTACHMENT, G.DEPTH_COMPONENT24]].map(([place, format]) => {
      const b = gl.createRenderbuffer();
      gl.bindFramebuffer(G.FRAMEBUFFER, frame);
      gl.bindRenderbuffer(G.RENDERBUFFER, b);
      gl.renderbufferStorageMultisample(G.RENDERBUFFER, 4, format, 33, 25);
      gl.framebufferRenderbuffer(G.FRAMEBUFFER, place, G.RENDERBUFFER, b);
      return b;
    });
    gl.clear(G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT);
    one({ color: [1, .5, 0, 1] });
    gl.bindFramebuffer(G.FRAMEBUFFER, null);
    gl.deleteFramebuffer(frame);
    parts.forEach((b) => gl.deleteRenderbuffer(b));
    k.into(t);
    one({ color: [0, .8, .6, 1] });
  } };
});
add("target", "4 samples of depth into one", (k) => { const { gl } = k, m = k.target(33, 25, { samples: 4, depth: G.DEPTH_COMPONENT24 }), one = k.target(33, 25, { depth: G.DEPTH_COMPONENT24, depthTexture: true }), t = k.target(), s = k.shape([-.93, -.71, -.5, 1, .88, -.35, .5, 1, -.21, .94, 0, 1]), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=vec4(texture(t,at).r);}"); return { t, tolerance: 6, rough: .12, draw() { gl.enable(G.DEPTH_TEST); k.into(m, [0, 0, 0, 1], 1); s({ color: [1, 1, 1, 1] }); gl.disable(G.DEPTH_TEST); gl.bindFramebuffer(G.READ_FRAMEBUFFER, m.frame); gl.bindFramebuffer(G.DRAW_FRAMEBUFFER, one.frame); gl.blitFramebuffer(0, 0, 33, 25, 0, 0, 33, 25, G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT, G.NEAREST); k.into(t); p({ t: { t: one.deep } }); } }; });
add("target", "alpha to coverage, 4 samples", (k) => { const { gl } = k, m = k.target(33, 25, { samples: 4 }), t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(1.,.5,0.,floor(at.x*5.)/4.);}"); return { t, tolerance: 70, rough: .1, draw() { k.into(m, [0, 0, 0, 1]); gl.enable(G.SAMPLE_ALPHA_TO_COVERAGE); p(); gl.disable(G.SAMPLE_ALPHA_TO_COVERAGE); gl.bindFramebuffer(G.READ_FRAMEBUFFER, m.frame); gl.bindFramebuffer(G.DRAW_FRAMEBUFFER, t.frame); gl.blitFramebuffer(0, 0, 33, 25, 0, 0, 33, 25, G.COLOR_BUFFER_BIT, G.NEAREST); } }; });
add("target", "alpha to coverage with one sample does nothing", (k) => { const t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(1.,.5,0.,at.x);}"); return { t, draw() { k.into(t, [0, 0, 0, 1]); k.gl.enable(G.SAMPLE_ALPHA_TO_COVERAGE); p(); } }; });
const blit = (name, boxes, filter = "NEAREST", more = {}) => add("target", "blit " + name, (k) => { const { gl } = k, a = k.target(20, 16), t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){vec2 q=floor(gl_FragCoord.xy/2.);c=vec4(at,mod(q.x+q.y,2.),1.);}"); return { t, tolerance: 2, ...more, draw() { k.into(a); p(); k.into(t, [.3, .3, .3, 1]); gl.bindFramebuffer(G.READ_FRAMEBUFFER, a.frame); gl.blitFramebuffer(...boxes, G.COLOR_BUFFER_BIT, G[filter]); } }; });
blit("of the same size, a part", [2, 3, 14, 12, 5, 7, 17, 16]);
blit("scaled, nearest", [0, 0, 20, 15, 1, 2, 33, 24]);
blit("scaled, linear", [0, 0, 20, 16, 1, 2, 31, 24], "LINEAR", { tolerance: 6 });
blit("mirrored in y", [0, 0, 20, 16, 3, 20, 23, 4]);
add("target", "clear inside a scissor, and after a draw", (k) => { const { gl } = k, t = k.target(), s = k.shape(tilted); return { t, draw() { k.into(t, [0, 0, .5, 1]); s({ color: [1, 1, 0, 1] }); gl.enable(G.SCISSOR_TEST); gl.scissor(8, 6, 12, 10); gl.clearColor(.8, 0, .2, .4); gl.clear(G.COLOR_BUFFER_BIT); } }; });
add("target", "all cleared inside a scissor, first thing in a pass", (k) => { const { gl } = k, t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), s = k.shape(k.box(-1, -1, 1, 1, 0)); return { t, draw() { gl.enable(G.DEPTH_TEST); k.into(t, [.4, 0, 0, 1], .2); gl.bindFramebuffer(G.FRAMEBUFFER, null); gl.bindFramebuffer(G.FRAMEBUFFER, t.frame); gl.enable(G.SCISSOR_TEST); gl.scissor(8, 6, 12, 10); gl.clearColor(0, .7, 0, 1); gl.clearDepth(1); gl.clear(G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT); gl.disable(G.SCISSOR_TEST); gl.colorMask(false, false, true, false); s({ color: [0, 1, 1, 1] }); } }; });
add("target", "depth cleared inside a scissor", (k) => { const { gl } = k, t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), s = k.shape(k.box(-1, -1, 1, 1, 0)); return { t, draw() { gl.enable(G.DEPTH_TEST); k.into(t, [0, 0, 0, 1], .2); gl.enable(G.SCISSOR_TEST); gl.scissor(8, 6, 12, 10); gl.clearDepth(1); gl.clear(G.DEPTH_BUFFER_BIT); gl.disable(G.SCISSOR_TEST); s({ color: [0, 1, 1, 1] }); } }; });
add("target", "what was there stays, over two passes", (k) => { const t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), other = k.target(), a = k.shape(k.box(-.8, -.8, .2, .2, 0)), b = k.shape(k.box(-.3, -.3, .8, .8, .5)); return { t, draw() { k.gl.enable(G.DEPTH_TEST); k.into(t, [0, 0, 0, 1], 1); a({ color: [1, 0, 0, 1] }); k.into(other); b({ color: [1, 1, 1, 1] }); k.into(t, null); b({ color: [0, 1, 0, 1] }); } }; });
add("target", "four outputs of different kinds", (k) => { const { gl } = k, m = k.target(33, 25, { formats: [G.RGBA8, G.RGBA8, G.RGBA8, G.RG16F] }), t = k.target(66, 50), p = k.paint("in vec2 at;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 d;layout(location=3) out vec4 e;void main(){a=vec4(at,0.,1.);b=vec4(0.,at,1.);d=vec4(at.y,0.,at.x,1.);e=vec4(at*2.,0.,0.);}"), q = k.paint("in vec2 at;uniform sampler2D a,b,d,e;out vec4 c;void main(){vec2 q=fract(at*2.);c=at.y<.5?(at.x<.5?texture(a,q):texture(b,q)):(at.x<.5?texture(d,q):texture(e,q)*.5);}"); return { t, tolerance: 2, draw() { k.into(m); p(); k.into(t); q(Object.fromEntries("abde".split("").map((n, i) => [n, { t: m.colors[i] }]))); void gl; } }; });
add("target", "two outputs, the shader writes one", (k) => { const { gl } = k, m = k.target(33, 25, { formats: [G.RGBA8, G.RGBA8] }), t = k.target(), p = k.paint("in vec2 at;out vec4 a;void main(){a=vec4(at,0.,1.);}"), q = k.paint(show); return { t, draw() { gl.bindFramebuffer(G.FRAMEBUFFER, m.frame); gl.drawBuffers([G.COLOR_ATTACHMENT0, G.NONE]); k.into(m); p(); k.into(t); q({ t: { t: m.color } }); } }; });
add("target", "depth alone, no color", (k) => { const { gl } = k, d = gl.createFramebuffer(), deep = k.texture(G.DEPTH_COMPONENT24, 33, 25), t = k.target(), s = k.shape([-1, -1, -1, 1, 3, -1, 1, 1, -1, 3, .5, 1], "void main(){}"), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=vec4(texture(t,at).r);}"); return { t, tolerance: 2, draw() { gl.bindFramebuffer(G.FRAMEBUFFER, d); gl.framebufferTexture2D(G.FRAMEBUFFER, G.DEPTH_ATTACHMENT, G.TEXTURE_2D, deep, 0); gl.drawBuffers([G.NONE]); gl.enable(G.DEPTH_TEST); gl.viewport(0, 0, 33, 25); gl.clear(G.DEPTH_BUFFER_BIT); s(); gl.disable(G.DEPTH_TEST); k.into(t); p({ t: { t: deep } }); } }; });
add("target", "into a mip level", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 16, 16, { levels: 2, min: G.NEAREST_MIPMAP_NEAREST }), f = gl.createFramebuffer(), t = k.target(64, 16), p = k.paint("in vec2 at;uniform float n;out vec4 c;void main(){c=vec4(at,n,1.);}"), q = k.paint(levels); return { t, draw() { gl.bindFramebuffer(G.FRAMEBUFFER, f); for (const l of [0, 1]) { gl.framebufferTexture2D(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, G.TEXTURE_2D, x, l); gl.viewport(0, 0, 16 >> l, 16 >> l); p({ n: l }); } k.into(t); q({ t: { t: x } }); } }; });
for (const [name, of] of [["an array", "TEXTURE_2D_ARRAY"], ["a 3D texture", "TEXTURE_3D"]]) add("target", `into the layers of ${name}`, (k) => { const { gl } = k, x = k.texture(G.RGBA8, 9, 7, { of: G[of], depth: 3 }), f = gl.createFramebuffer(), t = k.target(), p = k.paint("in vec2 at;uniform float n;out vec4 c;void main(){c=vec4(at,n,1.);}"), q = k.paint(`in vec2 at;uniform sampler${of === "TEXTURE_3D" ? "3D" : "2DArray"} t;out vec4 c;void main(){float l=floor(at.x*3.);c=texture(t,vec3(fract(at.x*3.),at.y,${of === "TEXTURE_3D" ? "(l+.5)/3." : "l"}));}`); return { t, draw() { gl.bindFramebuffer(G.FRAMEBUFFER, f); for (const l of [0, 1, 2]) { gl.framebufferTextureLayer(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, x, 0, l); gl.viewport(0, 0, 9, 7); p({ n: l / 2 }); } k.into(t); q({ t: { t: x, of: G[of] } }); } }; });
add("target", "into the faces of a cube", (k) => { const { gl } = k, x = k.texture(G.RGBA8, 8, 8, { of: G.TEXTURE_CUBE_MAP }), f = gl.createFramebuffer(), t = k.target(66, 33), p = k.paint("in vec2 at;uniform float n;out vec4 c;void main(){c=vec4(at,n,1.);}"), q = k.paint("in vec2 at;uniform samplerCube t;out vec4 c;void main(){vec2 a=vec2(at.x*6.2832,(at.y-.5)*3.1416);c=texture(t,vec3(cos(a.x)*cos(a.y),sin(a.y),sin(a.x)*cos(a.y)));}"); return { t, tolerance: 2, draw() { gl.bindFramebuffer(G.FRAMEBUFFER, f); for (let i = 0; i < 6; i++) { gl.framebufferTexture2D(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, G.TEXTURE_CUBE_MAP_POSITIVE_X + i, x, 0); gl.viewport(0, 0, 8, 8); p({ n: i / 5 }); } k.into(t); q({ t: { t: x, of: G.TEXTURE_CUBE_MAP } }); } }; });
add("target", "blit into a face of a cube, with depth", (k) => { const { gl } = k, a = k.target(8, 8, { depth: G.DEPTH_COMPONENT24 }), x = k.texture(G.RGBA8, 8, 8, { of: G.TEXTURE_CUBE_MAP }), f = gl.createFramebuffer(), deep = gl.createRenderbuffer(), t = k.target(66, 33), p = k.paint("in vec2 at;uniform float n;out vec4 c;void main(){c=vec4(at,n,1.);}"), q = k.paint("in vec2 at;uniform samplerCube t;out vec4 c;void main(){vec2 a=vec2(at.x*6.2832,(at.y-.5)*3.1416);c=texture(t,vec3(cos(a.x)*cos(a.y),sin(a.y),sin(a.x)*cos(a.y)));}"); gl.bindRenderbuffer(G.RENDERBUFFER, deep); gl.renderbufferStorage(G.RENDERBUFFER, G.DEPTH_COMPONENT24, 8, 8); return { t, tolerance: 2, draw() { for (let i = 0; i < 6; i++) { k.into(a, [0, 0, 0, 1], 1); p({ n: i / 5 }); gl.bindFramebuffer(G.FRAMEBUFFER, f); gl.framebufferTexture2D(G.FRAMEBUFFER, G.COLOR_ATTACHMENT0, G.TEXTURE_CUBE_MAP_POSITIVE_X + i, x, 0); gl.framebufferRenderbuffer(G.FRAMEBUFFER, G.DEPTH_ATTACHMENT, G.RENDERBUFFER, deep); gl.bindFramebuffer(G.READ_FRAMEBUFFER, a.frame); gl.bindFramebuffer(G.DRAW_FRAMEBUFFER, f); gl.blitFramebuffer(0, 0, 8, 8, 0, 0, 8, 8, G.COLOR_BUFFER_BIT, G.NEAREST); } k.into(t); q({ t: { t: x, of: G.TEXTURE_CUBE_MAP } }); } }; });
add("target", "thrown away, then used again", (k) => { const { gl } = k, m = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), t = k.target(), s = k.shape(tilted), p = k.paint(show); return { t, draw() { gl.enable(G.DEPTH_TEST); for (const color of [[1, 0, 0, 1], [0, 1, .5, 1]]) { k.into(m, [0, 0, .3, 1], 1); s({ color }); gl.invalidateFramebuffer(G.FRAMEBUFFER, [G.DEPTH_ATTACHMENT]); } gl.disable(G.DEPTH_TEST); k.into(t); p({ t: { t: m.color } }); } }; });
add("target", "copyTexSubImage2D", (k) => { const { gl } = k, a = k.target(20, 16), x = k.texture(G.RGBA8, 20, 16), t = k.target(), p = k.paint("in vec2 at;out vec4 c;void main(){c=vec4(at,0.,1.);}"), q = k.paint(show); return { t, draw() { k.into(a); p(); gl.bindTexture(G.TEXTURE_2D, x); gl.copyTexSubImage2D(G.TEXTURE_2D, 0, 3, 2, 1, 4, 12, 9); k.into(t); q({ t: { t: x } }); } }; });
add("target", "drawn into, read by the next pass, drawn into again", (k) => { const a = k.target(), b = k.target(), t = k.target(), s = k.shape(tilted), p = k.paint("in vec2 at;uniform sampler2D t;out vec4 c;void main(){c=texture(t,at*.9+.05)*.8+.1;}"); return { t, tolerance: 2, draw() { k.into(a, [0, 0, 1, 1]); s({ color: [1, .5, 0, 1] }); for (let i = 0; i < 2; i++) { k.into(b); p({ t: { t: a.color } }); k.into(a); p({ t: { t: b.color } }); } k.into(t); p({ t: { t: a.color } }); } }; });
add("canvas", "straight into the canvas", (k) => { const s = k.shape(tilted); return { draw() { k.into(null, [.1, .2, .5, 1]); s({ color: [1, .5, 0, 1] }); } }; });
add("canvas", "seen by drawImage in the same task", (k) => { const s = k.shape(tilted); return { copy: true, draw() { k.into(null, [.1, .2, .5, 1]); s({ color: [1, .5, 0, 1] }); k.gl.flush(); } }; });

// ------------------------------------------------------------------ reading back
add("read", "readPixels into a buffer, with a fence", (k) => { const { gl } = k, a = k.target(), s = k.shape(tilted), b = gl.createBuffer(); return { draw() { k.into(a, [0, 0, 1, 1]); s({ color: [1, .5, 0, 1] }); gl.bindBuffer(G.PIXEL_PACK_BUFFER, b); gl.bufferData(G.PIXEL_PACK_BUFFER, 33 * 25 * 4, G.STREAM_READ); gl.readPixels(0, 0, 33, 25, G.RGBA, G.UNSIGNED_BYTE, 0); gl.bindBuffer(G.PIXEL_PACK_BUFFER, null); },
  async read() { const fence = gl.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); for (let i = 0; i < 200; i++) { const now = gl.clientWaitSync(fence, 0, 0); if (now === G.ALREADY_SIGNALED || now === G.CONDITION_SATISFIED) break; if (i === 199) throw Error("the fence never opens"); await new Promise((done) => setTimeout(done, 5)); } const pixels = new Uint8Array(33 * 25 * 4); gl.bindBuffer(G.PIXEL_PACK_BUFFER, b); gl.getBufferSubData(G.PIXEL_PACK_BUFFER, 0, pixels); gl.bindBuffer(G.PIXEL_PACK_BUFFER, null); return { width: 33, height: 25, pixels }; } }; });

// ------------------------------------------------------------------ arithmetic
const sums = (name, value, tolerance = 1) => add("number", name, (k) => { const t = k.target(64, 16), p = k.paint(`in vec2 at;uniform float zero;out vec4 c;void main(){float x=at.x*8.-4.,y=at.y*8.-4.;c=vec4(${value});}`); return { t, tolerance, draw() { k.into(t); p({ zero: 0 }); } }; });
sums("hash of a sine", "fract(sin(floor(x*4.)*12.9898+floor(y)*78.233)*43758.5453),0.,0.,1.", 40);
sums("whole numbers that run over", "vec3(uvec3(uint(int(x*99.))*747796405u+2891336453u)>>uvec3(24,16,8)&255u)/255.,1.");
sums("mod and fract below 0", "mod(x,1.7)/1.7,fract(y),mod(-x,3.)/3.,1.");
sums("smoothstep, step, sign, floor", "smoothstep(-1.,2.,x),step(.3,y),sign(x)*.5+.5,floor(y)/8.+.5");
sums("smoothstep with turned edges", "smoothstep(2.,-1.,x),0.,0.,1.", 3);
sums("atan, asin, pow, exp2, log2", "atan(y,x)/6.3+.5,asin(clamp(x/4.,-1.,1.))/3.2+.5,pow(abs(x)/4.,2.2),exp2(-abs(y))");
sums("dividing by 0", "clamp(1./(zero*x),0.,1.),clamp(abs(x)/zero,0.,.5),0.,1.");
sums("bits", "float(int(x*4.)&3)/3.,float(int(y)^5)/16.+.5,float(int(x)<<2)/32.+.5,1.");
sums("packing", "unpackHalf2x16(packHalf2x16(vec2(x,y)/4.))*.5+.5,unpackUnorm2x16(packUnorm2x16(at))");
sums("matrices", "(inverse(mat2(2.,1.,.5,3.))*vec2(x,y))*.2+.5,(transpose(mat3(1.,2.,3.,4.,5.,6.,7.,8.,9.))*vec3(x,y,1.)).xy/90.+.5");
sums("more than 1 and below 0 in 8 bits", "x,y,x*y,1.");
sums("rounding to 8 bits", "at.x*.05,at.x*.5,at.y*.1,1.");
add("number", "discard", (k) => { const t = k.target(33, 25, { depth: G.DEPTH_COMPONENT24 }), p = k.paint("in vec2 at;out vec4 c;void main(){if(mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),3.)<1.)discard;c=vec4(at,1.,1.);}"), s = k.shape(k.box(-1, -1, 1, 1, .5)); return { t, draw() { k.gl.enable(G.DEPTH_TEST); k.into(t, [0, 0, 0, 1], 1); p(); s({ color: [1, 0, 0, 1] }); } }; });

// These are not in gpu/calls.md. They may stay wrong as long as nothing in the city needs them.
export const spare = /flat varying, another|RGB565|R16I|INT_2_10_10_10|index of bytes|every second instance|constant that was set|odd place|mip levels missing|3D texture|packing|scaled|mirrored|R11F|R32UI|RGBA32UI|whole$|begins again|max level|premultiplied itself|layers cut out|structs in an array|places given/;
