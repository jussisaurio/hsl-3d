// CSV order is public. Storage and instrumentation address fields by name.
export const framePhases = Object.freeze([
  "feed",
  "camera",
  "tiles",
  "street",
  "fleet",
  "render",
  "overlay",
]);
export const fields = Object.freeze([
  "timestamp",
  "gap",
  "inputAge",
  ...framePhases,
  "cpu",
  "gpu",
  "heapMiB",
  "textures",
  "geometries",
  "width",
  "regional",
  "distance",
  "targetFPS",
  "gesture",
  "dispatchAge",
  "focusX",
  "focusZ",
  "rideFrame",
  "callbackDelay",
]);

function offsets(names) {
  if (new Set(names).size !== names.length)
    throw Error("Duplicate frame field");
  return Object.freeze(Object.fromEntries(names.map((name, i) => [name, i])));
}

export const gestures = Object.freeze([
  "idle",
  "pan",
  "pinch",
  "orbit",
  "touch",
]);
export const gesture = offsets(gestures);
export const column = offsets(fields);
export const stride = fields.length;

// At a frame-rate transition, allow the slower of the two cadences.
export function lateFrame(gap, previous, rate) {
  return gap > 1000 / Math.min(previous || rate, rate) + 8.33;
}
