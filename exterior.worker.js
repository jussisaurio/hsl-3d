import { carModel } from "./car-model.js";
import { person } from "./pedestrian-model.js";
import { landmarkMeshes } from "./landmark-meshes.js";
import { buildVehicle } from "./vehicle-model.js";
import { sendFleetParts } from "./fleet-packet.js";
import { openingRequest, shellRequest } from "./domain/fleet-assets.js";

function build(kind, mode) {
  if (mode === "cars") return { near: carModel(true), far: carModel(false) };
  if (mode === "pedestrians") return { near: person(true), far: person() };
  return buildVehicle(mode, { near: kind === "shell" });
}

self.onmessage = ({ data: { kind, modes, grid } }) => {
  if (kind === "landmarks") {
    const result = landmarkMeshes(grid), { mesh, finishes } = result;
    self.postMessage({ kind, ...result }, [finishes.palette.buffer, mesh.index.buffer,
      ...Object.values(mesh.attributes).map(({ array }) => array.buffer)]);
    return;
  }
  const request =
    kind === "opening"
      ? openingRequest
      : kind === "shell"
        ? shellRequest
        : null;
  if (!request) throw Error("Unexpected exterior request " + kind);
  for (const mode of modes) {
    if (!request.modes.includes(mode))
      throw Error("Unexpected " + kind + " mode " + mode);
    sendFleetParts(kind, mode, build(kind, mode));
  }
};
