// What the city knows of the great hall before anybody comes near: which doors
// of the front will open, and that nobody gets in until the hall stands. The
// plan behind them, domain/great-hall.js, comes with the hall itself.

// Double doors of the front, counted from the middle as in station-portal.js.
// Two entrances are mapped, so two pairs of leaves stand open at each side.
export const frontDoors = { pitch: 2.14, open: [-2, -1, 1, 2] };

// `inside` answers for the hall: ceiling(x, z), floor(x, z), people(eye, time, level).
let inside, waiting;
export const openHall = (hall) => {
  inside = hall;
  if (hall) waiting?.();
  waiting = undefined;
};
// For the one visitor who wants in and still stands before the doors.
export const onceOpen = (enter) => { if (inside) enter(); else waiting = enter; };
export const doorstep = { x: 143.4, z: 403.2, yaw: 0.054, elevation: 0.12 };

const near = (x, z) => inside && Math.abs(x - 139) <= 40 && z >= 325 && z <= 405;
// The highest eye that is free at a place, or nothing where a wall stands.
export const hallCeiling = (x, z) => (near(x, z) ? inside.ceiling(x, z) : -Infinity);
export const hallFloor = (x, z) => (near(x, z) ? inside.floor(x, z) : -Infinity);
const nobody = [];
export const hallPeople = (eye, time, level) => inside?.people?.(eye, time, level) ?? nobody;
