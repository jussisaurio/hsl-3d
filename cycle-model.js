import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bike } from "./domain/cycle-rig.js";
import { cycling } from "./simulation/cyclists.js";

// City bicycles and kick scooters, in metres with +Z forward. Every vertex
// carries its finish and the bone that moves it. Whoever rides one is a figure
// of the street crowd, see domain/cycle-rig.js.
export const cycleFinish = Object.freeze({
  frame: 0, rubber: 1, steel: 2, stand: 3, headlamp: 4, tail: 5,
});
export const cycleBone = Object.freeze({ fixed: 0, rear: 1, front: 2, crank: 3, pedal: 4 });
const f = cycleFinish, b = cycleBone;

function builder(sides, rings) {
  const parts = [];
  function add(g, finish, bone = b.fixed, weight = 0) {
    g.deleteAttribute("uv");
    g = g.index ? g.toNonIndexed() : g;
    const n = g.attributes.position.count, part = new Float32Array(n * 3);
    for (let i = 0; i < n; i++)
      part.set([finish, bone, typeof weight === "function" ? weight(g.attributes.position.getZ(i), g.attributes.position.getY(i)) : weight], i * 3);
    g.setAttribute("part", new T.BufferAttribute(part, 3));
    parts.push(g);
  }
  // Tapered between two points, closed at the ends only where it matters.
  function limb(finish, r0, r1, a, c, bone, weight, n = sides, open = true) {
    const from = new T.Vector3(...a), to = new T.Vector3(...c), along = to.clone().sub(from);
    const g = new T.CylinderGeometry(r1, r0, along.length(), n, 1, open);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), along.normalize()));
    add(g.translate(...from.add(to).multiplyScalar(0.5)), finish, bone, weight);
  }
  const ball = (finish, [x, y, z], [w, h, d], bone, weight, tilt = 0, n = rings) =>
    add(new T.SphereGeometry(1, n, Math.max(3, Math.round(n * 0.6))).scale(w, h, d).rotateX(tilt).translate(x, y, z), finish, bone, weight);
  const box = (finish, [x, y, z], [w, h, d], bone, weight, tilt = 0) =>
    add(new T.BoxGeometry(w, h, d).rotateX(tilt).translate(x, y, z), finish, bone, weight);
  return { add, limb, ball, box, done: () => mergeGeometries(parts) };
}

function wheels({ add, limb }, { near, radius, axle, tyre, spokes }) {
  for (const z of [-axle, axle]) {
    const bone = z < 0 ? b.rear : b.front, y = radius + tyre;
    add(new T.TorusGeometry(radius, tyre, near ? 5 : 3, near ? 22 : 10).rotateY(Math.PI / 2).translate(0, y, z), f.rubber, bone, z > 0 ? 1 : 0);
    if (near) add(new T.TorusGeometry(radius - tyre * 1.3, tyre * 0.4, 3, 18).rotateY(Math.PI / 2).translate(0, y, z), f.steel, bone, z > 0 ? 1 : 0);
    for (let i = 0; i < spokes; i++) {
      const a = (i * Math.PI) / spokes + 0.2, u = Math.cos(a) * (radius - tyre), v = Math.sin(a) * (radius - tyre);
      limb(f.steel, 0.0035, 0.0035, [0.02, y - u, z - v], [-0.02, y + u, z + v], bone, z > 0 ? 1 : 0, 3);
    }
  }
}

export function bicycle(near = true) {
  const kit = builder(near ? 5 : 3, near ? 10 : 5), { add, limb, box } = kit;
  const { wheel, axle, hub, crank, step } = bike, r = near ? 1 : 1.5;
  wheels(kit, { near, radius: wheel, axle, tyre: near ? 0.021 : 0.028, spokes: near ? 4 : 0 });
  const foot = [0, ...crank], seat = [0, 0.86, -0.2], head = [0, 0.83, bike.steering];
  limb(f.frame, 0.018 * r, 0.018 * r, foot, seat);
  limb(f.frame, 0.02 * r, 0.02 * r, foot, head);
  limb(f.frame, 0.014 * r, 0.014 * r, head, [0, hub, axle], b.fixed, 1);
  limb(f.steel, 0.012 * r, 0.012 * r, head, [0, 1.03, 0.27], b.fixed, 1);
  limb(f.steel, 0.014 * r, 0.014 * r, [-0.24, 1.045, 0.22], [0.24, 1.045, 0.22], b.fixed, 1);
  limb(f.frame, 0.01 * r, 0.01 * r, [0, hub, -axle], foot);
  box(f.headlamp, [0, 0.9, 0.385], [0.06, 0.06, 0.05], b.fixed, 1);
  box(f.tail, [0, 0.69, -axle - 0.2], [0.07, 0.045, 0.03]);
  if (near) {
    for (const z of [-axle, axle])
      add(new T.TorusGeometry(wheel + 0.045, 0.02, 3, 8, 2.3).rotateY(Math.PI / 2).translate(0, wheel + 0.02, z), f.frame, b.fixed, z > 0 ? 1 : 0);
    limb(f.frame, 0.016, 0.016, [0, 0.62, -0.14], head);
    limb(f.frame, 0.01, 0.01, [0, hub, -axle], [0, 0.7, -0.165]);
    limb(f.steel, 0.012, 0.012, seat, [0, 0.95, -0.225]);
    for (const x of [-1, 1]) {
      limb(f.rubber, 0.016, 0.016, [x * 0.24, 1.045, 0.22], [x * 0.28, 1.04, 0.1], b.fixed, 1);
      limb(f.steel, 0.007, 0.007, [x * 0.07, hub, -axle], [x * 0.06, 0.73, -axle - 0.02]);
      // Cranks point up and down in the rest pose and turn with the pedals.
      limb(f.steel, 0.011, 0.011, [x * 0.055, crank[0], crank[1]], [x * 0.055, crank[0] + x * cycling.crank, crank[1]], b.crank);
      box(f.rubber, [x * step, -0.002, 0], [0.09, 0.02, 0.075], b.pedal);
    }
    box(f.steel, [0, 0.74, -axle - 0.02], [0.13, 0.015, 0.34]);
    add(new T.CylinderGeometry(0.085, 0.085, 0.012, 10).rotateZ(Math.PI / 2).translate(0.035, ...crank), f.steel);
    // Its stand, a bent steel tube on two plates, to the right of the frame.
    const side = -0.17;
    for (const z of [-0.3, 0.42]) {
      limb(f.stand, 0.024, 0.024, [side, 0, z], [side, 0.68, z]);
      box(f.stand, [side, 0.006, z], [0.14, 0.012, 0.14]);
      limb(f.stand, 0.024, 0.024, [side, 0.68, z], [side, 0.76, z < 0 ? z + 0.08 : z - 0.08]);
    }
  } else limb(f.stand, 0.03, 0.03, [-0.17, 0.02, 0.3], [-0.17, 0.76, 0.3]);
  limb(f.stand, 0.024 * r, 0.024 * r, [-0.17, 0.76, -0.22], [-0.17, 0.76, 0.34]);
  add(new T.SphereGeometry(0.5, near ? 7 : 4, near ? 4 : 2).scale(0.17, 0.08, 0.27).translate(0, 0.965, -0.23), f.rubber);
  return kit.done();
}

// A shared electric scooter with its deck, stem and stand.
export function scooter() {
  const kit = builder(6, 8), { limb, box } = kit, head = 0.44;
  wheels(kit, { near: true, radius: 0.105, axle: 0.44, tyre: 0.024, spokes: 0 });
  limb(f.steel, 0.045, 0.045, [-0.02, 0.129, -head], [0.02, 0.129, -head], b.fixed, 0, 7, false);
  limb(f.steel, 0.045, 0.045, [-0.02, 0.129, head], [0.02, 0.129, head], b.fixed, 1, 7, false);
  box(f.frame, [0, 0.15, -0.04], [0.16, 0.05, 0.56]);
  box(f.rubber, [0, 0.178, -0.04], [0.145, 0.008, 0.5]);
  box(f.frame, [0, 0.25, -head - 0.02], [0.09, 0.02, 0.26], b.fixed, 0, 0.35);
  limb(f.frame, 0.026, 0.03, [0, 0.16, 0.2], [0, 0.27, 0.36]);
  limb(f.frame, 0.03, 0.024, [0, 0.2, 0.4], [0, 1.08, 0.27], b.fixed, 1);
  limb(f.steel, 0.012, 0.012, [-0.25, 1.1, 0.26], [0.25, 1.1, 0.26], b.fixed, 1);
  for (const x of [-1, 1]) limb(f.rubber, 0.018, 0.018, [x * 0.15, 1.1, 0.26], [x * 0.26, 1.1, 0.255], b.fixed, 1);
  box(f.headlamp, [0, 0.99, 0.315], [0.05, 0.05, 0.03], b.fixed, 1);
  box(f.tail, [0, 0.25, -head - 0.15], [0.06, 0.03, 0.02]);
  limb(f.stand, 0.01, 0.01, [0.04, 0.13, -0.12], [0.16, 0.01, -0.16]);
  return kit.done();
}

// The pedals turn about the crank and stay level.
export const pedalling = `
vec2 pedalAt(float side,float turn){
 float a=6.2831853*(turn+(side>0.?0.:.5));
 return vec2(${bike.crank.map((v) => v.toFixed(3))})+${cycling.crank.toFixed(3)}*vec2(cos(a),sin(a));
}`;
