import { monumentMesh } from "./monument-meshes.js";

self.onmessage = ({ data: { id, grid, finishes: earlier } }) => {
  const { mesh, finishes } = monumentMesh(id, grid, earlier);
  self.postMessage({ id, mesh, finishes }, [finishes.palette.buffer, mesh.index.buffer,
    ...Object.values(mesh.attributes).map(({ array }) => array.buffer)]);
};
