import { fleetBodies } from "./domain/fleet.js";
import { bodyGap } from "./domain/vehicle-footprint.js";
import { pasilaPiers, pierRows, west, north } from "./pasila.js";

// Cache the same support centres that the station mesh uses.
const piers = [];
pasilaPiers(pierRows.flat(), (x, z) => piers.push(x + west, z + north));
let nearStation = false;

// Sweep visible street vehicles and station piers. The camera steps at most 75 cm per
// axis, so no single step can skip a whole vehicle. Cache nearby transforms
// for the duration of a move, including runs and fast trackpad gestures.
const nearby = [];
let count = 0;
function inside(body, x, z) {
  const dx = x - body.x,
    dz = z - body.z;
  return bodyGap(body.vehicle,dx,dz,body.c,body.s,body.half+0.32,body.width)<0;
}
function occupied(x, z) {
  if (nearStation) {
    for (let i = 0; i < piers.length; i += 2)
      if ((piers[i] - x) ** 2 + (piers[i + 1] - z) ** 2 < 0.67 ** 2)
        return true;
  }
  for (let i = 0; i < count; i++) if (inside(nearby[i], x, z)) return true;
  return false;
}
export function walkObstacles(eye, end, vehicles, filter, cars) {
  count = 0;
  const range = 50 + Math.max(Math.abs(end.x - eye.x), Math.abs(end.z - eye.z));
  for (const v of vehicles) {
    if (
      Math.abs(v.x - eye.x) > range ||
      Math.abs(v.z - eye.z) > range ||
      (filter && v.mode !== filter) ||
      v.mode === "metro" ||
      v.mode === "ferry"
    )
      continue;
    const body = (nearby[count] ??= {});
    const size = fleetBodies[v.mode];
    body.x = v.x;
    body.z = v.z;
    body.half = size.length * 0.5;
    body.width = size.width * 0.5 + 0.32;
    body.c = Math.cos((v.angle * Math.PI) / 180);
    body.s = Math.sin((v.angle * Math.PI) / 180);
    body.vehicle = v;
    // Do not trap a walker inside a late position update.
    if (!inside(body, eye.x, eye.z)) count++;
  }
  // The traffic engine reports a unit forward vector and a half-length.
  // Leave the same buffer used by its pedestrian clearance calculation.
  if (cars) {
    const reach =
      4 + Math.max(Math.abs(end.x - eye.x), Math.abs(end.z - eye.z));
    for (const car of cars) {
      if (
        car.alpha < 0.25 ||
        Math.abs(car.x - eye.x) > reach ||
        Math.abs(car.z - eye.z) > reach
      )
        continue;
      const body = (nearby[count] ??= {});
      body.x = car.x;
      body.z = car.z;
      body.c = -car.dz;
      body.s = car.dx;
      body.half = car.half + 0.5;
      body.width = 1.75;
      body.vehicle = car;
      if (!inside(body, eye.x, eye.z)) count++;
    }
  }
  nearStation =
    Math.max(eye.x, end.x) >= -395 &&
    Math.min(eye.x, end.x) <= -222 &&
    Math.max(eye.z, end.z) >= -2820 &&
    Math.min(eye.z, end.z) <= -2600;
  return count || nearStation ? occupied : null;
}
