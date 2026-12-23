import { homeView } from "../domain/home-view.js";

// Start low over the station roofs with the sea on the horizon, then
// crane up to the home view. bake-title.js projects the title card's tram
// network through the same first frame, so the two line up on screen.
export const firstShot = { distance: 930, elevation: 0.37, yaw: homeView.yaw - 0.34 };

// Only a first visit has an opening. index.html marks it with a class and
// removes the class on any input, so the title ends even while the app is
// still loading, and the camera simply stays where the last frame put it.
// The title waits for the station, but never past the fourth second. If the
// app itself takes twice that, its map is already late: show it as it is.
export function createOpening(page) {
  let opened,
    playing = page.contains("first");
  return {
    // As of the last frame, so the press that ends the opening still sees it.
    get playing() {
      return playing;
    },
    sample(now, ready) {
      playing &&= page.contains("first");
      if (playing && opened === undefined && now > 8000) {
        page.remove("first");
        playing = false;
      }
      if (!playing) return;
      if (opened === undefined && (ready || now > 4000)) {
        opened = now;
        page.add("open");
      }
      // Hold still while the drawn lines dissolve into their streets.
      const t = Math.min(1, Math.max(0, now - (opened ?? now) - 900) / 7000);
      const k = t * t * t * (t * (t * 6 - 15) + 10);
      if (t === 1) page.remove("first");
      const pose = {};
      for (const key in firstShot)
        pose[key] = firstShot[key] + (homeView[key] - firstShot[key]) * k;
      return pose;
    },
  };
}
