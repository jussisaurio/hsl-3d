import { throughCall } from "./rail-network.js";
// Feed poses are mutable and fleet numbers can be reused between trips.
// Renderers may reuse private records. Offers use a fresh copy at the
// input boundary so neither a repainted marker nor a feed update changes it.
export function serviceIdentity({ id, line, mode, to }, out = {}) {
  out.id = id;
  out.line = line;
  out.mode = mode;
  out.to = to;
  return out;
}

export function sameService(a, b) {
  return (
    a.id === b.id && a.line === b.line && a.mode === b.mode && a.to === b.to
  );
}

// Within one vehicle stream, a double-ended ferry reverses its destination
// at the quay. It is still the same crossing service on the same hull.
export function continuesService(mode, previous, next) {
  return (
    previous.line === next.line &&
    (mode === "ferry" ||
      previous.to === next.to ||
      (mode === "train" && throughCall(previous, next)))
  );
}

// A known following fix can bracket a longer interval on a moored ferry.
// Recorded services use the recording clock, independent of live connectivity.
export function currentReport(feed, vehicle) {
  if (!vehicle) return false;
  return (
    !feed.online ||
    (feed.connected &&
      feed.time >= vehicle.time &&
      (feed.time - vehicle.time <= 12 || feed.time < vehicle.sampleUntil))
  );
}

// A displayed offer must still describe the same service on the same
// source at activation. A feed pose can be reused between those moments.
export function serviceOffer(vehicle, online) {
  return { service: serviceIdentity(vehicle), online };
}

export function matchesOffer(offer, vehicle, online) {
  return (
    !!offer && offer.online === online && sameService(vehicle, offer.service)
  );
}

export function resolveOffer(offer, feed) {
  if (!offer || offer.online !== feed.online) return;
  const vehicle = feed.vehicles.find((v) => sameService(v, offer.service));
  if (currentReport(feed, vehicle)) return vehicle;
}
