// A visibility buffer: the first pass writes only which triangle each sample shows,
// the second runs the city's own shader once for each pixel. It fetches the three
// corners itself, so the vertex part of the shader runs in the fragment part.
// Shades the first sample only. Smooth edges would need more, so this is the most
// such a renderer could save, not what it would save.
const unpack = { 0x1406: null, 0x1400: "unpack4x8snorm", 0x1401: "unpack4x8unorm" };
export async function makeOnce(gpu, scene, list) {
  const { device } = gpu, { width: w, height: h } = scene, { RENDER_ATTACHMENT, TEXTURE_BINDING } = GPUTextureUsage;
  if (list.length > 254 || list.some((d) => d.instances > 1 || !d.index)) throw Error("Only plain draws");
  const ids = device.createTexture({ size: [w, h], format: "rgba8unorm", sampleCount: 4, usage: RENDER_ATTACHMENT | TEXTURE_BINDING }).createView(), kind = device.createTexture({ size: [w, h], format: "depth16unorm", usage: RENDER_ATTACHMENT }).createView();
  const small = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 2, buffer: { hasDynamicOffset: true, minBindingSize: 16 } }] }), rows = list.flatMap((d, n) => d.ranges.map(([offset, count]) => ({ d, n, first: offset / d.bytes, count })));
  const bases = new Uint32Array(rows.length * 64);
  rows.forEach((r, i) => { bases[i * 64] = (r.n + 1) << 24 >>> 0 | r.first / 3; });
  const base = device.createBindGroup({ layout: small, entries: [{ binding: 0, resource: { buffer: gpu.upload(bases.buffer, GPUBufferUsage.UNIFORM), size: 16 } }] });
  const paint = device.createShaderModule({ code: `enable primitive_index;
    @group(1)@binding(0)var<uniform> at:vec4u;
    @fragment fn main(@builtin(primitive_index)p:u32)->@location(0)vec4f{return unpack4x8unorm(at.x+p);}` });
  const bare = (m) => m.bare ??= device.createShaderModule({ code: m.vertex.replace(/struct Out\{[^}]*\}/, "struct Out{@builtin(position)at:vec4f}").replace(/(o\.at=vec4f\([^;]*;)[^]*$/, "$1return o;}") });
  // Where the corners lie, in steps of four bytes. The few with odd steps are floats by now.
  const source = (a) => { const bytes = a.type === 0x1406 ? 4 : 1, stride = a.stride || a.size * bytes; return stride % 4 ? { key: [a.buffer, a.offset, "wide"].join(), buffer: gpu.widened(a, bytes), step: a.size, from: 0, floats: true } : { key: String(a.buffer), buffer: gpu.buffer(a.buffer), step: stride / 4, from: a.offset / 4, floats: a.type === 0x1406 }; };
  const first = new Map(), second = new Map();
  for (const d of list) if (!first.has(d.key)) first.set(d.key, device.createRenderPipelineAsync({ ...gpu.describe(d, d.m, d.groups), layout: device.createPipelineLayout({ bindGroupLayouts: [d.m.bindings, small] }), vertex: { module: bare(d.m), buffers: d.groups }, fragment: { module: paint, targets: [{ format: "rgba8unorm" }] } }));
  // The number of the draw as a depth: each draw then only meets its own pixels.
  const sort = device.createShaderModule({ code: `@group(0)@binding(0)var ids:texture_multisampled_2d<f32>;
    @vertex fn v(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(select(-1f,3f,i==1u),select(-1f,3f,i==2u),0f,1f);}
    @fragment fn f(@builtin(position)p:vec4f)->@builtin(frag_depth)f32{return f32(pack4x8unorm(textureLoad(ids,vec2i(p.xy),0))>>24u)/255f;}` });
  const sorting = await device.createRenderPipelineAsync({ layout: "auto", vertex: { module: sort }, fragment: { module: sort, targets: [] }, depthStencil: { format: "depth16unorm", depthCompare: "always", depthWriteEnabled: true } });
  const sorted = device.createBindGroup({ layout: sorting.getBindGroupLayout(0), entries: [{ binding: 0, resource: ids }] });
  function shader(d) {
    const { m } = d, inside = m.fragment.slice(0, m.fragment.indexOf("struct In{")), corner = m.vertex.slice(m.vertex.indexOf("\n", m.vertex.indexOf("@group(0)@binding(0)")), m.vertex.indexOf("struct Out{"));
    // Both parts share the uniforms and textures. Everything else of the vertex part gets a V.
    const seen = new Set([...inside.matchAll(/@binding\((\d+)\)var (\w+)/g)].map((x) => x[2]));
    const own = corner.replace(/@group\(0\)@binding\(\d+\)var (\w+):[^;]+;/g, (all, name) => seen.has(name) ? "" : all).replace(/(?<!U\.)\b([A-Za-z]\w*_)\b/g, "V$1").replace(/\bfn (mod_\d|inverse_\w+)\(/g, "fn V$1(").replace(/(?<!fn V)\b(mod_\d|inverse_mat\d)\(/g, "V$1(");
    const buffers = [], place = (key) => { let i = buffers.indexOf(key); if (i < 0) i = buffers.push(key) - 1; return i; };
    const reads = m.attributes.map(({ name }) => {
      const a = d.attributes.find((x) => x.name === name);
      if (!a) return "";
      const from = source(a), b = `b${place(from.key)}`, at = `v*${from.step}u+${from.from}u`;
      const type = from.floats ? Array.from({ length: a.size }, (_, i) => `bitcast<f32>(${b}[${at}+${i}u])`) : null, want = /var<private> V(\w+)_:([^;]+);/g;
      const shape = [...own.matchAll(want)].find((x) => x[1] === name)[2], n = +(shape.match(/vec(\d)/)?.[1] ?? 1);
      return `V${name}_=${type ? n === 1 ? type[0] : `vec${n}f(${type.slice(0, n)})` : `${unpack[a.type]}(${b}[${at}])${n < 4 ? "." + "xyzw".slice(0, n) : ""}`};`;
    }).join("");
    const passed = [...m.fragment.slice(m.fragment.indexOf("struct In{"), m.fragment.indexOf("@fragment")).matchAll(/@location\(\d+\)(@interpolate\([^)]*\))?(\w+)_:([^,}]+)/g)].map((x) => ({ name: x[2], flat: !!x[1], type: x[3] })).filter((p) => new RegExp(`var<private> V${p.name}_:`).test(own));
    const each = [0, 1, 2].map((i) => `corner(${d.wide ? `idx[t*3u+${i}u]` : `(idx[(t*3u+${i}u)>>1u]>>(((t*3u+${i}u)&1u)*16u))&65535u`});let p${i}=Vgl_Position_;${passed.filter((p) => !p.flat || !i).map((p) => `let ${p.name}${i}=V${p.name}_;`).join("")}`).join("\n");
    const start = m.vertex.match(/->Out\{\n([^\n]*)/)[1].split(/\w+_=\(?\w+_a0/)[0].replace(/(?<!U\.)\b([A-Za-z]\w*_)\b/g, "V$1"), body = m.fragment.slice(m.fragment.indexOf("@fragment")), result = body.match(/return (\w+_);\}$/)[1], fstart = body.split("{\n")[1].split("gl_FragCoord_=")[0].split(/gl_FrontFacing_=|\w+_=i\./)[0];
    const code = inside + own + `
      @group(1)@binding(0)var ids:texture_multisampled_2d<f32>;@group(1)@binding(1)var<storage,read> idx:array<u32>;
      ${buffers.map((_, i) => `@group(1)@binding(${i + 2})var<storage,read> b${i}:array<u32>;`).join("")}
      fn corner(v:u32){${start.replace(/^[^;]*in;.*/, "")}${reads}Vmain_();}
      @vertex fn v(@builtin(vertex_index)i:u32,@builtin(instance_index)n:u32)->@builtin(position)vec4f{return vec4f(select(-1f,3f,i==1u),select(-1f,3f,i==2u),f32(n+1u)/255f,1f);}
      @fragment fn f(@builtin(position)at:vec4f)->@location(0)vec4f{
        let t=pack4x8unorm(textureLoad(ids,vec2i(at.xy),0))&0xffffffu;
        ${each}
        let s=vec3f(at.xy/vec2f(${w}f,${h}f)*2f-1f,1f);
        let a=p0.xyw;let b=p1.xyw;let c=p2.xyw;
        var l=vec3f(dot(cross(b,c),s),dot(cross(c,a),s),dot(cross(a,b),s));l/=l.x+l.y+l.z;
        ${body.includes("gl_FrontFacing_") ? "gl_FrontFacing_=dot(a,cross(b,c))>0f;" : ""}${body.includes("gl_FragCoord_") ? "gl_FragCoord_=at;" : ""}
        ${passed.map((p) => p.flat ? `${p.name}_=${p.name}0;` : `${p.name}_=${p.name}0*l.x+${p.name}1*l.y+${p.name}2*l.z;`).join("")}
        ${fstart}main_();return ${result};}`;
    const layout = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 2, texture: { multisampled: true, sampleType: "unfilterable-float" } }, ...Array.from({ length: buffers.length + 1 }, (_, i) => ({ binding: i + 1, visibility: 2, buffer: { type: "read-only-storage" } }))] });
    const module = device.createShaderModule({ code });
    return { order: buffers.length, layout, code, pipeline: device.createRenderPipelineAsync({ layout: device.createPipelineLayout({ bindGroupLayouts: [m.bindings, layout] }), vertex: { module }, fragment: { module, targets: [{ format: "rgba8unorm" }] }, depthStencil: { format: "depth16unorm", depthCompare: "equal", depthWriteEnabled: false } }) };
  }
  for (const [k, p] of first) first.set(k, await p);
  const drawn = [];
  for (const d of list) {
    const key = d.key + d.wide;
    if (!second.has(key)) { const s = shader(d); try { s.pipeline = await s.pipeline; } catch (e) { const info = e.message; throw Error(info + "\n" + s.code.slice(0, 200)); } second.set(key, s); }
    const s = second.get(key), order = [];
    for (const { name } of d.m.attributes) { const a = d.attributes.find((x) => x.name === name); const from = a && source(a); if (a && !order.some((o) => o.key === from.key)) order.push(from); }
    drawn.push({ s, group: device.createBindGroup({ layout: s.layout, entries: [{ binding: 0, resource: ids }, { binding: 1, resource: { buffer: d.index } }, ...order.map((b, i) => ({ binding: i + 2, resource: { buffer: b.buffer } }))] }) });
  }
  function draw({ turn = 0, only } = {}) {
    list.turn(turn);
    const e = device.createCommandEncoder();
    let p = e.beginRenderPass({ colorAttachments: [{ view: ids, loadOp: "clear", storeOp: "store" }], depthStencilAttachment: { view: gpu.depth4.createView(), depthLoadOp: "clear", depthStoreOp: "store", depthClearValue: 1 } });
    rows.forEach(({ d, first: at, count }, i) => { p.setPipeline(first.get(d.key)); p.setBindGroup(0, d.group); p.setBindGroup(1, base, [i * 256]); d.bound.forEach((b, k) => p.setVertexBuffer(k, b.buffer, b.offset)); p.setIndexBuffer(d.index, d.wide ? "uint32" : "uint16"); p.drawIndexed(count, 1, at); });
    p.end();
    p = e.beginRenderPass({ colorAttachments: [], depthStencilAttachment: { view: kind, depthLoadOp: "clear", depthStoreOp: "store", depthClearValue: 1 } });
    p.setPipeline(sorting); p.setBindGroup(0, sorted); p.draw(3); p.end();
    if (only !== "numbers") {
      p = e.beginRenderPass({ colorAttachments: [{ view: gpu.colour.createView(), loadOp: "clear", storeOp: "store", clearValue: [.5, .6, .7, 1] }], depthStencilAttachment: { view: kind, depthReadOnly: true } });
      drawn.forEach((x, n) => { p.setPipeline(x.s.pipeline); p.setBindGroup(0, list[n].group); p.setBindGroup(1, x.group); p.draw(3, 1, 0, n); });
      p.end();
    }
    gpu.flattenDepth(e);
    device.queue.submit([e.finish()]);
  }
  return { draw, codes: [...second.values()].map((s) => s.code) };
}
