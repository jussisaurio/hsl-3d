import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sample, interpolate } from "../timeline.js";
let checked = 0;
function compare(v, time, online) {
  const p = v.points;
  let i = p.length - 1;
  while (i > 0 && p[i].time > time) i--;
  const a = p[i],
    next = p[i + 1],
    b = !next || next.line !== a.line || (v.mode !== "ferry" && next.to !== a.to) ? a : next;
  const f = Math.max(0, Math.min(1, (time - a.time) / (b.time - a.time || 1)));
  const expected =
    time - a.time > 35 || a.time - time > 4
      ? null
      : {
          id: v.id,
          mode: v.mode,
          ...a,
          x: a.x + (b.x - a.x) * f,
          z: a.z + (b.z - a.z) * f,
          angle: a.angle + (((b.angle - a.angle + 540) % 360) - 180) * f,
        };
  if (expected && !online && v.mode === "ferry")
    expected.speed = (a.speed ?? 0) * (1 - f) + (b.speed ?? 0) * f;
  const cached = (v.cached ??= { id: v.id, mode: v.mode, points: p, pose: {} });
  const aligned = interpolate(cached, time, online);
  assert.deepEqual(aligned, expected);
  assert.equal(cached.cursor, i);
  // A track correction changes the output between calls.
  if (aligned) aligned.x = aligned.z = aligned.angle = NaN;
  const actual = sample(v, time, online);
  const buffer = (v.output ??= {});
  const reused = sample(v, time, online, buffer);
  if (actual) assert.equal(reused, buffer);
  assert.deepEqual(reused, expected);
  assert.deepEqual(actual, expected);
  assert.equal(v.cursor, i);
  if (actual) actual.x = NaN;
  checked++;
}
for (const name of ["replay", "crossing"]) {
  const fleet = new Map();
  const recording = JSON.parse(readFileSync("public/" + name + ".json"));
  for (const [
    time,
    mode,
    id,
    line,
    to,
    x,
    z,
    angle,
    speed,
    delay,
  ] of recording.rows ?? recording) {
    if (!fleet.has(id)) fleet.set(id, { id, mode, points: [] });
    const v = fleet.get(id);
    if (v.points.at(-1)?.time >= time) continue;
    v.points.push({ time, line, to, x, z, angle: angle || 0, speed, delay });
    const window = (v.window ??= { id, mode, points: [] });
    window.points.push(v.points.at(-1));
    if (window.points.length > 45) window.points.shift();
    compare(window, time - 3, true);
    compare(window, time, true);
  }
  for (const v of fleet.values()) {
    const start = v.points[0].time,
      end = v.points.at(-1).time;
    for (const a of v.points)
      for (const offset of [-0.01, 0, 0.3]) compare(v, a.time + offset, false);
    for (const t of [end + 35, end + 36, start - 5, start - 4, end, start])
      compare(v, t, false);
  }
}
console.log(checked, "samples match backward scan");
