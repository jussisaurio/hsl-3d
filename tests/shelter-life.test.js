// One of the quick checks: npm run test:contracts
import { shelterLayout } from "../domain/shelter.js";
import { angleCount } from "../domain/pedestrian-rig.js";
import { decodeStops } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  createShelterLife,
  clearShelter,
  sit,
} from "../simulation/shelter-life.js";
import { shelterPoster } from "../domain/shelter-poster.js";
const { placeShelters, collectSeats, skirtShelter } = createShelterLife();
const rows = JSON.parse(fs.readFileSync("public/stops.json"));
const { boards, words } = JSON.parse(
  fs.readFileSync("public/stop-boards.json"),
);
import {
  stopGuide,
  encodeGuides,
  printedServices,
} from "../presentation/stop-guide.js";
const partial = encodeGuides({
  test: [
    { line: "67", destination: "Torpparinmäki", onward: ["A", "B"] },
    { line: "68", destination: "Viikki", onward: ["C"] },
  ],
});
const fixture = { code: "test", lines: "1 67 68" };
assert.deepEqual(stopGuide(fixture, partial), {
  lines: [
    { line: "1", destination: "" },
    { line: "67", destination: "Torpparinmäki" },
    { line: "68", destination: "Viikki" },
  ],
  sequence: { line: "67", stops: ["A", "B"] },
});
assert.equal(stopGuide(fixture).sequence, undefined);
assert.deepEqual(stopGuide({ ...fixture, lines: "1 68" }, partial).lines, [
  { line: "1", destination: "" },
  { line: "68", destination: "Viikki" },
]);
for (const row of decodeStops(rows)) {
  if (!row.shelter) continue;
  const guide = stopGuide(row, { boards, words });
  assert.deepEqual(
    guide.lines.map((item) => item.line),
    printedServices(row.lines),
    row.code,
  );
  assert.deepEqual(
    guide.lines.map((item) => item.line),
    stopGuide(row).lines.map((item) => item.line),
  );
}
let maps = 0,
  matches = 0;
for (const [, , angle, flags, id, , lines, x, z] of rows) {
  if (!(flags & 2)) continue;
  if (shelterPoster.covers(x, z)) maps++;
  if (boards[id]) {
    matches++;
    assert.ok(boards[id][0].length >= 3);
    for (const entry of boards[id]) {
      assert.ok(lines.split(" ").includes(words[entry[0]]));
      assert.ok(
        entry.every((i) => typeof words[i] === "string"),
        id,
      );
    }
  }
}
assert.equal(matches, Object.keys(boards).length);
assert.ok(matches > 3000 && maps > 120);
assert.deepEqual(
  boards.H2044[0].slice(0, 4).map((i) => words[i]),
  ["23", "Pirkkola", "Kaisaniemenpuisto", "Hakaniemi"],
);
placeShelters(decodeStops(rows), () => 0);
const seats = [];
collectSeats(seats, [1], 0, 0, 50000);
assert.ok(seats.length > 400);
for (const p of seats) {
  const { row, c, s } = p.bench;
  const dx = p.ax - row.shelter.x,
    dz = p.az - row.shelter.z;
  const along = dx * c + dz * s,
    across = dz * c - dx * s;
  const { bench } = shelterLayout;
  assert(bench.seats.some((seat) => Math.abs(seat - along) < 1e-8));
  assert(Math.abs(bench.seatZ - across) < 1e-8);
  assert(Math.abs(along - bench.x) > 0.3);
  const out = { angles: new Float32Array(angleCount) };
  sit(p, out);
  for (const side of [0, 3]) {
    const [hip, knee, shoe] = out.angles.subarray(side, side + 3);
    assert.ok(Math.abs(hip + knee + shoe) < 1e-6);
    const thigh = 0.441 * Math.cos(hip),
      shin = 0.411 * Math.cos(hip + knee);
    const ankle = 0.948 + out.lift - thigh - shin;
    assert.ok(Math.abs(ankle - 0.096) < 1e-6);
  }
}
for (const angle of [0, 0.5, -1.6226, Math.PI * 0.87]) {
  placeShelters(
    decodeStops([[0, 0, angle, 2, "H0010", "Test", "", 0, 0]]),
    () => 0,
  );
  for (const yaw of [angle, angle + Math.PI / 2, angle - 0.389]) {
    let last;
    for (let i = -500; i <= 500; i++) {
      const dx = Math.cos(yaw),
        dz = Math.sin(yaw),
        p = { dx, dz, raise: 0, ax: (i * dx) / 60, az: (i * dz) / 60 };
      skirtShelter(p);
      clearShelter(p);
      const u = p.px * Math.cos(angle) + p.pz * Math.sin(angle);
      const v = -p.px * Math.sin(angle) + p.pz * Math.cos(angle);
      assert.ok(Math.abs(u) > 2.4 || Math.abs(v) > 1.02);
      if (last) assert.ok(Math.hypot(p.px - last.px, p.pz - last.pz) < 0.022);
      last = p;
    }
  }
}
console.log(
  maps,
  "maps,",
  matches,
  "route sheets,",
  seats.length,
  "seated figures and twelve shelter approaches",
);
