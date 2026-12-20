import { sameService, serviceIdentity } from "./domain/service.js";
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
  const transfer = document.createElement("button");
  transfer.id = "quay-transfer";
  transfer.hidden = true;
  button.after(transfer);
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
    const snapshot = state();
    const { v, time, vehicles, rows, online, history } = snapshot;
    watchRide(v, online, history, time);
    if (!v) camera.reset();
    const point =
      v && landing(v, time, vehicles, rows, route, dimensions, clear, island);
    stops(snapshot, v && route(v), point);
    offered = point && { service: serviceIdentity(v), ...point };
    if (point?.onward) {
      const { mode, line, row } = point.onward;
      const text = `Get off & walk to ${mode} ${line} · ${row.code}`;
      if (transfer.textContent !== text) transfer.textContent = text;
    }
    if (transfer.hidden !== !point?.onward) transfer.hidden = !point?.onward;
    if (button.hidden !== !point) button.hidden = !point;
    if (point && label.textContent !== point.stop)
      label.textContent = point.stop;
  }
  function exit(connect = false) {
    const old = offered;
    if (!old) return false;
    refresh();
    if (!offered || !sameService(old.service, offered.service) || old.stop !== offered.stop) return false;
    if (connect && (!old.onward || old.onward.row !== offered.onward?.row ||
        old.onward.mode !== offered.onward.mode || old.onward.line !== offered.onward.line)) return false;
    walk(connect ? offered : { ...offered, onward: undefined });
    return true;
  }
  button.onclick = () => exit();
  transfer.onclick = () => exit(true);
  Object.defineProperty(camera, "nextStop", { get: () => stops.nextStop });
  return Object.assign(camera, { refresh, exit });
}
