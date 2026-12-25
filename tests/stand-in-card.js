// A graphics context that does nothing but count, for tests of code that uses
// gpu/compute.js. `passes` holds every compute pass: its name and its steps.
export function standInCard() {
  globalThis.GPUBufferUsage ??= { STORAGE: 128, COPY_DST: 8, COPY_SRC: 4, UNIFORM: 64 };
  globalThis.GPUBuffer ??= class {};
  const passes = [], faults = [];
  let broken = false;
  const device = {
    createSampler: () => ({}), createShaderModule: ({ code }) => ({ code }), createBindGroup: ({ entries }) => entries,
    createBuffer: (wish) => Object.assign(new GPUBuffer(), wish),
    createComputePipelineAsync: async () => { if (broken) throw Error("no such word"); return { getBindGroupLayout: () => ({}) }; },
  };
  return {
    passes, faults, device, learn: async () => {},
    breakNext() { broken = true; },
    workTexture: (format, w, h, d) => ({ format, w, h, d, gpu: {} }), deleteTexture(t) { t.gpu = null; },
    viewOf: (t) => ({ view: t }), numbers: (values) => ({ numbers: [...values] }), fault: (text) => { faults.push(text); },
    encoder: () => ({
      copyTextureToTexture() {},
      beginComputePass({ label }) {
        const steps = [], pass = { name: label, steps };
        passes.push(pass);
        let bound;
        return { setPipeline() {}, setBindGroup(_, group) { bound = group; }, dispatchWorkgroups: (...size) => steps.push({ bound, size }), end() { pass.ended = true; } };
      },
    }),
  };
}
