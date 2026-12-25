// Which triangles reach a sample of the picture? Every opaque triangle writes its
// number, and what is left at the end was seen. `keep` then makes draws of only
// those, for either side: no culling of any kind can save more in this view.
// What can have holes hides nothing here, and counts as seen where any of it
// lies in front of the rest.
const opaque = (d) => !d.state.blend && !d.state.coverage && d.state.depth && d.state.write && !/\bdiscard;|frag_depth/.test(d.m.fragment);

export async function seen(gpu, scene, list = gpu.list) {
  const { device } = gpu, { width: w, height: h } = scene, solid = list, rows = [];
  let total = 0;
  for (const d of solid) for (const [n, [, count]] of d.ranges.entries()) { rows.push({ d, n, base: total, each: count / 3 }); total += count / 3 * d.instances; }
  const about = device.createBuffer({ size: Math.max(256, rows.length * 256), usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }), words = new Uint32Array(rows.length * 64);
  rows.forEach((r, i) => words.set([r.base + 1, r.each, r.d.state.depth ? 1 : 0], i * 64));
  device.queue.writeBuffer(about, 0, words);
  const bases = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 2, buffer: { hasDynamicOffset: true, minBindingSize: 16 } }] });
  const group = device.createBindGroup({ layout: bases, entries: [{ binding: 0, resource: { buffer: about, size: 16 } }] });
  const paint = device.createShaderModule({ code: `enable primitive_index;
    @group(1)@binding(0)var<uniform> at:vec4u;
    @fragment fn main(@builtin(primitive_index)p:u32,@location(0)@interpolate(flat,either)inst:u32)->@location(0)vec4f{return unpack4x8unorm(at.x+inst*at.y+p);}` });
  const holes = device.createShaderModule({ code: `enable primitive_index;
    @group(1)@binding(0)var<uniform> at:vec4u;
    @group(1)@binding(1)var depth:texture_depth_multisampled_2d;
    @group(1)@binding(2)var<storage,read_write> out:array<atomic<u32>>;
    @fragment fn main(@builtin(position)p:vec4f,@builtin(sample_index)s:u32,@builtin(primitive_index)n:u32,@location(0)@interpolate(flat,either)inst:u32)->@location(0)vec4f{
      let slack=8f*fwidth(p.z)+1e-6;let id=at.x+inst*at.y+n;
      if(at.z==0u||p.z-slack<=textureLoad(depth,vec2i(p.xy),s)){atomicOr(&out[4u+(id>>5u)],1u<<(id&31u));}
      return vec4f(0f);}` });
  // Only where a corner is and which copy it belongs to go on.
  const number = (m) => m.numbered ??= device.createShaderModule({ code: m.vertex
    .replace(/struct Out\{[^}]*\}/, "struct Out{@builtin(position)at:vec4f,@location(0)@interpolate(flat,either)inst:u32}")
    .replace(/(@vertex fn main\()([^{]*?)(\)->Out)/, (all, a, list, b) => list.includes("iid:u32") ? all : a + (list ? list + "," : "") + "@builtin(instance_index)iid:u32" + b)
    .replace(/(o\.at=vec4f\([^;]*;)[^]*$/, "$1o.inst=iid;return o;}") });
  const size = Math.ceil((total + 1) / 32) * 4, marks = device.createBuffer({ size: size + 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC });
  const behind = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 2, buffer: { hasDynamicOffset: true, minBindingSize: 16 } }, { binding: 1, visibility: 2, texture: { sampleType: "depth", multisampled: true } }, { binding: 2, visibility: 2, buffer: { type: "storage" } }] });
  const second = device.createBindGroup({ layout: behind, entries: [{ binding: 0, resource: { buffer: about, size: 16 } }, { binding: 1, resource: gpu.depth4.createView() }, { binding: 2, resource: { buffer: marks } }] });
  const pipelines = new Map();
  for (const d of solid) if (!pipelines.has(d.key)) {
    const base = gpu.describe(d, d.m, d.groups);
    if (!opaque(d)) pipelines.set(d.key, device.createRenderPipeline({ ...base, depthStencil: undefined, multisample: { count: 4 }, layout: device.createPipelineLayout({ bindGroupLayouts: [d.m.bindings, behind] }), vertex: { module: number(d.m), buffers: d.groups }, fragment: { module: holes, targets: [{ format: "rgba8unorm", writeMask: 0 }] } }));
    else pipelines.set(d.key, device.createRenderPipeline({ ...base, layout: device.createPipelineLayout({ bindGroupLayouts: [d.m.bindings, bases] }), vertex: { module: number(d.m), buffers: d.groups }, fragment: { module: paint, targets: [{ format: "rgba8unorm" }] } }));
  }
  const ids = device.createTexture({ size: [w, h], format: "rgba8unorm", sampleCount: 4, usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING });
  const e = device.createCommandEncoder();
  let p = e.beginRenderPass({ colorAttachments: [{ view: ids.createView(), loadOp: "clear", storeOp: "store", clearValue: [0, 0, 0, 0] }], depthStencilAttachment: { view: gpu.depth4.createView(), depthLoadOp: "clear", depthStoreOp: "store", depthClearValue: 1 } });
  const some = (which, extra) => rows.forEach(({ d, n }, i) => {
    if (opaque(d) !== which) return;
    p.setPipeline(pipelines.get(d.key)); p.setBindGroup(0, d.group); p.setBindGroup(1, extra, [i * 256]);
    d.bound.forEach((b, k) => p.setVertexBuffer(k, b.buffer, b.offset));
    const [offset, count] = d.ranges[n];
    if (d.index) { p.setIndexBuffer(d.index, d.wide ? "uint32" : "uint16"); p.drawIndexed(count, d.instances, offset / d.bytes); } else p.draw(count, d.instances, offset);
  });
  some(true, group);
  p.end();
  const spare = device.createTexture({ size: [w, h], format: "rgba8unorm", sampleCount: 4, usage: GPUTextureUsage.RENDER_ATTACHMENT });
  p = e.beginRenderPass({ colorAttachments: [{ view: spare.createView(), loadOp: "clear", storeOp: "discard" }] });
  some(false, second);
  p.end();
  // Marks what is there. Counts as well how often the card shades: once for each
  // triangle in a pixel, and always for two by two pixels together.
  const count = device.createComputePipeline({ layout: "auto", compute: { module: device.createShaderModule({ code: `
    @group(0)@binding(0)var ids:texture_multisampled_2d<f32>;
    @group(0)@binding(1)var<storage,read_write> out:array<atomic<u32>>;
    @compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id)g:vec3u){
      var quad:array<u32,16>;var n=0u;var pixels=0u;var covered=0u;
      for(var y=0u;y<2u;y++){for(var x=0u;x<2u;x++){
        var here:array<u32,4>;var m=0u;
        for(var s=0i;s<4i;s++){
          let id=pack4x8unorm(textureLoad(ids,vec2i(g.xy*2u+vec2u(x,y)),s));
          if(id==0u){continue;}
          atomicOr(&out[4u+(id>>5u)],1u<<(id&31u));
          var old=false;for(var i=0u;i<m;i++){old=old||here[i]==id;}if(!old){here[m]=id;m++;}
          old=false;for(var i=0u;i<n;i++){old=old||quad[i]==id;}if(!old){quad[n]=id;n++;}
        }
        pixels+=m;covered+=min(m,1u);
      }}
      atomicAdd(&out[0],covered);atomicAdd(&out[1],pixels);atomicAdd(&out[2],n*4u);
    }` }), entryPoint: "main" } });
  const c = e.beginComputePass();
  c.setPipeline(count);
  c.setBindGroup(0, device.createBindGroup({ layout: count.getBindGroupLayout(0), entries: [{ binding: 0, resource: ids.createView() }, { binding: 1, resource: { buffer: marks } }] }));
  c.dispatchWorkgroups(Math.ceil(w / 16), Math.ceil(h / 16));
  c.end();
  const read = device.createBuffer({ size: size + 16, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
  e.copyBufferToBuffer(marks, 0, read, 0, size + 16);
  device.queue.submit([e.finish()]);
  await read.mapAsync(1);
  const bits = new Uint32Array(read.getMappedRange()).slice(), was = (id) => bits[4 + ((id + 1) >> 5)] >>> ((id + 1) & 31) & 1;
  read.destroy(); marks.destroy(); ids.destroy();
  let visible = 0, holed = 0, holedSeen = 0;
  for (const r of rows) for (let i = r.base; i < r.base + r.each * r.d.instances; i++) { visible += was(i); if (!opaque(r.d)) { holed++; holedSeen += was(i); } }
  return { rows: rows.map(({ d, ...r }) => ({ ...r, draw: list.indexOf(d) })), was, total, visible, holed, holedSeen, covered: bits[0], shaded: bits[1], quads: bits[2] };
}

// `grain` is how many neighbouring triangles stay or go together, 0 the whole draw.
export function keep(scene, draws, found, grain) {
  const next = scene, out = [], sizes = { 0x1406: 4, 0x1400: 1, 0x1401: 1, 0x1402: 2, 0x1403: 2, 0x140b: 2 };
  draws.forEach((d, i) => {
    const rows = found.rows.filter((r) => r.draw === i);
    if (!rows.length) return void out.push(d);
    const source = d.index < 0 ? null : d.type === 0x1405 ? new Uint32Array(scene.buffers[d.index]) : new Uint16Array(scene.buffers[d.index], 0, scene.buffers[d.index].byteLength >> 1), bytes = d.type === 0x1405 ? 4 : 2;
    const index = [], alive = new Set();
    for (const { n, base, each } of rows) {
      const first = source ? d.ranges[n][0] / bytes : d.ranges[n][0], step = grain || each;
      for (let k = 0; k < each; k += step) {
        const end = Math.min(each, k + step);
        let hit = false;
        for (let who = 0; who < d.instances; who++) for (let t = k; t < end; t++) if (found.was(base + who * each + t)) { hit = true; alive.add(who); if (d.instances === 1) break; }
        // Copies of one shape share their triangles, so only whole copies go.
        if (hit && d.instances === 1) for (let t = 3 * k; t < 3 * end; t++) index.push(source ? source[first + t] : first + t);
      }
    }
    if (!alive.size) return;
    if (d.instances === 1) {
      const at = next.buffers.push(new Uint32Array(index).buffer) - 1;
      return void out.push({ ...d, index: at, type: 0x1405, ranges: [[0, index.length]] });
    }
    if (alive.size === d.instances || !grain) return void out.push(d);
    const who = [...alive].sort((a, b) => a - b);
    const attributes = d.attributes.map((a) => {
      if (!a.divisor) return a;
      const size = a.size * sizes[a.type], stride = a.stride || size, wide = Math.ceil(size / 4) * 4, from = new Uint8Array(scene.buffers[a.buffer]), to = new Uint8Array(wide * who.length);
      who.forEach((n, k) => { const at = a.offset + Math.floor(n / a.divisor) * stride; to.set(from.subarray(at, at + size), k * wide); });
      return { ...a, buffer: next.buffers.push(to.buffer) - 1, offset: 0, stride: wide, divisor: 1 };
    });
    out.push({ ...d, attributes, instances: who.length });
  });
  return out;
}
