import { tripLink } from "./trip-link.js";

// The camera may be positioned underneath an activity. An explicit ride or
// tour must not also hand the camera to a stop from an older link.
export function linkedPanel(query, hasRideOrTour) {
  const trip = tripLink(query);
  if (trip) return { trip };
  const stop = query.get("stop");
  if (
    !hasRideOrTour &&
    stop &&
    (stop === "nearby" || /^\p{L}{1,2}\d{4}(?:-\d{7})?$/u.test(stop))
  )
    return { stop };
}

// Terrain is mandatory for startup. A camera preset is cancellable and
// may itself advance navigation when it selects a new location. Only
// restore a linked panel if no later user intent superseded startup.
export async function prepareMap(navigation, terrain, preset) {
  let revision = navigation.revision();
  if (preset) {
    const visit = navigation.open(
      preset.load,
      (module) => {
        preset.apply(module);
        revision = navigation.revision();
      },
      preset.failed,
    );
    revision = navigation.revision();
    await Promise.all([visit, terrain]);
  } else await terrain;
  return revision === navigation.revision();
}
