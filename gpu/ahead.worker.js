import { openCard } from "./card.js";

// Builds pipelines that nobody draws with, see ahead.js.
let card;
self.onmessage = async ({ data: { id, wish, vertex, fragment, bindings, recipe, compute } }) => {
  try {
    const { device } = await (card ??= openCard({ wish }));
    if (compute) {
      await device.createComputePipelineAsync({ layout: "auto", compute: { module: device.createShaderModule({ code: compute.code }), entryPoint: compute.entry } });
      return self.postMessage({ id });
    }
    const layout = device.createPipelineLayout({ bindGroupLayouts: [device.createBindGroupLayout({ entries: bindings })] });
    await device.createRenderPipelineAsync({ ...recipe, layout, vertex: { ...recipe.vertex, module: device.createShaderModule({ code: vertex }) }, fragment: { ...recipe.fragment, module: device.createShaderModule({ code: fragment }) } });
    self.postMessage({ id });
  } catch (error) {
    self.postMessage({ id, fault: String(error?.message ?? error) });
  }
};
