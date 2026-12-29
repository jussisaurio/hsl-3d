// From WebGL's attributes to WebGPU's vertex buffers.
const { VERTEX, INDEX, STORAGE, COPY_DST, COPY_SRC, UNIFORM } = globalThis.GPUBufferUsage ?? {};
const kinds = { 0x1406: ["float32", 4], 0x1400: ["snorm8", 1], 0x1401: ["unorm8", 1], 0x1402: ["snorm16", 2], 0x1403: ["unorm16", 2], 0x140b: ["float16", 2], 0x1405: ["uint32", 4], 0x1404: ["sint32", 4] };
const counted = { 0x1400: "sint8", 0x1401: "uint8", 0x1402: "sint16", 0x1403: "uint16", 0x1404: "sint32", 0x1405: "uint32" };
const real = (a) => a.type === 0x1406 || a.type === 0x140b;
export const bytesOf = (type) => kinds[type][1];

// Draws are queued until the pass ends, and a recorded draw can survive
// several frames. Never patch a list that a previous draw can still read.
// The layout fixes offsets, but an upload can replace a source's GPU buffer.
export function vertexBindings(plan) {
  const { bind, buffers } = plan;
  if (buffers) {
    let i = 0;
    while (i < bind.length && buffers[2 * i] === bind[i].source.gpu) i++;
    if (i === bind.length) return buffers;
  }
  const next = new Array(2 * bind.length);
  for (let i = 0; i < bind.length; i++) {
    next[2 * i] = bind[i].source.gpu;
    next[2 * i + 1] = bind[i].offset;
  }
  return plan.buffers = next;
}

// Safari 26.0 has no format of a single part. A wider one gives the same first part, as
// long as it stays within the stride. The recipes keep what the city said.
const single = /^([us](?:int|norm))(8|16)$/;
export function widen(buffer) {
  if (!buffer?.attributes.some((a) => single.test(a.format))) return buffer;
  return { ...buffer, attributes: buffer.attributes.map((a) => {
    const [, kind, bits] = a.format.match(single) ?? [], bytes = bits / 8, room = buffer.arrayStride - a.offset;
    const parts = [4, 2].find((n) => kind && room >= n * bytes && a.offset % Math.min(4, n * bytes) === 0);
    return parts ? { ...a, format: kind + bits + "x" + parts } : a;
  }) };
}
export function makeVertices(gl) {
  const { device } = gl, most = device.limits.maxVertexBuffers;
  // Copies one attribute of every corner to a new place, byte by byte. For steps
  // that are no multiple of four and for meshes with more buffers than the card has.
  const gather = device.createComputePipeline({ layout: "auto", compute: { module: device.createShaderModule({ code: `
    struct Job{source:u32,step:u32,size:u32,place:u32,stride:u32,count:u32}
    @group(0)@binding(0)var<uniform> job:Job;
    @group(0)@binding(1)var<storage,read> given:array<u32>;
    @group(0)@binding(2)var<storage,read_write> made:array<u32>;
    @compute @workgroup_size(64) fn main(@builtin(global_invocation_id)g:vec3u){
      let i=g.x+g.y*65472u;if(i>=job.count){return;}
      let a=job.source+i*job.step;let b=(job.place+i*job.stride)>>2u;
      for(var w=0u;w*4u<job.size;w++){
        var v=0u;
        for(var c=0u;c<4u&&w*4u+c<job.size;c++){let p=a+w*4u+c;v|=((given[p>>2u]>>((p&3u)*8u))&255u)<<(c*8u);}
        made[b+w]=v;
      }
    }` }) } });
  // The way back: one attribute that stands alone in its buffer, out of a joined one. It is
  // built beside the pictures, and until it is there nothing goes.
  let spread, asked = false;
  const wayBack = () => device.createComputePipelineAsync({ layout: "auto", compute: { module: device.createShaderModule({ code: `
    struct Job{place:u32,stride:u32,size:u32,bytes:u32}
    @group(0)@binding(0)var<uniform> job:Job;
    @group(0)@binding(1)var<storage,read> given:array<u32>;
    @group(0)@binding(2)var<storage,read_write> made:array<u32>;
    @compute @workgroup_size(64) fn main(@builtin(global_invocation_id)g:vec3u){
      let w=g.x+g.y*65472u;if(w*4u>=job.bytes){return;}
      var v=0u;
      for(var c=0u;c<4u&&w*4u+c<job.bytes;c++){let i=w*4u+c;let p=job.place+i/job.size*job.stride+i%job.size;v|=((given[p>>2u]>>((p&3u)*8u))&255u)<<(c*8u);}
      made[w]=v;
    }` }) } }).then((made) => { spread = made; }, () => {});
  function run(pass, pipeline, numbers, from, to, count, temporary) {
    const u = device.createBuffer({ size: 32, usage: UNIFORM | COPY_DST });
    // Not mapped: Safari would stand still here until its graphics process has caught up.
    device.queue.writeBuffer(u, 0, new Uint32Array(numbers));
    temporary.push(u);
    pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [u, from, to].map((buffer, binding) => ({ binding, resource: { buffer } })) }));
    const groups = Math.ceil(count / 64);
    pass.dispatchWorkgroups(Math.min(groups, 1023), Math.ceil(groups / 1023));
  }
  // A mesh whose attributes are joined draws from the joined buffer alone, and what it was
  // made from stood beside it: 6 MB on a phone at the station. A source that never changed and
  // that no draw ever took goes after a while. `whole` brings it back when somebody asks.
  const soon = 60, later = 300;
  function thin(j) {
    j.next = gl.epoch + (spread ? later : soon);
    if (!spread) { if (!asked) wayBack(); asked = true; return; }
    j.list.forEach((a, i) => {
      const b = a.buffer, size = a.size * bytesOf(a.type);
      if (!b.gpu || b.version !== 1 || j.versions[i] !== 1 || b.used >= 0 || a.offset || (a.stride || size) !== size || j.count * size < b.size) return;
      gl.later(b.gpu);
      b.gpu = null;
      b.kept = { j, a };
      j.keeps.add(b);
    });
  }
  function whole(b) {
    if (b?.gpu || !b?.kept) return b;
    const { j, a } = b.kept, e = device.createCommandEncoder(), p = e.beginComputePass(), temporary = [];
    forget(b);
    b.gpu = device.createBuffer({ size: Math.max(4, Math.ceil(b.size / 4) * 4), usage: VERTEX | INDEX | STORAGE | COPY_DST | COPY_SRC });
    p.setPipeline(spread);
    run(p, spread, [j.place.get(a), j.stride, a.size * bytesOf(a.type), b.size], j.gpu, b.gpu, b.size / 4, temporary);
    p.end();
    device.queue.submit([e.finish()]);
    for (const u of temporary) u.destroy();
    return b;
  }
  function forget(b) {
    b.kept?.j.keeps.delete(b);
    b.kept = null;
  }
  // The joined buffer goes. What only it still holds comes back first.
  function drop(j) {
    for (const b of [...j.keeps]) whole(b);
    gl.later(j.gpu);
  }
  function join(list) {
    const place = new Map();
    let stride = 0, count = Infinity;
    for (const a of list) {
      const size = a.size * bytesOf(a.type);
      place.set(a, stride);
      stride += Math.ceil(size / 4) * 4;
      count = Math.min(count, Math.floor((a.buffer.size - a.offset - size) / (a.stride || size)) + 1);
    }
    count = Math.max(1, count);
    return { list, place, stride, count, gpu: device.createBuffer({ size: stride * count, usage: VERTEX | STORAGE | COPY_DST }), size: stride * count, versions: [], keeps: new Set(), next: gl.epoch + soon };
  }
  // Brings a joined buffer up to date when one of its sources has changed.
  function refresh(j) {
    if (j.list.every((a, i) => j.versions[i] === a.buffer.version)) return void (gl.epoch > j.next && thin(j));
    // Earlier draws of this picture must still see the old corners.
    if (j.used === gl.epoch) gl.submit();
    const e = device.createCommandEncoder(), p = e.beginComputePass(), temporary = [];
    p.setPipeline(gather);
    j.list.forEach((a, i) => {
      if (j.versions[i] === a.buffer.version) return;
      j.versions[i] = a.buffer.version;
      const size = a.size * bytesOf(a.type);
      run(p, gather, [a.offset, a.stride || size, size, j.place.get(a), j.stride, j.count], whole(a.buffer).gpu, j.gpu, j.count, temporary);
    });
    p.end();
    device.queue.submit([e.finish()]);
    for (const u of temporary) u.destroy();
  }
  const fixed = new Map(), names = new Map();
  function constant(value) {
    const key = value.join();
    if (!fixed.has(key)) { const b = device.createBuffer({ size: 16, usage: VERTEX | COPY_DST }); device.queue.writeBuffer(b, 0, new Float32Array(value)); fixed.set(key, { gpu: b, size: 16 }); }
    return fixed.get(key);
  }
  // Which attributes arrive as whole numbers although the shader wants floats.
  function countedIn(slots, words) {
    const names = [];
    for (const { name, type, location, columns } of words.attributes) {
      const a = slots[location];
      if (columns > 1 || !a?.on || a.integer || a.normalized || real(a)) continue;
      const signed = counted[a.type][0] === "s";
      if (/^(float|vec)/.test(type) || signed !== /^i/.test(type)) names.push(signed ? name + ":int" : name);
    }
    return names;
  }
  // -> { key, layout: GPUVertexBufferLayout[], bind: [{ source, offset }], joined }
  function layoutOf(slots, words, points) {
    const wanted = [];
    for (const { location, columns } of words.attributes) for (let c = 0; c < columns; c++) {
      const a = slots[location + c];
      if (a?.on) whole(a.buffer);
      wanted.push({ location: location + c, a: a?.on && a.buffer?.gpu ? a : null, value: a?.value ?? [0, 0, 0, 1] });
    }
    let joined = [];
    const lay = () => {
      const groups = [], bind = [];
      for (const { location, a, value } of wanted) {
        if (!a) { groups.push({ arrayStride: 0, stepMode: "vertex", attributes: [{ shaderLocation: location, offset: 0, format: "float32x4" }] }); bind.push({ source: constant(value), offset: 0 }); continue; }
        const j = joined.find((j) => j.place.has(a));
        let [kind, bytes] = kinds[a.type], { size } = a;
        const source = j ?? a.buffer, stride = j ? j.stride : a.stride || size * bytes, offset = j ? j.place.get(a) : a.offset;
        if (a.integer || !a.normalized && !real(a)) kind = counted[a.type];
        if (bytes < 4 && size === 3) size = 4;
        const base = Math.floor(offset / stride) * stride, stepMode = a.divisor || points ? "instance" : "vertex";
        let slot = groups.findIndex((g, i) => bind[i].source === source && g.arrayStride === stride && bind[i].offset === base && g.stepMode === stepMode);
        if (slot < 0) { slot = groups.push({ arrayStride: stride, stepMode, attributes: [] }) - 1; bind.push({ source, offset: base }); }
        groups[slot].attributes.push({ shaderLocation: location, offset: offset - base, format: kind + (size > 1 ? "x" + size : "") });
      }
      return { groups, bind };
    };
    const there = wanted.filter((w) => w.a).map((w) => w.a), corner = (a) => !a.divisor;
    const each = (list) => [list.filter(corner), list.filter((a) => !corner(a))].filter((l) => l.length).map(join);
    const odd = (a) => { const bytes = bytesOf(a.type), size = a.size * bytes, stride = a.stride || size, room = bytes < 4 && a.size === 3 ? 4 * bytes : size, inside = a.offset % stride; return stride % 4 || inside % Math.min(4, room) || inside + room > stride; };
    joined = each(there.filter(odd));
    let { groups, bind } = lay();
    // The corners of a mesh stay as they are, so they are joined first, once. What
    // goes with each instance changes with every picture and would be joined as often.
    if (groups.length > most) { joined = each(there.filter((a) => corner(a) || odd(a))); ({ groups, bind } = lay()); }
    if (groups.length > most) { joined = each(there); ({ groups, bind } = lay()); }
    const key = JSON.stringify(groups);
    if (!names.has(key)) names.set(key, names.size + 1);
    return { layout: groups, key: names.get(key), bind, joined };
  }
  return { layoutOf, countedIn, refresh, whole, forget, drop };
}
