import { monumentMesh } from "./monument-meshes.js";

self.onmessage = ({ data: { id, grid } }) => {
  const { mesh, palette } = monumentMesh(id, grid);
  self.postMessage({ id, mesh, palette }, [palette.buffer, mesh.index.buffer,
    ...Object.values(mesh.attributes).map(({ array }) => array.buffer)]);
};
