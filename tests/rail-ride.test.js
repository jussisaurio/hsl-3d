import test from "node:test";
import assert from "node:assert/strict";
import { drive, fleetOf, layRails, pose, recording } from "../tools/glide-check.js";
import { alignStream, tramTile, rideReady } from "../tram.js";

await rideReady();

test("no train of the recording hops between rails or platform tracks", () => {
  layRails();
  let hard = 0, onRails = 0;
  for (const v of fleetOf(recording()).values()) {
    if (v.mode !== "train") continue;
    const run = drive(v, { look: (s, t) => { const seen = pose(s, t); if (seen && s.rail) onRails++; return seen; } });
    for (const f of run.faults) {
      const at = `${v.id} at ${f.time.toFixed(2)}: ${JSON.stringify(f)}`;
      if (f.gain > 3 / 60) hard++;
      assert(f.jump < 0.05 && f.aside < 0.05 && f.back < 1e-3, at);
      // Trains leave a terminus the other way round.
      assert(f.turn < 3 || Math.abs(f.turn - 180) < 3, at);
    }
  }
  assert(hard < 30 && onRails > 2e4, `${hard} pictures above 3 m/s2, ${onRails} on rails`);
});

test("no tram of the recording hops between rails, slides, steps back or jolts", () => {
  layRails();
  let pictures = 0, onRails = 0, hard = 0;
  for (const v of fleetOf(recording()).values()) {
    if (v.mode !== "tram") continue;
    const run = drive(v, { look: (s, t) => { const seen = pose(s, t); if (seen && s.rail) onRails++; return seen; } });
    pictures += run.frames;
    for (const f of run.faults) {
      const at = `${v.id} at ${f.time.toFixed(2)}`;
      assert(f.gain < 6 / 60, `${at} changes its speed by ${(f.gain * 60).toFixed(1)} m/s2`);
      if (f.gain > 3 / 60) hard++;
      assert(f.back < 1e-3, `${at} moves back ${f.back} m`);
      assert(f.aside < 0.05 && f.jump < 0.05, `${at} jumps: ${JSON.stringify(f)}`);
      assert(f.turn < 3 && f.swing < 3, `${at} turns ${f.turn} and folds ${f.swing} degrees`);
    }
  }
  // Changes to another rail are allowed a hint more, for a single picture.
  assert(hard < 10, hard + " pictures above 3 m/s2");
  assert(pictures > 5e5 && onRails > 1.5e5, `${onRails} of ${pictures} pictures on rails`);
});

const tile = { key: "9327-4742", x: 0, y: 0 };
// Two tracks 3 m apart, drawn the way they are used, and a branch to the right.
const street = [20, 1200, 20, 600, 20, 600, 20, 0, 17, 0, 17, 1200, 20, 600, 26, 588, 26, 588, 40, 570, 40, 570, 120, 490];
const stream = (points) => ({ id: "t", mode: "tram", pose: {}, points: points.map(([time, x, z, angle, speed]) => ({ time, x, z, angle, speed, line: "9", to: "Pasila" })) });

test("a tram keeps its track although the fixes wander to the other one", () => {
  tramTile(tile, street);
  const v = stream(Array.from({ length: 20 }, (_, i) => [i * 3, 20 + (i % 5 === 3 ? -2.9 : i % 2 ? 0.8 : -0.6), 1100 - i * 24, 0, 8]));
  for (let t = 0; t < 57; t += 1 / 30) assert(Math.abs(pose(v, t).vehicle.x - 20) < 0.02, `at ${t}`);
  // And picks the one drawn in its direction when both are as far away.
  const w = stream(Array.from({ length: 9 }, (_, i) => [i * 3, 18.5, 1100 - i * 24, 0, 8]));
  assert(Math.abs(pose(w, 5).vehicle.x - 20) < 0.02);
  tramTile(tile);
});

test("at a junction it takes the branch of its next reports", () => {
  tramTile(tile, street);
  const right = [[0, 20, 660, 0, 8], [3, 20, 636, 0, 8], [6, 20, 612, 0, 8], [9, 27, 587, 30, 8], [12, 42, 568, 45, 8], [15, 59, 551, 45, 8], [18, 76, 534, 45, 8]];
  const ahead = right.map(([t, , , , v], i) => [t, 20, 660 - 24 * i, 0, v]);
  for (const [points, x] of [[right, 59], [ahead, 20]]) {
    const v = stream(points);
    let last;
    for (let t = 0; t <= 15; t += 1 / 30) {
      const { vehicle } = pose(v, t);
      if (last) assert(Math.hypot(vehicle.x - last.x, vehicle.z - last.z) < 0.5);
      last = { x: vehicle.x, z: vehicle.z };
    }
    assert(Math.abs(last.x - x) < 2.5, `${last.x} instead of ${x}`);
  }
  tramTile(tile);
});

test("a tram whose reports leave the rails drives over instead of hopping", () => {
  tramTile(tile, street);
  const v = stream(Array.from({ length: 24 }, (_, i) => [i * 3, i < 8 ? 20 : 17, 1100 - i * 24, 0, 8]));
  const found = [];
  drive(v, { from: 0, to: 69, look: pose, found: (f) => found.push(f) });
  assert(found.every((f) => f.jump < 0.05 && f.aside < 0.02 && f.turn < 1));
  tramTile(tile);
  // Without its street it goes by its reports alone.
  const bare = { mode: "tram", x: 20, z: 500, angle: 0 };
  alignStream(v, bare, 69.1);
  assert.equal(bare.hinges, undefined);
});
