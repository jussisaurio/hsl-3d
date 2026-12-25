// Culling on the card, which WebGL2 cannot do: a compute pass looks at every group
// of 32 triangles, drops what is outside the view or behind the depth of the last
// picture, and writes the draws itself. Only for what stands still and has a plain
// list of triangles; the rest is drawn as before. Lines on the road lie in the plane
// and the mesh of the road, so what is left has to keep its order.
const group = 32;
export async function makeCull(gpu, scene, list) {
  const { device, depth4 } = gpu, { width: w, height: h } = scene;
  // `position` has to be where the corner really is. Shaders that move it are left out.
  const plain = (d) => {
    const { vertex } = scene.programs[d.program], main = vertex.slice(vertex.lastIndexOf("void main"));
    return d.instances === 1 && d.index && d.state.depth && !d.state.blend && !d.state.coverage && !/ownMain|nearWeight|stepIndex/.test(main) &&
      /gl_Position\s*=\s*projectionMatrix\s*\*\s*(v;|(modelViewMatrix|viewMatrix)\s*\*\s*vec4\((position|world|p),1\.\))/.test(main);
  };
  const times = (a, b) => Array.from({ length: 16 }, (_, i) => { const c = i >> 2, r = i & 3; return a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; });
  const taken = list.filter(plain), boxes = [], indices = [], draws = [];
  let at = 0;
  for (const [n, d] of taken.entries()) {
    // Every triangle of the mesh takes part, not only what the CPU let through.
    const a = d.attributes.find((x) => x.name === "position"), corners = new Float32Array(scene.buffers[a.buffer]), stride = (a.stride || 12) / 4, from = a.offset / 4;
    const source = d.type === 0x1405 ? new Uint32Array(scene.buffers[d.raw]) : new Uint16Array(scene.buffers[d.raw], 0, scene.buffers[d.raw].byteLength >> 1);
    const first = at;
    while (boxes.length % 32) boxes.push(null); // each draw begins with a word of its own
    for (const [offset, count] of d.ranges) for (let k = offset / d.bytes; k < offset / d.bytes + count; k += group * 3) {
      const end = Math.min(offset / d.bytes + count, k + group * 3), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (let i = k; i < end; i++) { indices.push(source[i]); for (let c = 0; c < 3; c++) { const v = corners[from + source[i] * stride + c]; lo[c] = Math.min(lo[c], v); hi[c] = Math.max(hi[c], v); } }
      for (let i = end - k; i < group * 3; i++) indices.push(0); // full groups, the rest without an area
      boxes.push({ lo, hi, draw: n, at });
      at += group * 3;
    }
    draws.push({ first });
  }
  const { STORAGE, INDEX, INDIRECT, COPY_DST, COPY_SRC } = GPUBufferUsage;
  const about = new ArrayBuffer(boxes.length * 32), f = new Float32Array(about), u = new Uint32Array(about);
  boxes.forEach((b, i) => { if (!b) return void (u[i * 8 + 3] = 0xffffffff); f.set(b.lo, i * 8); u[i * 8 + 3] = b.draw; f.set(b.hi, i * 8 + 4); u[i * 8 + 7] = b.at; });
  const make = (data, usage) => gpu.upload(data, usage), groups = make(about, STORAGE), source = make(new Uint32Array(indices).buffer, STORAGE), out = device.createBuffer({ size: indices.length * 4, usage: STORAGE | INDEX });
  const args = new Uint32Array(draws.length * 5);
  draws.forEach((d, i) => args.set([0, 1, d.first, 0, 0], i * 5));
  const fresh = make(args.buffer, COPY_SRC), commands = device.createBuffer({ size: args.byteLength, usage: STORAGE | INDIRECT | COPY_DST | COPY_SRC });
  const bits = device.createBuffer({ size: Math.ceil(boxes.length / 32) * 4, usage: STORAGE | COPY_DST });
  const matrices = device.createBuffer({ size: draws.length * 64, usage: STORAGE | COPY_DST }), poses = new Float32Array(draws.length * 16);
  // The pyramid keeps the furthest depth of ever larger squares, from half the size on.
  const levels = Math.floor(Math.log2(Math.max(w, h) / 2)) + 1, pw = Math.ceil(w / 2), ph = Math.ceil(h / 2);
  const pyramid = device.createTexture({ size: [pw, ph], format: "r32float", mipLevelCount: levels, usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING });
  const module = device.createShaderModule({ code: `
    struct Box{lo:vec3f,draw:u32,hi:vec3f,place:u32}
    @group(0)@binding(0)var<storage,read> boxes:array<Box>;
    @group(0)@binding(2)var<storage,read_write> bits:array<atomic<u32>>;
    struct Command{count:atomic<u32>,instances:u32,first:u32,base:u32,start:u32}
    @group(0)@binding(3)var<storage,read_write> commands:array<Command>;
    @group(0)@binding(4)var<storage,read> pose:array<mat4x4f>;
    @group(0)@binding(5)var pyramid:texture_2d<f32>;
    override hidden:bool=true;
    @compute @workgroup_size(64) fn cull(@builtin(global_invocation_id)g:vec3u){
      if(g.x>=arrayLength(&boxes)){return;}
      let b=boxes[g.x];if(b.draw==0xffffffffu){return;}let m=pose[b.draw];
      var lo=vec3f(1e9);var hi=vec3f(-1e9);var crosses=false;
      for(var i=0u;i<8u;i++){
        let p=m*vec4f(select(b.lo,b.hi,vec3<bool>((i&1u)>0u,(i&2u)>0u,(i&4u)>0u)),1f);
        if(p.w<=0.05f){crosses=true;continue;}
        let q=vec3f(p.xy,.5f*(p.z+p.w))/p.w;lo=min(lo,q);hi=max(hi,q);
      }
      if(!crosses){
        if(hi.x< -1f||lo.x>1f||hi.y< -1f||lo.y>1f||lo.z>1f){return;}
        if(hidden){
          // The picture stands on its head, so its rows count upwards.
          let size=vec2f(textureDimensions(pyramid,0));
          let a=clamp((lo.xy*.5f+.5f)*size-1f,vec2f(0f),size-1f);let z=clamp((hi.xy*.5f+.5f)*size+1f,vec2f(0f),size-1f);
          let level=min(u32(ceil(log2(max(max(z.x-a.x,z.y-a.y),1f)))),textureNumLevels(pyramid)-1u);
          let s=vec2i(textureDimensions(pyramid,level))-1;
          let c=min(vec2i(a)>>vec2u(level),s);let d=min(vec2i(z)>>vec2u(level),s);
          let far=max(max(textureLoad(pyramid,c,level).r,textureLoad(pyramid,d,level).r),max(textureLoad(pyramid,vec2i(c.x,d.y),level).r,textureLoad(pyramid,vec2i(d.x,c.y),level).r));
          if(lo.z>far+5e-6f){return;}
        }
      }
      atomicOr(&bits[g.x>>5u],1u<<(g.x&31u));atomicAdd(&commands[b.draw].count,96u);
    }` });
  // Each group that stays goes after those before it.
  const packing = device.createShaderModule({ code: `
    struct Box{lo:vec3f,draw:u32,hi:vec3f,place:u32}
    struct Command{count:u32,instances:u32,first:u32,base:u32,start:u32}
    @group(0)@binding(0)var<storage,read> boxes:array<Box>;
    @group(0)@binding(1)var<storage,read> source:array<u32>;
    @group(0)@binding(2)var<storage,read> bits:array<u32>;
    @group(0)@binding(3)var<storage,read> commands:array<Command>;
    @group(0)@binding(4)var<storage,read_write> out:array<u32>;
    @compute @workgroup_size(64) fn pack(@builtin(global_invocation_id)g:vec3u){
      if(g.x>=arrayLength(&boxes)){return;}
      let word=g.x>>5u;let mine=1u<<(g.x&31u);
      if((bits[word]&mine)==0u){return;}
      let b=boxes[g.x];let first=commands[b.draw].first;
      var before=countOneBits(bits[word]&(mine-1u));
      for(var w=(g.x-(b.place-first)/96u)>>5u;w<word;w++){before+=countOneBits(bits[w]);}
      let at=first+before*96u;
      for(var i=0u;i<96u;i++){out[at+i]=source[b.place+i];}
    }` });
  const down = device.createShaderModule({ code: `
    @group(0)@binding(0)var above:texture_depth_multisampled_2d;
    @group(0)@binding(1)var to:texture_storage_2d<r32float,write>;
    @compute @workgroup_size(8,8) fn first(@builtin(global_invocation_id)g:vec3u){
      let size=textureDimensions(to);if(any(g.xy>=size)){return;}
      let most=vec2i(textureDimensions(above))-1;var far=0f;
      for(var i=0;i<4;i++){let p=min(vec2i(g.xy)*2+vec2i(i&1,i>>1u),most);for(var s=0;s<4;s++){far=max(far,textureLoad(above,p,s));}}
      textureStore(to,g.xy,vec4f(far));}` }), next = device.createShaderModule({ code: `
    @group(0)@binding(0)var above:texture_2d<f32>;
    @group(0)@binding(1)var to:texture_storage_2d<r32float,write>;
    @compute @workgroup_size(8,8) fn next(@builtin(global_invocation_id)g:vec3u){
      let size=textureDimensions(to);if(any(g.xy>=size)){return;}
      // Odd sizes lose a row, so the last one looks one further.
      let most=vec2i(textureDimensions(above))-1;var far=0f;
      for(var y=0;y<3;y++){for(var x=0;x<3;x++){far=max(far,textureLoad(above,min(vec2i(g.xy)*2+vec2i(x,y),most),0).r);}}
      textureStore(to,g.xy,vec4f(far));}` });
  const build = (m, entryPoint, constants) => device.createComputePipelineAsync({ layout: "auto", compute: { module: m, entryPoint, ...(constants ? { constants } : {}) } });
  const [pack, cull, view, first, more] = await Promise.all([build(packing, "pack"), build(module, "cull", { hidden: 1 }), build(module, "cull", { hidden: 0 }), build(down, "first"), build(next, "next")]);
  const level = (baseMipLevel) => pyramid.createView({ baseMipLevel, mipLevelCount: 1 });
  const binds = (p, resources) => device.createBindGroup({ layout: p.getBindGroupLayout(0), entries: resources.flatMap((resource, binding) => resource ? [{ binding, resource }] : []) });
  const buffers = [groups, null, bits, commands, matrices].map((buffer) => buffer && { buffer }), packed = binds(pack, [groups, source, bits, commands, out].map((buffer) => ({ buffer })));
  const withDepth = binds(cull, [...buffers, pyramid.createView()]), without = device.createBindGroup({ layout: view.getBindGroupLayout(0), entries: [...buffers, pyramid.createView()].flatMap((resource, binding) => resource ? [{ binding, resource }] : []) });
  const chain = [binds(first, [depth4.createView(), level(0)]), ...Array.from({ length: levels - 1 }, (_, i) => binds(more, [level(i), level(i + 1)]))];
  const bundle = (() => {
    const p = device.createRenderBundleEncoder({ colorFormats: ["rgba8unorm"], depthStencilFormat: "depth24plus", sampleCount: 4 });
    let pipeline;
    const order = new Map(taken.map((d, i) => [d, i]));
    // The order of the city stays.
    for (const d of list) {
      if (!order.has(d)) { gpu.record(p, [d]); pipeline = null; continue; }
      if (pipeline !== d.pipeline) p.setPipeline(pipeline = d.pipeline);
      p.setBindGroup(0, d.group);
      d.bound.forEach((b, i) => p.setVertexBuffer(i, b.buffer, b.offset));
      p.setIndexBuffer(out, "uint32");
      p.drawIndexedIndirect(commands, order.get(d) * 20);
    }
    return p.finish();
  })();
  function turn(t) {
    list.turn(t);
    taken.forEach((d, i) => {
      const p = d.uniforms.projectionMatrix.slice(), { modelViewMatrix, viewMatrix, modelMatrix } = d.uniforms;
      p[8] += t;
      poses.set(times(p, d.stands ??= modelViewMatrix ?? (modelMatrix ? times(viewMatrix, modelMatrix) : viewMatrix)), i * 16);
    });
    device.queue.writeBuffer(matrices, 0, poses);
  }
  let known = false;
  // `parts` leaves out steps, to time them one by one.
  function draw({ turn: t = 0, depth = true, occlusion = true, only } = {}) {
    turn(t);
    const e = device.createCommandEncoder();
    e.clearBuffer(bits);
    e.copyBufferToBuffer(fresh, 0, commands, 0, args.byteLength);
    let c = e.beginComputePass();
    c.setPipeline(occlusion && known ? cull : view); c.setBindGroup(0, occlusion && known ? withDepth : without);
    c.dispatchWorkgroups(Math.ceil(boxes.length / 64)); c.setPipeline(pack); c.setBindGroup(0, packed); c.dispatchWorkgroups(Math.ceil(boxes.length / 64)); c.end();
    if (only !== "compute") { const p = e.beginRenderPass(gpu.pass(true)); p.executeBundles([bundle]); p.end(); if (depth) gpu.flattenDepth(e); }
    if (occlusion) {
      c = e.beginComputePass();
      chain.forEach((b, i) => { c.setPipeline(i ? more : first); c.setBindGroup(0, b); c.dispatchWorkgroups(Math.ceil(Math.max(1, pw >> i) / 8), Math.ceil(Math.max(1, ph >> i) / 8)); });
      c.end();
      known = true;
    }
    device.queue.submit([e.finish()]);
  }
  return {
    draw, forget() { known = false; }, about: { taken: taken.length, of: list.length, triangles: indices.length / 3, groups: boxes.length },
    async drawn() { const b = device.createBuffer({ size: args.byteLength, usage: COPY_DST | GPUBufferUsage.MAP_READ }), e = device.createCommandEncoder(); e.copyBufferToBuffer(commands, 0, b, 0, args.byteLength); device.queue.submit([e.finish()]); await b.mapAsync(1); const got = new Uint32Array(b.getMappedRange()); let n = 0; for (let i = 0; i < got.length; i += 5) n += got[i]; b.destroy(); return n / 3; },
  };
}
