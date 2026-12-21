import { terminus } from "./gtfs.js";
import { serviceOffer, matchesOffer } from "./service.js";

// A boarding card promises a particular service at a particular station.
export function streetOffer({ v, station }, online) {
  return { ...serviceOffer(v, online), station };
}

export function matchesStreetOffer(offer, option, online) {
  return (
    !!offer?.station &&
    offer.station === option.station &&
    matchesOffer(offer, option.v, online)
  );
}

const waitRadius = 35;

// A walk to a pole and a wait for a particular service have different
// completion rules. Keep distance order intact for explicit alternatives.
export function guidedBoarding(
  options,
  { wanted, destination, online, filter, x, z },
) {
  const row = wanted?.row ?? destination;
  if (!row) return { options };
  if (
    (filter && filter !== row.mode) ||
    (wanted && wanted.online !== online) ||
    (wanted?.arrived && Math.hypot(x - row.x, z - row.z) > waitRadius)
  )
    return { options, cancel: true };

  const direction = terminus(wanted?.to);
  const match = options.find(
    ({ pole, v }) =>
      pole?.code === row.code &&
      v.mode === row.mode &&
      (!wanted ||
        (v.line === wanted.line &&
          (!direction || terminus(v.to) === direction))),
  );
  if (!match) return { options: [] };
  if (!wanted) return { options, arrived: true };
  return {
    options: [
      { ...match, requested: true },
      ...options.filter((option) => option !== match),
    ],
    arrived: !wanted.arrived,
  };
}
