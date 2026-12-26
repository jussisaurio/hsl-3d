import { survey } from "./domain/metro-hall.js";
import { layTracks } from "./domain/metro-line.js";
import { hallParts } from "./great-hall-meshes.js";
import { hallMeshes } from "./metro-hall-meshes.js";
import { wayMeshes } from "./metro-way-meshes.js";

// The surfaces of the way down, or of the platform hall if the rails come along, or
// of the great hall above. Each would make the picture stand still for a while.
self.onmessage = ({ data: rails }) => {
  if (rails === "great hall") {
    const parts = hallParts(), arrays = parts.flatMap(({ position, normal, lit, ids, draws }) => [position, normal, lit, ids, ...draws.map(({ index }) => index)]);
    return self.postMessage(parts, arrays.map(({ buffer }) => buffer));
  }
  if (rails) layTracks(rails);
  const { solid, clear, treads, signs } = rails ? hallMeshes(survey()) : wayMeshes();
  const buffers = [solid, clear].flatMap((part) => part ? [part.position, part.normal, part.lit, part.ids, part.index].map(({ buffer }) => buffer) : []);
  self.postMessage({ solid, clear, signs, treads: treads?.map(({ chart: { x, y, w, h }, ...tread }) => ({ ...tread, chart: { x, y, w, h } })) }, buffers);
};
