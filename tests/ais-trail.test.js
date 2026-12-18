import { test } from "node:test";
import assert from "node:assert/strict";
import { shipFix } from "../ais-motion.js";
import { reports, link, chartFrame, east, south, span } from "../ais-trail.js";
test("antenna report history is ordered, bounded and independent of model poses", () => {
  const t = { x: 123, z: 321 };
  const send = (time) =>
    shipFix(
      t,
      { time, lat: time, lon: -time, speed: time % 2 ? null : 4 },
      (lat, lon) => [lon, lat],
    );
  send(1);
  assert.equal(t.trail, undefined);
  for (let i = 2; i <= 80; i++) send(i);
  send(78);
  send(80);
  const p = reports(t, 80);
  assert.equal(p.length, 65);
  assert.deepEqual(p[0], {
    time: 16,
    breakAfter: false,
    x: -16,
    z: 16,
    speed: 4,
  });
  assert.equal(p[1].speed, null);
  assert.deepEqual(p.at(-1), { time: 80, x: -80, z: 80, speed: 4 });
  assert.equal(t.x, 123);
  send(660);
  assert.equal(reports(t, 660)[0].time, 60);
  assert(!link(p.at(-1), reports(t, 660).at(-1)));
});
test("no path across clock reversals, impossible displacements or long pauses", () => {
  const a = { x: 1, z: 2, time: 40, speed: 5 };
  assert(link(a, { ...a, time: 100, z: 302 }));
  assert(!link(a, { ...a, time: 100, z: 950 }));
  assert(!link(a, { ...a, time: 40 }));
  assert(!link(a, { ...a, time: 120 }));
});
test("a zoomed harbour chart stays on its backing map and includes each selected fix", () => {
  for (const zoom of [1, 4])
    for (let i = 0; i < 360; i += 3) {
      const p = { x: east + 3100 * Math.cos(i), z: south + 3100 * Math.sin(i) };
      const f = chartFrame(p, zoom);
      for (const [v, origin, centre] of [
        [p.x, f.left, east],
        [p.z, f.top, south],
      ]) {
        assert(v >= origin && v <= origin + f.width);
        assert(
          origin >= centre - span / 2 && origin + f.width <= centre + span / 2,
        );
      }
    }
});
