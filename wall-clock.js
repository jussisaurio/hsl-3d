// The time of day at the instant a frame stands for. Reading the clock inside
// the frame adds however late the callback ran, a few milliseconds that differ
// from frame to frame, and a followed vehicle carries the camera along by it.
export function wallClock(read = Date.now) {
  let offset;
  return (now) => {
    const late = read() - now - offset;
    // Sleep pauses the frame clock on some devices, and people set clocks.
    if (!(Math.abs(late) < 500)) offset = read() - now;
    else offset += Math.max(-0.3, Math.min(0.3, late * 0.02));
    return now + offset;
  };
}
