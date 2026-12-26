// ?report: does the card work for so long, or does it only run slowly? A phone lowers the
// clock of its card when little is asked of it, and then half the work takes as long as all
// of it. So now and then the city goes to the card twice in one picture, by turns with
// pictures as they always are. Work takes twice as long then. The picture is the same.
import { trials } from "../gpu/city-counts.js";

const turns = [1, 2, 2, 1, 2, 1, 1, 2, 1, 2, 2, 1, 2, 1, 1, 2], wait = 20000, first = 4000;
const middle = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];

export function cityTwice(context) {
  const seen = { 1: [], 2: [] }, gaps = [];
  let from, turn = -1, late = 0, last, tried = false;
  // The time of the city alone, sorted by how often it was drawn.
  function take() {
    for (const { passes } of context.cardTimes()) for (const name in passes)
      if (/^(kept )?city\b/.test(name)) seen[passes[name].times]?.push(passes[name].own);
  }
  function stop() {
    context.trial = undefined;
    turn = -1;
    late = 12; // pictures that the card may still owe
  }
  return {
    // Before each picture. `free`: somebody looks at the city and no other test runs.
    picture(now, free) {
      if (late && !--late) { take(); context.clock(false); }
      if (turn >= 0) {
        if (!free || turn >= turns.length) stop(); else if (last) gaps.push(now - last);
      } else if (free) {
        from ??= now + first - wait;
        if (!late && now - from >= wait) {
          from = now;
          if (context.clock(true)) { context.cardTimes(); turn = 0; tried = true; context.trial = (pass) => { if (turns[turn++] === 2) trials.twice(pass); }; }
        }
      }
      last = turn >= 0 ? now : undefined;
    },
    line() {
      const [once, twice] = [seen[1], seen[2]];
      if (once.length < 4 || twice.length < 4) return tried ? "the city twice in one picture: not enough pictures of it yet" : "the city twice in one picture: not tried yet";
      const a = middle(once), b = middle(twice), mean = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
      return `the city once takes the card ${a.toFixed(1)} ms, twice in one picture ${b.toFixed(1)}, ${(b / a).toFixed(2)} times as long (${once.length} and ${twice.length} pictures, the browser asked for ${Math.round(1000 / mean)} a second)`;
    },
  };
}
