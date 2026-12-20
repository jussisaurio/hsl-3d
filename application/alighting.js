import { matchesOffer, serviceOffer } from "../domain/service.js";

// Capture facts, never a borrowed vehicle, street row or proposed foot position.
// The selection token distinguishes two rides on the same fleet number.
export function exitOffer({ ride, v, online }, point) {
  if (!point) return;
  const link = point.onward;
  return {
    ...serviceOffer(v, online),
    ride,
    stop: point.stop,
    station: point.station,
    onward: link && { pole: link.row.code, mode: link.mode, line: link.line },
  };
}

export function resolveExit(offer, current, point, connect) {
  if (
    !offer ||
    !current ||
    !point ||
    offer.ride !== current.ride ||
    !matchesOffer(offer, current.service, current.online) ||
    offer.stop !== current.stop ||
    offer.station !== current.station
  )
    return;
  if (connect) {
    const a = offer.onward,
      b = current.onward;
    if (!a || !b || a.pole !== b.pole || a.mode !== b.mode || a.line !== b.line)
      return;
  }
  return {
    ...point,
    service: current.service,
    onward: connect ? point.onward : undefined,
  };
}
