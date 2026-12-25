import assert from "node:assert/strict";
import {
  prepareRails,
  tramTile,
  alignStream,
  rideReady,
} from "../tram.js";

await rideReady();
// Where a vehicle that was not seen before is put, if there are rails.
function place(v, mode = "tram") {
  const stream = { mode };
  alignStream(stream, v, 0, []);
  return stream.rail && v;
}
const tile = { key: "9327-4742", x: 0, y: 0 };
const track = [20, 10, 20, 40, 20, 40, 20, 60, 20, 60, 28, 76, 28, 76, 40, 88];
const graph = prepareRails(tile, track);
assert.equal(place({ x: 22, z: 36, angle: 5 }), undefined);
tramTile(tile, null, null, graph);
const v = { x: 22, z: 36, angle: 5 };
assert.ok(place(v));
assert.deepEqual([v.x, v.z], [20, 36]);
assert.equal(v.angle, 0);
assert.deepEqual(v.hinges, [0, 0]);
const curve = { x: 20, z: 58, angle: 180 };
assert.ok(place(curve));
assert.ok(curve.hinges[0] > 0.25 && curve.hinges[1] < 0);
const reverse = { x: 20, z: 58, angle: 0 };
place(reverse);
assert.ok(Math.abs(reverse.hinges[1] - curve.hinges[0]) < 1e-6);
assert.equal(place({ x: 10, z: 36, angle: 180 }), undefined);
assert.equal(place({ x: 20, z: 36, angle: 90 }), undefined);
tramTile(tile);
assert.equal(place(v), undefined);

// Tracks beyond a cell boundary still match, including tiles west and
// north of the origin. A tie must respect the source segment order.
for (const offset of [0, -1]) {
  const tile = {
    x: offset,
    y: offset,
    key: 9327 + offset + "-" + (4742 + offset),
  };
  const o = offset * 1216;
  const rails = [26, 0, 26, 1216, 38, 0, 38, 1216];
  tramTile(tile, rails, [23, 0, 23, 1216]);
  for (const z of [1, 32, 63.95, 608, 1215]) {
    const point = { x: o + 32, z: o + z, angle: 0 };
    assert.equal(place({ ...point }).x, o + 26);
    assert.equal(place({ ...point }, "train").x, o + 23);
    assert.equal(place({ ...point, x: o + 32.0001 }, "train"), undefined);
  }
  tramTile(tile);
  assert.equal(place({ x: o + 26, z: o + 35, angle: 0 }), undefined);
}

// A stationary report can repeat through a replay loop, graph replacement
// or a long gap. Only a recent match may bias a tie between parallel rails.
{
  const rails = [26, 0, 26, 1216, 38, 0, 38, 1216];
  const empty = [];
  const stream = { mode: "tram" },
    other = { mode: "tram" };
  function at(time, x = 32, angle = 0, owner = stream, platforms = empty) {
    const pose = (owner.pose ??= { mode: owner.mode });
    Object.assign(pose, { x, z: 110, angle });
    alignStream(owner, pose, time, platforms);
    return pose;
  }
  tramTile(tile, rails, rails);
  const hinges = at(0, 38).hinges;
  assert.notEqual(hinges, undefined);
  const position = stream.rail;
  for (let t = 1; t <= 5; t++) {
    const pose = at(t);
    assert.equal(pose.x, 38);
    assert.equal(pose.hinges, hinges);
    assert.equal(stream.rail, position);
  }
  assert.notEqual(at(5, 32, 0, other).hinges, hinges);
  assert.equal(at(2).x, 26);
  at(3, 38);
  at(4);
  assert.equal(at(8).x, 26);
  at(9);
  assert.equal(at(10, 32, 90).hinges, undefined);
  assert.equal(stream.rail, undefined);
  at(11);
  at(12);
  tramTile(tile, rails.slice(4), rails);
  assert.equal(at(13).x, 38);
  at(14);
  tramTile(tile, null, rails);
  assert.equal(at(15).hinges, undefined);
  assert.equal(stream.rail, undefined);
  const train = { mode: "train" };
  const offsets = at(0, 32, 0, train).railOffsets;
  assert.equal(offsets.length, 4);
  at(1, 32, 0, train);
  const platform = [{ x: 33, z: 220, ux: 0, uz: 1 }];
  for (let t = 2; t <= 4; t++) {
    const pose = at(t, 32, 0, train, platform);
    assert.equal(pose.x, 33);
    assert.equal(pose.railOffsets, undefined);
  }
  assert.equal(at(5, 32, 0, train).railOffsets, offsets);
  tramTile(tile);
}

// Station alignment belongs to the rail index and survives eviction of
// the visible tile. A neighbouring tile cannot replace the platform survey.
{
  const owner = { mode: "train" };
  const tracks = [{ x: 33, z: 220, ux: 0, uz: 1 }];
  tramTile(tile, null, null, undefined, tracks);
  function check(time) {
    const pose = { mode: "train", x: 32, z: 110, angle: 0 };
    alignStream(owner, pose, time);
    assert.equal(pose.x, 33);
    assert.equal(pose.railOffsets, undefined);
  }
  check(1);
  tramTile({ key: "9327-4741", x: 0, y: -1 }, null, null, undefined, []);
  check(2);
  tramTile(tile);
  check(3);
}
