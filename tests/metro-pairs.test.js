import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { project } from "../domain/grid.js";
import { metro } from "../domain/metro.js";
import { layTracks, locate } from "../domain/metro-line.js";
import { coupleMetros } from "../domain/metro-pairs.js";

const bytes = await readFile("./public/metro.bin");
layTracks(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
const track = {}, one = (id, s, more) => ({ v: { id, line: "M1", to: "Kivenlahti", ...more }, track, s });

test("no two trains of the recording stand in each other", async () => {
  const rows = JSON.parse(await readFile("./public/replay.json")).filter(([, mode]) => mode === "metro");
  const known = new Map(), seconds = [...new Set(rows.map(([time]) => time))].sort((a, b) => a - b);
  let couples = 0, before = seconds[0];
  for (const second of seconds) {
    for (const [time, , id, line, to, lat, lon, angle] of rows) {
      if (time !== second) continue;
      const p = project(lat, lon), v = { id, mode: "metro", line, to, angle, x: p.x ?? p[0], z: p.z ?? p[1] }, spot = locate(v);
      if (!spot) known.delete(id);
      else known.set(id, Object.assign(known.get(id) ?? {}, { v, track: spot.track, s: spot.s }));
    }
    const spots = [...known.values()];
    coupleMetros(spots, undefined, second - before);
    before = second;
    const drawn = spots.filter((spot) => spot.drawn);
    couples = Math.max(couples, spots.length - drawn.length);
    for (const a of drawn) for (const b of drawn)
      assert(a === b || a.track !== b.track || Math.abs(a.at - b.at) > metro.length, `${a.v.id} stands in ${b.v.id} at second ${second}`);
  }
  assert(couples >= 7, `${couples} couples`);
});

test("a couple is one train in the middle of its two reports, the one with the seat", () => {
  const a = one("50-207", 1000), b = one("50-205", 1048), far = one("50-312", 1400), other = one("50-301", 1010, { to: "Vuosaari" });
  coupleMetros([a, b, far, other], undefined, 0);
  assert.deepEqual([a, b, far, other].map(({ drawn }) => drawn), [false, true, true, true]);
  assert.equal(a.at, 1024);
  assert.equal(b.at, 1024);
  assert.equal(far.at, 1400);
  coupleMetros([a, b], a.v, 0.02);
  assert(a.drawn && !b.drawn);
});

test("a train does not jump when its other half falls silent or is late", () => {
  const a = one("1", 1000), b = one("2", 1048);
  coupleMetros([a, b], undefined, 0);
  b.s += 100;
  let at = a.at;
  coupleMetros([a, b], undefined, 1 / 60);
  assert(a.twin === b && Math.abs(a.at - at) < 1);
  at = a.at;
  coupleMetros([a], undefined, 1 / 60);
  assert(!a.twin && a.drawn && Math.abs(a.at - at) < 1.5);
  for (let i = 0; i < 600; i++) coupleMetros([a], undefined, 1 / 60);
  assert(Math.abs(a.at - 1000) < 0.1);
});
