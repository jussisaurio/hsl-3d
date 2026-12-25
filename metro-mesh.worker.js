import { survey } from "./domain/metro-hall.js";
import { layTracks } from "./domain/metro-line.js";
import { hallMeshes } from "./metro-hall-meshes.js";
import { wayMeshes } from "./metro-way-meshes.js";

// The surfaces of the way down, or of the platform hall if the rails come along.
// Either takes a quarter of a second, in which the picture would stand still.
self.onmessage = ({ data: rails }) => {
  if (rails) layTracks(rails);
  const { solid, clear, treads, signs } = rails ? hallMeshes(survey()) : wayMeshes();
  const buffers = [solid, clear].flatMap((part) => part ? [part.position, part.normal, part.lit, part.ids, part.index].map(({ buffer }) => buffer) : []);
  self.postMessage({ solid, clear, signs, treads: treads?.map(({ chart: { x, y, w, h }, ...tread }) => ({ ...tread, chart: { x, y, w, h } })) }, buffers);
};
