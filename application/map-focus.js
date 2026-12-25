import { landmarkFade } from "../domain/camera.js";

// The map can aim at one fixed place, follow a hull or play a tour.
// A ride or manual navigation can relinquish that focus synchronously. The
// path of the tour loads when somebody first asks for it.
export function createMapFocus(renderTour, path) {
  const free = { kind: "free" };
  let current = free;

  function replace(next) {
    const previous = current;
    current = next;
    previous.view?.dispose();
    if (previous.film && previous.film !== next.film) {
      // The film leaves the camera where it stands, looking at what it looked at.
      const subject = previous.film.end();
      if (subject && next === free) current = { kind: "place", subject };
    }
    if (previous.tour || next.tour) renderTour(next.tour ?? "idle");
  }
  function clear() {
    if (current !== free) replace(free);
  }
  function interrupt() {
    if (current.tour) clear();
  }
  // A film brings a camera of its own and ends with the first touch.
  function show(film) {
    replace({ kind: "tour", tour: "film", film });
  }
  function play() {
    if (current.tour === "playing") return;
    replace({
      kind: "tour",
      tour: "playing",
      seconds: current.seconds ?? 0,
    });
    if (path) return;
    const tour = current;
    import("../simulation/flyover.js").then(
      (loaded) => { path = loaded; },
      () => { if (current === tour) clear(); },
    );
  }
  function pause() {
    if (current.tour === "playing")
      replace({ kind: "tour", tour: "paused", seconds: current.seconds });
  }
  function sampleTour(now, ready, hidden, width, height) {
    if (current.tour !== "playing" || !path) return;
    current.fresh = !current.step;
    current.step ??= path.flightClock();
    // Keep the first view steady until the station arrives. If its tile
    // fails, the rest of the tour must still be reachable.
    current.started ??= now;
    const moving = current.seconds > 0 || ready || now - current.started > 3200;
    current.seconds += current.step(now, moving && !hidden);
    const shot = path.flyover(current.seconds);
    shot.distance *= Math.min(1.85, Math.max(1, (0.85 * height) / width));
    return shot;
  }

  function place(x, z, height) {
    replace(height ? { kind: "place", subject: { x, z, height } } : free);
  }
  function moved(x, z) {
    if (current.kind === "place" && landmarkFade(current.subject, x, z) >= 1)
      clear();
  }
  function leaveShip() {
    if (current.kind === "ship") clear();
  }
  function follow({ x, z, height, mount }) {
    const owner = { kind: "ship", subject: { x, z, height } };
    owner.view = mount(() => {
      if (current === owner) clear();
    });
    replace(owner);
  }
  function sampleShip(now, outside) {
    const owner = current;
    if (owner.kind !== "ship") return;
    if (outside || !owner.view.update(now)) {
      if (current === owner) clear();
      return;
    }
    if (current !== owner) return;
    const { track } = owner.view;
    owner.subject.x = track.x;
    owner.subject.z = track.z;
    return owner.view;
  }

  return {
    clear,
    interrupt,
    play,
    show,
    pause,
    sampleTour,
    place,
    moved,
    leaveShip,
    follow,
    sampleShip,
    get subject() {
      return current.subject;
    },
    get tracking() {
      return current.kind === "ship";
    },
    get sailing() {
      return current.view?.track.speed > 0;
    },
    get playing() {
      return current.tour === "playing" || !!current.film;
    },
    get film() {
      return current.film;
    },
    // Only its first picture is due, and the camera may be far from it.
    get fresh() {
      return !!current.fresh;
    },
    get paused() {
      return current.tour === "paused";
    },
  };
}
