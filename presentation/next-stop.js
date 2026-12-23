import { progressTracker } from "../simulation/route-progress.js";
export { telemetry } from "./vehicle-report.js";

function metres(distance) {
  return distance >= 1000
    ? (distance / 1000).toFixed(1) + " km"
    : Math.max(10, Math.round(distance / 10) * 10) + " m";
}

// The next stop along the estimated route, in the map's vehicle card. On
// board, the ride's own stop list takes its place.
export function nextStopRow(panel) {
  const progress = progressTracker();
  const row = document.createElement("div");
  row.id = "next-stop";
  row.title = "Next stop, estimated from the route";
  row.hidden = true;
  const name = document.createElement("b"),
    range = document.createElement("span");
  row.append(name, range);
  panel.querySelector(".ride-destination").after(row);
  return (v, time, path) => {
    const at = progress(v, time, path);
    row.hidden = !at;
    if (!at) return;
    const stop = at.stops[at.next][2];
    const distance = "≈ " + metres(at.marks[at.next] - at.distance);
    if (name.textContent !== stop) name.textContent = stop;
    if (range.textContent !== distance) range.textContent = distance;
  };
}
