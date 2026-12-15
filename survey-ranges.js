import { surveyClusterIndices as stride } from "./survey-view.js";

export const chunk = 128 * stride;

// Clip at exact triangle boundaries, including holes within a single cluster.
// One word names the first box. The next packs the leading skip and exclusive
// end in indices relative to that box. Both fit in 16 bits at 128 clusters.
export function planSurvey(spans, hidden = []) {
  const words = [],
    sheets = [];
  if (hidden.length > spans.length) throw Error("Unknown survey sheet");
  for (const [page, { length, box }] of spans.entries()) {
    const first = words.length / 2;
    let start = 0;
    function emit(end) {
      while (start < end) {
        const head = start % stride;
        const aligned = start - head;
        const limit = Math.min(end - aligned, chunk);
        words.push(box + aligned / stride, head * 65536 + limit);
        start = aligned + limit;
      }
    }
    for (const [a, b] of hidden[page] ?? []) {
      if (
        !Number.isInteger(a) ||
        !Number.isInteger(b) ||
        a % 3 ||
        b % 3 ||
        a < start ||
        b <= a ||
        b > length
      )
        throw Error("Invalid survey replacement");
      emit(a);
      start = b;
    }
    emit(length);
    sheets.push({ first, end: words.length / 2 });
  }
  return { sheets, words: new Uint32Array(words) };
}

// Retain each sheet's command slots across arrivals and evictions. If spare
// commands would crowd out a valid new page, repack to its exact footprint.
export function fitSurvey(next, previous, capacity) {
  const count = next.words.length / 2;
  if (count > capacity) throw Error("Survey range budget exceeded");
  if (!previous) return next;
  let slots = 0;
  const sheets = next.sheets.map(({ first, end }, i) => {
    const old = previous.sheets[i];
    const start = slots;
    slots += Math.max(end - first, old.end - old.first);
    return { first: start, end: slots };
  });
  if (slots === count || slots > capacity) return next;
  const words = new Uint32Array(slots * 2);
  for (const [i, { first, end }] of next.sheets.entries())
    words.set(next.words.subarray(first * 2, end * 2), sheets[i].first * 2);
  return { sheets, words };
}

// A request queue predicts possible holes, never their arrival order.
// Maximize the number of draws over every subset of those holes. Each
// predecessor is either the sheet start or the last chosen hole's end.
// Treating holes from one page independently gives a conservative bound.
export function surveyReservation(spans, pending) {
  planSurvey(spans, pending); // Check ordering and triangle alignment.
  let slots = 0;
  const sheets = spans.map(({ length }, i) => {
    const first = slots;
    const holes = pending[i] ?? [];
    const best = [0];
    for (let j = 0; j <= holes.length; j++) {
      const end = j === holes.length ? length : holes[j][0];
      let max = 0;
      for (let k = 0; k <= j; k++) {
        const start = k ? holes[k - 1][1] : 0;
        const draws =
          start === end
            ? 0
            : Math.ceil((end - start + (start % stride)) / chunk);
        max = Math.max(max, best[k] + draws);
      }
      best.push(max);
    }
    slots += best[best.length - 1];
    return { first, end: slots };
  });
  return { sheets };
}
