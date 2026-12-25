// The card's own clock, for ?report and the tools: how long it really worked on each pass.
// The time until a picture is done also has the waiting in it.
import { passName } from "./pass-name.js";

const most = 128;
export function makeClock(device) {
  let set, solved, names = [], times = null, list = [], on = false, spare = [], flying = [];
  // Two passes can overlap: a phone still draws one while it sorts the triangles of the next.
  // So `ms` is the time in which any of them ran, and `passes` may add up to more. `own`
  // is what a pass added to those before it, and adds up.
  function sum(names, at) {
    const spans = names.map((name, i) => [name, Number(at[i * 2]) / 1e6, Number(at[i * 2 + 1]) / 1e6]).filter(([, a, b]) => b > a).sort((a, b) => a[1] - b[1]), passes = {};
    let ms = 0, end = -Infinity;
    for (const [name, from, to] of spans) {
      const p = passes[name] ??= { ms: 0, own: 0, times: 0 }, own = Math.max(0, to - Math.max(from, end));
      p.ms += to - from; p.own += own; p.times++;
      ms += own; end = Math.max(end, to);
    }
    return { ms, passes, at: performance.now() };
  }
  return {
    run(want) {
      on = want && device.features.has("timestamp-query");
      times = null; names = []; list = [];
      if (on && !set) {
        set = device.createQuerySet({ type: "timestamp", count: most * 2 });
        solved = device.createBuffer({ size: most * 16, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
      }
      return on;
    },
    // Of the last submit that came back, or null.
    read: () => times,
    // All that came back since the last question. A picture can have several submits.
    take() { const all = list; list = []; return all; },
    times(pass) {
      if (!on || names.length >= most) return {};
      const one = (format) => format && { w: pass.w, h: pass.h, format, samples: pass.samples };
      const i = names.push(`${passName({ colours: pass.formats.map(one), depth: one(pass.depthFormat) })}, ${pass.w}x${pass.h} ${pass.formats.filter(Boolean).join("+") || "depth"}${pass.depthFormat ? "/" + pass.depthFormat : ""} x${pass.samples}`) - 1;
      return { timestampWrites: { querySet: set, beginningOfPassWriteIndex: i * 2, endOfPassWriteIndex: i * 2 + 1 } };
    },
    collect(encoder) {
      if (!names.length) return;
      const buffer = spare.pop() ?? device.createBuffer({ size: most * 16, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }), size = names.length * 16;
      encoder.resolveQuerySet(set, 0, names.length * 2, solved, 0);
      encoder.copyBufferToBuffer(solved, 0, buffer, 0, size);
      flying.push({ buffer, names, size });
      names = [];
    },
    // `sent` tells which picture it belongs to.
    sent() {
      const now = performance.now();
      for (const { buffer, names, size } of flying) buffer.mapAsync(1, 0, size).then(() => { times = { ...sum(names, new BigUint64Array(buffer.getMappedRange(0, size))), sent: now }; if (list.push(times) > 1000) list.shift(); buffer.unmap(); spare.push(buffer); }, () => {});
      flying = [];
    },
  };
}
