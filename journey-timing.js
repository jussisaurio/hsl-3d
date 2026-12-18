export const at = (point) =>
  Date.parse(point.estimated?.time || point.scheduledTime);

// Return the time left after all intervening walks, not just the gap
// between the last vehicle and the next. Keep signed milliseconds so
// rounding never turns a missed connection into a possible one.
export function transfers(legs) {
  let arrival,
    walking = 0;
  return legs.map((leg) => {
    if (leg.mode === "WALK") {
      walking += Math.max(0, at(leg.end) - at(leg.start));
      return null;
    }
    const margin = at(leg.start) - arrival - walking;
    const result = Number.isFinite(margin) ? { margin, walking } : null;
    arrival = at(leg.end);
    walking = 0;
    return result;
  });
}

export function transferLabel({ margin, walking }) {
  const suffix = walking ? " after walking" : "";
  if (margin < 0) return "Transfer no longer fits" + suffix;
  if (!margin) return "No spare time" + suffix;
  const minutes = Math.floor(margin / 60000);
  return (minutes ? minutes + " min" : "Under 1 min") + " to spare" + suffix;
}
