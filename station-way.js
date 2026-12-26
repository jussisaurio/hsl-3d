import * as T from "three";
import lights from "./station-hall-lights.json" with { type: "json" };
import { addRoom, deepFloor } from "./domain/indoors.js";
import { loadTracks } from "./domain/metro-line.js";
import { entries } from "./domain/metro-stations.js";
import { find as findShort, wayRoom } from "./domain/short-ways.js";
import { stationHalls, stationPlan } from "./domain/station-halls.js";
import { waysUp } from "./domain/ways-up.js";
import { assetFetch } from "./asset-url.js";
import { daylight } from "./lighting.js";
import { waveTime } from "./look.js";
import { lightMap, namePicture, partGeometry, signPlates, slats, stationGroup, stepGeometry, wayMaterial, wayExitMeshes, wayUniforms, wayUpMeshes } from "./metro-way.js";
import { finish } from "./metro-way-meshes.js";
import { frontDoor } from "./station-front.js";
import { below } from "./presentation/underground.js";
import * as hakaniemi from "./simulation/hakaniemi-folk.js";
import * as itakeskus from "./simulation/itakeskus-folk.js";
import * as kamppi from "./simulation/kamppi-folk.js";
import * as koivusaari from "./simulation/koivusaari-folk.js";
import * as lauttasaari from "./simulation/lauttasaari-folk.js";
import * as puotila from "./simulation/puotila-folk.js";
import * as ruoholahti from "./simulation/ruoholahti-folk.js";
import { wayFolk } from "./simulation/way-folk.js";
import { touchScreen } from "./device.js";
import { uploadSlot } from "./uploads.js";

// The way up from a platform to the street (domain/ways-up.js). It comes when somebody
// walks up to an entrance in the street (station-front.js), or rides towards its hall, and
// goes when he has left. Past the door nothing of the city is drawn, only this.
export async function stationWay({ link, station }) {
  const { file, site, state, doors, slats: closed, shut, flights, find, room, atFoot, onPlatform, seen, near: close, swedish = stationHalls[station]?.swedish, exits = [] } = waysUp[station];
  const light = lights[station + " way"];
  const [tracks, baked, { solid, treads, signs }, parts, maps] = await Promise.all([
    loadTracks(assetFetch), lightMap(`/hall-${file}-way-light.webp`), wayUpMeshes(station),
    Promise.all(exits.map((_, i) => wayExitMeshes(station, i))), Promise.all(exits.map(([exit]) => lightMap(`/hall-${exit.file}-way-light.webp`))),
  ]);
  const plan = waysUp[station].plan ?? stationPlan(station, tracks), group = stationGroup(site), eyeAt = new T.Vector3(), eyeTurned = new T.Vector3();
  const picture = namePicture(station, swedish), belts = [];
  // The steps of some flights are laid turned half round. The shader knows two flights, or
  // as many as FLIGHTS says.
  const coat = Object.fromEntries(Object.entries(waysUp[station].paint ?? {}).map(([part, colour]) => [finish[part], colour]));
  const paint = (list, eye, map = baked, lit = light) => {
    const two = Array.from({ length: Math.max(2, list.length) }, (_, i) => list[i] ?? list[0]), own = two.map((f) => new T.Vector4(f?.flat ?? 0, f?.run ?? 1, f?.depth ?? 1, 0));
    list.forEach((f, i) => belts.push([own[i], f]));
    return wayUniforms(map, lit, eye, own, two.map((f) => new T.Vector4(f?.from ?? 0, f?.to ?? 1, f?.high ?? 1, f?.low ?? 0)), coat);
  };
  const uniforms = paint(flights[0], eyeAt), walls = new T.Mesh(partGeometry(solid), wayMaterial(uniforms)), steps = [];
  for (const turned of [false, true]) {
    const own = treads.filter((one) => !!one.turned === turned);
    if (!own.length) continue;
    const mesh = new T.Mesh(stepGeometry(own), wayMaterial(turned ? paint(flights[1], eyeTurned) : uniforms, { TREADS: true, ...(flights[+turned].length > 2 && { FLIGHTS: flights[+turned].length }) }));
    if (turned) mesh.rotation.y = Math.PI;
    steps.push(mesh);
  }
  // Slats before the platform until its hall is here.
  const shutter = slats(closed);
  group.add(walls, ...steps, signPlates(signs, picture, 1), shutter, frontDoor(doors, true));
  if (shut) group.add(slats(shut));
  // Exits that stand at an angle to the way, each with metres of its own. They rise along x.
  const turnedExits = exits.map(([{ name, wells }, frame], i) => {
    const { flight } = wells[0].own, own = new T.Vector3(), uniforms = paint(flight ? [flight] : [], own, maps[i], lights[name + " way"]), shell = new T.Mesh(partGeometry(parts[i].solid), wayMaterial(uniforms));
    const stairs = flight && new T.Mesh(stepGeometry(parts[i].treads), wayMaterial(uniforms, { TREADS: true }));
    if (stairs) stairs.geometry.boundingSphere = shell.geometry.boundingSphere;
    for (const mesh of [shell, stairs].filter(Boolean)) { mesh.position.set(frame.at[0], 0, frame.at[1]); mesh.rotation.y = frame.turn; group.add(mesh); }
    return { frame, eye: own };
  });
  group.name = "Way up from " + station;
  await uploadSlot();
  const staging = new T.Group();
  staging.add(group);
  await link(staging);
  below.add(group);
  group.updateMatrixWorld(true);
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  const spot = (u, y, w) => { const [x, z] = plan.toWorld(u, w); return { x, y, z }; };
  // For the sound: the street is muted, and the escalators hum where they are.
  const hum = flights.flatMap((list, i) => list.map((f) => { const k = i ? -1 : 1; return spot(k * (f.from + f.to) / 2, (f.high + f.low) / 2, k * (f.lanes[1] ?? f.lanes[0]).w); }));
  const place = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.2, escalators: hum };
  const company = { Hakaniemi: hakaniemi, Kamppi: kamppi, Ruoholahti: ruoholahti, Lauttasaari: lauttasaari, Koivusaari: koivusaari, Puotila: puotila, "Itäkeskus": itakeskus }[station] ?? (entries[station] && wayFolk(station));
  const folk = company?.folk(plan, touchScreen ? company.few ?? 16 : 24), nobody = [];
  // The crowd asks without the height of the eye, so the way remembers it.
  const sight = { x: 0, y: 0, z: 0 }, people = (_, time, level) => (folk && below.afoot && (inside || state.way?.atFoot(sight) || near) ? folk(time, level).filter((p) => company.inSight(plan, sight, p)) : nobody);
  const rooms = [{ ...room(plan), people }, ...exits.map(([exit, frame]) => wayRoom(exit, frame))].map(addRoom);
  // The steps are placed by the shader, so three cannot know where they are.
  const all = walls.geometry.boundingSphere, some = seen ? new T.Sphere(new T.Vector3(...seen.at), seen.radius) : all;
  const around = (sphere) => { walls.geometry.boundingSphere = sphere; for (const { geometry, rotation } of steps) geometry.boundingSphere = rotation.y ? turnedSphere(sphere) : sphere; };
  const day = group.children.map(({ material }) => material.uniforms.day).find(Boolean);
  function leaveIt() {
    if (below.place !== place) return;
    below.walk(false);
    below.sheltered = false;
    below.place = undefined;
  }
  const placeOf = ({ x, y, z }) => { let door = find(plan, x, z, y); for (const [exit, frame] of exits) door = findShort(exit, frame, x, z, y) ?? door; return door; };
  let inside = false, near = false, shown;
  state.way = {
    get inside() { return inside; },
    // Whether trains show to an eye on the way.
    atFoot: (eye) => { const [u, w] = plan.toLocal(eye.x, eye.z); return atFoot(u, eye.y, w, inside); },
    // `hall` says whether that of the platform is there.
    update(eye, hall) {
      eyeAt.copy(eye).applyMatrix4(back);
      sight.x = eye.x; sight.y = eye.y; sight.z = eye.z;
      eyeTurned.set(-eyeAt.x, eyeAt.y, -eyeAt.z);
      for (const { frame, eye: own } of turnedExits) { const [x, z] = frame.inside([eyeAt.x, eyeAt.z]); own.set(x, eyeAt.y, z); }
      // The way ends at its door, but on the platform it stays what one came by.
      const at = placeOf(eye);
      inside = at ? at.inside : below.place === place && deepFloor(eye.x, eye.z, eye.y) > -Infinity;
      if (inside) {
        below.place = place;
        below.sheltered = true;
        below.walk(true);
      } else leaveIt();
      near = below.deep && close(eyeAt.x, eyeAt.z);
      const now = onPlatform(eyeAt.x, eyeAt.y, eyeAt.z) ? some : all;
      if (now !== shown) around(shown = now);
      group.visible = inside || near;
      shutter.visible = !hall;
      day.value = +daylight.value;
      for (const [belt, { seconds }] of belts) belt.w = waveTime.value / seconds % 1;
    },
    release() {
      for (const leave of rooms) leave();
      state.way = undefined;
      leaveIt();
      below.remove(group);
      for (const map of [baked, ...maps, picture]) map.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
    },
  };
  return state.way;
}
const turnedSphere = ({ center: { x, y, z }, radius }) => new T.Sphere(new T.Vector3(-x, y, -z), radius);
