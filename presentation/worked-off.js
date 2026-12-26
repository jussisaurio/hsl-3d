// Whether the graphics card has done all that it was sent. Safari holds the page when a
// picture is handed over until its graphics process is through with everything before it:
// 322 ms on the owner's iPhone, right after the title, for 109 MB sent under it. No call
// of ours takes that time, so the title asks the card itself and stays until it answers.
//
// Called once a picture. True once the card has twice in a row answered within `soon` ms
// while next to nothing new was sent. The first answer may only tell of an earlier picture.
export function workedOff({ queue, counts, now = () => performance.now(), soon = 100, little = 256 * 1024, times = 2 }) {
  let waiting = false, good = 0;
  return () => {
    if (good >= times) return true;
    if (waiting) { waiting.pictures++; return false; }
    const mine = waiting = { from: now(), bytes: counts.bytes, pictures: 1 };
    const answer = (fine) => { waiting = false; good = fine ? good + 1 : 0; };
    // A card that is lost gives no answer to wait for. The page starts over then.
    queue.onSubmittedWorkDone().then(
      () => answer(now() - mine.from < soon && counts.bytes - mine.bytes < little * mine.pictures), () => answer(true));
    return false;
  };
}
