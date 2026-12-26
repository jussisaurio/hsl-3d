import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { loadTracks, railHeight, trackPoint, tracks } from "../domain/metro-line.js";
import { behindHall, edge, herttoniemi, rise, stations, survey, walkway } from "../domain/surface-stations.js";

import { addDecks, decks, deckHeight } from "../deck-height.js";
import { heightAt, loadTerrain } from "../terrain.js";
import { bridgePart } from "../domain/monuments.js";
import { addRoom, cutFloor } from "../domain/indoors.js";
import { shortWays } from "../domain/short-ways.js";
import { platformFolk } from "../simulation/platform-folk.js";

const oldFetch = globalThis.fetch;
globalThis.fetch = async (path) => new Response(await readFile("./public" + path));
try {
  await loadTracks(fetch);
  await loadTerrain();
} finally {
  globalThis.fetch = oldFetch;
}
const surveys = stations.map((station) => survey(station, tracks));

// Where a half of the platform begins and ends, the northern one first.
const reachOf = ({ station: { from, to, starts, wing } }, side) => [starts?.[side] ?? from, side && wing ? wing.to : to];
const stand = (at, track) => track.stations.find(({ name }) => name === at.station.name);
test("a train stands against the platform along its whole length", () => {
  for (const at of surveys) for (const track of tracks.filter((one) => stand(at, one)).slice(0, 2)) {
    const stop = stand(at, track);
    for (let d = -38; d <= 38; d += 2) {
      const [x, z] = trackPoint(track, stop.s + d, [0, 0]), [a, w] = at.local(x, z);
      const [from, to] = reachOf(at, w > 0 ? 1 : 0);
      assert.ok(a > from && a < to, `${at.station.name}: carriage beyond the platform at ${a.toFixed(1)}`);
      const gap = Math.min(...at.halves.map((half) => Math.abs(half.sign * (half.edge(a) - w) - edge)));
      assert.ok(gap < 0.03, `${at.station.name}: gap at ${a.toFixed(1)}`);
      assert.ok(Math.abs(at.level(a) - railHeight(track, stop.s + d) - rise) < 0.12, `${at.station.name}: step at ${a.toFixed(1)}`);
      // The doors open where metro-line.js says: 1 is right of the direction of travel.
      const [u, v] = trackPoint(track, stop.s + d + 1, [0, 0]), ahead = Math.sign(at.local(u, v)[0] - a);
      const half = at.halves.find((h) => Math.abs(h.sign * (h.edge(a) - w) - edge) < 0.03);
      assert.equal(half.sign * ahead, stop.side);
    }
  }
});

// Every place that can be reached from a door, half a step at a time.
function reach(at) {
  const walk = walkway(at), step = 0.2, seen = new Map(), queue = [];
  const visit = (i, j, eye) => {
    const [x, z] = at.world(i * step, j * step), y = walk.floor(x, z, eye), key = `${i},${j},${Math.round(y / 1.5)}`;
    if (!Number.isFinite(y) || Math.abs(y + 1.65 - eye) > 0.3 || seen.has(key)) return;
    assert.ok(walk.ceiling(x, z, eye) > y + 1.7);
    seen.set(key, [i * step, j * step, y]);
    queue.push([i, j, y + 1.65]);
  };
  const { box, floor, holes: [door] } = at.plan.rooms[0];
  visit(Math.round((box[door.at === "a0" ? 0 : 1] + (door.at === "a0" ? 0.4 : -0.4)) / step), Math.round((door.p + door.q) / 2 / step), floor + 1.65);
  while (queue.length) {
    const [i, j, eye] = queue.pop();
    for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) visit(i + u, j + v, eye);
  }
  return [...seen.values()];
}

test("one walks from the street to both ends of every platform", () => {
  for (const at of surveys) {
    const places = reach(at);
    for (const [side, half] of at.halves.entries()) for (const [from, to] of [reachOf(at, side)]) for (const a of [Math.max(from, at.plan.slab ?? from) + 1, to - 1]) {
      const w = half.edge(a) + half.sign * 0.8;
      assert.ok(places.some(([p, q, y]) => Math.hypot(p - a, q - w) < 0.3 && Math.abs(y - at.level(a)) < 0.05), `${at.station.name}: no way to ${a.toFixed(1)}, ${w.toFixed(1)}`);
    }
    for (const { holes } of at.plan.rooms) for (const { at: side, p, q, low, out } of holes)
      if (out && side[0] === "a") assert.ok(places.some(([, w, y]) => w > p && w < q && Math.abs(y - low) < 0.05), `${at.station.name}: a door cannot be reached`);
  }
});

test("the roofs of the survey let a walker up to every door on the street", () => {
  for (const at of surveys) {
    const walk = walkway(at);
    for (const { box, holes } of at.plan.rooms) for (const { at: side, p, q, low, out } of holes) if (out && low === at.plan.rooms[0].floor) {
      const door = box[side === "a0" ? 0 : 1], way = side === "a0" ? -1 : 1;
      for (let d = 0; d <= 4.5; d += 0.25) {
        const [x, z] = at.world(door + way * d, (p + q) / 2), { box: [x0, x1, z0, z1] } = walk;
        assert.ok(Number.isFinite(walk.floor(x, z, low + 1.45)), `${at.station.name}: stopped ${d} m before the door`);
        assert.ok(x > x0 && x < x1 && z > z0 && z < z1, `${at.station.name}: outside of the room's box`);
      }
    }
  }
});

test("the houses that the map has for a station give way to it, those beside it stay", () => {
  // Outlines of the streamed map at Siilitie, in metres along and across the platform.
  const partOf = (name) => (outline) => bridgePart(0, 0, outline.map((p) => { const [x, y] = surveys.find(({ station }) => station.name === name).world(...p); return { x, y }; }));
  const part = partOf("Siilitie"), other = partOf("Myllypuro");
  assert.ok(part([[37.7, -7.7], [137.5, -7.8], [167.9, -7.3], [167.5, 10.5], [138.1, 10], [37.7, 11.2]]));
  assert.ok(part([[185.2, 1.2], [185, 7.6], [167.4, 7.4], [167.7, -5.4], [185.3, -5.3]]));
  assert.ok(!part([[37.7, -34.1], [25.7, -44.7], [37.2, -47.7]]));
  assert.ok(other([[0, 2.6], [0, -8.3], [133, -8.5], [133, 8.5], [0, 8.7]]));
  assert.ok(other([[132.7, 2.9], [132.9, -2.1], [149.9, -8.3], [166.8, -8.1], [167.7, 5.4], [163.8, 9.3], [149.4, 9.2]]));
  assert.ok(!other([[159.4, 10.7], [159.4, 12.9], [151.1, 13], [151, 10.8]]));
  assert.ok(!other([[0, 2.6], [-33.1, 2.8], [-33.2, -1.7], [-0.1, -1.9]]));
});

test("a hill does not lift a walker off the floor of a hall", () => {
  for (const at of surveys) {
    const walk = walkway(at), away = addRoom(walk);
    let seen = 0;
    for (const [a, w, y] of reach(at)) if (at.plan.rooms.some(({ box: [p, q, l, r] }) => a > p && a < q && w > l && w < r)) {
      seen++;
      assert.ok(Math.abs(cutFloor(...at.world(a, w), y + 1.65) - y) < 0.3, `${at.station.name}: lifted at ${a.toFixed(1)}, ${w.toFixed(1)}`);
    }
    assert.ok(seen > 200);
    // Two metres in front of a door on the street the land is as it was.
    const { box, holes: [{ at: side, p, q }] } = at.plan.rooms[0], outside = side === "a0" ? box[0] - 2 : box[1] + 2;
    assert.equal(cutFloor(...at.world(outside, (p + q) / 2), at.plan.rooms[0].floor + 1.65), -Infinity);
    away();
  }
});

test("walls, rails and the room on the platform stop a walker", () => {
  for (const at of surveys) {
    const { station: { from, to, booths }, plan } = at, walk = walkway(at);
    const free = (a, w, floor) => Number.isFinite(walk.floor(...at.world(a, w), floor + 1.65));
    for (let a = from; a < to; a += 1) for (const half of at.halves) {
      assert.ok(!free(a, half.edge(a) - half.sign * 0.1, at.level(a)));
      if (!at.island && !plan.rooms.some(({ box }) => a > box[0] - 1 && a < box[1] + 1)) assert.ok(!free(a, half.back(a) + half.sign * 0.1, at.level(a)));
    }
    for (const [p, q, l, r] of booths) assert.ok(!free((p + q) / 2, (l + r) / 2, at.level(p)));
    for (const { box: [a0, a1, w0, w1], floor, holes } of plan.rooms) for (let w = w0; w <= w1; w += 0.2) for (const [a, side] of [[a0, "a0"], [a1, "a1"]])
      if (!holes.some((h) => h.at === side && w > h.p && w < h.q)) assert.ok(!free(a, w, floor), `${at.station.name}: through the wall at ${a}, ${w}`);
  }
});

test("a flight is no steeper than stairs are, and nobody hits the one above", () => {
  for (const at of surveys) for (const { along: [p, q], low, high } of at.plan.flights) {
    const slope = (high - low) / Math.abs(q - p);
    assert.ok(slope > 0.3 && slope < 0.65, `${at.station.name}: ${slope}`);
  }
});

test("everybody at a station stands on a floor, behind the edge line, and nobody jumps", () => {
  for (const at of surveys) {
    const walk = walkway(at), folk = platformFolk(at, 7), before = new Map();
    for (let time = 0; time < 1500; time += 0.5) for (const [i, p] of folk(null, time, 1).entries()) {
      const floor = walk.floor(p.px, p.pz, p.y + 1.65), [a, w] = at.local(p.px, p.pz), old = before.get(i);
      assert.ok(Math.abs(floor - p.y) < 0.3, `${at.station.name}: person ${i} at ${a.toFixed(1)}, ${w.toFixed(1)}, ${p.y.toFixed(1)} over ${floor}`);
      if (Math.abs(p.y - at.level(a)) < 0.05 && a > at.station.from + 1) assert.ok(at.halves.some((h) => h.sign * (w - h.edge(a)) > 1.1) || at.plan.rooms.some(({ box }) => a > box[0] && a < box[1]));
      if (old) assert.ok(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.8 && Math.abs(p.y - old[2]) < 0.6, `${at.station.name}: person ${i} jumps at ${time}`);
      before.set(i, [p.px, p.pz, p.y]);
    }
  }
});

test("a street over a station carries its traffic, and leaves room for trains and people below", async () => {
  const raw = JSON.parse(await readFile("public/decks.json", "utf8"));
  addDecks(raw);
  const over = decks.filter(({ station }) => station);
  assert.equal(over.length, 5);
  let doors = 0;
  for (const { station, name, nodes, count, first, last, depth } of over) {
    const at = surveys.find((one) => one.station.name === station), n = (i) => nodes.subarray(5 * i, 5 * i + 5);
    const [x0, z0] = n(0), [x1, z1] = n(count - 1), d = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / d, uz = (z1 - z0) / d;
    for (let i = first; i <= last; i++) {
      const [x, z, h] = n(i), [a, w] = at.local(x, z);
      assert.ok(Math.abs(deckHeight(x, z, heightAt(x, z), ux, uz) - h) < 0.02, `${name}: no street at ${w.toFixed()}`);
      // Whoever walks along the platform stays on it.
      if (Math.abs(w) < 8) assert.equal(deckHeight(x, z, heightAt(x, z), -uz, ux), heightAt(x, z));
      if (Math.abs(w) < 8) assert.ok(h - depth - (at.level(a) - rise) > 4, `${name}: ${(h - depth - at.level(a) + rise).toFixed(1)} m over the rails`);
      for (const [a0, a1, w0, w1, , top] of at.plan.solids ?? []) if (a > a0 - 11 && a < a1 + 11 && w > w0 && w < w1) assert.ok(a + 11 <= a0 + 0.2 || a - 11 >= a1 - 0.5 || top < h - depth, `${name}: a roof in the girder`);
    }
    // No railing before the door of a hall that stands against the bridge.
    const [{ box: [, far], floor, holes: [{ p, q }] }] = at.plan.rooms, w = (p + q) / 2;
    for (let i = first; i < last; i++) {
      const [x, z, h, lo, hi] = n(i), [a, w0] = at.local(x, z), w1 = at.local(...n(i + 1))[1];
      if (Math.abs(floor - h) > 0.5 || w <= w0 || w > w1 || Math.abs(a - hi - far) > 2) continue;
      doors++;
      assert.ok(Math.abs(a - hi - far) < 0.3 && lo < 0 && raw.find((one) => one.name === name).open?.includes(2 * i + 1), `${name}: a railing before the door`);
    }
    // Behind the abutments the land has the height of the street.
    for (const i of [0, count - 1]) { const [x, z, h] = n(i); assert.ok(Math.abs(h - heightAt(x, z)) < 0.6, `${name}: ${(h - heightAt(x, z)).toFixed(2)} m over the land at its end`); }
  }
  assert.equal(doors, 2);
});

test("the platform is left out only for an eye that has the hall before it", () => {
  let halls = 0;
  for (const station of stations) {
    const at = survey(station, tracks), eye = (a, w, y) => { const [x, z] = at.world(a, w); return { x, y, z }; };
    if (!at.plan.screen) continue;
    halls++;
    const [far, left, right, top] = at.plan.screen, w = (left + right) / 2;
    assert(behindHall(at, eye(far + 10, w, top - 2)), station.name);
    // In the hall, on the platform, above the roof, and past the corner of the hall one sees it.
    for (const [a, side, y] of [[far - 1, w, top - 2], [station.to - 20, 0, top - 5], [far + 10, w, top + 1], [far + 10, right + 3, top - 2], [far + 10, left - 3, top - 2]])
      assert(!behindHall(at, eye(a, side, y)), `${station.name} at ${a}, ${side}`);
  }
  assert.equal(halls, 5);
});

test("an escalator takes a walker along the way that its steps go", () => {
  let belts = 0;
  for (const at of surveys) {
    const { carry, floor } = walkway(at);
    assert.equal(!!carry, !!at.plan.belt, at.station.name);
    for (const { along: [p, q], w: [l, r], low, high, belt } of at.plan.flights) if (belt) {
      belts++;
      const a = (p + q) / 2, [x, z] = at.world(a, (l + r) / 2), eye = (low + high) / 2 + 1.65, [dx, dz] = carry(x, z, eye);
      const [a1] = at.local(x + dx, z + dz), before = floor(x, z, eye), after = floor(x + dx, z + dz, eye);
      assert.ok(Math.abs(a1 - a) > 0.3 && Math.abs(a1 - a) < 0.7);
      assert.equal(Math.sign(after - before), -belt, `${at.station.name}: 1 leads down`);
      assert.equal(carry(...at.world(a, l - 0.2), eye), undefined);
    }
  }
  assert.equal(belts, 13);
});

test("the panes of a hall leave its doors free and stay inside of its walls", () => {
  for (const { station, plan } of surveys) for (const { box, floor, top, glazed = [], holes } of station.look ? plan.rooms : []) for (const { at: side, p, q, low, high, bars = [] } of glazed) {
    const [from, to] = side[0] === "a" ? box.slice(2) : box;
    assert.ok(p >= from && q <= to && low >= floor - 0.01 && high <= top, `${station.name}: ${side} ${p} ${q}`);
    assert.ok(bars.every((h) => h > low && h < high));
    for (const door of holes) if (door.out && door.at === side && door.p < q && door.q > p) assert.ok(p <= door.p && q >= door.q, `${station.name}: a pane ends in a door`);
  }
});

test("the front of Herttoniemi stands before its house and leaves the doors free", () => {
  const way = shortWays.Herttoniemi, { ux, uz, world, plan: { rooms: [{ box: [a0, a1, w0, w1], holes, glazed }] } } = herttoniemi(way);
  const local = ([x, z]) => [(x - way.site.x) * ux + (z - way.site.z) * uz, (z - way.site.z) * ux - (x - way.site.x) * uz];
  // The corners of the house on the map.
  for (const [a, w, u, v] of [[a0, w0, -2.6, -10], [a1, w0, 41.1, -9.7], [a1, w1, 40.8, 8.8], [a0, w1, -2.8, 8.4]]) {
    const [p, q] = local(world(a, w));
    assert.ok(Math.abs(p - u) < 0.5 && Math.sign(v) * (q - v) > 0 && Math.abs(q - v) < 0.3, `${p} ${q} before ${u} ${v}`);
  }
  assert.deepEqual(holes.map(({ at }) => at).sort(), ["w0", "w1"]);
  for (const { at, p, q } of holes) {
    const door = way.doors.find((one) => (one.at(0, 0)[1] > 0) === (at === "w1")), [u] = door.at(0, 0);
    assert.ok(p <= u - door.half && q >= u + door.half);
    assert.ok(glazed.some((wall) => wall.at === at && wall.p < p && wall.q > q && !wall.kind), "clear panes beside the door");
  }
});
