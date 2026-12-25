import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { project } from "../domain/grid.js";
import { metro } from "../domain/metro.js";
import { layTracks, locate, trackPoint } from "../domain/metro-line.js";
import { coupleMetros } from "../domain/metro-pairs.js";

const bytes = await readFile("./public/metro.bin");
layTracks(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
// Eastwards along x, on tracks of their own unless told otherwise.
const track = {}, one = (id, s, more) => ({ v: { id, line: "M1", to: "Kivenlahti", angle: 90, x: s, z: 0, ...more }, track, s });
const move = (one, s) => { one.s = one.v.x = s; };

test("no two trains of the recording stand in each other", async () => {
  const rows = JSON.parse(await readFile("./public/replay.json")).filter(([, mode]) => mode === "metro");
  const known = new Map(), seconds = [...new Set(rows.map(([time]) => time))].sort((a, b) => a - b);
  let couples = 0, split = 0;
  for (const second of seconds) {
    for (const [time, , id, line, to, lat, lon, angle] of rows) {
      if (time !== second) continue;
      const p = project(lat, lon), v = { id, mode: "metro", line, to, angle, x: p.x ?? p[0], z: p.z ?? p[1] }, spot = locate(v);
      if (!spot) known.delete(id);
      else known.set(id, Object.assign(known.get(id) ?? {}, { v, track: spot.track, s: spot.s }));
    }
    const spots = [...known.values()];
    coupleMetros(spots, undefined);
    const drawn = spots.filter((spot) => spot.drawn);
    split += spots.filter(({ twin, track }) => twin && twin.track !== track).length;
    couples = Math.max(couples, spots.length - drawn.length);
    for (const a of drawn) for (const b of drawn)
      // Whatever track they were found on: where do the bodies stand?
      assert(a === b || a.v.to !== b.v.to || Math.hypot(...[0, 1].map((k) => trackPoint(a.track, a.at, [])[k] - trackPoint(b.track, b.at, [])[k])) > metro.length, `${a.v.id} stands in ${b.v.id} at second ${second}`);
  }
  assert(couples >= 7, `${couples} couples`);
  assert(split > 40, "the recording has couples on two tracks");
});

test("a couple is one train in the middle of its two reports, the one with the seat", () => {
  const a = one("50-207", 1000), b = one("50-205", 1048), far = one("50-312", 1400), other = one("50-301", 1010, { to: "Vuosaari" });
  coupleMetros([a, b, far, other], undefined);
  assert.deepEqual([a, b, far, other].map(({ drawn }) => drawn), [false, true, true, true]);
  assert.equal(a.at, 1024);
  assert.equal(b.at, 1024);
  assert.equal(far.at, 1400);
  coupleMetros([a, b], a.v);
  assert(a.drawn && !b.drawn);
});

test("a couple does not slide at a platform, nor jump when one half is late or silent", () => {
  const a = one("1", 1000), b = one("2", 1048), run = (d, ...halves) => { for (const half of halves) move(half, half.s + d); coupleMetros(halves, undefined); };
  coupleMetros([a, b], undefined);
  // The other half reports later than this one, which stands.
  move(b, b.s + 40);
  run(0, a, b);
  assert.equal(a.at, 1024);
  // It catches up while both run, a little faster than they do.
  for (let i = 0, at = a.at; i < 4000; i++, at = a.at) {
    run(0.25, a, b);
    assert(a.at - at > 0.2 && a.at - at < 0.32, `${a.at - at}`);
  }
  assert(Math.abs(a.at - a.s - 44) < 0.1);
  // Silent for a while, and back again.
  for (let i = 0, at = a.at; i < 400; i++, at = a.at) {
    run(0.25, a);
    assert(a.drawn && !a.twin && Math.abs(a.at - at - 0.25) < 1e-9);
  }
  move(b, a.s + 48);
  const at = a.at;
  run(0.25, a, b);
  assert(a.twin === b && Math.abs(a.at - at) < 0.3);
});

test("the halves of a train may be found on two tracks with the same rails", () => {
  const a = one("1", 1000), b = { ...one("2", 9000), track: {} };
  b.v.x = 1020;
  coupleMetros([a, b], a.v);
  assert(a.twin === b && a.drawn && !b.drawn);
  assert.deepEqual([a.at, b.at], [1010, 8990]);
});
