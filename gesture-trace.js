import assert from "node:assert/strict";

export async function beginTrace(page, cdp) {
  await cdp("Performance.enable");
  const origin = (await cdp("Performance.getMetrics")).metrics.find(
    (m) => m.name === "NavigationStart",
  ).value;
  await cdp("Tracing.start", {
    categories: "devtools.timeline,toplevel,v8,blink.user_timing,cc,gpu" +
      (process.env.HSL_FRAME_TRACE ? ",viz" : ""),
    transferMode: "ReturnAsStream",
  });
  await page.evaluate(() => performance.mark("hsl-trackpad-start"));
  return origin;
}

export async function finishTrace(session, cdp, origin, rows) {
  const complete = new Promise((resolve) =>
    session.once("Tracing.tracingComplete", resolve),
  );
  await cdp("Tracing.end");
  const { stream, dataLossOccurred } = await complete;
  assert(stream && !dataLossOccurred, "Incomplete Chrome trace");
  const chunks = [];
  try {
    for (;;) {
      const { data, base64Encoded, eof } = await cdp("IO.read", {
        handle: stream,
      });
      chunks.push(Buffer.from(data, base64Encoded ? "base64" : "utf8"));
      if (eof) break;
    }
  } finally {
    await cdp("IO.close", { handle: stream });
  }
  const { traceEvents } = JSON.parse(Buffer.concat(chunks).toString());
  const marker = traceEvents.find((e) => e.name === "hsl-trackpad-start");
  assert(marker, "Missing page marker");
  const tasks = traceEvents.filter(
    (e) =>
      e.ph === "X" &&
      e.dur >= 500 &&
      e.ts >= marker.ts &&
      ((e.pid === marker.pid && e.tid === marker.tid) || e.cat.includes("gpu")),
  );
  // Rank the part inside the interval. A task starting at the end of
  // the interval can run for another frame after the callback begins.
  const gaps = rows.filter(
    (r, i) =>
      i && r.phase && rows[i - 1].phase === r.phase && r.t - rows[i - 1].t > 25,
  );
  console.log("Trace", tasks.length, "tasks", gaps.length, "late frames");
  if (process.env.HSL_FRAME_TRACE) {
    const { writeFile } = await import("node:fs/promises");
    const windows = gaps.map(row => {
      const end = origin * 1e6 + row.start * 1e3;
      return traceEvents.filter(e => e.ts >= end - 120000 && e.ts < end + 10000);
    });
    await writeFile(process.env.HSL_FRAME_TRACE, JSON.stringify(windows));
  }
  const worst = new Map();
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r.phase || r.phase !== rows[i - 1].phase) continue;
    const prev = worst.get(r.phase);
    if (!prev || r.start - r.t > prev.start - prev.t) worst.set(r.phase, r);
  }
  for (const row of new Set([...gaps, ...worst.values()])) {
    const prev = rows[rows.indexOf(row) - 1];
    // A blocked animation callback can keep its original frame timestamp.
    // Include work that delayed it even if Chrome skips ticks one frame later.
    const start = origin * 1e6 + prev.t * 1e3,
      end = origin * 1e6 + row.start * 1e3;
    const overlap = (e) => Math.min(end, e.ts + e.dur) - Math.max(start, e.ts);
    const spans = tasks
      .filter((e) => e.ts < end && e.ts + e.dur > start)
      .sort((a, b) => overlap(b) - overlap(a))
      .slice(0, 8)
      .map((e) => [
        e.name,
        +((e.ts - start) / 1000).toFixed(2),
        +(overlap(e) / 1000).toFixed(2),
      ]);
    console.log(
      gaps.includes(row) ? "Late" : "Peak",
      row.phase,
      "gap",
      +(row.t - prev.t).toFixed(2),
      "delay",
      +(row.start - row.t).toFixed(2),
      JSON.stringify(spans),
    );
  }
}
