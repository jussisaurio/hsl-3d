import { puzzleMap } from "./map-frame.js";

export const inspectionPlan = Object.freeze({
  centre: 4,
  outer: 3,
  centreRadius: 3000,
});
export function signCount(plan = inspectionPlan) {
  return plan.centre + plan.outer;
}
export function inspectorRank(score, total) {
  if (score === total) return "chief";
  if (score / total >= 2 / 3) return "senior";
  if (score / total >= 0.4) return "deputy";
  return "assistant";
}

export function fieldTrip(notes, stamps, limit = 4, random = Math.random) {
  const fresh = [],
    known = [];
  for (const note of notes)
    (stamps.includes(note.id) ? known : fresh).push(note);
  return [...fresh, ...shuffle(known, random)].slice(0, limit);
}
export function choices({ answer, distractors }, random = Math.random) {
  return shuffle(
    [
      { text: answer, right: true },
      ...distractors.map((text) => ({ text, right: false })),
    ],
    random,
  );
}
export const puzzle = Object.freeze({
  views: 3,
  points: 1000,
  decayMetres: 650,
  separationMetres: 540,
});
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
  const points = Math.round(
    puzzle.points * Math.exp(-metres / puzzle.decayMetres),
  );
  return { metres, points };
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
export function course(sites, seed, rules = puzzle) {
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
        (t) =>
          Math.hypot(s.view[0] - t.view[0], s.view[1] - t.view[1]) >
          rules.separationMetres,
      )
    )
      targets.push(s);
    if (targets.length === rules.views) break;
  }
  return targets;
}
