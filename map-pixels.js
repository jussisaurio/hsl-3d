import { flatDetail } from "./detail-flat.js";
import { preparePage } from "./detail-mesh.js";

// Worker and local recovery must agree about vertex order and flat shading.
export async function mapPixels({ source, options, page }, signal) {
  const mesh =
    page && (await preparePage(page, page.flat ? flatDetail : undefined));
  signal?.throwIfAborted();
  if (page?.flat && !mesh.indices && mesh.vertices.length <= 65535 * 5)
    Object.assign(mesh, flatDetail(mesh, true));
  const image = await createImageBitmap(source, options);
  return { image, mesh };
}
