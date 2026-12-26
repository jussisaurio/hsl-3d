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
export function createOpening(page, { draw = () => {}, end = () => {}, busy = () => false, painted = 0, limit = 85000, stall = 20000 } = {}) {
  const crane = !page.contains("linked") && !page.contains("still");
  const firstShot = page.contains("tall") ? firstShots.tall : firstShots.wide;
  // Lift off once every shader is there, or a frame could stall on the way.
  const patience = 7000;
  // Roofs, parked cars and landmarks go up once the first view is built. The title stays
  // over the pictures they delay, until `busy` says that they are up and none was late for
  // a moment. The camera glides off after some more even ones. Neither waits for ever.
  const late = 50, even = 300, calm = 500, longest = 4000, hidden = 6000;
  let last, rough, built, opened, left, warm, done, moved = 0,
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
    report(state) {
      warm = state;
    },
    sample(now, arrived) {
      const age = now - painted;
      if (now - last > late) rough = now;
      last = now;
      playing &&= page.contains("first");
      if (!playing) {
        if (arrived) finish();
        return;
      }
      if (opened === undefined) {
        // The code is here, then the station, then the shaders one by one.
        // The total can still grow, so never take a step back.
        const linked = !warm || warm.ready;
        // Until the blocks are there, `arrived` has a limit of its own, see arrival.js.
        if (!arrived || done !== warm?.done) {
          done = warm?.done;
          moved = age;
        }
        const share = linked ? 1 : Math.min(1, warm.done / (warm.total || 1));
        if (arrived && linked) built ??= now;
        const up = now - built > hidden || now - built >= even && !(now - rough < even) && !busy();
        const open = (up && age > 1200) || age > limit || age - moved > stall;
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
          (now - opened > patience || (now - opened >= 900 && (!(now - rough < calm) || now - opened > longest) && (!warm || (warm.complete ?? warm.ready))))) left = now;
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
