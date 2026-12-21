import { streetMode } from "./transit-modes.js";
export function report(vehicles, time) {
  const fresh = vehicles.filter(
    (v) => time - v.time >= 0 && time - v.time <= 6 && Number.isFinite(v.speed),
  );
  const fast = fresh
    .filter((v) => v.speed > 0)
    .sort((a, b) => b.speed - a.speed);
  const road = fast.filter((v) => streetMode(v.mode));
  const punctual = road
    .filter((v) => Number.isFinite(v.delay))
    .sort((a, b) => Math.abs(a.delay) - Math.abs(b.delay));
  const slow = road.filter((v) => v.speed > 0.5).at(-1);
  const pair = road.find((v) =>
    road.some(
      (b) =>
        b !== v &&
        b.line === v.line &&
        b.mode === v.mode &&
        b.to === v.to &&
        Math.hypot(b.x - v.x, b.z - v.z) < 220,
    ),
  );
  return [
    [fast[0], "Fastest report", "The scenery has been asked to keep up."],
    [
      punctual[0],
      "Closest to schedule",
      "The timetable and reality are on speaking terms.",
      "delay",
    ],
    [
      pair,
      "Same line, same way",
      "Another service is within 220 m. An unofficial reunion.",
    ],
    [
      slow,
      "Taking the scenic route",
      "One of the slowest moving road services. Plenty of time to admire a kerb.",
    ],
    [
      fresh.find((v) => v.mode === "ferry"),
      "Water division",
      "The only entry with a reasonable excuse for drifting.",
    ],
  ]
    .filter(([v]) => v)
    .map(([v, title, note, metric = "speed"]) => ({
      v: { ...v },
      title,
      note,
      metric,
    }));
}
