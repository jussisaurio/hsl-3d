// Local IDs are stable across observations, replay and saved tickets.
// Street poles have a different register from rail platforms and quays.
const catalogue = {
  bus: { api: "BUS", street: true },
  tram: { api: "TRAM", street: true },
  train: { api: "RAIL" },
  metro: { api: "SUBWAY" },
  ferry: { api: "FERRY" },
};
export const modes = Object.freeze(Object.keys(catalogue));
const apiModes = new Map(modes.map((mode) => [catalogue[mode].api, mode]));
export function transitMode(apiMode) {
  return apiModes.get(apiMode);
}
export function streetMode(mode) {
  return typeof mode === "string" && catalogue[mode]?.street === true;
}
