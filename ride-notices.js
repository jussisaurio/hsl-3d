import { gtfsStop } from "./domain/stop-id.js";
import { displayedReport } from "./domain/report-window.js";
import { attachNotices } from "./service-notices.js";
import { endpoint } from "./transit-endpoint.js";

// Use the report on screen. The route preview also includes stops in
// the opposite direction and must never supply an alert's stop ID.
export function rideNotices(container) {
  let view, vehicle, route, stop, line;
  function clear() {
    view?.dispose();
    view = vehicle = route = stop = line = undefined;
  }
  function contexts(now) {
    return [
      {
        current: true,
        from: now,
        to: now,
        route: route ? "HSL:" + route : undefined,
        stops: stop ? [stop] : [],
      },
    ];
  }
  function update(v, stream, time) {
    const p = displayedReport(v, stream);
    const pole = gtfsStop(p?.nextStop);
    if (
      !endpoint ||
      !p ||
      !(
        time >= p.time &&
        time - p.time < 10 &&
        Date.now() - p.time * 1000 < 15000
      ) ||
      (!p.routeId && !pole)
    )
      return clear();
    if (vehicle !== v.id || line !== v.line) clear();
    if (view && route === p.routeId && stop === pole) return;
    route = p.routeId;
    stop = pole;
    line = v.line;
    vehicle = v.id;
    if (view) return view.refresh();
    const host = document.createElement("aside");
    host.id = "ride-notices";
    container.append(host);
    view = attachNotices(host, endpoint, contexts);
    const note = document.createElement("div");
    note.textContent =
      "Reported route or next stop · Check dates in the message";
    host.querySelector("summary").after(note);
    const fold = host.querySelector("details");
    let previous;
    fold.ontoggle = () => {
      if (!host.isConnected) return;
      if (fold.open) {
        previous = container.scrollTop;
        container.scrollTop = container.scrollHeight;
      } else if (previous != null) {
        container.scrollTop = previous;
      }
    };
  }
  return { update, clear };
}
