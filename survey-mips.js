// Adjacent 8x8 output blocks never share source texels for the power-of-two
// atlases. Reduce three levels in workgroup memory before reading VRAM again.
// Streamed, tightly cropped detail pages also need odd and 1-pixel axes.
function code(levels) {
  return /* wgsl */ `
@group(0) @binding(0) var photo:texture_2d<f32>;
@group(0) @binding(1) var first:texture_storage_2d<rgba8unorm,write>;
${
  levels === 3
    ? `
@group(0) @binding(2) var second:texture_storage_2d<rgba8unorm,write>;
@group(0) @binding(3) var third:texture_storage_2d<rgba8unorm,write>;
var<workgroup> tile:array<vec4f,64>;
fn block(i:u32, s:u32)->vec4f{
  return .25*(tile[i]+tile[i+s]+tile[i+8*s]+tile[i+9*s]);
}`
    : ""
}
@compute @workgroup_size(8,8)
fn build(@builtin(global_invocation_id) id:vec3u, @builtin(local_invocation_index) lane:u32){
  let p=id.xy;
  let size=textureDimensions(first);
  ${
    levels === 0
      ? `
  if(any(p>=size)){return;}
  // Exact area of overlap with the footprint of this destination pixel.
  // Include all three rows when a source axis has an odd length.
  let scale=vec2f(textureDimensions(photo))/vec2f(size);
  let lo=vec2f(p)*scale;
  let hi=min(vec2f(p+1)*scale,vec2f(textureDimensions(photo)));
  var c=vec4f(0);
  for(var y=u32(lo.y);y<u32(ceil(hi.y));y++){
    for(var x=u32(lo.x);x<u32(ceil(hi.x));x++){
      let a=vec2f(f32(x),f32(y));
      let w=min(hi,a+1.)-max(lo,a);
      c+=textureLoad(photo,vec2u(x,y),0)*w.x*w.y;
    }
  }
  textureStore(first,p,c/(scale.x*scale.y));`
      : `
  if(all(p<size)){
    let a=p*2;
    let c=.25*(textureLoad(photo,a,0)+textureLoad(photo,a+vec2u(1,0),0)+
      textureLoad(photo,a+vec2u(0,1),0)+textureLoad(photo,a+1,0));
    textureStore(first,p,c);
    ${levels === 3 ? "tile[lane]=c;" : ""}
  }
  ${
    levels === 3
      ? `
  workgroupBarrier();
  if(all(p<size) && all((p&vec2u(1))==vec2u(0))){
    let c=block(lane,1);
    tile[lane]=c;
    textureStore(second,p/2,c);
  }
  workgroupBarrier();
  if(all(p<size) && all((p&vec2u(3))==vec2u(0))){
    textureStore(third,p/4,block(lane,2));
  }`
      : ""
  }`
  }
}`;
}

export async function surveyMips(device) {
  const pipelines = {};
  await Promise.all(
    [0, 1, 3].map(async (n) => {
      pipelines[n] = await device.createComputePipelineAsync({
        layout: "auto",
        compute: {
          module: device.createShaderModule({ code: code(n) }),
          entryPoint: "build",
        },
      });
    }),
  );
  return function build(photo, single = false, timestampWrites) {
    const enc = device.createCommandEncoder();
    const pass = enc.beginComputePass({ timestampWrites });
    const views = Array.from(
      { length: photo.mipLevelCount },
      (_, baseMipLevel) => photo.createView({ baseMipLevel, mipLevelCount: 1 }),
    );
    let count = 0;
    for (let i = 0; i < views.length - 1; ) {
      const w = Math.max(1, photo.width >> i),
        h = Math.max(1, photo.height >> i);
      const n =
        !single && w % 8 === 0 && h % 8 === 0 && i + 3 < views.length ? 3 : 1;
      const pipeline = pipelines[w % 2 || h % 2 ? 0 : n];
      pass.setPipeline(pipeline);
      pass.setBindGroup(
        0,
        device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: views
            .slice(i, i + n + 1)
            .map((resource, binding) => ({ binding, resource })),
        }),
      );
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
