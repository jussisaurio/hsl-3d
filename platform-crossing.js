import * as T from "three";
import lights from "./station-hall-lights.json" with { type: "json" };
import { crossingPlan, crossingRoom, crossings as known, find, wide } from "./domain/crossings.js";
import { addRoom, deepFloor } from "./domain/indoors.js";
import { loadTracks } from "./domain/metro-line.js";
import { stationHalls } from "./domain/station-halls.js";
import { waysUp } from "./domain/ways-up.js";
import { assetFetch } from "./asset-url.js";
import { crossingParts, lightMap, namePicture, partGeometry, signPlates, slats, stationGroup, wayMaterial, wayUniforms } from "./metro-way.js";
import { below } from "./presentation/underground.js";
import { crossings } from "./metro-ride.js";
import { uploadSlot } from "./uploads.js";

// The corridor between the two platforms of a station, for whoever wants to ride back.
// It comes with the first of the two halls. The other hall comes when somebody walks into
// the corridor, and slats close its door until it is there with its trains and people.
const coming = new Map();
// Seconds that the far hall stays after somebody has left the corridor.
const keep = 6;
export const crossingOf = (key) => crossings.get(stationHalls[key]?.name);
export function platformCrossing(link, key) {
  const { name } = stationHalls[key] ?? {};
  if (!known[name]) return;
  if (!coming.has(name)) coming.set(name, build(link, name).catch((error) => { coming.delete(name); throw error; }));
  return coming.get(name);
}
async function build(link, station) {
  const light = lights[station + " crossing"], file = known[station].file;
  const [tracks, baked, { solid, signs }] = await Promise.all([loadTracks(assetFetch), lightMap(`/crossing-${file}-light.webp`), assetFetch("/metro.bin").then(async (response) => {
    if (!response.ok) throw Error("Metro line " + response.status);
    return crossingParts(await response.arrayBuffer(), station);
  })]);
  await uploadSlot();
  const plan = crossingPlan(station, tracks), { long, ends, halls: keys } = plan, group = stationGroup(plan.site), eyeAt = new T.Vector3(), none = [new T.Vector4(0, 1, 1, 0), new T.Vector4(0, 1, 1, 0)];
  const picture = namePicture(station, stationHalls[keys[0]].swedish);
  // Slats before a door whose hall is not here yet.
  const gates = ends.map(({ half, height, level }, i) => slats([{ u: i ? long - 0.1 : 0.1, w: 0, half: half + 0.1, height, y: level }]));
  // And before the way up, where there is one (domain/ways-up.js).
  const { state: upward } = waysUp[station] ?? {}, { stairs, side } = plan, closed = upward && slats([{ u: stairs.a, w: side * (wide + 0.1), half: stairs.half, height: stairs.head, y: plan.height(stairs.a), turned: true }]);
  if (closed) group.add(closed);
  group.add(new T.Mesh(partGeometry(solid), wayMaterial(wayUniforms(baked, light, eyeAt, none, none))), signPlates(signs, picture, 1), ...gates);
  group.name = "Crossing at " + station;
  await link([group]);
  below.add(group);
  const back = new T.Matrix4().copy(group.matrixWorld).invert(), leave = addRoom(crossingRoom(plan)), middle = plan.toWorld(long / 2, 0);
  const place = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.1, escalators: [] };
  function leaveIt() {
    if (below.place !== place) return;
    below.walk(false);
    below.sheltered = false;
    below.place = undefined;
  }
  // How far the slats of each door are up, and when somebody last was in the corridor.
  const open = [0, 0], opens = 1.2;
  let used = -Infinity, before = 0;
  const crossing = {
    station, keys, wanted: false,
    // In the corridor the trains and people of the nearer hall show.
    atFoot(eye, key) {
      const at = find(plan, eye.x, eye.z, eye.y);
      return !!at && (at.a < long / 2 ? keys[0] : keys[1]) === key;
    },
    // After the halls, so that one passes from one to the next within a picture. Returns
    // the hall at the far end, if somebody is in the corridor or can see through it.
    update(eye, here, hall) {
      eyeAt.copy(eye).applyMatrix4(back);
      const on = !!find(plan, eye.x, eye.z, eye.y) || below.place === place && deepFloor(eye.x, eye.z, eye.y) > -Infinity;
      if (!on) leaveIt();
      else if (!below.place || below.place === place) {
        below.place = place;
        below.sheltered = true;
        below.walk(true);
      }
      if (closed) closed.visible = !upward.way;
      const there = keys.map((key) => here.find(({ name }) => name === key));
      const now = performance.now() / 1000, passed = Math.min(0.1, now - before);
      before = now;
      // Whoever stands in a hall finds its own door open.
      gates.forEach((gate, i) => {
        open[i] = !there[i] ? 0 : there[i] === hall ? 1 : Math.min(1, open[i] + passed / opens);
        gate.position.y = open[i] * ends[i].height;
        gate.visible = open[i] < 1;
      });
      group.visible = below.deep && Math.hypot(eye.x - middle[0], eye.z - middle[1]) < 140;
      const level = Math.abs(eye.y - ends[0].level) < 4;
      const inside = level && below.afoot && eyeAt.x > 0 && eyeAt.x < long && Math.abs(eyeAt.z) < wide;
      const inLine = level && below.afoot && Math.abs(eyeAt.z) < 3 && eyeAt.x > -10 && eyeAt.x < long + 10;
      const far = there.find((one) => one && one !== hall);
      if (inside) used = now;
      crossing.wanted = now - used < keep || inLine && !!far;
      return crossing.wanted ? far : undefined;
    },
    release() {
      leave();
      leaveIt();
      crossings.delete(station);
      coming.delete(station);
      below.remove(group);
      baked.dispose(); picture.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
    },
  };
  crossings.set(station, crossing);
  return crossing;
}
