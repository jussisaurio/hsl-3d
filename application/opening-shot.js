import { homeView } from "../domain/home-view.js";

// Start high enough to see the tram network, then descend to the home view.
// bake-title.js projects the lines of the title through these frames, so
// that they lie on their streets. An upright screen looks down more steeply,
// because its picture is mostly depth.
export const firstShots = {
  wide: { distance: 2000, elevation: 0.85, yaw: homeView.yaw - 0.15 },
  tall: { distance: 2300, elevation: 1.1, yaw: homeView.yaw - 0.35 },
};

// The title covers the city while it loads and links its shaders. index.html
// marks a visit that needs one, and drops the mark on any input: then the
// camera simply stays where the last frame put it. The title is up for long
// enough to be read. It hides all the work that would stop the city later, but
// leaves at its limit, or when the work has not moved for a while (`stall`).
// Times count from its first paint. With nothing new to build it leaves after
// a second. The first visit after a release takes longer, and leaving early
// would only freeze the city.
export function createOpening(page, { draw = () => {}, end = () => {}, painted = 0, limit = 30000, stall = 8000 } = {}) {
  const crane = !page.contains("linked") && !page.contains("still");
  const firstShot = page.contains("tall") ? firstShots.tall : firstShots.wide;
  // Lift off once every shader is there, or a frame could stall on the way.
  const patience = 7000;
  let opened, left, warm, met, done, moved = 0, visit,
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
    // Time since the city appeared, for whatever arrives after it.
    since(now) {
      return playing && opened !== undefined ? now - opened : Infinity;
    },
    // The city is in view but the camera does not move yet, so nobody notices
    // a frame that takes long.
    get holding() {
      return playing && crane && opened !== undefined && left === undefined;
    },
    // Behind the title the camera can go where the city shows what it only loads
    // from near. It is back in time for the first picture.
    visit(pose) {
      visit = pose;
    },
    report(state) {
      warm = state;
    },
    sample(now, arrived) {
      const age = now - painted;
      playing &&= page.contains("first");
      met ??= age;
      // The code itself came this late. The wait was the opening, and the map
      // comes up at home. A long frame at the limit is no reason to skip it.
      if (playing && opened === undefined && met > 8000) {
        page.remove("first");
        playing = false;
      }
      if (!playing) {
        if (arrived) finish();
        // Whoever ends the title during a visit starts above the city as well.
        const back = visit && crane && opened === undefined ? firstShot : undefined;
        visit = undefined;
        return back;
      }
      if (opened === undefined) {
        // The code is here, then the station, then the shaders one by one.
        // The total can still grow, so never take a step back.
        const linked = !warm || warm.ready;
        if (done !== warm?.done) {
          done = warm.done;
          moved = age;
        }
        const share = linked ? 1 : Math.min(1, warm.done / (warm.total || 1));
        const open = (arrived && linked && age > 1200) || age > limit || age - moved > stall;
        const next = open ? 1 : Math.max(progress, 0.15 + (arrived ? 0.2 : 0) + 0.6 * share);
        if (next > progress) draw((progress = next));
        if (open) {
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
      if (opened === undefined && visit && age < limit - 1500) return visit;
      const pose = {};
      for (const key in firstShot)
        pose[key] = firstShot[key] + (homeView[key] - firstShot[key]) * k;
      return pose;
    },
  };
}
