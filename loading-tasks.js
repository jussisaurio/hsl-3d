// Diagnostic only. Correlate Chrome main-thread tasks with the measured
// district-label gaps. Keep the trace in memory and print no URL arguments.
export async function traceLoadingTasks(page, cdp) {
  const events = [];
  const receive = ({ value }) => events.push(...value);
  cdp.on("Tracing.dataCollected", receive);
  await cdp.send("Tracing.start", {
    categories:
      "devtools.timeline,blink.user_timing,disabled-by-default-devtools.timeline",
    transferMode: "ReportEvents",
  });
  await cdp.send("Profiler.enable");
  await cdp.send("Profiler.setSamplingInterval", { interval: 500 });
  await cdp.send("Profiler.start");
  const origin = await page.evaluate(
    () => performance.mark("hsl-pan-clock").startTime,
  );
  return async () => {
    const times = await page.evaluate(() => window.panFrames.map((f) => f[0]));
    const { profile } = await cdp.send("Profiler.stop");
    await cdp.send("Profiler.disable");
    const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
    for (const n of profile.nodes)
      for (const child of n.children ?? []) nodes.get(child).parent = n;
    let ts = profile.startTime;
    const ticks = profile.samples.map((id, i) => [
      (ts += profile.timeDeltas[i]),
      nodes.get(id),
    ]);
    const done = new Promise((resolve) =>
      cdp.once("Tracing.tracingComplete", resolve),
    );
    await cdp.send("Tracing.end");
    await done;
    cdp.off("Tracing.dataCollected", receive);
    const anchor = events.find((e) => e.name === "hsl-pan-clock");
    if (!anchor) throw Error("No pan trace clock");
    const tasks = events.filter(
      (e) => e.pid === anchor.pid && e.tid === anchor.tid && e.dur >= 1000,
    );
    for (let i = 1; i < times.length; i++) {
      const gap = times[i] - times[i - 1];
      if (gap < 27) continue;
      const from = (times[i - 1] - origin) * 1000 + anchor.ts;
      const to = from + gap * 1000;
      const spans = tasks
        .filter((e) => e.ts < to && e.ts + e.dur > from)
        .sort((a, b) => a.ts - b.ts)
        .map((e) => {
          const d = e.args?.data;
          const fn = d?.functionName || d?.type || "";
          return [
            e.name,
            fn,
            d?.columnNumber,
            Math.round((e.ts - from) / 100) / 10,
            Math.round(e.dur / 100) / 10,
          ];
        });
      const hits = new Map();
      for (const [t, n] of ticks)
        if (t >= from && t < to) {
          const path = [];
          for (let p = n; p && path.length < 6; p = p.parent) {
            const f = p.callFrame;
            path.push(
              f.functionName + "@" + (f.lineNumber + 1) + ":" + f.columnNumber,
            );
          }
          const key = path.join(" ");
          hits.set(key, (hits.get(key) ?? 0) + 1);
        }
      console.log(
        "CPU",
        Math.round(times[i - 1]),
        JSON.stringify([...hits].sort((a, b) => b[1] - a[1]).slice(0, 8)),
      );
      console.log(
        "Gap",
        Math.round(times[i - 1]),
        gap.toFixed(1),
        JSON.stringify(spans),
      );
    }
  };
}
