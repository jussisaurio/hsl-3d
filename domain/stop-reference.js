// A printed code may label several physical poles. Street poles retain
// their original public links. Other poles sharing a code use their GTFS
// ID to disambiguate links, saved stops, departure signs and HUD readings.
export function stopReference(stop) {
  return stop.ref ?? stop.code;
}

export function qualifiedStop(code, id) {
  if (!Number.isSafeInteger(id) || id <= 0)
    throw Error("Missing GTFS identity for shared stop " + code);
  return code + "-" + id;
}
