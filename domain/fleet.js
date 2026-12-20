import { coaches } from "./coach.js";
import { train } from "./train.js";
import { ferryLayout } from "./ferry.js";

// Nominal hulls in metres. Compiled layouts own the measured dimensions.
// The metro has a proximity target but no detailed interior.
export function bodySize({ length, width, cars }) {
  return { length, width, sections: cars?.length ?? 1 };
}

export const fleetBodies = {
  bus: bodySize(coaches.bus),
  tram: bodySize(coaches.tram),
  train: bodySize(train),
  ferry: bodySize(ferryLayout),
  metro: { length: 65, width: 3.15, sections: 3 },
};
