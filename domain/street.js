// Walk dimensions in metres and speeds in metres per second.
export const walkingProfile = Object.freeze({
  eyeHeight: 1.7,
  radius: 0.32,
  speed: 1.7,
  runSpeed: 5,
  streetTolerance: 1,
});

// Both distances are in metres. Only the stop radius affects page coverage.
export const stopRadius = 540;
export const stopPreparationRange = 1600;
export const centralRideRadius = 2150;
// Reuse the local set across small movements. Keep the 350 m Walk
// search radius covered everywhere inside that movement allowance.
export const stopRefreshDistance = 68;
export const walkSearchRadius = 350;
export const connectionRadius = 100;
export const crowdRange = 540;

// The same seeded occupation decision is used when paging the pole IDs
// and when creating seated figures. Time of day can thin this set further.
export function benchSeed(code) {
  // Hash the varying end of the pole code first so consecutive numbers
  // disperse. Keep occupancy independent of the seat/appearance generator.
  let occupancy = 2166136261;
  for (let i = code.length - 1; i >= 0; i--)
    occupancy = Math.imul(occupancy ^ code.charCodeAt(i), 16777619);
  if ((occupancy >>> 0) / 2 ** 32 < 0.51) return 0;
  let seed = 127;
  for (const ch of code) seed = (seed * 173 + ch.charCodeAt(0)) % 2147483647;
  return seed;
}

// The road solver and the renderer each borrow a separate list. Keep the
// original walkers intact, overwrite in place and drop the stale tail last.
export function withRiders(out, walkers, riders, aboard) {
  if (!riders?.length && !aboard?.length) {
    out.length = 0;
    return walkers;
  }
  let n = 0;
  if (walkers) for (const p of walkers) out[n++] = p;
  if (riders) for (const p of riders) out[n++] = p;
  if (aboard) for (const p of aboard) out[n++] = p;
  out.length = n;
  return out;
}

// The player and the road solver use the same padded bumper and side
// distances. Cars report a unit forward vector and a half length in metres.
export const roadClearance = Object.freeze({
  bumper: 0.5 + walkingProfile.radius,
  side: 1.75,
  solidAlpha: 0.25,
});

export function carBlocks(car, x, z) {
  if (car.alpha < roadClearance.solidAlpha) return false;
  const dx = x - car.x,
    dz = z - car.z;
  return (
    Math.abs(dx * car.dx + dz * car.dz) < car.half + roadClearance.bumper &&
    Math.abs(dx * car.dz - dz * car.dx) < roadClearance.side
  );
}
