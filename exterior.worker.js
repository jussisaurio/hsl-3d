import { carLevels } from "./car-model.js";
import { buildVehicle } from "./vehicle-model.js";
import { sendFleetParts } from "./fleet-packet.js";
import { openingRequest, shellRequest } from "./domain/fleet-assets.js";

function build(kind, mode) {
  if (mode === "cars") return carLevels();
  return buildVehicle(mode, { near: kind === "shell" });
}

self.onmessage = ({ data: { kind, modes } }) => {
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
