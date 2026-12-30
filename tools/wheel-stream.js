// One second at the requested input frequency. Use the same easing as
// trackpad-profile.js, but travel as far as the 100 × -10 desktop first zoom.
// Dispatch on the host's clock, independent of both Chrome and the page's rAF.
export async function streamWheel(cdp, { width, height }, hz, {
  clock = () => performance.now(), wait = ms => new Promise(resolve => setTimeout(resolve, ms)),
} = {}) {
  const start = clock(), sent = [], pending = [];
  let previous = 0, failed;
  for (let i = 0; i < hz; i++) {
    const delay = start + i * 1000 / hz - clock();
    if (delay > 0) await wait(Math.ceil(delay));
    if (failed) break;
    const u = (i + 1) / hz, progress = 1 - (1 - u) ** 3 * (1 + 3 * u);
    const deltaY = -1000 * (progress - previous);
    previous = progress;
    const row = [clock() - start, deltaY];
    sent.push(row);
    // Keep Chrome's event timestamps. Observe rejections immediately even
    // though we only join the promises once the stream has been dispatched.
    pending.push(cdp.send("Input.dispatchMouseEvent", {
      type: "mouseWheel", x: width / 2, y: height / 2, modifiers: 2, deltaX: 0, deltaY,
    }).then(() => { row.push(clock() - start); }, error => { failed ??= error; }));
  }
  await Promise.all(pending);
  if (failed) throw failed;
  return { hz, sent }; // [host send ms, requested delta, host acknowledgement ms]
}

// The browser may combine several deltas into one event. Use actual deliveries
// for age, and the next callback that acquired a canvas, excluding skipped draws.
// This stops at callback completion, not GPU completion or display presentation.
export function wheelSummary({ wheelStream: { hz, sent }, wheels, callbacks, draws, open }) {
  const times = new Set(draws.map(t => Math.round(t * 10)));
  const rendered = callbacks.filter(([t]) => times.has(Math.round((t - open) * 10)));
  if (!wheels.length || wheels.some(([, , dy, ctrl]) => !ctrl || !Number.isFinite(dy) || dy > 0))
    throw Error("Missing or invalid Ctrl-wheel input");
  const delivered = [], drawn = [];
  let delta = 0, frame = 0;
  for (const [at, heard, dy] of wheels) {
    delta += dy;
    delivered.push(heard - at);
    while (frame < rendered.length && rendered[frame][1] < heard) frame++;
    if (frame === rendered.length) throw Error("No canvas draw after wheel input");
    drawn.push(rendered[frame][2] - at);
  }
  const motion = rendered.filter(([, start]) => start >= wheels[0][1] && start <= wheels.at(-1)[1] + 380);
  const from = motion[0]?.[3], to = motion.at(-1)?.[3];
  if (!(from > to && to > 0)) throw Error("Missing wheel zoom motion");
  let held = 0;
  for (let i = 1; i < motion.length; i++) {
    const distance = motion[i][3], progress = Math.log(distance / from) / Math.log(to / from);
    if (progress >= 0.1 && progress <= 0.9 && distance === motion[i - 1][3]) held++;
  }
  const round = n => Math.round(n * 10) / 10;
  const p95 = values => round(values.sort((a, b) => a - b)[Math.ceil(values.length * .95) - 1]);
  return {
    wheelHz: hz, wheelSent: sent.length, wheelReceived: wheels.length, wheelDelta: round(delta),
    sendSpan: round(sent.at(-1)[0]), sendGapMax: round(Math.max(...sent.slice(1).map(([t], i) => t - sent[i][0]))),
    ackTail: round(Math.max(...sent.map(row => row[2])) - sent.at(-1)[0]),
    wheelSpan: round(wheels.at(-1)[1] - wheels[0][1]), wheelAge95: p95(delivered), wheelDraw95: p95(drawn), wheelHeld: held,
  };
}
