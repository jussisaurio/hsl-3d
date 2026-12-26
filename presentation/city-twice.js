// ?report: does the card work for so long, or does it only run slowly? A phone lowers the
// clock of its card when little is asked of it, and then half the work takes as long as all
// of it. So now and then the city goes to the card twice in one picture, by turns with
// pictures as they always are. Work takes twice as long then. The picture is the same.
import { trials } from "../gpu/city-counts.js";

const turns = [1, 2, 2, 1, 2, 1, 1, 2, 1, 2, 2, 1, 2, 1, 1, 2], wait = 15000, first = 3000;
// A city at rest comes from its cache, and what moves on it is not worth a measurement.
const enough = 40, patience = 90;
const middle = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];

// The time is that of the whole picture, from its first pass to the end of its last: a
// stamp at the end of the city alone was once taken before the city was coloured.
export function cityTwice(context, clock = () => performance.now()) {
  const seen = { 1: [], 2: [] }, waits = { 1: [], 2: [] }, gaps = [];
  let next, turn = -1, count = 0, owed = 0, last, whole = false, pictures = [];
  // A picture can go to the card in several parts.
  function take() {
    const parts = context.cardTimes();
    pictures.forEach(({ at, times }, i) => {
      const own = times ? parts.filter(({ sent }) => sent >= at && sent < (pictures[i + 1]?.at ?? Infinity)) : [];
      if (!own.some(({ passes }) => Object.entries(passes).some(([name, pass]) => /^(kept )?city\b/.test(name) && pass.times >= times))) return;
      seen[times].push(Math.max(...own.map(({ to }) => to)) - Math.min(...own.map(({ from }) => from)));
      waits[times].push(Math.max(...own.map(({ sent, done }) => sent + done)) - own[0].sent);
    });
    pictures = [];
  }
  context.trial = (pass) => {
    if (pass.draws.length < enough) return;
    whole = true;
    const own = pictures.at(-1);
    if (turn < 0 || turn >= turns.length || own.times) return;
    own.times = turns[turn++];
    if (own.times === 2) trials.twice(pass);
  };
  return {
    // Before each picture. `free`: somebody looks at the city.
    picture(now, free) {
      if (owed && !--owed) { take(); context.clock(false); }
      if (turn >= 0) {
        if (free && whole) gaps.push(now - last);
        // Some pictures more, for what the card still owes.
        if (!free || turn >= turns.length || ++count > patience) { turn = -1; owed = 20; }
      } else if (free) {
        next ??= now + first;
        if (whole && !owed && now >= next) {
          next = now + wait;
          if (context.clock(true)) { context.cardTimes(); turn = count = 0; }
        }
      }
      if (turn >= 0 || owed) pictures.push({ at: clock() });
      last = now;
      whole = false;
    },
    line() {
      const [once, twice] = [seen[1], seen[2]];
      if (once.length < 4 || twice.length < 4) return "the city twice in one picture: not measured, that needs a map that moves";
      const a = middle(once), b = middle(twice), mean = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
      return `a whole picture takes the card ${a.toFixed(1)} ms, with the city drawn twice ${b.toFixed(1)}, ${(b / a).toFixed(2)} times as long. It is finished after ${middle(waits[1]).toFixed(0)} and ${middle(waits[2]).toFixed(0)} ms (${once.length} and ${twice.length} pictures, the browser asked for ${Math.round(1000 / mean)} a second)`;
    },
  };
}
