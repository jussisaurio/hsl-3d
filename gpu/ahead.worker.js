import { openCard } from "./card.js";

// Builds pipelines that nobody draws with, see ahead.js.
let card;
self.onmessage = async ({ data: { id, wish, vertex, fragment, bindings, recipe } }) => {
  try {
    const { device } = await (card ??= openCard({ wish })), layout = device.createPipelineLayout({ bindGroupLayouts: [device.createBindGroupLayout({ entries: bindings })] });
    await device.createRenderPipelineAsync({ ...recipe, layout, vertex: { ...recipe.vertex, module: device.createShaderModule({ code: vertex }) }, fragment: { ...recipe.fragment, module: device.createShaderModule({ code: fragment }) } });
    self.postMessage({ id });
  } catch (error) {
    self.postMessage({ id, fault: String(error?.message ?? error) });
  }
};
