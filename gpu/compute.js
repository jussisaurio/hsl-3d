// Compute passes beside the picture, on the same device and in the same line of work:
// what a pass writes before the city is drawn, the shaders of the city read in the same
// picture. Only the default limits of WebGPU, so that every phone takes part.
//
//   const work = computeOn(renderer);
//   const glow = work.texture(RGBA8, 512, 512);        a texture of Three.js, for any uniform
//   const blur = work.kernel({ name: "blur", code });  built beside the picture, never waits
//   if (blur.ready) blur.run([{ bind: [glow, image, work.numbers(floats)], groups: [64, 64] }]);
//
// The shader says @group(0) @binding(n) for the n-th entry of `bind`. An entry is a texture
// of Three.js (also the one of a render target that was drawn before), a sampler from
// work.soft, a buffer from work.buffer(), or work.numbers() with values for this pass alone.
// A pass that writes a texture must not read it. Call run() before renderer.render() and
// never inside of it. A fragment shader of the city may read 16 textures, and some do: put
// new light into a map that is there already (light-field.js) before you ask for another.
//
// After a lost card everything here is gone. Make it again on "webglcontextrestored".
import { ExternalTexture } from "three";

export const RGBA8 = 0x8058, RGBA16F = 0x881a, R32F = 0x822e;
const volume = 0x806f;

export function computeOn(renderer) {
  const gl = renderer.getContext(), { device } = gl, { STORAGE, COPY_DST, COPY_SRC } = GPUBufferUsage;
  const soft = device.createSampler({ minFilter: "linear", magFilter: "linear" });
  const resource = (thing) => {
    if (thing.isTexture) {
      const t = thing.isExternalTexture ? thing.sourceTexture : renderer.properties.get(thing).__webglTexture;
      if (!t?.gpu) throw Error("A compute pass reads a texture that has not been drawn yet");
      return gl.viewOf(t);
    }
    return thing instanceof GPUBuffer ? { buffer: thing } : thing;
  };
  return {
    soft,
    numbers: gl.numbers,
    buffer: (size) => device.createBuffer({ size, usage: STORAGE | COPY_DST | COPY_SRC }),
    texture(format, w, h, d) {
      const t = gl.workTexture(format, w, h, d, d ? volume : undefined), texture = new ExternalTexture(t);
      // Three.js looks up the source of a flat texture by itself, but not of a volume.
      if (d) renderer.properties.get(texture).__webglTexture = t;
      texture.addEventListener("dispose", () => gl.deleteTexture(t));
      return texture;
    },
    // One rectangle of a map into the same place of its twin.
    copy(from, to, x, y, width, height) {
      const [a, b] = [from, to].map(({ sourceTexture: t }) => { t.used = gl.epoch; return { texture: t.gpu, origin: [x, y] }; });
      gl.encoder().copyTextureToTexture(a, b, [width, height]);
    },
    // Until `ready` there is nothing to run. `built` resolves either way.
    kernel({ name, code, entry = "main" }) {
      let pipeline = null;
      // Where the pictures would wait for the compiler, a worker has it built first.
      const built = gl.learn({ compute: { code, entry } })
        .then(() => device.createComputePipelineAsync({ label: name, layout: "auto", compute: { module: device.createShaderModule({ label: name, code }), entryPoint: entry } }))
        .then((made) => { pipeline = made; }, (error) => gl.fault(`Compute ${name}: ${error.message}`));
      return {
        built,
        get ready() { return !!pipeline; },
        // One pass with any number of steps. Each step sees what the ones before it wrote.
        run(steps) {
          const layout = pipeline.getBindGroupLayout(0);
          const groups = steps.map(({ bind }) => device.createBindGroup({ layout, entries: bind.map((thing, binding) => ({ binding, resource: resource(thing) })) }));
          const pass = gl.encoder().beginComputePass({ label: name });
          pass.setPipeline(pipeline);
          steps.forEach(({ groups: [x, y = 1, z = 1] }, i) => { pass.setBindGroup(0, groups[i]); pass.dispatchWorkgroups(x, y, z); });
          pass.end();
        },
      };
    },
  };
}
