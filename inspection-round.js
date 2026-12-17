import { shuffle } from "./trip-book.js";
import { fold } from "./stop-search.js";

// Every sign comes from a distinct, unambiguous entry in the same HSL
// dictionary as the ride announcements. Never mark a real pairing wrong.
export function inspectionRound(stops, names, random = Math.random) {
  const seen = new Set(),
    pool = [];
  const ambiguous = new Set(),
    reverse = new Map();
  for (const [name, sv] of Object.entries(names)) {
    const key = fold(sv);
    if (reverse.has(key) && reverse.get(key) !== name) ambiguous.add(key);
    reverse.set(key, name);
  }
  for (const stop of stops) {
    const { name } = stop,
      sv = names[name];
    if (
      !sv ||
      seen.has(name) ||
      ambiguous.has(fold(sv)) ||
      fold(name) === fold(sv) ||
      /[0-9.(]/.test(name + sv) ||
      Math.max(name.length, sv.length) > 21
    )
      continue;
    seen.add(name);
    pool.push({ stop, sv });
  }
  // Start in town and work outwards. Half the forms, give or take
  // one, have been through the municipal label-swapping department.
  const centre = shuffle(
    pool.filter((p) => Math.hypot(p.stop.x, p.stop.z) < 3000),
    random,
  );
  const outer = shuffle(
    pool.filter((p) => Math.hypot(p.stop.x, p.stop.z) >= 3000),
    random,
  );
  if (centre.length < 8 || outer.length < 6)
    throw Error("Insufficient bilingual stops");
  const valid = shuffle(
    [true, true, true, false, false, false, random() < 0.5],
    random,
  );
  return valid.map((match, i) => {
    const source = i < 4 ? centre : outer;
    const actual = source.pop();
    const printed = match ? actual : source.pop();
    return { actual, printed, match };
  });
}
