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
  let across = dx * body.c + dz * body.s;
  let along = -dx * body.s + dz * body.c;
  const v = body.vehicle;
  if (v.railOffsets) {
    // Match railPair and railShift in the fleet shader.
    const q = (Math.abs(along) * 2) / body.half;
    const offsets = v.railOffsets;
    const inner = offsets[along < 0 ? 1 : 2];
    const end = offsets[along < 0 ? 0 : 3];
    across -= q < 1 ? q * inner : inner + (q - 1) * (end - inner);
  } else if (v.hinges && Math.abs(along) > body.half / 3) {
    const pivot = (Math.sign(along) * body.half) / 3;
    const angle = v.hinges[along < 0 ? 0 : 1] || 0;
    const c = Math.cos(angle),
      s = Math.sin(angle),
      dz = along - pivot;
    along = pivot + dz * c + across * s;
    across = across * c - dz * s;
  }
  return Math.abs(across) < body.width && Math.abs(along) < body.half + 0.32;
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
export function walkObstacles(eye, end, vehicles, filter, dimensions, cars) {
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
    const size = dimensions(v.mode);
    body.x = v.x;
    body.z = v.z;
    body.half = size[0] * 0.5;
    body.width = size[1] * 0.5 + 0.32;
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
