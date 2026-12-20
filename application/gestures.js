// The orbit value is a distance in metres. Walk and ride values are
// field-of-view multipliers, independent of the map distance.
export const mapRange = Object.freeze({ min: 5.5, max: 32000 });
// Flight changes altitude above terrain, even when streaming range is
// already at its minimum. The camera collision pass enforces local ceilings.
export const flightHeight = Object.freeze({ min: 1.4, max: 32000 });
export const walkLens = Object.freeze({ min: 0.45, max: 1.3 });
export const rideLens = Object.freeze({ min: 0.45, max: 1.25 });

export function wheelInput(mac) {
  let last = -Infinity,
    mode;
  return (e, looking = false) => {
    const dt = e.timeStamp - last;
    last = e.timeStamp;
    if (e.ctrlKey) mode = "pinch";
    else if (e.altKey) mode = "orbit";
    else if (dt > 140 || !mode || mode === "pinch") {
      // macOS trackpads emit pixel deltas, including native momentum.
      // Keep classification stable through the whole scroll burst.
      const stepped =
        e.deltaMode !== 0 ||
        (!e.deltaX &&
          Math.abs(e.deltaY) >= 100 &&
          (e.deltaY % 100 === 0 || e.deltaY % 120 === 0));
      mode = mac && !stepped ? "pan" : "wheel";
    }
    // Horizontal pixel deltas also identify precision touchpads when
    // the browser masks the platform or the first delta looked stepped.
    if (
      looking &&
      (mode === "pan" || (mode === "wheel" && e.deltaMode === 0 && e.deltaX))
    )
      mode = "look";
    return mode;
  };
}

// Compare successive two-contact frames. Cross/dot keeps twists continuous
// through the atan2 branch cut, and translation moves only the midpoint.
export function twoFingerMotion(a, b, c, d) {
  const ax = b.clientX - a.clientX,
    ay = b.clientY - a.clientY;
  const bx = d.clientX - c.clientX,
    by = d.clientY - c.clientY;
  const before = Math.hypot(ax, ay),
    after = Math.hypot(bx, by);
  if (Math.min(before, after) < 2) return null;
  return {
    rotation: Math.atan2(ax * by - ay * bx, ax * bx + ay * by),
    scale: before / after,
    startX: (a.clientX + b.clientX) / 2,
    startY: (a.clientY + b.clientY) / 2,
    endX: (c.clientX + d.clientX) / 2,
    endY: (c.clientY + d.clientY) / 2,
  };
}

// Browser wheel events can arrive in batches or skip a refresh even at
// steady FPS. Accumulate in log space so opposite scale changes cancel.
// Apply most of each change on the next frame and carry the rest across
// short gaps. Do not extrapolate motion after the fingers stop.
export function trackpadZoom(apply) {
  let residual = 0,
    carried = 0,
    px,
    py;
  function flush() {
    if (residual) apply(Math.exp(residual), px, py);
    residual = carried = 0;
  }
  return {
    flush,
    get pending() {
      return residual !== 0;
    },
    cancel() {
      residual = carried = 0;
    },
    push(logScale, x, y, value, limits = mapRange) {
      if (!Number.isFinite(logScale)) return;
      px = x;
      py = y;
      residual = Math.max(
        Math.log(limits.min / value),
        Math.min(Math.log(limits.max / value), residual + logScale),
      );
    },
    step(ms) {
      if (!residual) {
        carried = 0;
        return;
      }
      // Keep the first response unchanged. Drain older motion faster so
      // alternating wheel batches blend without a long trail. A reversal
      // cancels the queued motion first, never sending the camera past it.
      const dt = Math.max(1, ms);
      const old =
        Math.sign(residual) *
        Math.max(
          0,
          Math.min(Math.abs(residual), Math.sign(residual) * carried),
        );
      const tail =
        (residual - old) * Math.exp(-dt / 17) + old * Math.exp(-dt / 7.5);
      if (Math.abs(tail) < 0.00015) return flush();
      apply(Math.exp(residual - tail), px, py);
      residual = carried = tail;
    },
  };
}
