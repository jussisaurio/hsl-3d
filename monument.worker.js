import { monumentForms } from "./monument-meshes.js";

self.onmessage = ({ data: { key, sites, grid, finishes: earlier, near, light } }) => {
  const { finishes, ...forms } = monumentForms(sites, grid, earlier, near, light);
  self.postMessage({ key, finishes, ...forms }, [finishes.palette.buffer, ...[forms.light, ...forms.full].filter(Boolean).flatMap((mesh) =>
    [mesh.index.buffer, ...Object.values(mesh.attributes).map(({ array }) => array.buffer)])]);
};
