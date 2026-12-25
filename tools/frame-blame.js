// Turn a Chrome trace and the page's own notes into one named cause for each
// late frame. Times are in ms on the page's clock.

const overlap = (a, b, from, to) => Math.max(0, Math.min(b, to) - Math.max(a, from));

// Rebuild sampled stacks per thread from the profiler's streamed chunks.
function samplesOf(events, main) {
  const profiles = new Map();
  for (const e of events) {
    if (e.pid !== main.pid || (e.name !== "Profile" && e.name !== "ProfileChunk")) continue;
    let row = profiles.get(e.id);
    if (!row) profiles.set(e.id, row = { nodes: new Map(), list: [] });
    if (e.name === "Profile") Object.assign(row, { tid: e.tid, time: e.args.data.startTime });
    else row.list.push(e.args.data);
  }
  const row = [...profiles.values()].find(p => p.tid === main.tid);
  if (!row) return { nodes: new Map(), samples: [] };
  const samples = [];
  let time = row.time;
  for (const { cpuProfile, timeDeltas = [] } of row.list) {
    for (const node of cpuProfile?.nodes ?? []) row.nodes.set(node.id, node);
    for (const [i, id] of (cpuProfile?.samples ?? []).entries())
      samples.push([time += timeDeltas[i], id]);
  }
  return { nodes: row.nodes, samples: samples.sort((a, b) => a[0] - b[0]) };
}

const label = ({ functionName, url = "", lineNumber }) =>
  (functionName || "(anonymous)") + (url ? " " + url.split("/").at(-1).replace(/-[\w-]{8}\.js.*/, "") + ":" + (lineNumber + 1) : "");

// Follow the heaviest callee down until no single one holds most of the time.
function hotPath({ nodes, samples }, from, to) {
  const root = { name: "", ms: 0, next: new Map() };
  const self = new Map();
  for (let i = 0; i < samples.length; i++) {
    const [at, id] = samples[i];
    const ms = overlap(at, samples[i + 1]?.[0] ?? at, from, to) / 1000;
    if (!(ms > 0) || ms > 1000) continue;
    const stack = [];
    for (let node = nodes.get(id); node; node = nodes.get(node.parent)) stack.unshift(label(node.callFrame));
    if (/^\((idle|program)\)/.test(stack.at(-1) ?? "")) continue;
    self.set(stack.at(-1), (self.get(stack.at(-1)) ?? 0) + ms);
    let place = root;
    place.ms += ms;
    for (const name of stack.slice(1)) {
      if (!place.next.has(name)) place.next.set(name, { name, ms: 0, next: new Map() });
      place = place.next.get(name);
      place.ms += ms;
    }
  }
  const path = [];
  for (let place = root; ;) {
    const best = [...place.next.values()].sort((a, b) => b.ms - a.ms)[0];
    if (!best || best.ms < root.ms * .4) break;
    path.push(best.name + " " + best.ms.toFixed(0));
    place = best;
  }
  return { path: path.slice(-5), self: [...self].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, ms]) => n + " " + ms.toFixed(0)) };
}

// The page's own clock keeps ticking for a few frames while the process of the
// graphics card is held up. What a visitor sees stop is the time between two
// pictures on the screen. A picture that needs no change is not a stop, so the
// process has to be busy for half of that time.
function stopsOf(events, gpu, thread, zero, limit) {
  const shown = events.filter(e => thread && e.pid === thread.pid && /Surface\w*::Present$/.test(e.name))
    .map(e => e.ts + (e.dur ?? 0)).sort((a, b) => a - b);
  const work = gpu.filter(e => e.name === "CommandBufferService:PutChanged"), stops = [];
  for (let i = 1; i < shown.length; i++) {
    const from = shown[i - 1], to = shown[i];
    if (to - from <= limit * 1000) continue;
    const by = new Map();
    for (const e of work) {
      const ms = overlap(e.ts, e.ts + e.dur, from, to) / 1000;
      const name = /WebGL|WebGPU/i.test(e.args?.handler) ? "the city" : "the page";
      if (ms > 0) by.set(name, (by.get(name) ?? 0) + ms);
    }
    const [name, ms] = [...by].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
    if (ms * 2000 >= to - from) stops.push({ at: (from - zero) / 1000, gap: (to - from) / 1000, by: name });
  }
  return { shown: shown.length, stops };
}

export function blame({ events, calls, gaps }, limit = 25) {
  const mark = events.filter(e => e.name.startsWith("frame-clock:")).at(-1);
  if (!mark) throw new Error("The trace has no clock mark");
  const zero = mark.ts - Number(mark.name.split(":")[1]) * 1000;
  const thread = events.find(e => e.name === "thread_name" && e.args.name === "CrGpuMain");
  const own = events.filter(e => e.ph === "X" && e.dur > 200);
  const on = place => own.filter(e => place && e.pid === place.pid && e.tid === place.tid);
  const main = on(mark), gpu = on(thread);
  const profile = samplesOf(events, mark);
  const late = [];
  for (const [a, b] of gaps) {
    if (b - a <= limit) continue;
    const from = zero + a * 1000, to = zero + b * 1000;
    const within = (list, test, start = from) => list.reduce((sum, e) =>
      test.test(e.name) ? sum + overlap(e.ts, e.ts + e.dur, start, to) / 1000 : sum, 0);
    const busy = within(main, /RunTask$/), driver = within(gpu, /RunTask$/, from - 8000);
    const collect = within(main, /^(MinorGC|MajorGC)$/);
    const named = new Map();
    for (const e of gpu) {
      if (/RunTask$|^Scheduler::|^CommandBuffer|TaskGraph|ThreadController/.test(e.name)) continue;
      const ms = overlap(e.ts, e.ts + e.dur, from - 8000, to) / 1000;
      if (ms > 1) named.set(e.name, (named.get(e.name) ?? 0) + ms);
    }
    const notes = new Map();
    for (const [name, start, ms, detail] of calls) {
      // The driver works through first draws long after they were made.
      const draw = /first draw|new state/.test(name);
      if (start < a - (draw ? 150 : 8) || start >= b) continue;
      const program = draw || /link|wait|pipeline/.test(name);
      const key = program ? name + " " + detail : name;
      const row = notes.get(key) ?? [0, 0, 0];
      notes.set(key, [row[0] + 1, row[1] + ms, row[2] + (typeof detail === "number" ? detail : 0)]);
    }
    late.push({
      at: a, gap: b - a, busy, driver, collect,
      kind: collect > (b - a) * .4 ? "garbage" : busy > (b - a) * .55 ? "main thread" :
        driver > (b - a) * .55 ? "graphics driver" : "graphics card or browser",
      ...hotPath(profile, from, to),
      gpu: [...named].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([n, ms]) => n + " " + ms.toFixed(0)),
      notes: [...notes].sort((x, y) => y[1][1] - x[1][1])
        .slice(0, 12).map(([n, [count, ms, bytes]]) =>
        n + (count > 1 ? " x" + count : "") + " " + ms.toFixed(1) + " ms" + (bytes ? " " + (bytes / 1048576).toFixed(1) + " MB" : "")),
    });
  }
  const all = list => list.reduce((sum, e) => /ThreadControllerImpl::RunTask$/.test(e.name) ? sum + e.dur / 1000 : sum, 0);
  return { late, frames: gaps.length, busy: { page: all(main), driver: all(gpu) }, ...stopsOf(events, gpu, thread, zero, limit) };
}

export function summarise(scene, { late, frames, stops = [] }) {
  const lines = [`${scene}: ${late.length} late of ${frames}`];
  for (const f of late) {
    lines.push(`  ${f.gap.toFixed(0)} ms at ${(f.at / 1000).toFixed(2)} s, ${f.kind}` +
      ` (main ${f.busy.toFixed(0)}, driver ${f.driver.toFixed(0)}, garbage ${f.collect.toFixed(0)})`);
    if (f.path.length) lines.push("    in    " + f.path.join(" > "));
    if (f.self.length) lines.push("    self  " + f.self.join(", "));
    if (f.notes.length) lines.push("    calls " + f.notes.join("; "));
    if (f.gpu.length) lines.push("    gpu   " + f.gpu.join(", "));
  }
  for (const { at, gap, by } of stops) lines.push(`  the screen stood still for ${gap.toFixed(0)} ms at ${(at / 1000).toFixed(2)} s, by ${by}`);
  return lines.join("\n");
}
