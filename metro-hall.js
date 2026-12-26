import * as T from "three";
import { assetFetch } from "./asset-url.js";
import centralLight from "./metro-hall-light.json" with { type: "json" };
import lights from "./station-hall-lights.json" with { type: "json" };
import { finish } from "./metro-way-meshes.js";
import { crown, name as central, platformRoom, survey } from "./domain/metro-hall.js";
import { stationHalls, stationPlan } from "./domain/station-halls.js";
import { addRoom } from "./domain/indoors.js";
import { createTravellers } from "./simulation/metro-travellers.js";
import { loadTracks, railHeight, trackPoint, way, wayAt } from "./domain/metro-line.js";
import { metro as layout } from "./domain/metro.js";
import { doors, escalators, levels, rockBetween } from "./domain/metro-way.js";
import { waysUp } from "./domain/ways-up.js";
import { addPlatform } from "./domain/platforms.js";
import { halls } from "./metro-ride.js";
import { crossingOf, platformCrossing } from "./platform-crossing.js";
import { tube, tunnel } from "./metro-tunnel.js";
import { lightMap, metroMeshes, namePicture, partGeometry, signPicture, signPlates, slats, stationGroup, wayMaterial, wayUniforms } from "./metro-way.js";
import { below } from "./presentation/underground.js";
import { waveTime } from "./look.js";
import { uploadSlot } from "./uploads.js";
import { touchScreen } from "./device.js";

// The platform halls. One comes when somebody goes down there on foot or rides towards
// it, and goes again behind him: nothing of it is drawn, and nothing calculated, for
// anybody who is somewhere else.
// The steel, the ribs, the tiles and the sprayed vault, as photographs show them.
const paint = { [finish.beam]: [0.33, 0.315, 0.30], [finish.ribbed]: [0.135, 0.125, 0.12], [finish.brown]: [0.45, 0.30, 0.19], [finish.rock]: [0.66, 0.645, 0.61], [finish.stone]: [0.50, 0.49, 0.47] };
const reach = 90, half = layout.length / 2;
const coming = new Map();
export function platformHall(link, name = central, riders) {
  if (!coming.has(name)) coming.set(name, build(link, name, riders).catch((error) => { coming.delete(name); throw error; }));
  return coming.get(name);
}

async function build(link, name, riders) {
  // `name` is the key of the plan. A station with a hall for each way has two.
  const kit = stationHalls[name], wayUp = waysUp[name]?.state, light = kit ? lights[name] : centralLight;
  const [tracks, baked, { solid, signs, shutters }] = await Promise.all([loadTracks(assetFetch), lightMap(kit ? `/hall-${kit.file}-light.webp` : "/metro-hall-light.webp"), assetFetch("/metro.bin").then(async (response) => {
    if (!response.ok) throw Error("Metro line " + response.status);
    return metroMeshes(await response.arrayBuffer(), name);
  })]);
  await uploadSlot();
  const plan = kit ? stationPlan(name, tracks) : survey(tracks), { ends, level, house, toLocal, toWorld } = plan;
  // All shapes are laid with the platform at the height of Rautatientori's.
  const group = stationGroup(plan.site, level - levels.platform), eyeAt = new T.Vector3();
  const none = [new T.Vector4(0, 1, 1, 0), new T.Vector4(0, 1, 1, 0)];
  const picture = kit ? namePicture(plan.name, kit.swedish) : signPicture();
  group.add(new T.Mesh(partGeometry(solid), wayMaterial(wayUniforms(baked, light, eyeAt, none, none, { ...paint, ...Object.fromEntries(Object.entries(kit?.paint ?? {}).map(([part, colour]) => [finish[part], colour])) }))), signPlates(signs, picture, kit ? 1 : 3));
  group.name = "Platform hall of " + name;
  // The rock behind the four openings. A ride brings its own up to there.
  const stubs = [];
  for (const { track, lane, from, to } of plan.spans.slice(0, kit?.lane === undefined ? 2 : 1)) for (const [s, out] of [[from, -1], [to, 1]]) {
    await uploadSlot();
    // A phone gets a ring of rock every three metres instead of every metre and a half.
    const rings = Math.ceil(reach / 1.5) + 2, stub = tunnel(rings, tube(rings, touchScreen ? 2 : 1));
    // Not beyond the mouth, where a station lies close to it.
    let long = 2;
    while (long < reach && wayAt(track, s + out * (long + 2)) === way.tunnel) long += 2;
    const end = s + out * long;
    stub.place(track, Math.max(s, end), reach, Math.min(s, end), Math.max(s, end));
    // It stays there, so it need not be drawn behind one's back.
    const { mesh } = stub, middle = s + out * long / 2, [x, z] = trackPoint(track, middle, [0, 0]);
    mesh.geometry.boundingSphere = new T.Sphere(new T.Vector3(x - mesh.position.x, railHeight(track, middle) + 2, z - mesh.position.z), reach / 2 + 6);
    mesh.frustumCulled = true;
    stubs.push({ ...stub, track, lane, out });
  }
  // Slats in the doors that lead on, at Rautatientori until the escalators are here.
  const shutter = slats(kit && shutters.filter(({ way }) => !kit.wayUp || !way)), gate = kit?.wayUp && slats(shutters.filter(({ way }) => way));
  group.add(shutter);
  if (gate) group.add(gate);
  const middle = toWorld((ends.west + ends.east) / 2, kit ? 0 : (house.north + house.south) / 2);
  const parts = [group, ...stubs.map(({ mesh }) => mesh)];
  await uploadSlot();
  await link(parts);
  // Its inner door opens into the corridor to the other platform.
  await Promise.resolve(platformCrossing(link, name)).catch((error) => console.warn("Crossing unavailable", error));
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  const room = platformRoom(plan), other = {};
  // Who gets on and off. They go on as long as somebody is down here, also on the
  // compass level, or they would vanish behind the back of whoever goes up.
  const travellers = createTravellers(plan, plan.folk[touchScreen ? 0 : 1], riders), nobody = [];
  let trains = nobody, height = Infinity, told = -Infinity, passing = false;
  function people(eye, time, level) {
    if (!(below.afoot || below.company) || height > level + (kit?.wayUp ? 7 : 22.5) || performance.now() - told > 2000) return nobody;
    // Somebody in a train may arrive before the way up is there. Its doors are shut then.
    const way = kit ? undefined : doors.way, list = travellers(time, level, trains, !way && below.company);
    if (kit) { if (below.afoot || passing) return list; }
    else if (below.afoot) return list.filter((p) => !rockBetween(height, p.y));
    // Out in the tunnel only those in the same train can be seen.
    if (!passing) return list.filter((p) => p.doing === "aboard" && p.train.own);
    return [...list, ...(way?.people(time, level) ?? nobody)].filter((p) => !rockBetween(height, p.y));
  }
  const leave = [addRoom({ ...room, people }), addPlatform({ name: plan.name, deep: true, floor: (x, z) => room.floor(x, z, level + 1.68) })];
  // The shutter at the foot of the escalators goes, and people come down.
  if (!kit) doors.open = true;
  let heard;
  // What the platform sounds like until the way up is here, which says so itself.
  const own = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.35, escalators: kit ? [] : escalators };
  const standsOn = (eye) => room.floor(eye.x, eye.z, eye.y) > -Infinity;

  // The train whose sound fills the hall: the one that stands or comes, else the last
  // that left. `list` holds { v, track, s } of all trains down here.
  function listen(list, eye) {
    let best, least = Infinity;
    for (const { v, track, s } of list) {
      const span = plan.spans.find((one) => one.track === track);
      if (!span) continue;
      const along = placeOf(span, eye) - s, cost = along > -half ? Math.abs(along) : 150 - along;
      if (cost < least) { least = cost; best = { v, along }; }
    }
    if (!best || least > 700) return heard = undefined;
    const { v, along } = best, now = performance.now() / 1000, speed = Math.max(0, v.pace ?? v.speed ?? 0);
    if (heard?.id !== v.id) heard = { id: v.id, time: now, speed, effort: 0 };
    else if (now > heard.time) {
      const time = now - heard.time;
      heard.effort += ((speed - heard.speed) / time - heard.effort) * -Math.expm1(-time / 0.35);
      heard.time = now; heard.speed = speed;
    }
    return Object.assign(other, { id: v.id, along, speed, effort: heard.effort, doors: +!!v.doorsReleased, closing: !!v.doorsClosing });
  }
  // Where on a track somebody in the hall is. The one to the west runs against u.
  function placeOf({ track, from, to }, eye) {
    const [u] = toLocal(eye.x, eye.z), t = (u - ends.west) / (ends.east - ends.west);
    return track.name === "west" ? to - (to - from) * t : from + (to - from) * t;
  }

  const hall = {
    name, spans: plan.spans, parts,
    near: (eye) => Math.hypot(eye.x - middle[0], eye.z - middle[1]) < 480,
    // On the platform, or before it at the foot of the escalators, trains show. The
    // way up is not there yet for somebody who has just got off.
    sees(eye) {
      height = eye.y; told = performance.now(); trains = nobody;
      const on = standsOn(eye);
      if (below.place === own ? !on : on && !below.place) {
        below.place = on ? own : undefined;
        below.sheltered = on;
        below.walk(on);
      }
      const crossing = kit?.lane === undefined ? undefined : crossingOf(name);
      if (crossing) {
        const seen = on || crossing.atFoot(eye, name);
        // Nobody walks about in the other hall, unless one can look into it.
        if (!seen) told = -Infinity;
        return seen;
      }
      return on || !kit && below.afoot && eye.y < crown + 4 && toLocal(eye.x, eye.z)[0] < house.foot + 14 || !!gate && below.afoot && !!wayUp.way?.atFoot(eye);
    },
    // `ride` is the place of the train that the visitor sits in, which brings the rock
    // on its own side of the hall.
    // `far` is the hall at the other end of a corridor, which is seen but not heard.
    update(eye, down, ride, far) {
      trains = down;
      if (far) { height = eye.y; told = performance.now(); }
      if (ride) {
        height = eye.y; told = performance.now();
        const at = plan.spans.find((one) => one.track === ride.track);
        passing = !!at && ride.at > at.from - 70 && ride.at < at.to + 70;
        for (const one of down) one.own = one.track === ride.track && Math.abs(one.s - ride.at) < half + 1;
        if (!kit) doors.way?.update(eye, waveTime.value);
      }
      eyeAt.copy(eye).applyMatrix4(back);
      const span = ride && plan.spans.find((one) => one.track === ride.track);
      const same = span?.lane, side = !span ? 0 : ride.at < span.from ? -1 : ride.at > span.to ? 1 : 0;
      stubs.forEach(({ mesh, uniforms, track, lane, out }) => {
        mesh.visible = !(span && side === out && same === lane);
        // The headlamps of whoever comes shine on the rock ahead of it.
        const near = nearest(trains, lane, eye);
        if (near) uniforms.train.value.set(near.s + shift(near.track, track), half, 1, 1);
        else uniforms.train.value.set(-1e5, half, 0, 0);
      });
      if (below.place && !far) below.place.other = below.afoot ? listen(trains, eye) : undefined;
      if (gate) gate.visible = !wayUp.way;
      shutter.visible = !!kit || (ride ? !doors.way : !below.place || below.place === own);
    },
    holds: standsOn,
    away: (eye) => Math.hypot(eye.x - middle[0], eye.z - middle[1]),
    // Whether nobody needs it: the way down to Rautatientori keeps its hall.
    idle: () => kit || !doors.way,
    release() {
      halls.splice(halls.indexOf(hall), 1);
      coming.delete(name);
      for (const undo of leave) undo();
      if (below.place === own) { below.place = undefined; below.sheltered = false; below.walk(false); }
      if (!kit) doors.open = false;
      for (const stub of stubs) stub.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
      baked.dispose(); picture.dispose();
    },
  };
  halls.push(hall);
  return hall;
  function nearest(trains, lane, eye) {
    let best, least = 420;
    for (const one of trains) {
      const span = plan.spans.find((span) => span.track === one.track);
      if (span?.lane !== lane) continue;
      const d = Math.abs(placeOf(span, eye) - one.s);
      if (d < least) { least = d; best = one; }
    }
    return best;
  }
  // The two branches count their metres from different ends of the line.
  function shift(from, to) {
    if (from === to) return 0;
    const a = plan.spans.find((one) => one.track === from), b = plan.spans.find((one) => one.track === to);
    return b.from - a.from;
  }
}
