import { clamp, compose, lensFor, mix, travel } from "./film-path.js";
import { freedom, sight, thicket } from "./film-clearance.js";

// Places that are worth a shot at any hour, with a camera move that starts and
// ends on a composition. Positions are [x, metres above the ground, z]. `on`
// puts a point of the subject on a part of the picture, -1 to 1 from the left
// and from the bottom. `best` weighs the light: s.high is how high the sun
// stands from 0 to 1, s.back whether it stands behind the subject.
const move = (name, place, seconds, from, to, more) => ({ name, place, seconds, from, to, ...more });
export const sets = [
  move("senate", "Senaatintori", 15,
    { eye: [708, 1.3, 536], aim: [731, 26, 437], on: [0.3, 0.1], fov: 44 },
    { eye: [700, 40, 588], aim: [731, 34, 437], on: [0.3, 0.12], fov: 38 }, { height: "rise", lens: "normal", weight: 1.5 }),
  move("market", "Kauppatori", 14,
    { eye: [975, 9, 1012], aim: [731, 46, 437], on: [0.36, 0.2], fov: 17 },
    { eye: [893, 10, 1006], aim: [731, 46, 437], on: [-0.3, 0.2], fov: 17 }, { height: "low", lens: "long", weight: 1.4 }),
  move("harbour", "Eteläsatama", 13,
    { eye: [960, 2, 985], aim: [775, 12, 690], on: [0.05, -0.2], fov: 27 },
    { eye: [905, 3, 915], aim: [775, 12, 690], on: [0.05, -0.2], fov: 27 }, { height: "low", lens: "normal" }),
  move("station", "Rautatientori", 12,
    { eye: [101, 1.2, 455], aim: [168, 20, 361], on: [0.1, 0.15], fov: 46 },
    { eye: [116, 1.3, 451], aim: [168, 20, 361], on: [0.1, 0.15], fov: 46 }, { height: "low", lens: "wide" }),
  move("tracks", "Helsingin päärautatieasema", 14,
    { eye: [62, 22, -300], aim: [118, 14, 200], on: [0, 0.34], fov: 22 },
    { eye: [112, 26, -276], aim: [118, 14, 200], on: [0, 0.34], fov: 21 }, { height: "mid", lens: "normal", weight: 1.2 }),
  move("bay", "Töölönlahti", 13,
    { eye: [-168, 1.7, -470], aim: [-300, 14, -150], on: [0.32, 0.12], fov: 36 },
    { eye: [-224, 2.3, -414], aim: [-300, 14, -150], on: [0.32, 0.12], fov: 36 }, { height: "low", lens: "normal" }),
  move("wheel", "Katajanokka", 12,
    { eye: [975, 2.1, 950], aim: [1085, 22, 848], on: [0.2, 0.1], fov: 42 },
    { eye: [1006, 2.6, 926], aim: [1085, 22, 848], on: [0.2, 0.1], fov: 42 }, { height: "low", lens: "wide" }),
  move("cathedral", "Tuomiokirkko", 17,
    { eye: [566, 58, 290], aim: [731, 40, 437], on: [0.12, 0.12], fov: 34 },
    { eye: [800, 92, 212], aim: [731, 40, 437], on: [-0.18, 0.05], fov: 34 }, { height: "high", lens: "normal", orbit: true, weight: 1.4, best: (s) => (s.night ? 0.9 : s.high < 0.45 ? 1.6 : 0.9) }),
  move("uspenski", "Uspenskin katedraali", 14,
    { eye: [1046, 52, 590], aim: [1158, 36, 644], on: [-0.2, 0.1], fov: 36 },
    { eye: [1108, 78, 520], aim: [1158, 34, 644], on: [-0.25, 0.05], fov: 36 }, { height: "high", lens: "normal", orbit: true }),
  move("square", "Rautatientori", 14,
    { eye: [266, 25, 455], aim: [190, 20, 362], on: [0.2, 0.12], fov: 40 },
    { eye: [250, 24, 449], aim: [190, 18, 362], on: [0.28, 0.12], fov: 38 }, { height: "mid", lens: "normal", weight: 1.1, best: (s) => (s.night ? 1.7 : 1) }),
  move("spires", "Punavuori", 12,
    { eye: [648, 40, 925], aim: [395, 48, 1468], on: [0.36, 0.2], fov: 15 },
    { eye: [598, 42, 896], aim: [395, 48, 1468], on: [0.3, 0.2], fov: 15 }, { height: "mid", lens: "long", weight: 1.1 }),
  move("dome", "Kluuvi", 12,
    { eye: [196, 35, 284], aim: [731, 48, 437], on: [-0.32, 0.18], fov: 13 },
    { eye: [240, 36, 262], aim: [731, 48, 437], on: [0.3, 0.18], fov: 13 }, { height: "mid", lens: "long" }),
  move("bridge", "Kruunuvuorensilta", 13,
    { eye: [3060, 2.4, 330], aim: [3480, 70, 6], on: [0.3, 0.2], fov: 40 },
    { eye: [3105, 3.2, 270], aim: [3480, 70, 6], on: [0.3, 0.2], fov: 40 }, { height: "low", lens: "wide" }),
  move("fortress", "Suomenlinna", 15,
    { eye: [2905, 62, 3240], aim: [2640, 6, 2940], on: [0.12, 0], fov: 36 },
    { eye: [2990, 96, 3130], aim: [2640, 6, 2930], on: [0.12, 0.05], fov: 36 }, { height: "high", lens: "normal", orbit: true }),
  move("parliament", "Eduskuntatalo", 12,
    { eye: [-118, 17, 172], aim: [-317, 15, 209], on: [0.05, 0.1], fov: 28 },
    { eye: [-128, 21, 140], aim: [-317, 15, 209], on: [0.05, 0.1], fov: 27 }, { height: "mid", lens: "normal" }),
];

const at = (world, [x, h, z]) => ({ x, y: world.ground(x, z) + h, z });
const point = (a, b, k) => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), z: mix(a.z, b.z, k) });
// An orbit keeps its radius on the way from one end to the other.
function arc(a, b, c, k) {
  const r0 = Math.hypot(a.x - c.x, a.z - c.z), r1 = Math.hypot(b.x - c.x, b.z - c.z), y0 = Math.atan2(a.x - c.x, a.z - c.z);
  let turn = Math.atan2(b.x - c.x, b.z - c.z) - y0;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  const r = mix(r0, r1, k), y = y0 + turn * k;
  return { x: c.x + r * Math.sin(y), y: mix(a.y, b.y, k), z: c.z + r * Math.cos(y) };
}

export function stage(place) {
  const { from, to, seconds } = place, [x, , z] = from.eye;
  return {
    kind: place.kind ?? "place", name: place.name, x, z, height: place.height, lens: place.lens, pace: "slow", weight: place.weight ?? 1, best: place.best,
    aim: place.from.aim,
    *build({ world, random }) {
      const back = random() < 0.35 && !place.oneway, [first, last] = back ? [to, from] : [from, to];
      const a = at(world, first.eye), b = at(world, last.eye), p = at(world, first.aim), q = at(world, last.aim);
      const eyeAt = (k) => place.orbit ? arc(a, b, point(p, q, k), k) : point(a, b, k);
      const trees = thicket(world, (a.x + b.x) / 2, (a.z + b.z) / 2, Math.hypot(a.x - b.x, a.z - b.z) + 220);
      for (let k = 0; k <= 1; k += 0.1) {
        const eye = eyeAt(k), aim = point(p, q, k);
        if (freedom(world, trees, eye, 1.5) < 0.8 || (!place.through && sight(world, trees, eye, aim.x, aim.y, aim.z, 45) < 0.3)) return;
        yield;
      }
      const centre = {};
      return {
        kind: place.kind ?? "place", name: place.name, x: a.x, z: a.z, seconds, min: 6, caption: { place: place.place },
        first: { x: p.x, z: p.z, distance: Math.hypot(a.x - p.x, a.y - p.y, a.z - p.z) }, ready: () => true, lost: () => false, done: () => false, wait: () => 0,
        pose(out, t, dt, feed, aspect) {
          const k = travel(t, seconds + 1.5, 3.2), eye = eyeAt(k), aim = point(p, q, k);
          out.eye.x = eye.x;
          out.eye.y = eye.y;
          out.eye.z = eye.z;
          out.fov = lensFor(mix(first.fov, last.fov, k), aspect);
          compose(out.aim, eye, aim, out.fov, aspect, mix(first.on[0], last.on[0], k), mix(first.on[1], last.on[1], k));
          Object.assign(centre, aim);
        },
        focus: () => centre,
      };
    },
  };
}

// How well the light suits a picture that looks from `eye` towards `aim`.
export function light(sun, night, eye, aim) {
  if (night) return { night: 1, high: 0, back: 0 };
  const dx = aim[0] - eye[0], dz = aim[2] - eye[2], n = Math.hypot(dx, dz) || 1, flat = Math.hypot(sun[0], sun[2]) || 1;
  return { night: 0, high: clamp(sun[1], 0, 1), back: (sun[0] * dx + sun[2] * dz) / n / flat };
}
