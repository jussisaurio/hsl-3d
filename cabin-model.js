import { buildVehicle } from "./vehicle-model.js";
import { buildMetro } from "./metro-model.js";
import { cabin } from "./cabin.js";
import { carriage } from "./carriage.js";
import { busWheel } from "./bus-wheel.js";
import { vehicleProfiles } from "./domain/fleet-assets.js";

const interior = { cabin, carriage, busWheel };
export function closeModel(mode, layout) {
  if (!vehicleProfiles[mode]?.cabin)
    throw Error("No separate cabin for " + mode);
  if (mode === "metro") return buildMetro(true, true);
  return buildVehicle(mode, { near: true, layout, interior });
}
