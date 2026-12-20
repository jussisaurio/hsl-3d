import { flatDetail } from "./detail-flat.js";
import { preparePage } from "./detail-mesh.js";
self.onmessage = async ({ data: { id, source, options, page } }) => {
  let image;
  try {
    const mesh =
      page && (await preparePage(page, page.flat ? flatDetail : undefined));
    if (page?.flat && !mesh.indices && mesh.vertices.length <= 65535 * 5)
      Object.assign(mesh, flatDetail(mesh, true));
    image = await createImageBitmap(source, options);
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
