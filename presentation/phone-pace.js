import { pacePlace } from "../device.js";

// How many pixels a phone can afford, from one measurement behind the title.
// Phones grow warm and then slow down, so a drawing may take two thirds of the
// time between two pictures and no more. Safari has no timer for the graphics
// card. A fence tells when it is done, a little late, so time several drawings
// in a row where nobody sees them. The first round also wakes the card up.
export const allowance = 1000 / 60 * 2 / 3;
const most = 500;

export async function drawingTime(gl, draw, { draws = 4, rounds = 3, clock = () => performance.now() } = {}) {
  const began = clock();
  // Browsers stretch short timers to 4 ms, half a drawing. Messages come at once.
  const { port1, port2 } = new MessageChannel();
  const pause = () => new Promise((resolve) => { port1.onmessage = resolve; port2.postMessage(0); });
  let best = Infinity;
  for (let round = 0; round < rounds && clock() - began < most; round++) {
    const start = clock();
    for (let i = 0; i < draws; i++) draw();
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!fence) { best = undefined; break; }
    gl.flush();
    do await pause(); while (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED && clock() - start < 2 * most);
    gl.deleteSync(fence);
    best = Math.min(best, (clock() - start) / draws);
  }
  port1.close();
  return best;
}
// Nearly all of the time goes by the pixel, and quality counts along an edge.
export const fitting = (time, quality) => quality * Math.sqrt(allowance / time);

// Other work can only make a drawing look slower than it is, and a first visit is
// busy. So the best of all visits counts. Without a title to hide it (`shown`) a
// phone draws one picture at a time, and only if an earlier visit held it back.
// `spared` is how much the drawing leaves out that a better phone would get.
export async function paceOf(gl, draw, quality, { most = quality, shown = false, spared = 1 } = {}) {
  const known = shown ? knownPace() : undefined;
  if (shown && !(known < most)) return known;
  const time = await drawingTime(gl, draw, shown ? { draws: 1, rounds: 8 } : undefined);
  const fit = time && Math.max(known ?? 0, fitting(time * spared, quality));
  if (fit) try { localStorage[pacePlace] = fit.toFixed(2); } catch {}
  return fit;
}
// What earlier visits found, for those that open without a title.
export function knownPace() {
  try { return Number(localStorage[pacePlace]) || undefined; } catch {}
}
