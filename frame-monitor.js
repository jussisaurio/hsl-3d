import { column, fields, gesture, gestures, lateFrame, stride } from "./frame-schema.js";
import { energyWindows } from "./energy-windows.js";
// Local, opt-in telemetry. Keep a fixed ring, never read pixels or wait for
// the GPU. The separate MapLibre context is not measured by the GL timer.
const count = 3600;
export function frameMonitor(renderer) {
  const ring = new Float64Array(count * stride);
  const energy = new URLSearchParams(location.search).get("perf") === "energy"
    ? energyWindows(ring, performance.timeOrigin)
    : null;
  const gl = renderer.getContext();
  const timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  let encoding;
  const card = !timer && gl.clock?.(true, () => encoding);
  const pending = [],
    free = [];
  const button = document.createElement("button");
  button.id = "frame-monitor";
  button.className = "glass";
  button.textContent = "Measuring…";
  button.title = energy
    ? "Download five-second performance intervals as CSV"
    : "Download recent frame timings as CSV";
  button.style.cssText =
    "position:absolute;bottom:40px;left:12px;z-index:3;font:11px monospace;height:32px;max-width:90%;color:white";
  document.querySelector("#viewport").append(button);
  let received = 0, first = 0,
    kind = gesture.idle,
    lastEvent = -Infinity,
    n = 0,
    index = 0,
    previous = 0,
    start = 0,
    stamp = 0,
    measuring;
  function event(e) {
    if (
      e.target !== renderer.domElement &&
      e.target?.id !== "overlay" &&
      !e.type.startsWith("gesture")
    )
      return;
    if (!first) received = performance.now();
    first ||= e.timeStamp;
    lastEvent = e.timeStamp;
    kind =
      e.type === "wheel"
        ? e.ctrlKey
          ? gesture.pinch
          : e.altKey
            ? gesture.orbit
            : gesture.pan
        : e.type === "pointermove"
          ? gesture.touch
          : gesture.pinch;
  }
  for (const name of ["wheel", "gesturechange"])
    window.addEventListener(name, event, { capture: true, passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.buttons) event(e);
    },
    { capture: true, passive: true },
  );
  document.addEventListener("visibilitychange", () => {
    first = previous = 0;
  });
  const csv = () => {
    const lines = [fields.join(",")];
    for (let i = Math.max(0, n - count); i < n; i++) {
      const k = (i % count) * stride;
      const values = Array.from(ring.subarray(k, k + stride), (v) =>
        Number.isFinite(v) ? +v.toFixed(3) : "",
      );
      values[column.gesture] = gestures[values[column.gesture]];
      lines.push(values.join(","));
    }
    return lines.join("\n");
  };
  button.onclick = () => {
    for (const { program } of renderer.info.programs) {
      if (program && !gl.getProgramParameter(program, gl.LINK_STATUS))
        console.error("Shader Error", gl.getProgramInfoLog(program),
          gl.getAttachedShaders(program)?.map(s => gl.getShaderInfoLog(s)).join("\n"));
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([energy ? energy.csv(n) : csv()], { type: "text/csv" }));
    a.download = energy ? "hsl-energy.csv" : "hsl-frames.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  function poll() {
    if (card) {
      // A frame may have multiple submits. Attribute each to its original
      // ring slot and leave missing or unsupported measurements blank.
      for (const { frame, ms } of gl.cardTimes()) {
        if (frame == null || frame >= n || n - frame >= count || !(ms > 0)) continue;
        const slot = frame % count * stride + column.gpu;
        ring[slot] = (ring[slot] || 0) + ms;
      }
      return;
    }
    if (!pending.length) return;
    const disjoint = gl.getParameter(timer.GPU_DISJOINT_EXT);
    while (pending.length) {
      const item = pending[0];
      if (!disjoint && !gl.getQueryParameter(item.q, gl.QUERY_RESULT_AVAILABLE))
        break;
      pending.shift();
      if (!disjoint && n - item.frame < count)
        ring[(item.frame % count) * stride + column.gpu] =
          gl.getQueryParameter(item.q, gl.QUERY_RESULT) / 1e6;
      free.push(item);
    }
  }
  let report = 0,
    worst = 0,
    missed = 0;
  return {
    begin(now, targetRate = 60) {
      start = stamp = performance.now();
      index = (n % count) * stride;
      ring.fill(NaN, index, index + stride);
      ring[index + column.timestamp] = now;
      ring[index + column.gap] = previous ? now - previous : 0;
      previous = now;
      ring[index + column.targetFPS] = targetRate;
      ring[index + column.callbackDelay] = start - now;
      ring[index + column.gesture] = now - lastEvent < 140 ? kind : gesture.idle;
      if (timer || card) poll();
    },
    mark(field) {
      const time = performance.now();
      ring[index + column[field]] = time - stamp;
      stamp = time;
    },
    gpu() {
      if (card) encoding = n;
      if (timer && pending.length < 6 && !gl.isContextLost()) {
        measuring = free.pop() || { q: gl.createQuery() };
        measuring.frame = n;
        gl.beginQuery(timer.TIME_ELAPSED_EXT, measuring.q);
      }
    },
    finish(regional, distance, x, z, rideFrame = 0) {
      encoding = undefined;
      ring[index + column.rideFrame] = rideFrame;
      ring[index + column.focusX] = x;
      ring[index + column.focusZ] = z;
      ring[index + column.distance] = distance;
      if (measuring) {
        gl.endQuery(timer.TIME_ELAPSED_EXT);
        pending.push(measuring);
        measuring = null;
      }
      const end = performance.now();
      ring[index + column.dispatchAge] = first ? end - received : NaN;
      ring[index + column.inputAge] = first ? end - first : NaN;
      first = 0;
      ring[index + column.cpu] = end - start;
      ring[index + column.heapMiB] = performance.memory?.usedJSHeapSize / 1048576;
      ring[index + column.textures] = renderer.info.memory.textures;
      ring[index + column.geometries] = renderer.info.memory.geometries;
      ring[index + column.width] = renderer.domElement.width;
      ring[index + column.regional] = +regional;
      n++;
      const gap = ring[index + column.gap];
      const prior = ring[(index + ring.length - stride) % ring.length + column.targetFPS];
      if (lateFrame(gap, prior, ring[index + column.targetFPS])) missed++;
      worst = Math.max(worst, gap);
      if (end - report >= 1000) {
        energy?.collect(n);
        button.textContent =
          (energy ? "Energy · Max " : "Max ") +
          Math.round(worst) +
          " ms · " +
          missed +
          " late · ↓ CSV";
        worst = missed = 0;
        report = end;
      }
    },
  };
}
