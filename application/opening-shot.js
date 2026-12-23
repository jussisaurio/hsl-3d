import { homeView } from "../domain/home-view.js";

// Start low over the station roofs with the sea on the horizon, then
// crane up to the home view. bake-title.js projects the title card's tram
// network through the same first frame, so the two line up on screen.
export const firstShot = { distance: 930, elevation: 0.37, yaw: homeView.yaw - 0.34 };

// The title covers the city while it loads and links its shaders. index.html
// marks a visit that needs one, and drops the mark on any input: then the
// camera simply stays where the last frame put it. The title is up for long
// enough to be read, and never past its limit once there is a map to show.
// Times count from its first paint.
export function createOpening(page, { draw = () => {}, end = () => {}, painted = 0 } = {}) {
  const brief = page.contains("again"),
    crane = !brief && !page.contains("still");
  // With nothing new to build it leaves after a second. The first visit after
  // a release takes longer, and leaving early would only freeze the city.
  const limit = 7800;
  // Lift off once every shader is there, or a frame could stall on the way.
  const patience = 7000;
  let opened, left, warm,
    progress = 0,
    ended = false,
    playing = page.contains("first");
  function finish() {
    if (!ended) end();
    ended = true;
  }
  return {
    // As of the last frame, so the press that ends the opening still sees it.
    get playing() {
      return playing;
    },
    get moving() {
      return playing && crane && opened !== undefined;
    },
    // The city is in view but the camera does not move yet, so nobody notices
    // a frame that takes long.
    get holding() {
      return playing && crane && opened !== undefined && left === undefined;
    },
    report(state) {
      warm = state;
    },
    sample(now, ready) {
      const age = now - painted;
      playing &&= page.contains("first");
      // The wait was the opening. The map comes up at home.
      if (playing && opened === undefined && age > 8000) {
        page.remove("first");
        playing = false;
      }
      if (!playing) {
        if (ready) finish();
        return;
      }
      if (opened === undefined) {
        // The code is here, then the station, then the shaders one by one.
        // The total can still grow, so never take a step back.
        const linked = !warm || warm.ready;
        const share = linked ? 1 : warm.done / (warm.total || 1);
        const next = Math.max(progress, 0.15 + (ready ? 0.2 : 0) + 0.65 * Math.min(1, share));
        if (next > progress) draw((progress = next));
        if ((ready && linked && age > 1200) || age > limit) {
          opened = now;
          page.add("open");
          finish();
          if (!crane) {
            page.remove("first");
            playing = false;
          }
        }
      }
      if (!crane) return;
      // Hold still while the drawn lines dissolve into their streets.
      if (opened !== undefined && left === undefined &&
          (now - opened > patience || (now - opened >= 900 && (!warm || (warm.complete ?? warm.ready))))) left = now;
      const t = Math.min(1, (now - (left ?? now)) / 7000);
      const k = t * t * t * (t * (t * 6 - 15) + 10);
      if (t === 1) page.remove("first");
      const pose = {};
      for (const key in firstShot)
        pose[key] = firstShot[key] + (homeView[key] - firstShot[key]) * k;
      return pose;
    },
  };
}
