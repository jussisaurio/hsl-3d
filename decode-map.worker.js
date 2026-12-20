import { mapPixels } from "./map-pixels.js";
self.onmessage = async ({ data }) => {
  const { id } = data;
  let image, mesh;
  try {
    ({ image, mesh } = await mapPixels(data));
    const transfer = [image];
    if (mesh)
      transfer.push(
        mesh.vertices.buffer,
        mesh.normals.buffer,
        mesh.boxes.buffer,
      );
    if (mesh?.indices) transfer.push(mesh.indices.buffer);
    self.postMessage({ id, image, mesh }, transfer);
  } catch (error) {
    image?.close();
    self.postMessage({ id, error: String(error) });
  }
};
