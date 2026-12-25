// Camera distance is the orbit radius in metres. Traffic simulation uses
// the same thresholds with the resolved street focus instead.
export const aerialRange = 850;
export const trafficRange = 2300;
// Beyond this a car moves by about a quarter of a pixel in a 60th of a second,
// so a view at rest needs only half as many draws.
export const glideRange = 1550;
// A view at rest from here on is an overview: idle work may run, and still
// scenery can keep for longer.
export const overviewRange = 500;
// Nearer than this, a resting view on a multisampled screen stays native
// unless its picture is collected over many drawings, see temporal.js.
export const cachedRange = 110;
const cacheWarmup = 5500;

// Before transit sampling we only have the previous frustum. Input, cuts
// and resize wake the clock, so reuse it only for settled local views.
export function streetSampling({
  distance,
  elevation,
  resting,
  regional,
  pending,
  selected,
  exploring,
  planes,
}) {
  const local =
    distance < 2000 && !regional && !pending && !selected && !exploring;
  const idleLocal = local && resting && distance >= overviewRange;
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
  resting,
  samples,
  compact,
  tracking,
  pan,
  travelling,
  gesturing,
  collected = false,
  mirrors = false,
  waves = false,
}) {
  const aerial = distance > aerialRange;
  const warm = now > cacheWarmup;
  const parked = warm && aerial && resting;
  const panning = aerial && !tracking && pan;
  // Multisampled street draws need a separate depth resolve, which pays once
  // the view rests above the roofs, or where few drawings need the scenery.
  // On a wet road everything that moves has a mirror image, and near the eye
  // waves would be seen to step. A phone also spares its processor, as soon as
  // the eye stands still. Near glass and walking views always stay native.
  const streetCache = samples && !compact ? resting && (distance >= cachedRange || collected && !mirrors && !waves) : distance >= 22;
  const settling =
    warm &&
    !parked &&
    (aerial || streetCache) &&
    !tracking &&
    !travelling &&
    !gesturing;
  return { parked, panning, settling, settleAge: distance >= overviewRange || collected && !waves && distance >= cachedRange ? 100 : 46 };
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
