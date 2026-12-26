import * as T from "three";
import lights from "./station-hall-lights.json" with { type: "json" };
import { doors, find, flights, house, levels, wayRoom } from "./domain/hakaniemi-way.js";
import { addRoom, deepFloor } from "./domain/indoors.js";
import { loadTracks } from "./domain/metro-line.js";
import { stationHalls, stationPlan } from "./domain/station-halls.js";
import { assetFetch } from "./asset-url.js";
import { daylight } from "./lighting.js";
import { waveTime } from "./look.js";
import { lightMap, namePicture, partGeometry, signPlates, slats, stationGroup, stepGeometry, wayMaterial, wayUniforms, wayUpMeshes } from "./metro-way.js";
import { frontDoor } from "./station-front.js";
import { below } from "./presentation/underground.js";
import { hakaniemiFolk, inSight } from "./simulation/hakaniemi-folk.js";
import { touchScreen } from "./device.js";
import { uploadSlot } from "./uploads.js";

// The way up from a platform to the street, so far that of Hakaniemi. It comes when
// somebody walks up to its entrance in the street (station-front.js), or rides towards
// its hall, and goes when he has left. Past the door nothing of the city is drawn, only this.
export const station = "Hakaniemi", key = station + " way";

export async function stationWay({ link }) {
  const light = lights[key];
  const [tracks, baked, { solid, treads, signs }] = await Promise.all([loadTracks(assetFetch), lightMap("/hall-hakaniemi-way-light.webp"), wayUpMeshes("hakaniemi")]);
  const plan = stationPlan(station, tracks), group = stationGroup(plan.site), eyeAt = new T.Vector3();
  const belts = flights.map((f) => new T.Vector4(f.flat, f.run, f.depth, 0));
  const uniforms = wayUniforms(baked, light, eyeAt, belts, flights.map((f) => new T.Vector4(f.from, f.to, f.high, f.low)));
  const picture = namePicture(station, stationHalls[station].swedish);
  const walls = new T.Mesh(partGeometry(solid), wayMaterial(uniforms)), steps = new T.Mesh(stepGeometry(treads), wayMaterial(uniforms, { TREADS: true }));
  // Slats before the platform until its hall is here.
  const shutter = slats(doors.places.map(({ u, w, half }, i) => ({ u: u + (i ? -0.2 : 0.2), w, half: half + 0.1, height: house.door, y: levels.platform })));
  group.add(walls, steps, signPlates(signs, picture, 1), shutter, frontDoor(true));
  group.name = "Way up from " + station;
  await uploadSlot();
  const staging = new T.Group();
  staging.add(group);
  await link(staging);
  below.add(group);
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  const spot = (u, y, w) => { const [x, z] = plan.toWorld(u, w); return { x, y, z }; };
  // For the sound: the street is muted, and the escalators hum where they are.
  const place = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.2, escalators: flights.map((f) => spot((f.from + f.to) / 2, (f.high + f.low) / 2, f.lanes[1].w)) };
  const folk = hakaniemiFolk(plan, touchScreen ? 16 : 24), nobody = [];
  const people = (eye, time, level) => (below.afoot && (inside || doors.way?.atFoot(eye) || near) ? folk(time, level).filter((p) => inSight(plan, eye, p)) : nobody);
  const leave = addRoom({ ...wayRoom(plan), people });
  // From the platform one sees the way only through the doors of its house.
  // The steps are placed by the shader, so three cannot know where they are.
  const all = walls.geometry.boundingSphere, some = new T.Sphere(new T.Vector3((house.west + house.east) / 2, levels.platform + 3.5, 0), 11.5);
  const day = group.children.map(({ material }) => material.uniforms.day).find(Boolean);
  function leaveIt() {
    if (below.place !== place) return;
    below.walk(false);
    below.sheltered = false;
    below.place = undefined;
  }
  let inside = false, near = false;
  doors.way = {
    get inside() { return inside; },
    // Whether an eye is in the house on the platform, from where trains show.
    atFoot: (eye) => { const [u, w] = plan.toLocal(eye.x, eye.z); return eye.y < levels.bridge + 2.6 && u > house.west - 1 && u < house.east + 1 && Math.abs(w) < 3; },
    // `hall` says whether that of the platform is there.
    update(eye, hall) {
      eyeAt.copy(eye).applyMatrix4(back);
      // The way ends at its door, but on the platform it stays what one came by.
      const at = find(plan, eye.x, eye.z, eye.y);
      inside = at ? at.inside : below.place === place && deepFloor(eye.x, eye.z, eye.y) > -Infinity;
      if (inside) {
        below.place = place;
        below.sheltered = true;
        below.walk(true);
      } else leaveIt();
      near = below.deep && Math.hypot(eyeAt.x - 24, eyeAt.z) < 130;
      const out = eyeAt.y < levels.platform + 6 && !(eyeAt.x > house.west && eyeAt.x < house.east && eyeAt.z > house.north && eyeAt.z < house.south);
      walls.geometry.boundingSphere = out ? some : all;
      steps.geometry.boundingSphere = out ? some : all;
      group.visible = inside || near;
      shutter.visible = !hall;
      day.value = +daylight.value;
      flights.forEach((f, i) => { belts[i].w = waveTime.value / f.seconds % 1; });
    },
    release() {
      leave();
      doors.way = undefined;
      leaveIt();
      below.remove(group);
      baked.dispose(); picture.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
    },
  };
  return doors.way;
}
