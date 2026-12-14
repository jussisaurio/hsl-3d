import { preparePage } from "./municipal.worker.js";
self.onmessage = async ({ data: { id, source, options, page } }) => {
  try {
    const mesh = page && (await preparePage(page));
    const image = await createImageBitmap(source, options);
    const transfer = [image];
    if (mesh) transfer.push(mesh.vertices.buffer, mesh.normals.buffer, mesh.boxes.buffer);
    self.postMessage({ id, image, mesh }, transfer);
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
};
