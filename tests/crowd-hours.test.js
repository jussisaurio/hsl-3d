// One of the quick checks: npm run test:contracts
import test from "node:test";
import { bodies } from "./bodies.js";
import { updateCrowd } from "../tools/crowd-fixture.js";
import { stationTile } from "../domain/grid.js";
import { prepareWalkers } from "../simulation/foot-traffic.js";
import { walkers, sampleCrowd } from "../street-population.js";
import { decodeStops } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import fs from "node:fs";
import { Scene, Vector3 } from "three";
import { crowdLevel, roadLevel } from "../crowd-hours.js";
import { showLight, showMoment } from "../shown-moment.js";
import { isHoliday } from "../domain/helsinki-day.js";
import { installMiddle, installCrowd, drawCrowd, forwardCrowd } from "../crowd.js";
import { coarseWalker } from "../walker-coarse.js";
import { person } from "../pedestrian-model.js";
import { createShelterLife } from "../simulation/shelter-life.js";
import { footways } from "../footways.js";
import { daylight } from "../lighting.js";

const at = (utc) => crowdLevel(Date.parse(utc));
const rush = at("2026-02-02T06:00Z");
const sleepy = at("2026-02-02T01:00Z");
const saturday = at("2026-02-07T06:00Z");
assert.equal(rush, 1);
assert.equal(at("2026-07-06T05:00Z"), rush);
assert.equal(at("2026-02-02T14:00Z"), rush);
assert.equal(at("2026-02-02T05:30Z"), 0.9);
assert(sleepy < saturday && saturday < rush);
assert(at("2026-02-07T01:00Z") > sleepy);
for (const transition of [
  "2026-02-06T22:00Z",
  "2026-02-08T22:00Z",
  "2026-03-29T01:00Z",
  "2026-10-25T01:00Z",
]) {
  const ms = Date.parse(transition);
  assert(Math.abs(crowdLevel(ms - 1) - crowdLevel(ms)) < 1e-6);
}

const scene = new Scene(),
  eye = new Vector3(110, 6, 400);
installCrowd(scene)(person(true), person());
const far = scene.getObjectByName("far"), plain = scene.getObjectByName("plain"), afar = scene.getObjectByName("afar");
// One sample has to bring everybody, however busy the machine is.
globalThis.__HSL_CROWD_AT_ONCE__ = true;
const near = scene.getObjectByName("near");
const shadows = scene.getObjectByName("shadow");
const tile = { x: 0, y: 0, key: stationTile };
const lanes = footways(null, tile.key);
const prepared = prepareWalkers(tile, lanes);
assert.equal(updateCrowd(141,405,30,12.25,eye,rush).length,0);
assert(scene.children.every(mesh => !mesh.visible));
let group=walkers(tile, lanes, prepared);
assert(scene.children.every(mesh => !mesh.visible && mesh.count === 0));
function sample(level) {
  updateCrowd(141, 405, 30, 12.25, eye, level);
  assert.equal(bodies(scene), shadows.count);
  for(const mesh of scene.children) assert.equal(mesh.visible,mesh.count>0);
  return {
    people: shadows.count,
    riders: group.riders.filter((r) => r.time === 12.25).length,
  };
}
const quiet = sample(sleepy);
const mid = sample(saturday);
const full = sample(rush);
assert(
  quiet.people > 0 && quiet.people < mid.people && mid.people < full.people,
);
assert(quiet.riders < full.riders);
assert.equal(sample(sleepy).people, quiet.people);
// Arriving indices must preserve every actor and its current pose.
sample(rush);
const poses = meshes => meshes.flatMap(({count, stream}) =>
  Array.from({length: count}, (_, i) =>
    stream.array.subarray(i*stream.stride,(i+1)*stream.stride).join(","))).sort();
const expected = poses([near]);
const bytes = fs.readFileSync("walker-mid.bin");
const ids = new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.length/2);
installMiddle(ids);
const middle = scene.getObjectByName("middle");
// A single shared upload per batch, with no gaps or duplicate fields.
for (const mesh of scene.children) {
  const { stream, geometry } = mesh;
  const stride = mesh === shadows ? 14 : 29;
  assert.equal(stream.stride, stride);
  assert(geometry.isInstancedBufferGeometry && stream.isInstancedInterleavedBuffer);
  let offset = 0;
  for (const attr of Object.values(geometry.attributes)) {
    if (!attr.isInterleavedBufferAttribute) continue;
    assert.equal(attr.data, stream);
    assert.equal(attr.offset, offset);
    offset += attr.itemSize;
  }
  assert.equal(offset, stride);
}
sample(rush);
assert(near.count && middle.count && near.count + middle.count <= 64);
assert.deepEqual(poses([near,middle]),expected);
for (const name of ["position","normal","joint"])
  assert.equal(near.geometry.attributes[name],middle.geometry.attributes[name]);
// Somebody of a few pixels is drawn with few corners, whoever else stands nearer.
{
  assert.equal(afar.geometry.index.count, coarseWalker.length);
  assert(coarseWalker.length < far.geometry.index.count * 0.42);
  for (const name of ["position", "normal", "joint"]) for (const other of [plain, afar]) assert.equal(other.geometry.attributes[name], far.geometry.attributes[name]);
  assert.equal(plain.geometry.index, far.geometry.index);
  const parts = ({ geometry }) => new Set(Array.from(geometry.index.array, (i) => geometry.attributes.joint.getX(i)));
  assert.deepEqual(parts(afar), parts(far), "every part of a figure is still there");
  // The shader makes dogs, prams and cases of backpack, hood and drums.
  const whole = ({ geometry }) => { const { joint } = geometry.attributes;
    return Array.from(geometry.index.array).filter((i) => [3, 26, 35].includes(joint.getX(i))).sort((a, b) => a - b); };
  assert.deepEqual(whole(afar), whole(far), "what turns into a dog is not simplified");
  const from = (y) => { updateCrowd(141, 405, y, 12.25, new Vector3(141, y, 405), rush); return [far.count + plain.count, afar.count]; };
  const above = from(400), street = from(60);
  assert(above[0] === 0 && above[1] > 0);
  assert(street[0] > 0);
  const both = from(150);
  assert(both[0] > 0 && both[1] > 0, String(both));
  // Whoever is so far away that nothing of them is dressed gets the small program, and nobody nearer.
  from(60);
  assert(plain.count > 0 && far.count === 0 && near.count + middle.count === 0);
  updateCrowd(141, 405, 30, 12.25, eye, rush);
  const away = (mesh) => Array.from({ length: mesh.count }, (_, i) => new Vector3().fromBufferAttribute(mesh.geometry.attributes.origin, i).distanceTo(eye));
  assert(away(plain).every((metres) => metres > 54), "somebody near is plain");
  assert([near, middle, far].every((mesh) => away(mesh).every((metres) => metres < 62)), "somebody far is dressed");
}
// A shop window still sees the entire crowd when every pedestrian is behind the lens.
const outside = { intersectsSphere: () => false };
const hidden = updateCrowd(141, 405, 30, 12.25, eye, rush, outside);
assert.equal(hidden.length, full.people);
assert.equal(shadows.count, 0);
// A second view can draw a read-only sample without advancing the simulation.
const snapshot = sampleCrowd({x:141,z:405,range:30},12.26,undefined,rush);
const actors = Object.freeze(snapshot.actors.map(p => Object.freeze({...p})));
const draw = mirrorView => drawCrowd({...snapshot,actors},{eye,frustum:outside,mirrorView});
const legs = shadows.geometry.attributes.legs;
function posed() {
  let count = 0;
  for(let i=0;i<full.people;i++) if(Number.isFinite(legs.getX(i))) count++;
  return count;
}
for(let i=0;i<full.people;i++) legs.setX(i,NaN);
draw();
assert.equal(posed(),0);
const partial = { intersectsSphere: sphere => sphere.center.x < 140 };
draw(partial);
assert.equal(actors.length, full.people);
assert(shadows.count > 0 && shadows.count < full.people);
assert.equal(posed(),shadows.count);
const mirror = { intersectsSphere: () => true };
draw(mirror);
assert.equal(posed(),full.people);
assert.equal(shadows.count, full.people);
forwardCrowd();
assert(scene.children.every(mesh => !mesh.visible));
assert.equal(bodies(scene) + shadows.count, 0);
assert.equal(actors.length, full.people);
// A mirror facing away from the entire main crowd should draw nothing.
// Restoring the main counts must not force another upload.
for (const reflected of [outside, partial, mirror]) {
  updateCrowd(141, 405, 30, 12.29, eye, rush, mirror, reflected);
  const counts = scene.children.map(mesh => mesh.count);
  const versions = scene.children.map(mesh => mesh.stream.version);
  if (reflected === outside) assert(counts.every(count => count === 0));
  forwardCrowd();
  assert.equal(bodies(scene), full.people);
  assert.equal(shadows.count, full.people);
  for (const [j, mesh] of scene.children.entries()) {
    assert.equal(mesh.stream.version, versions[j]);
    assert.equal(mesh.visible, mesh.count > 0);
    if (!mesh.count) continue;
    assert.equal(mesh.stream.updateRanges.length, 1);
    assert.equal(mesh.stream.updateRanges[0], mesh.range);
    assert.equal(mesh.range.count, mesh.stream.stride * mesh.count);
    let required = 0;
    for (let i = 0; i < mesh.count; i++) {
      const center = new Vector3().fromBufferAttribute(mesh.geometry.attributes.origin, i);
      center.y += 1;
      if (reflected.intersectsSphere({center})) required = i+1;
    }
    assert.equal(counts[j], required);
  }
}
const now = Date.now;
try {
  Date.now = () => Date.parse("2026-02-02T06:00Z");
  assert.equal(sample().people, full.people);
  Date.now = () => Date.parse("2026-02-02T01:00Z");
  assert.equal(sample().people, quiet.people);
  // Whoever presses Day in the evening sees the people of the day.
  Date.now = () => Date.parse("2026-12-13T19:36Z");
  const evening = crowdLevel();
  showLight(true);
  assert.equal(crowdLevel(), at("2026-12-13T11:36Z"));
  assert(crowdLevel() > 1.4 * evening);
  showLight(false);
  assert.equal(crowdLevel(), evening, "a night that is real keeps its hour");
  Date.now = () => Date.parse("2026-06-15T09:00Z");
  assert.equal(crowdLevel(), at("2026-06-15T16:00Z"));
  showLight(true);
  assert.equal(crowdLevel(), at("2026-06-15T09:00Z"));
  // A chosen time counts, whatever the clock on the wall says.
  showMoment(Date.parse("2026-02-02T01:00Z"));
  assert.equal(sample().people, quiet.people);
} finally {
  Date.now = now;
}
walkers(tile);
group=walkers(tile, lanes, prepareWalkers(tile, lanes));
daylight.value = !daylight.value;
assert.equal(sample(sleepy).people, quiet.people);
walkers(tile);
const { collectSeats, placeShelters } = createShelterLife();
placeShelters(decodeStops(JSON.parse(fs.readFileSync("public/stops.json"))), () => 0);
function seats(level) {
  const found = [];
  collectSeats(found, [1], 0, 0, 50000, level);
  return new Set(found);
}
const night = seats(sleepy),
  peak = seats(rush);
assert(Math.abs(night.size / peak.size - sleepy) < 0.02);
for (const p of night) assert(peak.has(p));
console.log(
  "Central forecourt",
  quiet.people,
  mid.people,
  full.people,
  "shelter seats",
  night.size,
  peak.size,
);

test("public holidays are quiet even on a working day", () => {
  // Christmas Day 2026 and Good Friday 2027 are Fridays. HSL starts late then.
  const at = (text) => Date.parse(text + ":00+02:00");
  for (const day of ["2026-12-25", "2027-03-26", "2027-01-06", "2027-01-01"])
    assert(roadLevel(at(day + "T08:00")) < 0.35, day);
  assert.equal(roadLevel(at("2026-12-22T08:00")), 1);
  assert(roadLevel(at("2026-12-25T08:00")) < roadLevel(at("2026-12-26T08:00")));
  assert(crowdLevel(at("2026-12-25T08:00")) < 0.2);
});

test("the moving holidays fall on the right days", () => {
  const days = (year) => {
    const found = [];
    for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += 86400000) {
      const d = new Date(t), date = { year, month: d.getUTCMonth(), day: d.getUTCDate() };
      if (isHoliday(date)) found.push(`${date.month + 1}-${date.day}`);
    }
    return found.filter((d) => !["1-1", "1-6", "5-1", "12-6", "12-24", "12-25", "12-26"].includes(d));
  };
  // Good Friday, Easter Monday, Ascension Day, Midsummer Eve.
  assert.deepEqual(days(2026), ["4-3", "4-6", "5-14", "6-19"]);
  assert.deepEqual(days(2027), ["3-26", "3-29", "5-6", "6-25"]);
  assert.deepEqual(days(2024), ["3-29", "4-1", "5-9", "6-21"]);
});

// A shop window over the station square renewed its mirror every sixth picture, and
// the hall below was then drawn with the few figures which that window sees.
test("every picture of the city or of the halls below has all its people again", async () => {
  const main = (await import("node:fs")).readFileSync(new URL("../main.js", import.meta.url), "utf8");
  assert.match(main, /mirrorView = below\.deep \? null : planGlazing\(/, "no window asks for people while the eye is below the street");
  const packed = main.indexOf("drawCrowd(crowd"), ways = main.slice(packed).split(/\} else if \(below\.deep\) \{|\} else \{\n    updateWakes/).slice(1);
  assert.equal(ways.length, 2);
  for (const way of ways) {
    const back = way.indexOf("forwardCrowd()"), drawn = way.indexOf("renderCity(renderer");
    assert(back > 0 && back < drawn, "the counts come back before the picture");
  }
});
