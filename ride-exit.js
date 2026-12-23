import { ridePanelResource } from "./application/mode-resource.js";
import { exitOffer, resolveExit } from "./application/alighting.js";
import { bindOffer } from "./presentation/offer-button.js";
import { rideCamera } from "./ride-camera.js";
import { landing } from "./alight.js";
import "./ride-exit.css";
import { installRideStops } from "./ride-stops.js";

export function installExit({
  state,
  route,
  clear,
  island,
  walk,
  rideControls,
}) {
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
  const camera = rideCamera(state, rideControls);
  const geometry = { route, clear, island };
  let offered, last;
  const notices = ridePanelResource({
    load: () => import("./ride-notices.js"),
    install: ({ rideNotices }) => rideNotices(button.parentNode),
    refresh(panel) {
      const { v, online, time, history } = state();
      if (online && v) panel.update(v, history(v.id, true), time);
      else panel.clear();
    },
    clear: (panel) => panel.clear(),
    failed: (error) => console.warn("Ride notices unavailable", error),
  });
  function reset() {
    last = offered = undefined;
    notices.sync(undefined);
    camera.reset();
    stops({ ...state(), ride: undefined, v: undefined }, undefined, undefined);
    button.hidden = transfer.hidden = true;
  }
  function refresh(tick) {
    if (tick !== undefined && tick === last) return;
    last = tick;
    const snapshot = state();
    const { v, online, ride } = snapshot;
    notices.sync(online && v ? ride : undefined);
    if (!v) camera.reset();
    const point = v && landing(snapshot, geometry);
    stops(snapshot, v && route(v), point);
    offered = exitOffer(snapshot, point);
    if (point?.onward) {
      const { mode, line, row } = point.onward;
      const text = `Get off & walk to ${mode} ${line} · ${row.code}`;
      if (transfer.textContent !== text) transfer.textContent = text;
    }
    if (transfer.hidden !== !point?.onward) transfer.hidden = !point?.onward;
    if (button.hidden !== !point) button.hidden = !point;
    if (point && label.textContent !== point.stop)
      label.textContent = point.stop;
    return point;
  }
  function commit(pressed, connect) {
    const point = refresh();
    const destination = resolveExit(pressed, offered, point, connect);
    if (!destination) return false;
    walk(destination);
    return true;
  }
  function exit() {
    return !!offered && commit(offered, false);
  }
  bindOffer(
    button,
    () => offered,
    (pressed) => commit(pressed, false),
  );
  bindOffer(
    transfer,
    () => offered,
    (pressed) => commit(pressed, true),
  );
  return {
    refresh,
    reset,
    exit,
    control: camera.control,
    get call() {
      return stops.call;
    },
    get nextStop() {
      return stops.nextStop;
    },
  };
}
