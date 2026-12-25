import * as T from "three";
import { metro as layout } from "./domain/metro.js";
import { coupleMetros } from "./domain/metro-pairs.js";
import { bodyPose, loadTracks, locate, way, wayAt } from "./domain/metro-line.js";
import { assetFetch } from "./asset-url.js";
import { underSea } from "./metro-cabin.js";
import { metroRide } from "./metro-ride.js";
import { metroTracks } from "./metro-tracks.js";
import { terrainLayer } from "./aerial-cache.js";
import { below } from "./presentation/underground.js";
import { uploadSlot } from "./uploads.js";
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
  const { group: track, mouths, look, see } = metroTracks();
  const body = new T.ShaderMaterial({ vertexShader: paint.vertexShader, fragmentShader: underSea(paint.fragmentShader), defines: paint.defines });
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
  let platforms;
  import("./surface-platforms.js").then((m) => m.surfacePlatforms({ scene, link })).then((see) => { platforms = see; }, console.warn);
  // Where each train was a moment ago.
  const last = new WeakMap();
  function find(v) {
    const old = last.get(v), spot = locate(v, old?.track, old?.s);
    if (!spot) return void last.delete(v);
    const kept = Object.assign(old ?? { v }, spot);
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
  // `seat` is the train the camera sits in, `cabin` the open body for it.
  function draw(vehicles, eye, range, cast, seat, cabin) {
    const spots = [];
    for (const v of vehicles) {
      if (v.mode !== "metro") continue;
      const spot = find(v);
      v.surfaced = !!spot;
      if (spot) spots.push(spot);
    }
    coupleMetros(spots, seat);
    const corner = nearCorner(eye), deep = ride.update(seat && trainAt(seat), seat, eye, held);
    for (const { uniforms } of mouths.stubs) ride.dimmed(uniforms);
    look(eye);
    platforms?.(eye);
    for (const mesh of meshes) {
      mesh.count = 0;
      mesh.position.copy(corner);
    }
    for (const { v, track, at, drawn } of spots) {
      v.below = [-33, 33].every((d) => wayAt(track, at + d) === way.tunnel);
      // The hill hides who is all inside, but not from somebody down there.
      if (!drawn || range >= 4000 || v.below && v !== seat && !deep) continue;
      held({ track, s: at });
      const away = Math.hypot(pose.x - eye.x, pose.z - eye.z, eye.y - pose.y);
      if (v !== seat && away > (deep ? 420 : see)) continue;
      const mesh = v === seat ? cabin : meshes[+(away < 330)];
      if (mesh.count >= capacity) continue;
      obj.position.set(pose.x, pose.y + bodyLift, pose.z).sub(corner);
      obj.rotation.y = pose.yaw;
      obj.updateMatrix();
      const { offsets, grades, lineCode } = mesh.geometry.attributes;
      offsets.setXYZW(mesh.count, ...pose.offsets);
      grades.setXYZW(mesh.count, ...pose.grades);
      routeCode(lineCode, mesh.count, v.line, false, v === seat);
      mesh.setMatrixAt(mesh.count++, obj.matrix);
      // On a bridge a ground shadow would hang in the air beside it.
      if (wayAt(track, at) === way.ground) cast(pose);
    }
    for (const mesh of meshes) {
      mesh.visible = mesh.count > 0;
      if (mesh.count) uploadVehicle(mesh);
    }
    if (deep) below.show([...ride.parts, ...meshes, ...(cabin ? [cabin, cabin.glazing] : [])]);
  }
  return { draw, track };
}
