import { frameTable } from "./tools/frame-csv.js";
import { execFile } from "node:child_process";
import { gpuLoad } from "./energy-sample.js";

// Inject only in diagnostic runs. Count submissions inside the app's own
// timer queries, including the ranges submitted via WEBGL_multi_draw.
export function countDraws() {
  const p = WebGL2RenderingContext.prototype;
  const { beginQuery, endQuery, getExtension } = p;
  const wrapped = new WeakSet();
  let active, calls, triangles, shadowCalls, shadowTriangles, mark;
  const viewport = p.viewport;
  // Detect full and partial shadow-map viewports. Count only depth-only
  // draws, since some reflection and probe sizes also match these strips.
  const colorMask = p.colorMask;
  let candidate = false;
  function finishSun() {
    if (!mark) return;
    shadowCalls += calls - mark[0];
    shadowTriangles += triangles - mark[1];
    mark = null;
  }
  p.viewport = function(x, y, w, h) {
    if (active === this) {
      finishSun();
      candidate = (w===h && (w===2048 || w===1024)) ||
        [128,256].some(cell => Math.min(w,h)===cell && Math.max(w,h)<=8*cell && Math.max(w,h)%cell===0);
    }
    return viewport.apply(this, arguments);
  };
  p.colorMask = function(r,g,b,a) {
    if (active === this) {
      finishSun();
      if (candidate && !r && !g && !b && !a) mark = [calls, triangles];
    }
    return colorMask.apply(this, arguments);
  };
  window.cityDraws = [];
  p.beginQuery = function (target, query) {
    if (this.canvas.id === "city" && target === 0x88bf) {
      active = this;
      calls = triangles = shadowCalls = shadowTriangles = 0;
    }
    return beginQuery.call(this, target, query);
  };
  p.endQuery = function (target) {
    if (active === this && target === 0x88bf) {
      finishSun();
      window.cityDraws.push([document.timeline.currentTime, calls, triangles, shadowCalls, shadowTriangles]);
      active = null;
    }
    return endQuery.call(this, target);
  };
  for (const key of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) {
    const draw = p[key], elements = key.includes("Elements"), instanced = key.endsWith("Instanced");
    p[key] = function (mode, a, b, c, d) {
      if (this === active) {
        calls++;
        if (mode === 4) triangles += (elements ? a : b) * (instanced ? (elements ? d : c) : 1) / 3;
      }
      return draw.apply(this, arguments);
    };
  }
  p.getExtension = function (name) {
    const ext = getExtension.call(this, name);
    if (name === "WEBGL_multi_draw" && ext && !wrapped.has(ext)) {
      wrapped.add(ext);
      const gl = this;
      const instanced = ext.multiDrawElementsInstancedWEBGL;
      if (instanced) ext.multiDrawElementsInstancedWEBGL = function (
        mode, counts, first, type, offsets, start, instances, base, n
      ) {
        if (gl === active) {
          calls++;
          if (mode === 4) for (let i = 0; i < n; i++)
            triangles += counts[first + i] * instances[base + i] / 3;
        }
        return instanced.apply(this, arguments);
      };
      const draw = ext.multiDrawElementsWEBGL;
      ext.multiDrawElementsWEBGL = function (mode, counts, first, type, offsets, start, n) {
        if (gl === active) {
          calls++;
          if (mode === 4) for (let i = 0; i < n; i++) triangles += counts[first + i] / 3;
        }
        return draw.apply(this, arguments);
      };
    }
    return ext;
  };
}

// These are device-wide snapshots, including other apps. Keep wall time
// separate from the page clock, which replay may override.
export function sampleDevice(origin) {
  const samples = [];
  let busy = false;
  const timer = setInterval(() => {
    if (busy) return;
    busy = true;
    const start = Date.now();
    execFile("/usr/sbin/ioreg", ["-rw0", "-c", "AGXAccelerator", "-d", "1"],
      { timeout: 500 }, (error, stdout) => {
        busy = false;
        if (!error) samples.push([(start + Date.now()) / 2 - origin, ...gpuLoad(stdout)]);
      });
  }, 250);
  timer.unref();
  return () => {
    clearInterval(timer);
    return samples;
  };
}

export function joinLoad(csv, draws, device) {
  const lookup = new Map(draws.map(([t, ...values]) => [Math.round(t * 1000), values]));
  const {header, lines, timestamp} = frameTable(csv);
  const joined = [header + ",calls,triangles,sunCalls,sunTriangles,devicePct,rendererPct,tilerPct"];
  for (const line of lines) {
    const t = timestamp(line);
    const work = lookup.get(Math.round(t * 1000));
    if (!work) continue;
    let nearest, delta = 125;
    for (const sample of device) {
      const dt = Math.abs(sample[0] - t);
      if (dt <= delta) {
        delta = dt;
        nearest = sample;
      }
    }
    joined.push([line, ...work, nearest?.[1], nearest?.[2], nearest?.[3]].join(","));
  }
  if (joined.length < 100) throw Error("Insufficient matched draws");
  return joined.join("\n") + "\n";
}
