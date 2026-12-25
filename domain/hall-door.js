// What the city knows of the great hall before anybody comes near: which doors
// of the front will open, and that nobody gets in until the hall stands. The
// plan behind them, domain/great-hall.js, comes with the hall itself.
import { addRoom } from "./indoors.js";

// Double doors of the front, counted from the middle as in station-portal.js.
// Two entrances are mapped, so two pairs of leaves stand open at each side.
export const frontDoors = { pitch: 2.14, open: [-2, -1, 1, 2] };

let waiting, away;
// `hall` is a room of indoors.js.
export function openHall(hall) {
  away?.();
  away = hall && addRoom(hall);
  if (hall) waiting?.();
  waiting = undefined;
}
// For the one visitor who wants in and still stands before the doors.
export const onceOpen = (enter) => { if (away) enter(); else waiting = enter; };
export const doorstep = { x: 143.4, z: 403.2, yaw: 0.054, elevation: 0.12 };
