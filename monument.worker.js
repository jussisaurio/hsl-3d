import { monumentTile } from "./monument-meshes.js";

self.onmessage = ({ data: { key, sites, grid, finishes: earlier } }) => {
  const { mesh, finishes } = monumentTile(sites, grid, earlier);
  self.postMessage({ key, mesh, finishes }, [finishes.palette.buffer, mesh.index.buffer,
    ...Object.values(mesh.attributes).map(({ array }) => array.buffer)]);
};
