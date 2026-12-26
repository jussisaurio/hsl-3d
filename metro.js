import * as T from "three";
import { metro as layout } from "./domain/metro.js";
import { coupleMetros } from "./domain/metro-pairs.js";
import { bodyPose, loadTracks, locate, way, wayAt } from "./domain/metro-line.js";
import { assetFetch } from "./asset-url.js";
import { lightCabin, slidingDoors, underSea } from "./metro-cabin.js";
import { moveDoors, platformSide } from "./domain/metro-doors.js";
import { doorByte } from "./domain/metro-leaves.js";
import { nearRails } from "./domain/metro-stretch.js";
import { crossings, halls, metroRide } from "./metro-ride.js";
import { blastRock } from "./metro-tunnel.js";
import { metroTracks } from "./metro-tracks.js";
import { name as central } from "./domain/metro-hall.js";
import { createRiders } from "./simulation/metro-riders.js";
import { addRoom } from "./domain/indoors.js";
import { touchScreen } from "./device.js";
import { waysUp } from "./domain/ways-up.js";
import { stationHalls } from "./domain/station-halls.js";
import { terrainLayer } from "./aerial-cache.js";
import { below } from "./presentation/underground.js";
import { inPieces, uploadSlot } from "./uploads.js";
import { mountedOrbit } from "./cab-view.js";
import { lateMounts } from "./ride-framing.js";
import { railShift } from "./domain/rail-profile.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { indexVehicle, nearCorner } from "./fleet-buffers.js";
import { vehicleInstances, uploadVehicle } from "./fleet-instances.js";
import { routeCode } from "./presentation/vehicle-signs.js";
import { buildMetro } from "./metro-model.js";

// Trains are drawn before the lids of the mouths, see metro-tracks.js.
const depthOfTrain = -4, capacity = 24;
// Building the meshes, linking the programs and uploading the buffers each
// take a turn between frames. Nothing shows before it can draw at once.
export async function metroLine({ scene, paint, link }) {
  await loadTracks(assetFetch);
  await inPieces(blastRock());
  const { group: track, mouths, look, see } = await inPieces(metroTracks());
  const body = new T.ShaderMaterial({ vertexShader: slidingDoors(paint.vertexShader), fragmentShader: underSea(paint.fragmentShader), defines: paint.defines });
  body.uniforms = paint.uniforms;
  body.defaultAttributeValues = paint.defaultAttributeValues;
  const meshes = [];
  for (const near of [false, true]) {
    await uploadSlot();
    const mesh = new T.InstancedMesh(indexVehicle(buildMetro(near).body), body, capacity);
    vehicleInstances(mesh, "train", near);
    mesh.frustumCulled = false;
    mesh.renderOrder = depthOfTrain;
    mesh.setMatrixAt(0, new T.Matrix4());
    mesh.count = 1;
    meshes.push(mesh);
  }
  const staging = new T.Group();
  staging.add(track, mouths.group, ...meshes);
  // The first draw can still compile if this one could not link.
  await Promise.resolve(link(staging)).catch(() => {});
  for (const mesh of meshes) mesh.count = 0;
  scene.add(track, ...meshes);
  terrainLayer.add(mouths.group);
  const ride = metroRide();
  // The stations in the open, which nobody sees from Hakaniemi.
  let platforms;
  const bringPlatforms = () => import("./surface-platforms.js").then((m) => m.surfacePlatforms({ scene, link })).then((see) => { platforms = see; }, console.warn);
  // The hall of a station comes for whoever rides towards it, half a minute ahead, and
  // goes once it is out of sight behind him. On foot the way down brings that of
  // Rautatientori.
  const underground = [central, ...Object.keys(stationHalls)], asked = new Set();
  function askHall(name) {
    if (asked.has(name)) return;
    asked.add(name);
    import("./metro-hall.js").then(({ platformHall }) => platformHall((parts) => {
      const staging = new T.Group();
      staging.add(...parts);
      return link(staging);
    }, name, riders)).then(() => asked.delete(name), (error) => { console.warn("Platform hall unavailable", error); setTimeout(() => asked.delete(name), 20000); });
  }
  function tendHalls(own, eye) {
    const wanted = !own ? [] : underground.filter((key) => {
      const { name = key, lane } = stationHalls[key] ?? {};
      if (lane !== undefined && lane !== +(own.track.name === "west")) return false;
      const ahead = (own.track.stations.find((stop) => stop.name === name)?.s ?? Infinity) - own.s;
      return ahead > -90 && ahead < 600;
    });
    for (const name of wanted) if (!halls.some((hall) => hall.name === name)) askHall(name);
    // A hall goes when he is far off, a few seconds after he went up to the street, and
    // the one across the corridor when he has left that.
    const now = performance.now(), used = (hall) => {
      const { name } = hall, { lane } = stationHalls[name] ?? {};
      const up = Object.values(waysUp).find((way) => hallsOf(way).includes(name));
      if (wanted.includes(name) || up?.state.wanted || up?.halls && up.state.way?.inside) return true;
      if (!own && !below.afoot || hall.away(eye) > 480) return false;
      const crossing = lane === undefined ? undefined : [...crossings.values()].find(({ keys }) => keys.includes(name));
      return own || !crossing || crossing.wanted || hall.holds(eye);
    };
    for (const hall of [...halls]) {
      if (used(hall)) hall.used = now;
      else if (hall.idle() && now - (hall.used ??= now) > 5000) hall.release();
    }
  }
  // The way up at a station, for whoever walks up to its door in the street or comes by train.
  const digging = new Set(), hallsOf = ({ name, halls: both = [name] }) => both;
  function tendWay(station, upward, eye) {
    // A way that ends between two halls stands open once the corridor there is built.
    const { state } = upward, keys = hallsOf(upward), own = halls.some(({ name }) => keys.includes(name)), hall = upward.halls ? crossings.has(station) : own, near = own || keys.some((key) => asked.has(key)) || state.wanted;
    if (near && !state.way && !digging.has(station)) {
      digging.add(station);
      import("./station-way.js").then(({ stationWay }) => stationWay({ link, station })).then(() => digging.delete(station), (error) => { console.warn("Way up unavailable", error); setTimeout(() => digging.delete(station), 20000); });
    }
    const { way } = state;
    if (!way) return;
    way.update(eye, hall);
    if (way.inside && !own) askHall(keys[0]);
    if (!near && !way.inside) way.release();
  }
  // Who stands in the visitor's own train. They are no part of any hall.
  const riders = createRiders(touchScreen ? 3 : 5);
  addRoom({ box: [0, -1, 0, -1], people: (eye, time, level) => riders.people(eye, time, level) });
  let showing = false;
  const down = [];
  // Where each train was a moment ago.
  const last = new WeakMap();
  function find(v) {
    const old = last.get(v), spot = locate(v, old?.track, old?.s);
    if (!spot) return void last.delete(v);
    const kept = Object.assign(old ?? { v, doors: {} }, spot);
    kept.at = kept.s + (kept.shift ?? 0);
    if (!old) last.set(v, kept);
    return kept;
  }
  // Where the train of this report is, see metro-pairs.js.
  const middle = { track: null, s: 0 };
  function trainAt(v) {
    const spot = find(v);
    if (!spot) return;
    middle.track = spot.track;
    middle.s = spot.at;
    return middle;
  }
  const obj = new T.Object3D();
  const pose = { x: 0, y: 0, z: 0, yaw: 0, offsets: [0, 0, 0, 0], grades: [0, 0, 0, 0] };
  const held = ({ track: line, s }) => bodyPose(line, Math.min(line.length - 40, Math.max(40, s)), pose);
  // A seat hangs on the same pose as the body, bend and gradient included.
  lateMounts.metro = (v, surface, portrait, view) => {
    const spot = trainAt(v);
    if (!spot) return null;
    held(spot);
    const s = Math.sin(pose.yaw), c = Math.cos(pose.yaw);
    return mountedOrbit(layout, view, portrait, ({ x: side, y, z }) => {
      const x = side + railShift(layout.rail, pose.offsets, z);
      return {
        x: pose.x - v.x + x * c + z * s,
        y: y + pose.y + bodyLift + railShift(layout.rail, pose.grades, z) - surface,
        z: pose.z - v.z + z * c - x * s,
      };
    });
  };
  // Mark the services that have a body, so the map can drop their dots.
  // `seat` is the train the camera sits in. `cabin` is the open body for it, or for the
  // train beside whoever stands at a platform, who looks in through its doors. Returns
  // whether a train is so near that somebody may get in.
  function draw(vehicles, eye, range, cast, seat, cabin) {
    const spots = [];
    for (const v of vehicles) {
      if (v.mode !== "metro") continue;
      const spot = find(v);
      v.surfaced = !!spot;
      v.trails = false;
      if (spot) spots.push(spot);
    }
    coupleMetros(spots, seat);
    const corner = nearCorner(eye), own = seat && trainAt(seat), deep = ride.update(own, seat, eye, held);
    tendHalls(own, eye);
    for (const [station, way] of Object.entries(waysUp)) tendWay(station, way, eye);
    riders.follow(seat?.mode === "metro" ? seat : undefined, trainAt, own && own.track.stations.find((stop) => Math.abs(stop.s - own.s) < 45)?.name);
    let hall;
    // Two stations may lie so close that both are near.
    for (const one of halls) if (deep ? one.near(eye) && !(hall?.away(eye) < one.away(eye)) : one.sees(eye)) hall = one;
    down.length = 0;
    for (const { uniforms } of mouths.stubs) ride.dimmed(uniforms);
    look(eye);
    if (!platforms && nearRails(eye.x, eye.z)) { platforms = () => {}; bringPlatforms(); }
    platforms?.(eye);
    for (const mesh of meshes) {
      mesh.count = 0;
      mesh.position.copy(corner);
    }
    let close = false, open = seat, least = 60;
    for (const { v, track, at, drawn, doors } of spots) if (drawn) {
      moveDoors(v, doors, track, at, halls);
      if (seat || !cabin || range > 60 || !platformSide(track, at, halls)) continue;
      held({ track, s: at });
      const along = Math.max(-36, Math.min(36, (eye.x - pose.x) * Math.sin(pose.yaw) + (eye.z - pose.z) * Math.cos(pose.yaw)));
      const away = Math.hypot(pose.x + along * Math.sin(pose.yaw) - eye.x, pose.y + 1 - eye.y, pose.z + along * Math.cos(pose.yaw) - eye.z);
      if (away < least) { least = away; open = v; }
    }
    for (const { v, track, at, drawn } of spots) {
      v.trails = !drawn;
      v.below = [-33, 33].every((d) => wayAt(track, at + d) === way.tunnel);
      // The hill hides who is all inside, but not from somebody down there.
      if (!drawn || range >= 4000 || v.below && v !== seat && !deep && !hall) continue;
      if (hall && v.below) down.push({ v, track, s: at });
      held({ track, s: at });
      const far = Math.hypot(pose.x - eye.x, pose.z - eye.z, eye.y - pose.y);
      if (v !== seat && far > (deep || hall ? 420 : see)) continue;
      const mesh = v === open ? cabin : meshes[+(far < 330)];
      // What lights the inside is the same for all, so it follows this one.
      if (v === open && v !== seat && v.below) lightCabin(0, at, 0);
      close ||= far < 145;
      if (mesh.count >= capacity) continue;
      obj.position.set(pose.x, pose.y + bodyLift, pose.z).sub(corner);
      obj.rotation.y = pose.yaw;
      obj.updateMatrix();
      const { offsets, grades, lineCode } = mesh.geometry.attributes;
      offsets.setXYZW(mesh.count, ...pose.offsets);
      grades.setXYZW(mesh.count, ...pose.grades);
      routeCode(lineCode, mesh.count, v.line, false, v === seat);
      lineCode.setW(mesh.count, doorByte(v.doorsOpen, v.doorsSide));
      mesh.setMatrixAt(mesh.count++, obj.matrix);
      // On a bridge a ground shadow would hang in the air beside it.
      if (wayAt(track, at) === way.ground) cast(pose);
    }
    for (const mesh of meshes) {
      mesh.visible = mesh.count > 0;
      if (mesh.count) uploadVehicle(mesh);
    }
    hall?.update(eye, down, deep ? ride.place : undefined);
    // The corridor to the other platform, and what one sees of that.
    const others = [];
    for (const crossing of crossings.values()) {
      const far = crossing.update(eye, halls, hall);
      if (far) { far.update(eye, down, undefined, true); others.push(...far.parts); }
      if (crossing.wanted) for (const key of crossing.keys) if (!halls.some(({ name }) => name === key)) askHall(key);
      if (!crossing.keys.some((key) => asked.has(key) || halls.some(({ name }) => name === key))) crossing.release();
    }
    below.company = !!(deep && (hall || riders.list.length));
    if (!hall && below.place?.other) below.place.other = undefined;
    if (deep || hall) below.show([...(deep ? ride.parts : []), ...(hall?.parts ?? []), ...others, ...meshes, ...(open ? [cabin, cabin.glazing] : [])]);
    else if (showing) below.show([]);
    showing = !!(deep || hall);
    return close;
  }
  return { draw, track };
}
