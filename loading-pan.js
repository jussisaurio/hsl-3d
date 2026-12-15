import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";

// Start on the first frame and keep the camera moving as survey meshes,
// shaders and vehicle textures arrive. Measure input to the actual district
// label draw, not just pointer delivery or a scheduled animation callback.
export async function loadingPan(page, cdp, duration = 6800, capped30 = false) {
  await page.evaluate(() => {
    let oldest, latest, dispatch;
    window.panSamples = [];
    window.panFrames = [];
    // Count initial allocations separately from dynamic instance updates.
    // The survey mark is emitted after mounting, before the next scene draw.
    const gl = WebGL2RenderingContext.prototype;
    const upload = gl.bufferData;
    window.panUploads = [];
    gl.bufferData = function (target, data, ...rest) {
      const bytes = typeof data === "number" ? data : data?.byteLength ?? 0;
      panUploads.push([performance.now(), bytes]);
      return upload.call(this, target, data, ...rest);
    };
    window.restoreUploads = () => {
      gl.bufferData = upload;
    };
    const canvas = document.querySelector("#overlay");
    const city = document.querySelector("#city");
    const fill = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, x, ...args) {
      if (this.canvas === canvas && text === "KAARTINKAUPUNKI") {
        const now = performance.now();
        panFrames.push([now, x, city.width]);
        if (oldest !== undefined) {
          const previous = panFrames.at(-2);
          const moved = previous && Math.abs(x - previous[1]) > 0.01;
          panSamples.push([now, now - oldest, now - latest, dispatch, !!moved]);
          oldest = undefined;
        }
      }
      return fill.call(this, text, x, ...args);
    };
    canvas.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "touch") return;
        oldest ??= e.timeStamp;
        latest = e.timeStamp;
        dispatch = performance.now() - latest;
      },
      { capture: true, passive: true },
    );
  });
  const stream = process.argv.includes("--pan-stream");
  const { sent, peakPending, ack } = await dispatchDrag(cdp, duration, stream);
  const { frames, samples, station, uploads, trace } = await page.evaluate(() => {
    window.restoreUploads();
    return {
      trace: window.loadTrace,
      uploads: panUploads,
      frames: panFrames,
      samples: panSamples,
      station: performance.getEntriesByName("hsl-station")[0]?.startTime,
    };
  });
  const gaps = frames.slice(1).map(([time], i) => time - frames[i][0]);
  const swap = frames.findIndex(([time]) => time >= station);
  if (trace) {
    const staged = new Set();
    const preparation = [];
    for (let j = 0; j < trace.length; j++) {
      const [key, t] = trace[j];
      if (!key.startsWith("photo")) continue;
      const i = frames.findIndex(([time]) => time > t) - 1;
      if (i >= 0) staged.add(i);
      if (t >= station || trace[j + 2]?.[0] !== "prepared") continue;
      const [, start] = trace[j + 1], [, end] = trace[j + 2];
      preparation.push({
        sheet: key.slice(5),
        upload: +(start - t).toFixed(1),
        prepare: +(end - start).toFixed(1),
        gap: i >= 0 ? +gaps[i].toFixed(1) : null,
      });
    }
    console.log("Pre-handoff sheets", JSON.stringify(preparation));
    for (let i = 0; i < gaps.length; i++) {
      if (Math.abs(i - swap + 1) > 2 && gaps[i] < 30 && !staged.has(i)) continue;
      const from = frames[i][0], to = frames[i + 1][0];
      const points = trace.filter(([, t]) => t >= from && t <= to);
      points.push(["label", to]);
      console.log("Frame", Math.round(from), gaps[i].toFixed(1), points.map(([key, t], j) =>
        (j ? points[j - 1][0] : "label") + "=" + (t - (j ? points[j - 1][1] : from)).toFixed(1)).join(" "));
    }
  }
  const allocations = uploads.filter(
    ([time]) => time >= station && time <= frames[swap]?.[0],
  );
  if (process.argv.includes("--pan-trace")) {
    // Use page timestamps throughout. Inspect changes in event delivery
    // and resolution separately from the time spent drawing the map.
    const windows = [];
    for (let i = 0; i < frames.length; i += 15) {
      const group = frames.slice(i, i + 15);
      const events = samples.filter(([t]) => t >= group[0][0] && t <= group.at(-1)[0]);
      windows.push({
        start: Math.round(group[0][0]),
        width: group.at(-1)[2],
        frames: group.length,
        moves: events.length,
        dispatch: summary(events.map(r => r[3]))[0],
        draw: summary(events.map(r => r[2] - r[3]))[0],
      });
    }
    console.table(windows);
  }
  const stats = {
    swapMs: Math.round(gaps[swap - 1] * 10) / 10,
    swapBuffers: allocations.length,
    swapBytes: allocations.reduce((sum, [, size]) => sum + size, 0),
    sent,
    stream, peakPending,
    ack,
    frames: frames.length,
    minWidth: Math.min(...frames.map(row => row[2])),
    maxWidth: Math.max(...frames.map(row => row[2])),
    movedFrames: samples.filter(row => row[4]).length,
    samples: samples.length,
    station,
    dispatch: summary(samples.map((row) => row[3])),
    beforeStation: samples.filter(([t]) => t < station).length,
    framesBeforeStation: swap,
    handlerToLabel: summary(samples.map((row) => row[2] - row[3])),
    oldest: summary(samples.map((row) => row[1])),
    latest: summary(samples.map((row) => row[2])),
    gap: summary(gaps),
    stalls: gaps.flatMap((gap, i) =>
      gap >= 40 ? [[Math.round(frames[i][0]), Math.round(gap)]] : [],
    ),
  };
  console.log("Loading pan", JSON.stringify(stats));
  assert(
    samples.length > 110 && frames.length > 200,
    "Insufficient loading pan samples",
  );
  assert(uploads.length > 0, "Missing WebGL buffer samples");
  assert(stats.swapBytes < 2500000, "Survey buffer upload burst");
  assert(stats.swapBuffers < 24, "Too many survey buffer allocations");
  assert(stats.movedFrames >= samples.length * 0.9, "Delivered moves failed to shift the map");
  assert(stats.handlerToLabel[1] < 16.7, "Pan took over a frame after delivery");
  if (capped30) {
    // Separate diagnostic for a genuinely capped host. Never selected by
    // the release command or inferred from the app's measured throughput.
    assert(stats.gap[0] > 31 && stats.gap[0] < 35, "Expected 30 Hz display");
    assert(stats.minWidth === 480 && stats.maxWidth === 480, "Unexpected compact resolution change");
    assert(frames.length >= duration * 0.029, "Missing 30 Hz frames");
    assert(stats.movedFrames > 0.8 * frames.length, "Too few moving frames at 30 Hz");
    assert(stats.swapMs < 50 && stats.gap[1] < 42 && stats.gap[3] < 70, "30 Hz frame stall");
    assert(stats.oldest[1] < 85 && stats.oldest[3] < 115, "30 Hz touch stall");
  } else {
    assert(stats.swapMs < 36, "Survey transition blocked a frame");
    assert(stats.gap[1] < 25 && stats.gap[3] < 70, "Loading frame stall");
    assert(stats.gap[2] < 28, "Repeated loading frame stalls");
    assert(stats.oldest[1] < 70 && stats.oldest[3] < 100, "Loading touch stall");
  }
  const x = frames.map((row) => row[1]);
  assert(Math.max(...x) - Math.min(...x) > 60, "Pan did not move the map");
  assert(
    station > frames[0][0] && station < frames.at(-1)[0],
    "Missed survey transition",
  );
}

export function summary(values) {
  const a = values.slice().sort((a, b) => a - b);
  return [0.5, 0.95, 0.99, 1].map(
    (q) => Math.round(a[Math.floor((a.length - 1) * q)] * 10) / 10,
  );
}

export async function dispatchDrag(cdp, duration, stream) {
  const start = performance.now();
  const acks = [];
  // The serial release probe can stall its own input source when Chrome
  // acknowledges touch moves on alternate vsyncs. Compare with a bounded
  // 60 Hz producer while keeping the same draw and latency assertions.
  const pending = [];
  let sent = 0, inFlight = 0, peakPending = 0;
  while (performance.now() - start < duration) {
    const t = performance.now() - start;
    peakPending = Math.max(peakPending, ++inFlight);
    const ack = cdp.send("Input.dispatchTouchEvent", {
      type: sent++ ? "touchMove" : "touchStart",
      touchPoints: [{ x: 190 + 54 * Math.sin(t * 0.005), y: 420, id: 1 }],
    }).then(() => {
      inFlight--;
      acks.push(performance.now() - start - t);
    });
    if (stream && sent > 1) {
      pending.push(ack);
      if (pending.length === 4) await pending.shift();
    } else await ack;
    const elapsed = performance.now() - start - t;
    const next = 1000 / 60 - elapsed;
    if (next >= 1) await wait(next);
  }
  await Promise.all(pending);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  return { sent, peakPending, ack: summary(acks) };
}
