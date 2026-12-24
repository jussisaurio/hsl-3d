// Camera distance is the orbit radius in metres. Traffic simulation uses
// the same thresholds with the resolved street focus instead.
export const aerialRange = 850;
export const trafficRange = 2300;
export const idleRate = 12;
const cacheWarmup = 5500;

// Before transit sampling we only have the previous frustum. Input, cuts
// and resize wake the clock, so reuse it only for settled local views.
export function streetSampling({
  distance,
  elevation,
  targetRate,
  regional,
  pending,
  selected,
  exploring,
  planes,
}) {
  const local =
    distance < 2000 && !regional && !pending && !selected && !exploring;
  const idleLocal = local && targetRate <= idleRate;
  return {
    distance: local ? distance : 0,
    moving: !idleLocal,
    planes:
      idleLocal &&
      distance > aerialRange &&
      distance < trafficRange &&
      elevation >= 0.54
        ? planes
        : null,
  };
}

// Resolve after navigation. A feed action can change the camera and its
// owner between sampling the transit feed and submitting the city draw.
export function cityCache({
  now,
  distance,
  targetRate,
  samples,
  tracking,
  pan,
  travelling,
  gesturing,
}) {
  const aerial = distance > aerialRange;
  const warm = now > cacheWarmup;
  const parked = warm && aerial && targetRate <= idleRate;
  const panning = aerial && !tracking && pan;
  // Multisampled street draws need a separate depth resolve. Near glass
  // and walking views always stay native.
  const streetCache = !samples && distance >= 22 && targetRate >= 30;
  const settling =
    warm &&
    !parked &&
    (aerial || streetCache) &&
    !tracking &&
    !travelling &&
    !gesturing;
  return { parked, panning, settling, settleAge: aerial ? 100 : 46 };
}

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
    const interval =
      idleLocal && distance > aerialRange && now > 6500 ? 640 : 180;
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
