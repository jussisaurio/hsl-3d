import { decodeStops } from "../street-stop-codec.js";
import { rideFor, rideSpan } from "../domain/replay.js";
import { appendRecorded } from "../infrastructure/vehicle-stream.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { recordedWait } from "../replay-wait.js";
test("ferry 19 clock counts down across the wrap to a recorded tram 2 stop", () => {
  const poles = decodeStops(JSON.parse(readFileSync("public/stops.json")));
  const rows = JSON.parse(readFileSync("public/replay.json"));
  const streams = new Map();
  for (const row of rows) appendRecorded(streams, ...row);
  const { from, until } = rideSpan(rideFor("ferry"), streams);
  const clock = { from, until, streams: [streams.get("40-437")] };
  const target = {
    mode: "tram",
    line: "2",
    row: poles.find((p) => p.code === "H0431"),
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
