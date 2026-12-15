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
