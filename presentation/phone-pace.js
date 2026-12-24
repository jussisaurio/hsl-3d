// How many pixels a phone can afford, from one measurement behind the title.
// Phones grow warm and then slow down, so a drawing may take two thirds of the
// time between two pictures and no more. Safari has no timer for the graphics
// card. A fence tells when it is done, a millisecond or so late, so time
// several drawings in a row. The first round also wakes the card up.
export const allowance = 1000 / 60 * 2 / 3;
const place = "hsl3d-pace", most = 500;
const pause = () => new Promise((resolve) => setTimeout(resolve, 1));

export async function drawingTime(gl, draw, { draws = 4, rounds = 3, clock = () => performance.now() } = {}) {
  const began = clock();
  let best = Infinity;
  for (let round = 0; round < rounds && clock() - began < most; round++) {
    const start = clock();
    for (let i = 0; i < draws; i++) draw();
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!fence) return;
    gl.flush();
    do await pause(); while (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED && clock() - start < 2 * most);
    gl.deleteSync(fence);
    best = Math.min(best, (clock() - start) / draws);
  }
  return best;
}
// Nearly all of the time goes by the pixel, and quality counts along an edge.
export const fitting = (time, quality) => quality * Math.sqrt(allowance / time);

export async function paceOf(gl, draw, quality) {
  const time = await drawingTime(gl, draw), fit = time && Math.min(quality, fitting(time, quality));
  if (fit) try { localStorage[place] = fit.toFixed(2); } catch {}
  return fit;
}
// What an earlier visit found, for those that open without a title.
export function knownPace() {
  try { return Number(localStorage[place]) || undefined; } catch {}
}
