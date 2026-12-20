import { puzzleMap } from "./domain/map-frame.js";
// One entry per vehicle and departure snapshot. No account or remote storage.
export const labels = {
  bus: "Bus",
  tram: "Tram",
  train: "Train",
  metro: "Metro",
  ferry: "Ferry",
};
export const modes = Object.keys(labels);
export const key = "hsl3d-side-trips-v1";
export function readBook(storage) {
  let book;
  try {
    book = JSON.parse(storage.getItem(key));
  } catch {}
  const count = (v) => (Number.isSafeInteger(v) && v > 0 ? v : 0);
  return {
    serial: count(book?.serial),
    tickets: Array.isArray(book?.tickets)
      ? book.tickets
          .filter(
            (t) =>
              t &&
              modes.includes(t.mode) &&
              typeof t.id === "string" &&
              typeof t.line === "string" &&
              typeof t.to === "string" &&
              Number.isFinite(t.time) &&
              count(t.serial),
          )
          .slice(0, 30)
      : [],
    stamps: Array.isArray(book?.stamps)
      ? book.stamps.filter((x) => typeof x === "string").slice(0, 100)
      : [],
    wins: count(book?.wins),
    rounds: count(book?.rounds),
    best: count(book?.best),
    inspection: count(book?.inspection) <= 7 ? count(book?.inspection) : 0,
  };
}
export function souvenir(v, online, time, serial) {
  const { id, mode, line, to, speed, delay } = v;
  return {
    id,
    mode,
    line: String(line),
    to: String(to || "Helsinki"),
    speed,
    delay,
    online,
    time: Math.floor(time),
    serial,
  };
}
export function shuffle(items, random = Math.random) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function locate(view, u, v) {
  const x = puzzleMap.x(u),
    z = puzzleMap.z(v);
  const metres = Math.round(Math.hypot(view[0] - x, view[1] - z));
  const points = Math.round(1000 * Math.exp(-metres / 650));
  return { metres, points };
}
export function report(vehicles, time) {
  const fresh = vehicles.filter(
    (v) => time - v.time >= 0 && time - v.time <= 6 && Number.isFinite(v.speed),
  );
  const fast = fresh
    .filter((v) => v.speed > 0)
    .sort((a, b) => b.speed - a.speed);
  const road = fast.filter((v) => v.mode === "bus" || v.mode === "tram");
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
    .map(([v, title, note]) => ({ v: { ...v }, title, note }));
}

// A challenge link carries a seed, never a guess, vehicle history or account.
export function dailySeed(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Helsinki",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replaceAll("-", "");
}
export function course(sites, seed) {
  let x = 0x811c9dc5;
  for (const c of seed) x = Math.imul(x ^ c.charCodeAt(0), 0x01000193);
  function random() {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  }
  const targets = [];
  for (const s of shuffle(sites, random)) {
    if (
      targets.every(
        (t) => Math.hypot(s.view[0] - t.view[0], s.view[1] - t.view[1]) > 540,
      )
    )
      targets.push(s);
    if (targets.length === 3) break;
  }
  return targets;
}
