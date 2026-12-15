import { energyWindows } from "./energy-windows.js";
// Local, opt-in telemetry. Keep a fixed ring, never read pixels or wait for
// the GPU. The separate MapLibre context is not measured by the GL timer.
const count = 3600;
const fields = [
  "timestamp",
  "gap",
  "inputAge",
  "feed",
  "camera",
  "tiles",
  "street",
  "fleet",
  "render",
  "overlay",
  "cpu",
  "gpu",
  "heapMiB",
  "textures",
  "geometries",
  "width",
  "regional",
  "distance",
  "targetFPS",
  "gesture",
  "dispatchAge",
  "focusX",
  "focusZ",
  "rideFrame",
  "callbackDelay",
];
const stride = fields.length;
export function frameMonitor(renderer) {
  const ring = new Float64Array(count * stride);
  const energy = new URLSearchParams(location.search).get("perf") === "energy"
    ? energyWindows(ring, stride, performance.timeOrigin)
    : null;
  const gl = renderer.getContext();
  const timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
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
    kind = 0,
    lastEvent = -Infinity,
    n = 0,
    index = 0,
    previous = 0,
    start = 0,
    stamp = 0,
    measuring;
  const gestures = ["idle", "pan", "pinch", "orbit", "touch"];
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
          ? 2
          : e.altKey
            ? 3
            : 1
        : e.type === "pointermove"
          ? 4
          : 2;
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
      values[19] = gestures[values[19]];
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
    if (!pending.length) return;
    const disjoint = gl.getParameter(timer.GPU_DISJOINT_EXT);
    while (pending.length) {
      const item = pending[0];
      if (!disjoint && !gl.getQueryParameter(item.q, gl.QUERY_RESULT_AVAILABLE))
        break;
      pending.shift();
      if (!disjoint && n - item.frame < count)
        ring[(item.frame % count) * stride + 11] =
          gl.getQueryParameter(item.q, gl.QUERY_RESULT) / 1e6;
      free.push(item);
    }
  }
  let report = 0,
    worst = 0,
    missed = 0;
  return {
    begin(now, targetRate = 60, rideFrame = 0) {
      start = stamp = performance.now();
      index = (n % count) * stride;
      ring.fill(NaN, index, index + stride);
      ring[index] = now;
      ring[index + 1] = previous ? now - previous : 0;
      previous = now;
      ring[index + 18] = targetRate;
      ring[index + 23] = rideFrame;
      ring[index + 24] = start - now;
      ring[index + 19] = now - lastEvent < 140 ? kind : 0;
      if (timer) poll();
    },
    mark(field) {
      const time = performance.now();
      ring[index + field] = time - stamp;
      stamp = time;
    },
    gpu() {
      if (timer && pending.length < 6 && !gl.isContextLost()) {
        measuring = free.pop() || { q: gl.createQuery() };
        measuring.frame = n;
        gl.beginQuery(timer.TIME_ELAPSED_EXT, measuring.q);
      }
    },
    finish(regional, distance, x, z) {
      ring[index + 21] = x;
      ring[index + 22] = z;
      ring[index + 17] = distance;
      if (measuring) {
        gl.endQuery(timer.TIME_ELAPSED_EXT);
        pending.push(measuring);
        measuring = null;
      }
      const end = performance.now();
      ring[index + 20] = first ? end - received : NaN;
      ring[index + 2] = first ? end - first : NaN;
      first = 0;
      ring[index + 10] = end - start;
      ring[index + 12] = performance.memory?.usedJSHeapSize / 1048576;
      ring[index + 13] = renderer.info.memory.textures;
      ring[index + 14] = renderer.info.memory.geometries;
      ring[index + 15] = renderer.domElement.width;
      ring[index + 16] = +regional;
      n++;
      const gap = ring[index + 1];
      const prior = ring[(index + ring.length - stride) % ring.length + 18];
      if (gap > 1000 / Math.min(prior, ring[index + 18]) + 8.33) missed++;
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
