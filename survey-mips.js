// Adjacent 8x8 output blocks never share source texels for the power-of-two
// atlases. Reduce three levels in workgroup memory before reading VRAM again.
// Streamed, tightly cropped detail pages also need odd and 1-pixel axes.
// A 2h+1 input covers three source rows per output row p, with weights
// (h-p, h, p+1)/(2h+1). The extra row is shared with the next output.
// Every original detail sheet has even width. Keep a general area filter
// for arbitrary crops, odd widths and collapsed axes.
function areaFilter(local = false) {
  return /* wgsl */ `
fn ${local ? "localPhoto(p:vec2u,size:vec2u,src:vec2u,start:u32)" : "samplePhoto(p:vec2u,size:vec2u)"}->vec4f {
  let sourceSize=vec2f(${local ? "src" : "textureDimensions(photo)"});
  let scale=sourceSize/vec2f(size);
  let lo=vec2f(p)*scale;
  let hi=min(vec2f(p+1)*scale,sourceSize);
  var c=vec4f(0);
  for(var y=u32(lo.y);y<u32(ceil(hi.y));y++){
    for(var x=u32(lo.x);x<u32(ceil(hi.x));x++){
      let a=vec2f(f32(x),f32(y));
      let w=min(hi,a+1.)-max(lo,a);
      c+=${local ? "pixels[start+16*y+x]" : "textureLoad(photo,vec2u(x,y),0)"}*w.x*w.y;
    }
  }
  return c/(scale.x*scale.y);
}`;
}
const area = areaFilter();
const even = /* wgsl */ `
fn samplePhoto(p:vec2u, size:vec2u)->vec4f {
  let a=p*2;
  return .25*(textureLoad(photo,a,0)+textureLoad(photo,a+vec2u(1,0),0)+
      textureLoad(photo,a+vec2u(0,1),0)+textureLoad(photo,a+1,0));
}`;

const paired = /* wgsl */ `
fn row(p:vec2u)->vec4f {
  return textureLoad(photo,p,0)+textureLoad(photo,p+vec2u(1,0),0);
}
fn samplePhoto(p:vec2u, size:vec2u)->vec4f {
  let a=p*2;
  let r0=row(a);
  let r1=row(a+vec2u(0,1));
  let h=textureDimensions(photo).y;
  let r2=row(a+vec2u(0,2));
  return (f32(size.y-p.y)*r0+f32(size.y)*r1+f32(p.y+1)*r2)*(.5/f32(h));
}`;

// Once the full next level fits in a workgroup, all later reads are
// local. Ping-pong between two tiles to avoid racing neighbours across
// odd footprints. WebGPU guarantees at least four storage textures.
function tailCode() {
  let steps = "";
  for (let i = 1; i <= 4; i++) {
    const offset = i % 2 ? 0 : 256;
    steps += `
    ${i > 1 ? "workgroupBarrier();" : ""}
    let s${i}=textureDimensions(out${i});
    if(all(p<s${i})){
      let c=${i === 1 ? "samplePhoto(p,s1)" : `localPhoto(p,s${i},s${i - 1},${256 - offset})`};
      ${i < 4 ? `pixels[${offset}+lane]=c;` : ""}
      textureStore(out${i},p,c);
    }`;
  }
  return `
@group(0) @binding(0) var photo:texture_2d<f32>;
${bindings(4)}
var<workgroup> pixels:array<vec4f,512>;
${area}
${areaFilter(true)}
@compute @workgroup_size(16,16)
fn build(@builtin(local_invocation_id) id:vec3u, @builtin(local_invocation_index) lane:u32){
  let p=id.xy;
  ${steps}
}`;
}

function bindings(count) {
  return Array.from(
    { length: count },
    (_, i) =>
      `@group(0) @binding(${i + 1}) var out${i + 1}:texture_storage_2d<rgba8unorm,write>;`,
  ).join("\n");
}

// Even dimensions sample the centre of a 2x2 quad. For a 2h+1 source,
// split the three row weights across two half-weight bilinear samples.
// The first contributes (h-p)/(2h+1) to row 0, the second contributes
// (p+1)/(2h+1) to row 2. Both spend their remaining weight on row 1.
function linearFilter(odd) {
  return /* wgsl */ `
@group(0) @binding(5) var linearSampler:sampler;
fn samplePhoto(p:vec2u, size:vec2u)->vec4f {
  let inv=1./vec2f(textureDimensions(photo));
  let centre=vec2f(p*2+1);
  ${
    odd
      ? `
  let dy=(2.*f32(p.y)+1.)*inv.y;
  let a=centre+vec2f(0.,dy-.5);
  let b=centre+vec2f(0.,dy+.5+inv.y);
  return .5*(textureSampleLevel(photo,linearSampler,a*inv,0.)+
             textureSampleLevel(photo,linearSampler,b*inv,0.));`
      : "return textureSampleLevel(photo,linearSampler,centre*inv,0.);"
  }
}`;
}

function code(levels, odd, linear = false) {
  const count = levels || 1;
  let reduce = "";
  for (let i = 2; i <= count; i++) {
    const stride = 1 << (i - 2);
    // Each writer reads four disjoint slots, then replaces its own.
    // Keep barriers uniform even on partially filled workgroups.
    reduce += `
  workgroupBarrier();
  if(all(p<size) && all((p&vec2u(${stride * 2 - 1}))==vec2u(0))){
    let c=block(lane,${stride});
    ${i < count ? "tile[lane]=c;" : ""}
    textureStore(out${i},p/${stride * 2},c);
  }`;
  }
  return /* wgsl */ `
@group(0) @binding(0) var photo:texture_2d<f32>;
${bindings(count)}
${linear ? linearFilter(odd) : levels ? (odd ? paired : even) : area}
var<workgroup> tile:array<vec4f,64>;
fn block(i:u32, s:u32)->vec4f{
  return .25*(tile[i]+tile[i+s]+tile[i+8*s]+tile[i+9*s]);
}
@compute @workgroup_size(8,8)
fn build(@builtin(global_invocation_id) id:vec3u, @builtin(local_invocation_index) lane:u32){
  let p=id.xy;
  let size=textureDimensions(out1);
  if(all(p<size)){
    let c=samplePhoto(p,size);
    textureStore(out1,p,c);
    ${count > 1 ? "tile[lane]=c;" : ""}
  }
  ${reduce}
}`;
}

// An odd first height is safe. Every later level in the same dispatch
// must halve exactly so its footprint stays inside a single workgroup.
export function mipSteps(w, h, remaining, reference = false) {
  if (reference) return w % 8 === 0 && h % 8 === 0 && remaining >= 3 ? 3 : 1;
  if (remaining === 4 && w < 32 && h < 32) return 4;
  if (w % 2 || h < 2) return 1;
  const aligned = (w >> 1) | (h >> 1);
  // End the preceding dispatch at the start of the four-level tail.
  const limit = remaining > 4 ? remaining - 4 : remaining;
  return Math.min(limit, aligned & 1 ? 1 : aligned & 2 ? 2 : 3);
}

// Retain the cheaper, aligned path on power-of-two square base sheets.
export function alignedSheet(w, h) {
  return w === h && !(w & (w - 1));
}

export async function surveyMips(device, linear = true) {
  async function compile(source) {
    return device.createComputePipelineAsync({
      layout: "auto",
      compute: {
        module: device.createShaderModule({ code: source }),
        entryPoint: "build",
      },
    });
  }
  const sampler =
    linear &&
    device.createSampler({ minFilter: "linear", magFilter: "linear" });
  const [generic, tail, regular, oddRows] = await Promise.all([
    compile(code(0, false)),
    compile(tailCode()),
    Promise.all([1, 2, 3].map((n) => compile(code(n, false, linear)))),
    Promise.all([1, 2, 3].map((n) => compile(code(n, true, linear)))),
  ]);
  return function build(photo, timestampWrites) {
    const aligned = alignedSheet(photo.width, photo.height);
    const enc = device.createCommandEncoder();
    const pass = enc.beginComputePass({ timestampWrites });
    const views = Array.from(
      { length: photo.mipLevelCount },
      (_, baseMipLevel) => photo.createView({ baseMipLevel, mipLevelCount: 1 }),
    );
    let count = 0;
    for (let i = 0; i < views.length - 1;) {
      const w = Math.max(1, photo.width >> i),
        h = Math.max(1, photo.height >> i);
      const n = mipSteps(w, h, views.length - 1 - i, aligned);
      const fallback = w % 2 || h < 2;
      const pipeline =
        n === 4
          ? tail
          : fallback
            ? generic
            : (h % 2 ? oddRows : regular)[n - 1];
      const entries = views
        .slice(i, i + n + 1)
        .map((resource, binding) => ({ binding, resource }));
      if (linear && n !== 4 && !fallback)
        entries.push({ binding: 5, resource: sampler });
      pass.setPipeline(pipeline);
      pass.setBindGroup(
        0,
        device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries,
        }),
      );
      if (n === 4) pass.dispatchWorkgroups(1);
      else
        pass.dispatchWorkgroups(
          Math.ceil(Math.max(1, w >> 1) / 8),
          Math.ceil(Math.max(1, h >> 1) / 8),
        );
      i += n;
      count++;
    }
    pass.end();
    device.queue.submit([enc.finish()]);
    return count;
  };
}
