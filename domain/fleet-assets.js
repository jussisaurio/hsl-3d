// Startup prioritises common silhouettes. The more expensive exterior pass
// starts with the longest vehicle. Interior work is requested independently.
export const openingModes = ["bus", "tram", "train", "ferry"];
export const shellModes = ["train", "tram", "bus", "ferry"];
export const cabinGroups = { street: ["bus", "tram"], rail: ["train"] };

export const openingRequest = { kind: "opening", modes: openingModes };
export const shellRequest = {
  kind: "shell",
  modes: [...shellModes, "cars", "pedestrians"],
};
