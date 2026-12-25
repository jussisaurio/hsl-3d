// Draws the same small GLSL with WebGL2 and WebGPU and compares every pixel: points of
// several sizes, one of them cut by the edge, and three images at once.
//   node tools/wgsl-check.js
// Needs a real graphics card. All programs of the city: tools/program-tour.js --compile.
import { chromium } from "./browser.js";
import { translate } from "../gpu/wgsl.js";
import { alone } from "./stage.js";
import { createServer } from "node:http";
const head = "#version 300 es\nprecision highp float;\n";
const V = head + `in vec3 position;in float size;uniform float grow;out vec3 tint;
void main(){tint=vec3(float(gl_VertexID)*.3+.1,position.xy*.5+.5);gl_Position=vec4(position.xy*position.z,.2*position.z,position.z);gl_PointSize=size*grow;}`;
const F = head + `in vec3 tint;uniform float grow;layout(location=2) out vec4 c;layout(location=0) out vec4 a;layout(location=1) out vec4 never;
void main(){never=vec4(.5);a=vec4(gl_PointCoord,tint.x,1.);c=vec4(tint.zy,gl_FrontFacing?1.:0.,1.);if(length(gl_PointCoord-.5)>.5)c.a=.5;}`;
const w = translate(V, F, { points: true });
const server = createServer((q, r) => r.writeHead(200, { "Content-Type": "text/html" }).end("<!doctype html>")).listen(0, "127.0.0.1");
await new Promise((d) => server.on("listening", d));
const b = await chromium.launch({ args: [alone] });
try {
  const p = await b.newPage(); p.on("console", (m) => console.log("page:", m.text().slice(0, 600)));
  await p.goto(`http://127.0.0.1:${server.address().port}/`);
  const out = await p.evaluate(async ({ V, F, w }) => {
    const W = 64, H = 48, pos = new Float32Array([-.5, .25, 1, 10, .4, -.3, 2, 17, 0, .7, 1, .3, .95, .9, 1, 12]);
    const gl = new OffscreenCanvas(W, H).getContext("webgl2"), pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(pr, x); }
    gl.linkProgram(pr); gl.useProgram(pr); gl.uniform1f(gl.getUniformLocation(pr, "grow"), 1.5);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    for (let i = 0; i < 3; i++) { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); const t = gl.getParameter(gl.TEXTURE_BINDING_2D); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, H); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0); }
    gl.drawBuffers([0, 1, 2].map((i) => gl.COLOR_ATTACHMENT0 + i)); gl.viewport(0, 0, W, H);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    for (const [n, s, o] of [["position", 3, 0], ["size", 1, 12]]) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 16, o); }
    gl.drawArrays(gl.POINTS, 0, 4);
    const A = [0, 2].map((i) => { gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); const x = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, x); return x; });
    const a = await navigator.gpu.requestAdapter(), d = await a.requestDevice();
    const errs = []; d.onuncapturederror = (e) => errs.push(e.error.message);
    const mod = async (code) => { const m = d.createShaderModule({ code }); for (const x of (await m.getCompilationInfo()).messages) errs.push(x.type + " " + x.lineNum + " " + x.message); return m; };
    const pipe = await d.createRenderPipelineAsync({ layout: "auto", vertex: { module: await mod(w.vertex), entryPoint: "main", buffers: [{ arrayStride: 16, stepMode: "instance", attributes: w.attributes.map((x) => ({ shaderLocation: x.location, offset: x.name === "size" ? 12 : 0, format: x.name === "size" ? "float32" : "float32x3" })) }] },
      fragment: { module: await mod(w.fragment), entryPoint: "main", targets: [0, 1, 2].map(() => ({ format: "rgba8unorm" })) }, primitive: { topology: "triangle-list", frontFace: "cw", cullMode: "back" } }).catch((e) => { throw Error(errs.join("\n") + e.message); });
    const u = new Float32Array(w.size / 4); for (const f of w.layout) u.set(f.name === "grow" ? [1.5] : [W, H], f.offset / 4);
    const buf = (x, usage) => { const y = d.createBuffer({ size: x.byteLength, usage: usage | GPUBufferUsage.COPY_DST }); d.queue.writeBuffer(y, 0, x); return y; };
    const ub = buf(u, GPUBufferUsage.UNIFORM), vb = buf(pos, GPUBufferUsage.VERTEX);
    const tx = [0, 1, 2].map(() => d.createTexture({ size: [W, H], format: "rgba8unorm", usage: 17 })), e = d.createCommandEncoder();
    const ps = e.beginRenderPass({ colorAttachments: tx.map((t) => ({ view: t.createView(), loadOp: "clear", storeOp: "store", clearValue: [0, 0, 0, 0] })) });
    ps.setPipeline(pipe); ps.setBindGroup(0, d.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: ub } }] })); ps.setVertexBuffer(0, vb); ps.draw(6, 4); ps.end();
    const rb = [0, 2].map((i) => { const r = d.createBuffer({ size: 256 * H, usage: 9 }); e.copyTextureToBuffer({ texture: tx[i] }, { buffer: r, bytesPerRow: 256 }, [W, H]); return r; });
    d.queue.submit([e.finish()]);
    const B = []; for (const r of rb) { await r.mapAsync(1); B.push(new Uint8Array(r.getMappedRange().slice(0))); }
    return { errs, diff: A.map((x, k) => { let n = 0, most = 0, drawn = 0; for (let i = 0; i < x.length; i += 4) { const y = Math.max(...[0, 1, 2, 3].map((c) => Math.abs(x[i + c] - B[k][i + c]))); if (x[i + 3]) drawn++; if (y > 2) n++; most = Math.max(most, y); } return { drawn, differing: n, most }; }) };
  }, { V, F, w });
  const wrong = out.errs.length || out.diff.some(({ drawn, differing }) => !drawn || differing);
  console.log(out.errs.join("\n") + out.diff.map(({ drawn, differing, most }, i) => `image ${2 * i}: ${drawn} pixels drawn, ${differing} differ, by ${most} at most`).join("\n"));
  process.exitCode = wrong ? 1 : 0;
} finally { await b.close(); server.close(); }
