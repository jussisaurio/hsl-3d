// These numbers are also the public rideFrame column in local frame captures.
export const ridePhase = Object.freeze({ steady: 0, cut: 1, refresh: 2 });
const { steady, cut, refresh } = ridePhase;

// Sample once per submitted camera, after feed actions and navigation.
// Spread a hard ride cut across draws. Keep street resources for the first
// image, refresh the new neighbourhood next, then resume environment probes.
export function createStreetSchedule() {
  let lastUpdate = -Infinity,
    previousRegion,
    previousTarget,
    previousRide;
  let phase = steady;
  function invalidate() {
    lastUpdate = -Infinity;
  }

  function sample(now, session, regional, idleLocal, distance) {
    const target = session.follow ? session.selection : undefined;
    const ride = session.chasing ? target : undefined;
    if (
      previousRegion !== regional ||
      target !== previousTarget ||
      ride !== previousRide
    )
      invalidate();
    if (ride && ride !== previousRide) phase = cut;
    else if (ride && phase === cut) phase = refresh;
    else phase = steady;
    previousTarget = target;
    previousRide = ride;
    previousRegion = regional;

    // Keep the worker pump responsive during opening. Only a settled
    // aerial camera can wait longer for asynchronous tile upgrades.
    const interval = idleLocal && distance > 850 && now > 6500 ? 640 : 180;
    const tiles = phase !== cut && now - lastUpdate > interval;
    if (tiles) lastUpdate = now;
    return {
      tiles,
      rideFrame: phase,
      rideCut: phase === cut,
      reflections: phase === steady && !!target && !regional,
    };
  }
  return { invalidate, sample };
}
