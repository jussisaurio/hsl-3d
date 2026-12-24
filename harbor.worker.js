import { harborMeshes } from "./harbor-meshes.js";
import { shoreMeshes } from "./shore-meshes.js";
import { deckMeshes } from "./deck-meshes.js";
import { side, half } from "./centre-grid.js";
import { step, surfaceHeight } from "./surface.js";

self.onmessage = ({ data: { bytes, heights } }) => {
  const data = JSON.parse(new TextDecoder().decode(bytes));
  const read = (x, z) => heights[(half + z / step) * side + half + x / step] * 0.1;
  const parts = [], transfer = [];
  for (const part of (Array.isArray(data) ? deckMeshes : data.runs ? shoreMeshes : harborMeshes)(data, (x, z) => surfaceHeight(read, x, z))) {
    if (!part) continue;
    parts.push(part);
    transfer.push(part.xyz.buffer, part.uv.buffer, part.finish.buffer, part.index.buffer);
    if (part.far) transfer.push(part.far.buffer);
  }
  self.postMessage(parts, transfer);
};
