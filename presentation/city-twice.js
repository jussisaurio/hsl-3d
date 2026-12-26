// ?report: does the card work for so long, or does it only run slowly? A phone lowers the
// clock of its card when little is asked of it, and then half the work takes as long as all
// of it. So now and then the city goes to the card twice in one picture, by turns with
// pictures as they always are. Work takes twice as long then. The picture is the same.
import { trials } from "../gpu/city-counts.js";

const turns = [1, 2, 2, 1, 2, 1, 1, 2, 1, 2, 2, 1, 2, 1, 1, 2], wait = 15000, first = 3000;
// A city at rest comes from its cache, and what moves on it is not worth a measurement.
const enough = 40, patience = 90;
const middle = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];

export function cityTwice(context, clock = () => performance.now()) {
  const seen = { 1: [], 2: [] }, gaps = [];
  let next, turn = -1, pictures = 0, owed = 0, last, whole = false, tries = [];
  function take() {
    for (const { sent, passes } of context.cardTimes()) {
      const mine = tries.findLast(({ at }) => at <= sent);
      if (!mine || mine.used) continue;
      for (const name in passes) if (/^(kept )?city\b/.test(name) && passes[name].times === mine.times) { mine.used = true; seen[mine.times].push(passes[name].own); }
    }
  }
  context.trial = (pass) => {
    if (pass.draws.length < enough) return;
    whole = true;
    if (turn < 0 || turn >= turns.length) return;
    const times = turns[turn++];
    tries.push({ at: clock(), times });
    if (times === 2) trials.twice(pass);
  };
  return {
    // Before each picture. `free`: somebody looks at the city.
    picture(now, free) {
      if (owed && !--owed) { take(); tries = []; context.clock(false); }
      if (turn >= 0) {
        if (free && whole) gaps.push(now - last);
        // Some pictures more, for what the card still owes.
        if (!free || turn >= turns.length || ++pictures > patience) { turn = -1; owed = 12; }
      } else if (free) {
        next ??= now + first;
        if (whole && !owed && now >= next) {
          next = now + wait;
          if (context.clock(true)) { context.cardTimes(); turn = pictures = 0; }
        }
      }
      last = now;
      whole = false;
    },
    line() {
      const [once, twice] = [seen[1], seen[2]];
      if (once.length < 4 || twice.length < 4) return "the city twice in one picture: not measured, that needs a map that moves";
      const a = middle(once), b = middle(twice), mean = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
      return `the city once takes the card ${a.toFixed(1)} ms, twice in one picture ${b.toFixed(1)}, ${(b / a).toFixed(2)} times as long (${once.length} and ${twice.length} pictures, the browser asked for ${Math.round(1000 / mean)} a second)`;
    },
  };
}
