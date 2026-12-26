import * as T from "three";
import lights from "./station-hall-lights.json" with { type: "json" };
import { crossingPlan, crossingRoom, crossings as known, find } from "./domain/crossings.js";
import { addRoom, deepFloor } from "./domain/indoors.js";
import { loadTracks } from "./domain/metro-line.js";
import { stationHalls } from "./domain/station-halls.js";
import { assetFetch } from "./asset-url.js";
import { crossingParts, lightMap, namePicture, partGeometry, signPlates, slats, stationGroup, wayMaterial, wayUniforms } from "./metro-way.js";
import { below } from "./presentation/underground.js";
import { crossings } from "./metro-ride.js";
import { uploadSlot } from "./uploads.js";

// The corridor between the two platforms of a station, for whoever wants to ride back.
// It comes with the first of the two halls, and the other hall when somebody gets off.
const coming = new Map();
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
  const crossing = {
    station, keys, wanted: false,
    // In the corridor the trains and people of the nearer hall show.
    atFoot(eye, key) {
      const at = find(plan, eye.x, eye.z, eye.y);
      return !!at && (at.a < long / 2 ? keys[0] : keys[1]) === key;
    },
    // After the halls, so that one passes from one to the next within a picture. Returns
    // which halls to draw: both only for an eye in line with the two doors.
    update(eye, here, hall) {
      eyeAt.copy(eye).applyMatrix4(back);
      const on = !!find(plan, eye.x, eye.z, eye.y) || below.place === place && deepFloor(eye.x, eye.z, eye.y) > -Infinity;
      if (!on) leaveIt();
      else if (!below.place || below.place === place) {
        below.place = place;
        below.sheltered = true;
        below.walk(true);
      }
      const there = keys.map((key) => here.find(({ name }) => name === key));
      gates.forEach((gate, i) => { gate.visible = !there[i]; });
      group.visible = below.deep && Math.hypot(eye.x - middle[0], eye.z - middle[1]) < 140;
      const level = Math.abs(eye.y - ends[0].level) < 4;
      crossing.wanted = below.afoot && level && Math.hypot(eye.x - middle[0], eye.z - middle[1]) < 260;
      const inLine = level && below.afoot && Math.abs(eyeAt.z) < 3 && eyeAt.x > -10 && eyeAt.x < long + 10;
      return inLine ? there.filter((one) => one && one !== hall) : [];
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
