// The ferry carries its usable deck and seats on the near hull. Street and
// rail vehicles stream a separate cabin. The metro is selectable on the map.
// It has a cabin, but only a train on the surface offers a seat in it.
export const vehicleFamilies = {
  coach: { family: "coach", surface: "road", cabin: "street" },
  rail: { family: "rail", surface: "rail", cabin: "rail", carriage: true },
  ferry: { family: "ferry", surface: "water", deck: true },
  metro: { family: "metro", surface: null, cabin: "metro", carriage: true },
};
export const vehicleProfiles = {
  bus: vehicleFamilies.coach,
  tram: { ...vehicleFamilies.coach, surface: "rail", articulated: true },
  train: vehicleFamilies.rail,
  ferry: vehicleFamilies.ferry,
  metro: vehicleFamilies.metro,
};

// A followed vehicle and its attached effects survive a map filter.
// This never promotes a retained camera pose to a fresh observation.
export function visibleVehicle(mode, id, filter, pinned) {
  return !filter || mode === filter ||
    (pinned != null && id === pinned.id && mode === pinned.mode);
}

// Surface describes where the simulated body exists. A map-only report
// can have a proximity footprint without a mesh, collision or sound.
export function hasBody(mode) {
  return vehicleProfiles[mode]?.surface != null;
}

export function onLand(mode) {
  const surface = vehicleProfiles[mode]?.surface;
  return surface === "rail" || surface === "road";
}

export function isCoach(mode) {
  return vehicleProfiles[mode]?.family === "coach";
}

// Eligibility is independent of whether the interior is streamed yet.
export function supportsRide(mode) {
  const profile = vehicleProfiles[mode];
  return !!(profile?.surface && (profile.deck || profile.cabin));
}

export function interiorReady(profile, linked) {
  return !!(profile?.deck || (profile?.cabin && linked));
}

export const openingModes = [];
export const cabinGroups = {};
for (const [mode, profile] of Object.entries(vehicleProfiles)) {
  if (hasBody(mode)) openingModes.push(mode);
  if (profile.cabin) (cabinGroups[profile.cabin] ??= []).push(mode);
}
export const streetOpening = openingModes.filter(
  (mode) => vehicleProfiles[mode].cabin,
);
export const deferredOpening = openingModes.filter(
  (mode) => !streetOpening.includes(mode),
);
export const openingRequest = { kind: "opening", modes: openingModes };
// Build rail and articulated shells first while the common silhouettes
// above are available. Order only determines scheduling, never identity.
const priority = (mode) => {
  const profile = vehicleProfiles[mode];
  if (profile.family === "rail") return 0;
  if (profile.articulated) return 1;
  return profile.deck ? 3 : 2;
};
export const shellRequest = {
  kind: "shell",
  modes: [
    ...openingModes.slice().sort((a, b) => priority(a) - priority(b)),
    "cars",
  ],
};
// Asked for once the first picture stands.
export const lateRequest = { kind: "shell", modes: ["pedestrians"] };


// Planar range in metres from the eye. The idle feed adds its own motion
// allowance and keeps open-water traffic for wakes beyond the map target.
export function fleetHorizon(distance, profile) {
  return Math.max(profile?.surface === "water" ? 8000 : 3600, distance * 2.7);
}
