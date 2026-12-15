import { execFile } from "node:child_process";
import { gpuLoad } from "./energy-sample.js";

// Inject only in diagnostic runs. Count submissions inside the app's own
// timer queries, including the ranges submitted via WEBGL_multi_draw.
export function countDraws() {
  const p = WebGL2RenderingContext.prototype;
  const { beginQuery, endQuery, getExtension } = p;
  const wrapped = new WeakSet();
  let active, calls, triangles;
  window.cityDraws = [];
  p.beginQuery = function (target, query) {
    if (this.canvas.id === "city" && target === 0x88bf) {
      active = this;
      calls = triangles = 0;
    }
    return beginQuery.call(this, target, query);
  };
  p.endQuery = function (target) {
    if (active === this && target === 0x88bf) {
      window.cityDraws.push([document.timeline.currentTime, calls, triangles]);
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
  const [header, ...lines] = csv.trim().split("\n");
  const joined = [header + ",calls,triangles,devicePct,rendererPct,tilerPct"];
  for (const line of lines) {
    const t = Number(line.split(",", 1)[0]);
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
