import { shuffle, signCount, inspectionPlan } from "./domain/trip-games.js";
import { fold } from "./stop-search.js";

// Every sign comes from a distinct, unambiguous entry in the same HSL
// dictionary as the ride announcements. Never mark a real pairing wrong.
export function inspectionRound(
  stops,
  names,
  random = Math.random,
  plan = inspectionPlan,
) {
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
    pool.filter((p) => Math.hypot(p.stop.x, p.stop.z) < plan.centreRadius),
    random,
  );
  const outer = shuffle(
    pool.filter((p) => Math.hypot(p.stop.x, p.stop.z) >= plan.centreRadius),
    random,
  );
  const total = signCount(plan);
  const pairs = Math.floor(total / 2);
  const matches = Array(pairs).fill(true).concat(Array(pairs).fill(false));
  if (total % 2) matches.push(random() < 0.5);
  const valid = shuffle(matches, random);
  const take = (pool) => {
    if (!pool.length) throw Error("Insufficient bilingual stops");
    return pool.pop();
  };
  return valid.map((match, i) => {
    const source = i < plan.centre ? centre : outer;
    const actual = take(source);
    const printed = match ? actual : take(source);
    return { actual, printed, match };
  });
}
