import { rideCamera } from "./ride-camera.js";
import { landing } from "./alight.js";
import "./ride-exit.css";
import { installRideStops } from "./ride-stops.js";

export function installExit(state, dimensions, route, clear, island, walk) {
  const button = document.createElement("button");
  button.id = "alight";
  button.hidden = true;
  button.setAttribute("aria-keyshortcuts", "E");
  button.innerHTML = "<kbd>E</kbd>Get off <span></span>";
  document.querySelector("#info").append(button);
  const stops = installRideStops(button.parentNode, refresh, state);
  const label = button.lastChild;
  const camera = rideCamera(state);
  let offered, last, notices, loading;
  function watchRide(v, online, history, time) {
    if (!online || !v) {
      notices?.clear();
      return;
    }
    if (notices) return notices.update(v, history(v.id, true), time);
    if (!loading) {
      loading = import("./ride-notices.js")
        .then(({ rideNotices }) => {
          notices = rideNotices(button.parentNode);
          refresh();
        })
        .catch(() => {});
    }
  }
  function refresh(tick) {
    if (tick !== undefined && tick === last) return;
    last = tick;
    const { v, time, vehicles, rows, online, history } = state();
    watchRide(v, online, history, time);
    if (!v) camera.reset();
    const point =
      v && landing(v, time, vehicles, rows, route, dimensions, clear, island);
    stops(v, time, v && route(v), point);
    offered = point && { id: v.id, ...point };
    if (button.hidden !== !point) button.hidden = !point;
    if (point && label.textContent !== point.stop)
      label.textContent = point.stop;
  }
  function exit() {
    const old = offered;
    if (!old) return false;
    refresh();
    if (old.id !== offered?.id || old.stop !== offered.stop) return false;
    walk(offered);
    return true;
  }
  button.onclick = exit;
  Object.defineProperty(camera, "nextStop", { get: () => stops.nextStop });
  return Object.assign(camera, { refresh, exit });
}
