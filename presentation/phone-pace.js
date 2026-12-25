import { pacePlace } from "../device.js";

// How many pixels a phone can afford, from one measurement behind the title.
// Phones grow warm and then slow down, so a drawing may take two thirds of the
// time between two pictures and no more. The card tells when it is done, a
// little late, so time several drawings in a row where nobody sees them. The
// first round also wakes the card up.
export const allowance = 1000 / 60 * 2 / 3;
const most = 500;

export async function drawingTime(context, draw, { draws = 4, rounds = 3, clock = () => performance.now() } = {}) {
  const began = clock();
  let best = Infinity;
  for (let round = 0; round < rounds && clock() - began < most; round++) {
    const start = clock();
    for (let i = 0; i < draws; i++) draw();
    context.flush();
    await context.device.queue.onSubmittedWorkDone();
    best = Math.min(best, (clock() - start) / draws);
  }
  return best;
}
// Nearly all of the time goes by the pixel, and quality counts along an edge.
export const fitting = (time, quality) => quality * Math.sqrt(allowance / time);

// Other work can only make a drawing look slower than it is, and a first visit is
// busy. So the best of all visits counts. Without a title to hide it (`shown`) a
// phone draws one picture at a time, and only if an earlier visit held it back.
// `spared` is how much the drawing leaves out that a better phone would get.
export async function paceOf(context, draw, quality, { most = quality, shown = false, spared = 1 } = {}) {
  const known = shown ? knownPace() : undefined;
  if (shown && !(known < most)) return known;
  const time = await drawingTime(context, draw, shown ? { draws: 1, rounds: 8 } : undefined);
  const fit = Math.max(known ?? 0, fitting(time * spared, quality));
  try { localStorage[pacePlace] = fit.toFixed(2); } catch {}
  return fit;
}
// What earlier visits found, for those that open without a title.
export function knownPace() {
  try { return Number(localStorage[pacePlace]) || undefined; } catch {}
}
