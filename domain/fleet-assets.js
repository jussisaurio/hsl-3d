// The ferry carries its usable deck and seats on the near hull. Street and
// rail vehicles stream a separate cabin. Metro is selectable on the map.
export const vehicleFamilies = {
  coach: { family: "coach", cabin: "street" },
  rail: { family: "rail", cabin: "rail" },
  ferry: { family: "ferry", deck: true, openWater: true },
  marker: { family: "marker" },
};
export const vehicleProfiles = {
  bus: vehicleFamilies.coach,
  tram: { ...vehicleFamilies.coach, articulated: true },
  train: vehicleFamilies.rail,
  ferry: vehicleFamilies.ferry,
  metro: vehicleFamilies.marker,
};

// Eligibility is independent of whether the interior is streamed yet.
export function supportsRide(mode) {
  const profile = vehicleProfiles[mode];
  return !!(profile?.deck || profile?.cabin);
}

export function interiorReady(profile, linked) {
  return !!(profile?.deck || (profile?.cabin && linked));
}

export const openingModes = [];
export const cabinGroups = {};
for (const [mode, profile] of Object.entries(vehicleProfiles)) {
  if (profile.family !== "marker") openingModes.push(mode);
  if (profile.cabin) (cabinGroups[profile.cabin] ??= []).push(mode);
}
export const streetOpening = openingModes.filter(
  (mode) => vehicleProfiles[mode].cabin,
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
    "pedestrians",
  ],
};


// Planar range in metres from the eye. The idle feed adds its own motion
// allowance and keeps open-water traffic for wakes beyond the map target.
export function fleetHorizon(distance, profile) {
  return Math.max(profile?.openWater ? 8000 : 3600, distance * 2.7);
}
