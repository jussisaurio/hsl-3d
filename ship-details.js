import { freshBoard, matchesAIS, timeline } from "./port-calls.js";
import { portTime } from "./port-panel.js";

export function portInfo(board, track, now) {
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
  ropax: "Passenger ship",
  liner: "Passenger ship",
  boat: "Passenger vessel",
  fast: "High-speed craft",
  pilot: "Service vessel",
  coaster: "Cargo ship",
  cargo: "Cargo ship",
  tanker: "Tanker",
  tug: "Tug / tow",
  sail: "Sailboat",
  launch: "Small vessel",
  utility: "Vessel",
};
const compass = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export function shipFacts(track, eye) {
  const { meta, fix, length, width, kind } = track;
  const dx = track.x - eye.x,
    dz = track.z - eye.z;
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
  return { label, size, line };
}
