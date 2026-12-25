// Smaller levels of a 3D texture, which WebGL makes by itself. Each slice is one
// draw, and a linear reading between eight texels is their mean.
export function makeVolume(device, encoder) {
  const pipelines = new Map(), soft = device.createSampler({ minFilter: "linear", magFilter: "linear" });
  const module = device.createShaderModule({ code: `
    @group(0)@binding(0)var t:texture_3d<f32>;@group(0)@binding(1)var s:sampler;
    struct Out{@builtin(position)at:vec4f,@location(0)st:vec3f}
    @vertex fn v(@builtin(vertex_index)i:u32,@builtin(instance_index)slice:u32)->Out{
      let p=vec2f(select(-1f,3f,i==1u),select(-1f,3f,i==2u));let deep=max(1u,textureDimensions(t).z/2u);
      return Out(vec4f(p,0f,1f),vec3f(vec2f(p.x,-p.y)*.5f+.5f,(f32(slice)+.5f)/f32(deep)));
    }
    @fragment fn f(i:Out)->@location(0)vec4f{return textureSampleLevel(t,s,i.st,0f);}` });
  function shrinker(format) {
    if (!pipelines.has(format)) pipelines.set(format, device.createRenderPipeline({ layout: "auto", vertex: { module }, fragment: { module, targets: [{ format }] } }));
    return pipelines.get(format);
  }
  // The clouds. Early, for the reason in small.js.
  shrinker("rg8unorm");
  return function smaller({ gpu, format, d, levels }) {
    const pipeline = shrinker(format), at = (level) => gpu.createView({ dimension: "3d", baseMipLevel: level, mipLevelCount: 1 });
    for (let level = 1; level < levels; level++) {
      const group = device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: at(level - 1) }, { binding: 1, resource: soft }] }), view = at(level);
      for (let slice = 0; slice < Math.max(1, d >> level); slice++) {
        const pass = encoder().beginRenderPass({ colorAttachments: [{ view, depthSlice: slice, loadOp: "clear", storeOp: "store" }] });
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, group);
        pass.draw(3, 1, 0, slice);
        pass.end();
      }
    }
  };
}
