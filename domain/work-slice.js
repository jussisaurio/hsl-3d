// Work that may be spread over several pictures asks here whether this one has time left.
// Whoever opens a slice closes it again. Without one there is no limit, so that a question
// from outside, such as whether the way is free, gets its whole answer at once.
let end = Infinity, around = Infinity;
export function openSlice(ms) { end = ms === Infinity ? Infinity : performance.now() + ms; }
export function closeSlice() { end = Infinity; }
export const limited = () => end !== Infinity;
// The whole answer, whatever time is left.
export function inFull(work) {
  const before = around;
  around = end;
  end = Infinity;
  try { return work(); } finally { end = around; around = before; }
}
// What can wait even then, because an older answer will do.
export function unhurried(work) {
  const before = end;
  end = Math.min(end, around);
  try { return work(); } finally { end = before; }
}
export const timeLeft = () => end === Infinity || performance.now() < end;
