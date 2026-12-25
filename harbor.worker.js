import { harborMeshes } from "./harbor-meshes.js";
import { shoreMeshes } from "./shore-meshes.js";
import { deckMeshes } from "./deck-meshes.js";
import { joinParts } from "./shore-batch.js";
import { side, half } from "./centre-grid.js";
import { step, surfaceHeight } from "./surface.js";

self.onmessage = ({ data: { bytes, heights } }) => {
  const data = JSON.parse(new TextDecoder().decode(bytes));
  const read = (x, z) => heights[(half + z / step) * side + half + x / step] * 0.1;
  const make = Array.isArray(data) ? deckMeshes : data.runs ? shoreMeshes : harborMeshes;
  const parts = joinParts([...make(data, (x, z) => surfaceHeight(read, x, z))]);
  const transfer = parts.flatMap(({ xyz, uv, finish, index, ranges }) => [xyz, uv, finish, index, ranges].map((a) => a.buffer));
  self.postMessage(parts, transfer);
};
