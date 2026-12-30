import * as T from "three";
import { prefixStream } from "./gpu/stream-prefix.js";
import { drawOrder } from "./domain/draw-order.js";
import { carDesigns, carKind, isTaxi, roadCar } from "./domain/road-car.js";
import { acrossRoad, tilts } from "./domain/road-tilt.js";
import { lampsLit } from "./lighting.js";
import { carMatrix } from "./car-matrix.js";
import { ground, paint, registrationSheet } from "./car-paint.js";
import { uploadInstances } from "./fleet-buffers.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { trafficOpacity, trafficRadius } from "./application/street-traffic.js";
import { trafficRange } from "./application/street-frame.js";
import { outsideView } from "./visibility.js";
import { groundVersion, roadAlong } from "./terrain.js";
import { laneHeights } from "./lane-heights.js";

// New registrations in Finland are mostly grey, black and white, followed by
// blue and red. Display-referred colour, metallic flake, share of the fleet.
const colours = [
  [[0.27, 0.285, 0.305], 1, 17], // graphite
  [[0.53, 0.55, 0.57], 1, 15], // silver
  [[0.045, 0.048, 0.054], 0, 11], // black
  [[0.07, 0.078, 0.092], 1, 9], // black pearl
  [[0.8, 0.805, 0.8], 0, 17], // white
  [[0.075, 0.135, 0.25], 1, 9], // deep blue
  [[0.17, 0.27, 0.39], 1, 5], // steel blue
  [[0.5, 0.055, 0.05], 0, 6], // red
  [[0.3, 0.05, 0.06], 1, 3], // wine
  [[0.32, 0.29, 0.25], 1, 4], // brown
  [[0.14, 0.2, 0.17], 1, 3], // green
  [[0.6, 0.56, 0.47], 1, 1], // sand
];
const total = colours.reduce((sum, [, , share]) => sum + share, 0);
function colourOf(paint, white) {
  if (white && paint < 0.62) return colours[4];
  let left = (white ? (paint - 0.62) / 0.38 : paint) * total;
  return colours.find(([, , share]) => (left -= share) < 0) ?? colours[0];
}
const taxiColours = [colours[3], colours[1], colours[4], colours[0]];
// Everything about a car's looks follows from the two numbers of its lane.
export function carLook({ shape, paint: tone }, parked = false) {
  const kind = carKind(shape), taxi = !parked && isTaxi(shape);
  const [rgb, flake] = taxi ? taxiColours[Math.floor(tone * 4)] : colourOf(tone, carDesigns[kind].cargo);
  const plate = Math.floor((tone * 7919) % 16), digits = Math.floor((tone * 104729) % 16);
  return { kind, rgb, code: kind + 8 * taxi + 16 * plate + 256 * flake + 512 * parked + 1024 * digits };
}

// Metres from the eye at which each mesh takes over, and instances it holds.
// The fifth, for phones, is for cars of less than twelve pixels.
const levels = (compact, specks) => specks
  ? [[15, 24], [44, 90], [120, 260], [290, 700], [Infinity, 700]]
  : compact
  ? [[15, 24], [44, 90], [120, 260], [Infinity, 700]]
  : [[24, 48], [72, 180], [190, 420], [Infinity, 1800]];
const turn = Math.PI * 2, cardReach = 620, lampReach = 1150;
export const parkingHorizon = 1600;
const hazard = 6; // both indicators

export function carFleet(group, models, compact) {
  const map = registrationSheet();
  const tiers = levels(compact, models.length > 4).map(([range, capacity], level) => {
    const mesh = new T.InstancedMesh(models[level], paint, capacity);
    mesh.name = "Cars " + level;
    // Three sorts even uncullable instances by sphere centre. Each car
    // already has a distance from the eye. Use it to bound the opaque
    // bodies without scanning their matrices on the first crowded frame.
    mesh.boundingSphere = new T.Sphere();
    mesh.setColorAt(0, new T.Color());
    return { mesh, range, capacity };
  });
  const cards = tiers.reduce((sum, { capacity }) => sum + capacity, 0) + 120;
  // A unit quad per layer: the road card, then two front and two rear halos.
  const card = new T.BufferGeometry();
  const corners = [], parts = [], index = [];
  for (let part = 0; part < 5; part++) {
    index.push(...[0, 2, 1, 1, 2, 3].map((i) => part * 4 + i));
    for (const [x, z] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      corners.push(x, 0, z);
      parts.push(part);
    }
  }
  card.setAttribute("position", new T.Float32BufferAttribute(corners, 3));
  card.setAttribute("part", new T.Float32BufferAttribute(parts, 1));
  card.setIndex(index);
  const base = new T.InstancedMesh(card, ground, cards);
  base.name = "Car shadows and lamps";
  base.renderOrder = drawOrder.carShade;
  for (const mesh of [...tiers.map(({ mesh }) => mesh), base]) {
    mesh.count = 0;
    mesh.visible = mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    prefixStream(mesh.instanceMatrix);
    for (const name of ["style", "motion"]) {
      const data = new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count * 4), 4);
      mesh.geometry.setAttribute(name, data.setUsage(T.DynamicDrawUsage));
      prefixStream(data);
    }
    group.add(mesh);
  }
  const position = new T.Vector3(), bounds = new T.Sphere(position, 6);
  const longitudinal = roadCar.supportLength / 2, lateral = roadCar.supportWidth / 2;
  const matrix = new Float32Array(16), style = new Float32Array(4), motion = new Float32Array(4);
  let planes, frustum, mirror, eye;

  const hidden = (x, z, extent = 0) => {
    if (planes && outsideView(planes, x, z, 0, 6 + extent) &&
      (!mirror || (mirror.planes && outsideView(mirror.planes, x, z, 0, 6 + extent)))) return true;
  };
  const unseen = () => frustum && !frustum.intersectsSphere(bounds) && !mirror?.intersectsSphere(bounds);
  function settle(car, x, z) {
    const level = roadAlong(car.dx, car.dz);
    const front = level(x + longitudinal * car.dx, z + longitudinal * car.dz),
      rear = level(x - longitudinal * car.dx, z - longitudinal * car.dz);
    position.set(x, (front + rear) / 2 + 0.018, z);
    return rear - front;
  }
  // The same along its lane, from heights that are known already.
  function follow(car, lane) {
    const front = lane.front(car.t), rear = lane.rear(car.t);
    position.set(car.x, (front + rear) / 2 + 0.018, car.z);
    return rear - front;
  }
  const lean = (rise) => 2 * lateral * Math.tan(acrossRoad(Math.atan2(rise, 2 * lateral), tilts.car.across));
  const bank = (car, x, z) => {
    const level = roadAlong(car.dx, car.dz);
    return lean(level(x + lateral * car.dz, z - lateral * car.dx) - level(x - lateral * car.dz, z + lateral * car.dx));
  };
  function write(mesh, n, transform, rgb) {
    const { style: s, motion: m } = mesh.geometry.attributes, at = n * 16, k = n * 4;
    mesh.instanceMatrix.array.set(transform, at);
    for (let i = 0; i < 4; i++) {
      s.array[k + i] = style[i];
      m.array[k + i] = motion[i];
    }
    if (rgb) for (let i = 0; i < 3; i++) mesh.instanceColor.array[n * 3 + i] = rgb[i];
  }
  // Beyond the last transition even a car keeping its finer mesh has switched.
  const margin = 0.15, lastTier = tiers.length - 1, edge = tiers[lastTier - 1].range, distant = edge + edge * margin;
  // Returns the level drawn, so a car keeps its mesh across the threshold.
  function submit(distance, previous, rgb, transform) {
    let level = distance >= distant ? lastTier : 0;
    while (level < lastTier && !withinDetail(distance, tiers[level].range, previous <= level, tiers[level].range * margin)) level++;
    while (level < lastTier && tiers[level].mesh.count >= tiers[level].capacity) level++;
    const { mesh, capacity } = tiers[level];
    if (mesh.count >= capacity) return level;
    const sphere = mesh.boundingSphere;
    sphere.radius = Math.max(sphere.radius, distance + bounds.radius);
    write(mesh, mesh.count++, transform, rgb);
    // Beyond a few blocks a contact shadow is smaller than a pixel. Lamps in
    // the dark carry further and draw the streets from the air.
    if (distance < cardReach || (distance < lampReach && style[3] > 0 && lampsLit())) write(base, base.count++, transform);
    return level;
  }

  // Springs and brake lamps have a short memory. Everything else follows
  // from the lane and the solver, so a replayed street looks the same.
  let last = 0;
  function moving() {
    const pose = {};
    let cursor = 0, version, started = false;
    // Keep the spring and lamp state in doubles from the first draw.
    const appearance = (car) => car.drawn ??= { look: carLook(car), level: 0, pace: -0, dive: -0, glow: -0, seen: -0 };
    // On the first approach the cars have not yet moved. Warm the samples
    // around their starting points without advancing the simulation.
    function prepare(cars, street, hour) {
      const radius = trafficRadius(street.range);
      if (started || street.range > trafficRange + radius) return;
      // Terrain and bridge arrivals invalidate the heights already sampled.
      const current = groundVersion();
      if (current !== version) { cursor = 0; version = current; }
      // Share a two millisecond slice with kerbside preparation.
      const until = performance.now() + 2, reach = radius + 4;
      while (cursor < cars.length && performance.now() < until) {
        const car = cars[cursor++], { samples, t } = car;
        if (car.rank >= (car.taxi ? hour.taxis : hour.level)) continue;
        const i = Math.floor(t / spacing) * stride;
        if ((samples[i] - street.x) ** 2 + (samples[i + 1] - street.z) ** 2 > reach ** 2) continue;
        appearance(car);
        const lane = laneHeights(samples, longitudinal, lateral);
        lane.front(t);
        lane.rear(t);
        lane.bank(t);
        // The first worker step may cross a two-metre sample boundary.
        const ahead = t + car.speed * 0.05;
        lane.front(ahead);
        lane.rear(ahead);
        lane.bank(ahead);
      }
      return until;
    }
    function drive(actors, street) {
      started = true;
      const now = performance.now() / 1000, dt = Math.min(0.1, Math.max(0.001, now - last));
      last = now;
      const radius = trafficRadius(street.range);
      for (const car of actors) {
        const { x, z } = car;
        if (hidden(x, z)) continue;
        const opacity = trafficOpacity(car, street, radius);
        if (opacity <= 0.01) continue;
        const was = appearance(car), look = was.look;
        const design = carDesigns[look.kind];
        const dx = x - eye.x, dz = z - eye.z;
        const away = Math.abs(dx) < 140 && Math.abs(dz) < 140 ? Math.hypot(dx, dz) : Infinity;
        const near = car.samples && away < 140;
        const body = near ? rolling(car, design.rear, Math.min(1, (140 - away) / 30), pose) : car;
        // Near the eye a car leaves the middle of its lane in a bend.
        const lane = !near && car.samples && laneHeights(car.samples, longitudinal, lateral);
        const rise = lane ? follow(car, lane) : settle(body, body.x, body.z);
        if (unseen()) continue;
        carMatrix(matrix, 0, position, body, rise, lane ? lean(lane.bank(car.t)) : bank(body, body.x, body.z));
        const distance = position.distanceTo(eye);
        const fresh = now - was.seen > 0.5;
        was.seen = now;
        const settleRate = fresh ? 1 : 1 - Math.exp(-dt * 5);
        const force = fresh ? 0 : Math.max(-5, Math.min(3, (car.speed - was.pace) / dt));
        was.pace = car.speed;
        was.dive += (force - was.dive) * settleRate;
        // Bulbs take a moment. A lamp that lags would still burn as the car pulls away.
        was.glow += (+car.braking - was.glow) * (fresh ? 1 : 1 - Math.exp(-dt * (car.braking ? 18 : 9)));
        // Lane curvature in 1/m sets the steering, the lean and, further
        // ahead, the indicator.
        let bend = 0, signal = 0;
        if (near) {
          bend = curve(car, design.rear - 1.5, design.rear + 1.5) / 3;
          signal = indicator(car);
        }
        style[0] = look.code;
        style[1] = opacity;
        style[2] = Math.min(0.99, was.glow) + signal;
        style[3] = 1 + Math.min(0.99, car.speed / 26);
        motion[0] = (car.t / design.radius) % turn;
        motion[1] = Math.max(-0.55, Math.min(0.55, Math.atan(bend * (design.front - design.rear))));
        motion[2] = Math.max(-0.028, Math.min(0.022, was.dive * 0.0062));
        motion[3] = Math.max(-0.045, Math.min(0.045, -bend * car.speed * car.speed * 0.014));
        was.level = submit(distance, was.level, look.rgb, matrix);
      }
    }
    return Object.assign(drive, { prepare });
  }
  function finish() {
    for (const { mesh } of tiers) publish(mesh);
    publish(base);
  }
  function publish(mesh) {
    const n = mesh.count;
    mesh.visible = n > 0;
    if (!n) return;
    const { style, motion } = mesh.geometry.attributes;
    uploadInstances(mesh.instanceMatrix, n);
    uploadInstances(style, n);
    uploadInstances(motion, n);
    if (mesh.instanceColor) uploadInstances(mesh.instanceColor, n);
  }
  function begin(from, view, reflected) {
    eye = from;
    frustum = view;
    planes = view?.planes;
    mirror = reflected;
    for (const { mesh } of tiers) {
      mesh.count = 0;
      mesh.visible = false;
      mesh.boundingSphere.set(eye, -1);
    }
    base.count = 0;
    base.visible = false;
  }
  // A parked car keeps its pose. Only its level and visibility change.
  function park(car, opacity) {
    // The exact centre is already known. Only moving cars need the
    // preliminary test that saves having to sample the road.
    position.set(car.x, car.matrix[13], car.z);
    if (unseen()) return;
    const distance = position.distanceTo(eye);
    // Under three pixels a standing car only costs time. Moving ones stay.
    opacity *= Math.min(1, (parkingHorizon - distance) / 300);
    if (opacity <= 0.01) return;
    style[0] = car.look.code;
    style[1] = opacity;
    style[2] = car.hazard ? hazard : 0;
    style[3] = 0;
    motion[0] = car.spin;
    motion[1] = car.steer;
    motion[2] = motion[3] = 0;
    car.level = submit(distance, car.level, car.look.rgb, car.matrix);
  }
  // A road card alone, for whatever else stands or rides on the street.
  function shade(from, kind, opacity, signals = 0, lamps = 0, scooter = 0) {
    if (base.count >= base.instanceMatrix.count) return;
    style[0] = kind;
    style[1] = opacity;
    style[2] = signals;
    style[3] = lamps;
    motion[0] = scooter;
    motion[1] = motion[2] = motion[3] = 0;
    write(base, base.count++, from);
  }
  function place(car) {
    const rise = settle(car, car.x, car.z);
    carMatrix((car.matrix ??= new Float32Array(16)), 0, position, car, rise, bank(car, car.x, car.z));
  }
  return { map, distant: tiers.at(-1).mesh, moving, begin, park, place, shade, hidden, finish, group };
}

const stride = 5, spacing = 2;
function onLane({ samples, t, length }, along, out) {
  const u = Math.max(0, Math.min(length, t + along)) / spacing;
  const i = Math.min(Math.floor(u), samples.length / stride - 2), f = u - i, a = i * stride, b = a + stride;
  const dx = samples[a + 3] + (samples[b + 3] - samples[a + 3]) * f, dz = samples[a + 4] + (samples[b + 4] - samples[a + 4]) * f;
  const n = 1 / Math.hypot(dx, dz);
  out.x = samples[a] + (samples[b] - samples[a]) * f;
  out.z = samples[a + 1] + (samples[b + 1] - samples[a + 1]) * f;
  out.dx = dx * n;
  out.dz = dz * n;
  return out;
}
const from = {}, to = {};
// Change of heading between two distances along the lane, positive when the
// road turns towards the driver's left.
export function curve(car, near, far) {
  const a = onLane(car, near, from), b = onLane(car, far, to);
  return a.dz * b.dx - a.dx * b.dz;
}
// Drivers signal from some 20 m before a corner until they are round it. A
// street that merely bends does not count. 2 is left and 4 is right.
export function indicator(car) {
  const ahead = curve(car, -1, 24);
  return ahead > 0.5 ? 2 : ahead < -0.5 ? 4 : 0;
}
// The solver moves the middle of a car along its lane. Its rear wheels have
// to roll without slipping, so the drawn car hangs on its rear axle and the
// nose swings out, by up to 40 cm on the corner of a side street.
export function rolling(car, rear, share, out) {
  onLane(car, rear, out);
  out.x += (car.x - out.x + out.dx * rear) * (1 - share) - out.dx * rear;
  out.z += (car.z - out.z + out.dz * rear) * (1 - share) - out.dz * rear;
  out.dx += (car.dx - out.dx) * (1 - share);
  out.dz += (car.dz - out.dz) * (1 - share);
  const n = 1 / Math.hypot(out.dx, out.dz);
  out.dx *= n;
  out.dz *= n;
  return out;
}
