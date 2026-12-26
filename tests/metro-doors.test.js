import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { finishStride } from "../domain/coach-doors.js";
import { course, moveDoors, platformSide, usual } from "../domain/metro-doors.js";
import { doorByte, leafLayout } from "../domain/metro-leaves.js";
import { layTracks, tracks } from "../domain/metro-line.js";
import { metro } from "../domain/metro.js";
import { slidingDoors } from "../metro-cabin.js";
import { buildMetro } from "../metro-model.js";

const bytes = readFileSync("./public/metro.bin");
layTracks(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
const at = (track, name) => track.stations.find((stop) => stop.name === name).s;
// A stop of `lasts` seconds. `known`: whether its end is known before it comes.
function stop({ lasts, known = true, name = "Siilitie", track = tracks[0], halls }) {
  const v = {}, state = {}, seen = [];
  for (let t = -5; t < lasts + 6; t += 0.05) {
    const stands = t >= 0 && t < lasts;
    Object.assign(v, { clock: 100 + t, pace: stands ? 0 : t < 0 ? -t : t - lasts, stood: stands ? t : undefined, goes: stands && known ? lasts - t : undefined });
    moveDoors(v, state, track, at(track, name), halls);
    seen.push({ t, ...v });
  }
  return seen;
}

test("doors open after the stop, warn, and are shut before a known departure", () => {
  const seen = stop({ lasts: 18 }), open = seen.filter(({ doorsOpen }) => doorsOpen > 0);
  assert(open[0].t > course.waits && open.at(-1).t < 18 - course.rests + 0.1);
  assert(seen.some(({ doorsOpen }) => doorsOpen === 1));
  const warned = seen.find(({ doorsClosing }) => doorsClosing), shuts = seen.find(({ t, doorsOpen }) => t > warned.t && doorsOpen < 1);
  assert(Math.abs(shuts.t - warned.t - course.warns) < 0.15);
  for (let i = 1; i < seen.length; i++) assert(Math.abs(seen[i].doorsOpen - seen[i - 1].doorsOpen) < 0.04, "a leaf jumps");
});
test("a train that leaves without telling shuts its doors by itself, and never drives with them open", () => {
  for (const lasts of [6, 12, 19, 30, 70]) for (const known of [true, false]) {
    const seen = stop({ lasts, known });
    if (known || lasts > usual) assert(seen.every(({ doorsOpen, pace }) => !doorsOpen || !pace), `${lasts} ${known}`);
    assert(seen.every(({ doorsOpen, pace }) => !doorsOpen || pace < 1.2), `${lasts} ${known}`);
    const times = seen.filter(({ doorsReleased }, i) => doorsReleased && !seen[i - 1]?.doorsReleased).length;
    assert(times <= 1, "they open twice");
  }
  assert(stop({ lasts: 6 }).every(({ doorsOpen }) => !doorsOpen));
});
test("doors open only at a platform, on its side", () => {
  const [east, west] = tracks;
  for (const track of tracks) for (const one of track.stations) assert(Math.abs(platformSide(track, one.s)) < 2);
  assert.equal(platformSide(east, at(east, "Siilitie")), -1);
  assert.equal(platformSide(east, at(east, "Siilitie") + 60), 0);
  // In the rock only a hall has a platform.
  const s = at(west, "Rautatientori"), halls = [{ spans: [{ track: west, from: s - 67, to: s + 67 }] }];
  assert.equal(platformSide(west, s), 0);
  assert.notEqual(platformSide(west, s, halls), 0);
  assert(stop({ lasts: 20, name: "Kamppi" }).every(({ doorsOpen }) => !doorsOpen));
});
test("a jump of the clock finds the doors as they are at that moment", () => {
  const v = { clock: 5, pace: 0, stood: 10, goes: 20 }, state = {}, track = tracks[0];
  moveDoors(v, state, track, at(track, "Siilitie"));
  assert.equal(v.doorsOpen, 1);
  moveDoors(Object.assign(v, { clock: 900, stood: undefined, pace: 14 }), state, track, 30000);
  assert.equal(v.doorsOpen, 0);
});
test("the sign byte names the side", () => {
  assert.equal(doorByte(0, 1), 0);
  assert.equal(doorByte(1, -1), 127);
  assert.equal(doorByte(1, 1), 255);
  assert(doorByte(0.001, 1) > 128 && doorByte(0.001, -1) > 0);
});

// Moves the leaves as the shader does with both sides open.
function opened(geometry) {
  const { position, coat } = geometry.attributes, tagged = [];
  for (let i = 0; i < position.count; i++) {
    const motion = leafLayout.entrance.motions[Math.floor(coat.getW(i) / finishStride) * finishStride];
    if (!motion) continue;
    position.setX(i, position.getX(i) - motion.unplug);
    position.setZ(i, position.getZ(i) + motion.travel);
    tagged.push(i);
  }
  return tagged.length;
}
test("nothing stands in an open doorway, and shut ones are closed", () => {
  const material = new T.MeshBasicMaterial({ side: T.DoubleSide }), { body, glass } = buildMetro(true, true);
  const hits = (side, y, z) => [body, glass].flatMap((g) => new T.Raycaster(new T.Vector3(side * 3, y, z), new T.Vector3(-side, 0, 0), 0, 1.7).intersectObject(new T.Mesh(g, material)));
  const ways = metro.cars.flatMap(({ doors }) => doors.map(({ z }) => z)), each = (check) => { for (const z of ways) for (const side of [1, -1]) for (const y of [1, 1.55, 1.9, 2.5]) for (const d of [-0.5, -0.2, 0.2, 0.5]) check(side, y, z + d); };
  each((side, y, z) => assert(hits(side, y, z).length, `open at ${z}`));
  assert(opened(body) > 1000 && opened(glass) > 0);
  body.computeBoundingSphere(); glass.computeBoundingSphere();
  each((side, y, z) => assert.equal(hits(side, y, z).length, 0, `blocked at ${side} ${y} ${z}`));
  assert(opened(buildMetro(true).body) > 0);
  assert.equal(opened(buildMetro(false).body), 0);
});
test("the shader of the cars takes the doors in", () => {
  const text = readFileSync(new URL("../vehicles.js", import.meta.url), "utf8"), done = slidingDoors(text);
  assert(done.includes("slides=service.w") && done.indexOf("slides=service.w") > done.indexOf("service=lineCode;"));
  slidingDoors(text.replace(/\s*([^\w\s])\s*/g, "$1"));
});
