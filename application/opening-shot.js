import { homeView } from "../domain/home-view.js";

// Start low over the station roofs with the sea on the horizon, then
// crane up to the home view. bake-title.js projects the title card's tram
// network through the same first frame, so the two line up on screen.
export const firstShot = { distance: 930, elevation: 0.37, yaw: homeView.yaw - 0.34 };
const duration = 7000;

export function openingShot(t) {
  const k = t * t * t * (t * (t * 6 - 15) + 10);
  const pose = {};
  for (const key in firstShot)
    pose[key] = firstShot[key] + (homeView[key] - firstShot[key]) * k;
  return pose;
}

// The title card covers the first draws. It opens when the station is
// ready, on the first touch, or after a while on a slow connection.
export function createOpening(moving, open) {
  let opened, first;
  return {
    get playing() {
      return moving;
    },
    stop() {
      moving = false;
      opened ??= open() ?? 0;
    },
    sample(now, ready) {
      if (!moving && opened !== undefined) return;
      first ??= now;
      if (opened === undefined && (ready || now - first > 3600)) {
        opened = now;
        open();
      }
      if (!moving) return;
      const t = opened === undefined ? 0 : (now - opened) / duration;
      moving = t < 1;
      return openingShot(Math.min(1, t));
    },
  };
}
