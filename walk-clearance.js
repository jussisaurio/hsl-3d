import { onLand } from "./domain/fleet-assets.js";
import { fleetBodies } from "./domain/fleet.js";
import { bodyGap, nearBody } from "./domain/vehicle-footprint.js";
import { walkingProfile, carBlocks, roadClearance } from "./domain/street.js";
import { pasilaPiers, supports, west, north, pierRadius } from "./pasila.js";

const piers = [];
const radius = pierRadius + walkingProfile.radius;
let left = Infinity,
  right = -Infinity,
  top = Infinity,
  bottom = -Infinity;
pasilaPiers(Object.values(supports).flat(), (u, v) => {
  const x = u + west,
    z = v + north;
  piers.push(x, z);
  left = Math.min(left, x - radius);
  right = Math.max(right, x + radius);
  top = Math.min(top, z - radius);
  bottom = Math.max(bottom, z + radius);
});

export function streetBlocked(x, z, cars) {
  if (x >= left && x <= right && z >= top && z <= bottom) {
    for (let i = 0; i < piers.length; i += 2)
      if ((piers[i] - x) ** 2 + (piers[i + 1] - z) ** 2 < radius ** 2)
        return true;
  }
  if (cars) for (const car of cars) if (carBlocks(car, x, z)) return true;
  return false;
}

function inside(body, x, z) {
  return (
    bodyGap(
      body.vehicle,
      x - body.x,
      z - body.z,
      body.c,
      body.s,
      body.half,
      body.width,
    ) < 0
  );
}

// Borrow the returned predicate until this walker starts its next move.
// Cache nearby transforms across the camera's substeps. A new observation
// can overlap the eye, in which case allow escape from that obstacle.
export function createWalkSweep() {
  const nearby = [],
    traffic = [];
  let count;
  function occupied(x, z) {
    if (streetBlocked(x, z, traffic)) return true;
    for (let i = 0; i < count; i++) if (inside(nearby[i], x, z)) return true;
    return false;
  }
  return function walkObstacles(eye, end, vehicles, filter, cars) {
    count = 0;
    traffic.length = 0;
    const travel = Math.max(Math.abs(end.x - eye.x), Math.abs(end.z - eye.z));
    const padding = walkingProfile.radius;
    for (const v of vehicles) {
      if (
        (filter && v.mode !== filter) ||
        !onLand(v.mode) ||
        !nearBody(v, eye.x, eye.z, travel + 2 * padding)
      )
        continue;
      const body = (nearby[count] ??= {});
      const size = fleetBodies[v.mode];
      body.x = v.x;
      body.z = v.z;
      body.half = size.length * 0.5 + padding;
      body.width = size.width * 0.5 + padding;
      body.c = Math.cos((v.angle * Math.PI) / 180);
      body.s = Math.sin((v.angle * Math.PI) / 180);
      body.vehicle = v;
      if (!inside(body, eye.x, eye.z)) count++;
    }
    if (cars)
      for (const car of cars) {
        const reach =
          travel + car.half + roadClearance.bumper + roadClearance.side;
        if (
          car.alpha >= roadClearance.solidAlpha &&
          Math.abs(car.x - eye.x) <= reach &&
          Math.abs(car.z - eye.z) <= reach &&
          !carBlocks(car, eye.x, eye.z)
        )
          traffic.push(car);
      }
    const station =
      Math.max(eye.x, end.x) >= left &&
      Math.min(eye.x, end.x) <= right &&
      Math.max(eye.z, end.z) >= top &&
      Math.min(eye.z, end.z) <= bottom;
    return count || traffic.length || station ? occupied : null;
  };
}
