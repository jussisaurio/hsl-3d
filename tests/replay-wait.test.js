import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { recordedWait } from "../replay-wait.js";
test("ferry 19 clock counts down across the wrap to a recorded tram 2 stop", () => {
  const poles = JSON.parse(readFileSync("public/stops.json"));
  const rows = JSON.parse(readFileSync("public/replay.json"));
  const times = rows
    .filter((p) => p[2] === "60-4" && p[0] >= 1797190533)
    .map((p) => p[0]);
  const from = times[0] + 4,
    until = times.at(-1) - 1;
  const points = rows
    .filter((p) => p[2] === "40-437")
    .map(([time, , , line, to, lat, lon, , speed]) => ({
      time,
      line,
      to,
      speed,
      x: ((lon / 360) * 16384 + 8192 - 9327) * 1216,
      z:
        (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
          4742) *
        1216,
    }));
  const clock = { from, until, streams: [{ mode: "tram", points }] };
  const target = {
    mode: "tram",
    line: "2",
    row: poles.find((p) => p[4] === "H0431"),
  };
  const wait = recordedWait(target, poles, clock);
  assert.equal(wait(from), 4);
  assert.equal(wait(until - 0.5), 5);
  assert.equal(wait(from + 50), 30);
  assert.equal(wait(until), undefined);
  assert.equal(
    recordedWait({ ...target, to: "Wrong direction" }, poles, clock),
    undefined,
  );
  assert.equal(
    recordedWait({ ...target, line: "2H" }, poles, clock),
    undefined,
  );
  assert.equal(
    recordedWait(target, poles, { ...clock, until: from + 4 }),
    undefined,
  );
});
