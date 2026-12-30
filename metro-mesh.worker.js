import { meshSphere } from "./mesh-sphere.js";
import { surveyBounds } from "./survey-bounds.js";
import { crossingMeshes } from "./crossing-meshes.js";
import { crossingPlan } from "./domain/crossings.js";
import { name, survey } from "./domain/metro-hall.js";
import { layTracks } from "./domain/metro-line.js";
import { shortWays } from "./domain/short-ways.js";
import { stationPlan } from "./domain/station-halls.js";
import { exits } from "./domain/station-tunnel.js";
import { westExits } from "./domain/west-passage.js";
import { westMeshes } from "./presentation/west-passage-meshes.js";
import { hallParts } from "./great-hall-meshes.js";
import { hakaniemiMeshes } from "./hakaniemi-way-meshes.js";
import { waysUp } from "./domain/ways-up.js";
import { deepWayMeshes } from "./presentation/deep-way-meshes.js";
import { hallStairsMeshes } from "./presentation/hall-stairs-meshes.js";
import { hallMeshes } from "./metro-hall-meshes.js";
import { wayMeshes } from "./metro-way-meshes.js";
import { shortWayMeshes } from "./short-way-meshes.js";
import { tunnelMeshes } from "./presentation/station-tunnel-meshes.js";

// The surfaces of the way down, or of the hall of a station if the rails come along, or
// of the great hall above. Each would make the picture stand still for a while.
self.onmessage = ({ data: asked }) => {
  if (asked === "great hall") {
    const parts = hallParts(), arrays = parts.flatMap(({ position, normal, lit, ids, draws }) => [position, normal, lit, ids, ...draws.map(({ index }) => index)]);
    return self.postMessage(parts, arrays.map(({ buffer }) => buffer));
  }
  if (asked?.rails) layTracks(asked.rails);
  const { solid, clear, treads, signs, shutters } = !asked ? wayMeshes() : asked === "stairs" ? hallStairsMeshes() : asked === "ring" ? tunnelMeshes() : asked === "west" ? westMeshes() : asked.west !== undefined ? shortWayMeshes(westExits[asked.west][0]) : asked.exit !== undefined ? shortWayMeshes((asked.of ? waysUp[asked.of].exits : exits)[asked.exit][0]) : asked.wayUp ? (shortWays[asked.wayUp] ? shortWayMeshes(asked.wayUp) : waysUp[asked.wayUp].deep ? deepWayMeshes(waysUp[asked.wayUp].deep) : hakaniemiMeshes()) : asked.crossing ? crossingMeshes(crossingPlan(asked.crossing)) : hallMeshes(asked.station === name ? survey() : stationPlan(asked.station));
  const buffers = [solid, clear].flatMap((part) => part ? [part.position, part.normal, part.lit, part.ids, part.index].map(({ buffer }) => buffer) : []);
  // The passages and hall stairs land together. Walk their vertices here
  // before transferring the buffers, including every point for Three's sphere
  // but only the drawn triangles (no light ramps) for the passage clusters.
  if (!asked || asked === "stairs") {
    solid.sphere = meshSphere(solid.position, 3);
    if (clear) clear.sphere = meshSphere(clear.position, 3);
    if (!asked) {
      solid.boxes = surveyBounds(solid.position, 3, solid.index.subarray(0, solid.inner));
      buffers.push(solid.boxes.buffer);
    }
  }
  self.postMessage({ solid, clear, signs, shutters, treads: treads?.map(({ chart: { x, y, w, h }, ...tread }) => ({ ...tread, chart: { x, y, w, h } })) }, buffers);
};
