// The few draws that WebGL does by itself: copy, make smaller, turn round, clear
// a part, and take one sample out of a depth with four.
const corners = `struct Out{@builtin(position)at:vec4f,@location(0)st:vec2f}
@vertex fn v(@builtin(vertex_index)i:u32)->Out{let p=vec2f(select(-1f,3f,i==1u),select(-1f,3f,i==2u));return Out(vec4f(p,0f,1f),vec2f(p.x,-p.y)*.5f+.5f);}
`;
export function makeSmall(device, encoder) {
  const made = new Map(), once = (key, make) => { if (!made.has(key)) made.set(key, make()); return made.get(key); };
  const linear = device.createSampler({ minFilter: "linear", magFilter: "linear" }), nearest = device.createSampler();
  const module = (key, code) => once(key, () => device.createShaderModule({ code: corners + code }));
  const copier = (format, flip, source) => {
    const plain = /32float/.test(format);
    return once(`copy ${format} ${flip} ${!!source}`, () => {
      const m = module(`copy ${flip} ${!!source}`, `@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;${source ? "@group(0)@binding(2)var<uniform> r:vec4f;" : ""}
        @fragment fn f(i:Out)->@location(0)vec4f{let st=${flip ? "vec2f(i.st.x,1f-i.st.y)" : "i.st"};return textureSampleLevel(t,s,${source ? "r.xy+st*r.zw" : "st"},0f);}`);
      const layout = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 2, texture: { sampleType: plain ? "unfilterable-float" : "float" } }, { binding: 1, visibility: 2, sampler: { type: plain ? "non-filtering" : "filtering" } }, ...(source ? [{ binding: 2, visibility: 2, buffer: {} }] : [])] });
      return { layout, pipeline: device.createRenderPipeline({ layout: device.createPipelineLayout({ bindGroupLayouts: [layout] }), vertex: { module: m }, fragment: { module: m, targets: [{ format }] } }) };
    });
  };
  // from, to: views. flip: turns the picture round, for the canvas. part: [x, y, w, h] of the
  // target in pixels. source: [x, y, w, h] of what is read, from 0 to 1.
  function copy({ from, to, format, linear: smooth = false, flip = false, part, source }) {
    const plain = /32float/.test(format), p = copier(format, flip, !!source);
    const e = encoder().beginRenderPass({ colorAttachments: [{ view: to, loadOp: part ? "load" : "clear", storeOp: "store" }] }), entries = [{ binding: 0, resource: from }, { binding: 1, resource: smooth && !plain ? linear : nearest }];
    // Written, not mapped: Safari answers getMappedRange() only when its graphics process has
    // done all that was sent before, so the picture would stand still in the middle.
    if (source) { const b = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }); device.queue.writeBuffer(b, 0, new Float32Array(source)); entries.push({ binding: 2, resource: { buffer: b } }); }
    e.setPipeline(p.pipeline); e.setBindGroup(0, device.createBindGroup({ layout: p.layout, entries }));
    if (part) e.setViewport(...part, 0, 1);
    e.draw(3); e.end();
  }
  const deepener = (format, samples) => once(`depth ${format} ${samples > 1}`, () => {
    const m = module(`depth ${samples > 1}`, `@group(0)@binding(0)var d:${samples > 1 ? "texture_depth_multisampled_2d" : "texture_depth_2d"};@fragment fn f(i:Out)->@builtin(frag_depth)f32{return textureLoad(d,vec2i(i.at.xy),0);}`);
    return device.createRenderPipeline({ layout: "auto", vertex: { module: m }, fragment: { module: m, targets: [] }, depthStencil: { format, depthCompare: "always", depthWriteEnabled: true } });
  });
  // A depth into another, sample 0 of four.
  function depth({ from, to, format, samples }) {
    const p = deepener(format, samples);
    const e = encoder().beginRenderPass({ colorAttachments: [], depthStencilAttachment: { view: to, depthLoadOp: "clear", depthStoreOp: "store", depthClearValue: 1 } });
    e.setPipeline(p); e.setBindGroup(0, device.createBindGroup({ layout: p.getBindGroupLayout(0), entries: [{ binding: 0, resource: from }] })); e.draw(3); e.end();
  }
  // The ground arrives as 5/5/5/1. Match spread16's truncation to bytes
  // before converting to the filtered RGBA picture. Never sample between words.
  const unpacker = module("5551", `@group(0)@binding(0)var t:texture_2d<u32>;
    @fragment fn f(i:Out)->@location(0)vec4f{
      let word=textureLoad(t,vec2i(i.at.xy),0).r;
      let rgb=(vec3u(word)>>vec3u(11u,6u,1u))&vec3u(31u);
      return vec4f(vec3f(rgb*255u/vec3u(31u))/255f,f32(word&1u));
    }`);
  const packed = device.createRenderPipeline({ layout: "auto", vertex: { module: unpacker }, fragment: { module: unpacker, targets: [{ format: "rgba8unorm" }] } });
  function unpack5551(from, to) {
    const e = encoder().beginRenderPass({ colorAttachments: [{ view: to, loadOp: "clear", storeOp: "store" }] });
    e.setPipeline(packed);
    e.setBindGroup(0, device.createBindGroup({ layout: packed.getBindGroupLayout(0), entries: [{ binding: 0, resource: from }] }));
    e.draw(3);
    e.end();
  }
  // Clears a part, or some channels, inside a pass. Colour and depth come as uniforms.
  const wipeLayout = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: 3, buffer: { hasDynamicOffset: true, minBindingSize: 32 } }] });
  const wipe = ({ formats, depthFormat, samples, mask, colour, depth }) => once(`wipe ${formats} ${depthFormat} ${samples} ${mask} ${colour} ${depth}`, () => {
    const real = formats.map((f, i) => f ? i : -1).filter((i) => i >= 0);
    const m = device.createShaderModule({ code: `struct W{c:vec4f,d:vec4f}@group(0)@binding(0)var<uniform> w:W;
      @vertex fn v(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(select(-1f,3f,i==1u),select(-1f,3f,i==2u),w.d.x,1f);}
      ${real.length ? `struct R{${real.map((i) => `@location(${i})c${i}:vec4f`).join(",")}}@fragment fn f()->R{return R(${real.map(() => "w.c").join(",")});}` : "@fragment fn f(){}"}` });
    return device.createRenderPipeline({
      layout: device.createPipelineLayout({ bindGroupLayouts: [wipeLayout] }), vertex: { module: m }, fragment: { module: m, targets: formats.map((format) => format ? { format, writeMask: colour ? mask : 0 } : null) },
      ...(depthFormat ? { depthStencil: { format: depthFormat, depthCompare: "always", depthWriteEnabled: depth } } : {}), multisample: { count: samples },
    });
  });
  // What every visit needs, asked for before the workers of ahead.js have anything to do. A
  // pipeline that nobody has built before waits for theirs, and in Safari every picture sent
  // meanwhile waits with it: 0.8 s for one of 25 ms. No call of ours takes that time, so
  // nothing in the page shows it.
  copier(globalThis.navigator?.gpu?.getPreferredCanvasFormat() ?? "bgra8unorm", true, false);
  for (const format of ["rgba8unorm", "rgba8unorm-srgb", "r8unorm", "rg8unorm"]) copier(format, false, false);
  deepener("depth32float", 4);
  return { copy, depth, unpack5551, wipe, wipeLayout };
}
