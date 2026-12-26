import { readForm } from "./presentation/landmark-files.js";

self.onmessage = async ({ data: { bytes, finishes } }) => {
  try {
    const plain = new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")));
    const form = readForm(new Uint8Array(await plain.arrayBuffer()), finishes);
    self.postMessage(form, [form.finishes.palette.buffer, form.mesh.index.buffer, ...Object.values(form.mesh.attributes).map(({ array }) => array.buffer)]);
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
