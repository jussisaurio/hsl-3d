// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mock } from "node:test";
import { packReplay, openReplay } from "../replay-codec.js";
import { splitReplay } from "../replay-columns.js";
import { extendReplay } from "../replay-stream.js";

const rows = JSON.parse(readFileSync("public/replay.json"));
const [opening, rest] = splitReplay(rows);
const decode = columns => openReplay(Uint8Array.from(packReplay(columns)).buffer);
function add(map, ...row) {
  const [,mode,id] = row;
  if (!map.has(id)) map.set(id, {id, mode, points: []});
  map.get(id).points.push(row);
}
const expected = new Map();
for (const row of rows) add(expected, ...row);
let now = 0;
mock.method(performance, "now", () => now += 1);
try {
  for (const ride of [true,false]) {
    const recorded = new Map();
    const head = decode(opening.columns);
    if (!ride) head.read(add.bind(null, recorded));
    const first = recorded.values().next().value;
    const initial = [...recorded].map(([id,v]) => [id, v.points.length]);
    let pauses = 0;
    const detail = await extendReplay(recorded, ride ? head : null, decode(rest), add, async () => {
      pauses++;
      assert.deepEqual([...recorded].map(([id,v]) => [id,v.points.length]), initial);
      if (first) first.cursor = pauses;
    });
    assert(pauses > 10);
    assert.equal(detail.slices, pauses + 1);
    if (first) {
      assert.equal(recorded.get(first.id), first);
      assert.equal(first.cursor, pauses);
      delete first.cursor;
    }
    assert.deepEqual([...recorded], [...expected]);
  }
} finally {
  mock.restoreAll();
}
console.log("Replay continuation and direct ride publication verified", rows.length);
