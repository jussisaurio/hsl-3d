import { shipCamera, shipViewpoint } from "./ship-camera.js";
import { freshBoard, matchesAIS, readBoard, timeline } from "./port-calls.js";
import { portTime } from "./port-panel.js";
import "./ship-card.css";

function portInfo(board, track, now) {
  if (!freshBoard(board, now)) return "Port information unavailable";
  const events = timeline(
    board.calls.filter((call) => matchesAIS(call, track, now)),
    now,
  );
  if (!events.length) return "No recent or upcoming Helsinki call matched.";
  return (
    events
      .slice(0, 2)
      .map(({ arrival, actual, time, call }) => {
        const action = arrival
          ? actual
            ? "Arrived"
            : "Est. arrival"
          : actual
            ? "Departed"
            : "Est. departure";
        const route = arrival
          ? call.from && "From " + call.from
          : call.to && "To " + call.to;
        return [action + " " + portTime(time, now), route, call.berth]
          .filter(Boolean)
          .join(" · ");
      })
      .join("\n") + "\nHelsinki time · Published port calls"
  );
}

const kinds = {
  liner: "Passenger ship",
  cargo: "Cargo ship",
  tanker: "Tanker",
  tug: "Tug / tow",
  sail: "Sailboat",
  launch: "Small vessel",
  utility: "Vessel",
};
const compass = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export function shipCard(track, camera, dismiss, follow) {
  const panel = document.createElement("aside");
  panel.className = "glass ship-card";
  panel.setAttribute("aria-label", "Vessel identification");
  panel.innerHTML = `
    <div><small></small><strong></strong></div>
    <button aria-label="Close vessel details">×</button>
    <span></span>
    <details><summary>Helsinki port call</summary><div role="status"></div></details>
    <div class="ship-actions"><a href="https://www.digitraffic.fi/en/marine-traffic/" target="_blank" rel="noopener noreferrer">Digitraffic</a>
    <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
    <button>Follow ship ›</button></div>`;
  const name = panel.querySelector("strong"),
    type = panel.querySelector("small"),
    detail = panel.querySelector("span");
  panel.querySelector("button").onclick = dismiss;
  panel.querySelector(".ship-actions button").onclick = () =>
    follow(shipCamera, shipViewpoint(track));
  document.querySelector("#viewport").append(panel);
  const details = panel.querySelector("details"),
    status = details.querySelector("div");
  let next = 0,
    attempt = 0,
    controller,
    board;
  function refreshPort() {
    if (!details.open || controller) return;
    const now = Date.now();
    if (now >= attempt) {
      controller = new AbortController();
      const { signal } = controller;
      attempt = now + 5000;
      if (!board) status.textContent = "Checking port calls…";
      readBoard(signal)
        .then((result) => {
          if (signal.aborted) return;
          board = result;
          if (result) attempt = Math.max(attempt, result.checked + 120000);
        })
        .catch(() => {
          if (!signal.aborted) board = null;
        })
        .finally(() => {
          if (signal.aborted) return;
          controller = null;
          refreshPort();
        });
      return;
    }
    const text = portInfo(board, track, now);
    if (status.textContent !== text) status.textContent = text;
  }
  details.ontoggle = refreshPort;
  function update() {
    const now = performance.now();
    if (now < next) return;
    next = now + 500;
    refreshPort();
    const { meta, fix, length, width, kind } = track;
    const dx = track.x - camera.position.x,
      dz = track.z - camera.position.z;
    const d = Math.hypot(dx, dz);
    const bearing =
      compass[(Math.round((Math.atan2(dx, -dz) * 4) / Math.PI) + 8) % 8];
    const distance =
      d < 1000 ? Math.round(d / 10) * 10 + " m" : (d / 1000).toFixed(1) + " km";
    const speed = Number.isFinite(fix.speed)
      ? ((fix.speed * 3600) / 1852).toFixed(1) + " kn"
      : "Speed unknown";
    const age = Math.max(0, Math.floor(Date.now() / 1000 - fix.time));
    const label = meta.name || "Vessel " + fix.mmsi;
    const size = kinds[kind] + " · " + length + " × " + width + " m";
    const line =
      "≈ " +
      distance +
      (d < 10 ? "" : " " + bearing) +
      " · " +
      speed +
      " · AIS " +
      age +
      " s ago";
    if (name.textContent !== label) name.textContent = label;
    if (type.textContent !== size) type.textContent = size;
    if (detail.textContent !== line) detail.textContent = line;
  }
  update();
  return {
    update,
    dispose() {
      details.ontoggle = null;
      controller?.abort();
      panel.remove();
    },
  };
}
