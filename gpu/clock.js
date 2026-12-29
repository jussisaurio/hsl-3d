// The card's own clock, for ?report and the tools: how long it really worked on each pass.
// The time until a picture is done also has the waiting in it.
import { passName } from "./pass-name.js";

const most = 128;
export function makeClock(device) {
  let own = null, times = null, list = [], on = false, frameOf;
  // One set for each picture on its way. The stamps are read only once the card has finished:
  // a card with tiles colours a pass long after it was handed over, and nothing makes the
  // reading of a stamp wait for that.
  const spare = [];
  let sets = 0;
  // The frame monitor needs only the union of the pass times. Reuse
  // scratch storage instead of formatting pass names at display rate.
  let spans;
  function duration(at) {
    spans ??= new Float64Array(most * 2);
    let length = 0;
    for (let i = 0; i < at.length; i += 2) {
      const start = Number(at[i]), end = Number(at[i + 1]);
      if (end <= start) continue;
      let j = length;
      while (j && spans[j - 2] > start) {
        spans[j] = spans[j - 2];
        spans[j + 1] = spans[j - 1];
        j -= 2;
      }
      spans[j] = start;
      spans[j + 1] = end;
      length += 2;
    }
    let ns = 0, end = -Infinity;
    for (let j = 0; j < length; j += 2) {
      ns += Math.max(0, spans[j + 1] - Math.max(end, spans[j]));
      end = Math.max(end, spans[j + 1]);
    }
    return ns / 1e6;
  }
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
    return { ms, passes, from: spans[0]?.[1], to: end, at: performance.now() };
  }
  return {
    run(want, frame) {
      on = want && device.features.has("timestamp-query");
      frameOf = frame;
      if (own) own.names = [];
      times = null; list = [];
      return on;
    },
    // Of the last submit that came back, or null.
    read: () => times,
    // All that came back since the last question. A picture can have several submits.
    take() { const all = list; list = []; return all; },
    times(pass) {
      if (on && !own && (spare.length || sets < 8)) own = spare.pop() ?? { names: [], number: sets++,
        set: device.createQuerySet({ type: "timestamp", count: most * 2 }),
        solved: device.createBuffer({ label: "report", size: most * 16, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }),
        buffer: device.createBuffer({ label: "report", size: most * 16, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }) };
      if (!on || !own || own.names.length >= most) return {};
      // Submission may be deferred to a microtask, and readback to a later
      // frame. Keep the identity of the frame that encoded the first pass.
      if (!own.names.length) own.frame = frameOf?.();
      const one = (format) => format && { w: pass.w, h: pass.h, format, samples: pass.samples };
      const i = own.names.push(frameOf ? null : `${passName({ colours: pass.formats.map(one), depth: one(pass.depthFormat) })}, ${pass.w}x${pass.h} ${pass.formats.filter(Boolean).join("+") || "depth"}${pass.depthFormat ? "/" + pass.depthFormat : ""} x${pass.samples}`) - 1;
      return { timestampWrites: { querySet: own.set, beginningOfPassWriteIndex: i * 2, endOfPassWriteIndex: i * 2 + 1 } };
    },
    // After the submit. `sent` tells which picture it belongs to, `done` how many ms later the
    // card had finished it, by the clock of the page.
    sent() {
      if (!own?.names.length) return;
      const one = own, { names, set, solved, buffer } = one, size = names.length * 16, sent = performance.now();
      own = null;
      device.queue.onSubmittedWorkDone().then(async () => {
        const done = performance.now() - sent, encoder = device.createCommandEncoder();
        encoder.resolveQuerySet(set, 0, names.length * 2, solved, 0);
        encoder.copyBufferToBuffer(solved, 0, buffer, 0, size);
        device.queue.submit([encoder.finish()]);
        await buffer.mapAsync(1, 0, size);
        const at = new BigUint64Array(buffer.getMappedRange(0, size));
        times = names[0] === null
          ? { ms: duration(at), frame: one.frame, sent, done }
          : { ...sum(names, at), sent, done };
        if (list.push(times) > 1000) list.shift();
        buffer.unmap();
        one.names = [];
        spare.push(one);
      }).catch(() => {});
    },
  };
}
