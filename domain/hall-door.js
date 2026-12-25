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
// The middle of the hall, and whether an eye is on its way there. It comes with
// 30 MB for the card. A phone that looks down on the city from above does not
// need it: until the hall stands its doors and its window are drawn shut.
export const hallPlace = { x: 139, y: 12, z: 370 };
const overhead = 60;
export const towardsHall = ({ x, y, z }, reach, phone) =>
  Math.hypot(x - hallPlace.x, y - hallPlace.y, z - hallPlace.z) < reach && !(phone && y > hallPlace.y + overhead);
export const doorstep = { x: 143.4, z: 403.2, yaw: 0.054, elevation: 0.12 };

// The light of the hall takes 17 MB of the card. Who has been far off for a minute
// lets go of it, and has it back before the hall can be seen again, at 420 m.
export function farLight({ bring, drop, retry = 5000 }) {
  let state = "there", near = 0, ended = false;
  return {
    // Whether it is there, for an eye `range` metres away at `now`.
    there(range, now) {
      if (range < 900) near = now;
      if (state === "there" && now - near > 60000) {
        state = "gone";
        drop();
      } else if (state === "gone" && range < 700) {
        state = "coming";
        bring().then(() => {
          state = "there";
          if (ended) drop();
        }, (error) => {
          console.warn("Light of the station hall unavailable", error);
          setTimeout(() => { state = "gone"; }, retry);
        });
      }
      return state === "there";
    },
    end() {
      ended = true;
      if (state === "there") drop();
    },
  };
}
