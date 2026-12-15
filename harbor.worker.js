import { harborMeshes } from "./harbor-meshes.js";
import { side, half } from "./centre-grid.js";
import { step, surfaceHeight } from "./surface.js";

self.onmessage = ({ data: { bytes, heights } }) => {
  const data = JSON.parse(new TextDecoder().decode(bytes));
  const read = (x, z) => heights[(half + z / step) * side + half + x / step] * 0.1;
  const parts = [], transfer = [];
  for (const part of harborMeshes(data, (x, z) => surfaceHeight(read, x, z))) {
    if (!part) continue;
    parts.push(part);
    transfer.push(part.xyz.buffer, part.uv.buffer, part.finish.buffer, part.index.buffer);
  }
  self.postMessage(parts, transfer);
};
