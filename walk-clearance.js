import { shelterLayout } from "./domain/shelter.js";
import { onLand } from "./domain/fleet-assets.js";
import { fleetBodies } from "./domain/fleet.js";
import { bodyGap, nearBody } from "./domain/vehicle-footprint.js";
import { walkingProfile, carBlocks, roadClearance } from "./domain/street.js";
import { anyFootprint, hasFootprints } from "./domain/footprints.js";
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
  const shelters = [];
  let count, shelterCount, startX, startY, startZ;
  function occupied(x, z, fromX = startX, fromZ = startZ) {
    if (streetBlocked(x, z, traffic)) return true;
    for (let i = 0; i < shelterCount; i++)
      if (crossesShelter(shelters[i], x, z, fromX, fromZ)) return true;
    for (let i = 0; i < count; i++) if (inside(nearby[i], x, z)) return true;
    // A walker in the concourse passes below whatever stands on the square.
    return anyFootprint(x, z, (piece) =>
      !(startY < piece.y) && crossesShelter(piece, x, z, fromX, fromZ));
  }
  return function walkObstacles(eye, end, vehicles, filter, cars, stops) {
    count = 0;
    traffic.length = 0;
    const travel = Math.max(Math.abs(end.x - eye.x), Math.abs(end.z - eye.z));
    const padding = walkingProfile.radius;
    startX = eye.x;
    startY = eye.y;
    startZ = eye.z;
    shelterCount = 0;
    const { halfLength, halfDepth } = shelterLayout.walker;
    const reach = travel + Math.hypot(halfLength, halfDepth);
    if (stops)
      for (const { shelter, angle } of stops) {
        if (
          !shelter ||
          Math.abs(eye.x - shelter.x) > reach ||
          Math.abs(eye.z - shelter.z) > reach
        )
          continue;
        const frame = (shelters[shelterCount++] ??= {});
        frame.x = shelter.x;
        frame.z = shelter.z;
        frame.c = Math.cos(angle);
        frame.s = Math.sin(angle);
        frame.boxes = shelter.bench
          ? shelterLayout.withBench
          : shelterLayout.barriers;
      }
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
    return count || traffic.length || shelterCount || station || hasFootprints()
      ? occupied : null;
  };
}

// Test each actual slide segment in the shelter frame. A diagonal drag
// can cross a thin pane between two otherwise unoccupied samples.
function crossesShelter({ x, z, c, s, boxes }, endX, endZ, fromX, fromZ) {
  const u = (fromX - x) * c + (fromZ - z) * s;
  const v = (fromZ - z) * c - (fromX - x) * s;
  const du = (endX - fromX) * c + (endZ - fromZ) * s;
  const dv = (endZ - fromZ) * c - (endX - fromX) * s;
  for (const box of boxes) {
    const a = u - box.x,
      b = v - box.z;
    const w = box.halfLength + walkingProfile.radius;
    const d = box.halfDepth + walkingProfile.radius;
    // A newly streamed panel may already cover the player. Permit escape
    // from that panel while still testing all the others.
    if (Math.abs(a) < w && Math.abs(b) < d) continue;
    if (
      Math.abs(a + du / 2) >= w + Math.abs(du) / 2 ||
      Math.abs(b + dv / 2) >= d + Math.abs(dv) / 2
    )
      continue;
    if (Math.abs(a * dv - b * du) < w * Math.abs(dv) + d * Math.abs(du))
      return true;
  }
  return false;
}
