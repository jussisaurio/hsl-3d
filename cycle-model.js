import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { shin, thigh } from "./domain/pedestrian-rig.js";
import { cycling } from "./simulation/cyclists.js";

// City bicycles, kick scooters and the people on them, in metres with +Z
// forward. Every vertex carries its finish and the bone that moves it. The
// legs are worked out in the vertex shader from the turn of the pedals.
export const cycleFinish = Object.freeze({
  frame: 0, rubber: 1, steel: 2, stand: 3, headlamp: 4, tail: 5,
  // From here on it is the rider, hidden while nobody rides.
  jacket: 6, trousers: 7, skin: 8, shoe: 9, helmet: 10, pack: 11, face: 12, hair: 13,
});
export const cycleBone = Object.freeze({ fixed: 0, rear: 1, front: 2, crank: 3, pedal: 4, thigh: 5, shin: 6 });
const f = cycleFinish, b = cycleBone;
export const bike = Object.freeze({
  wheel: 0.335, axle: 0.53, hub: 0.355, crank: [0.3, -0.06], hip: [1.02, -0.2], step: 0.105, steering: 0.33,
});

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

// Somebody dressed for the season, sitting upright or standing on a deck.
function rider({ add, limb, ball, box }, { near, hip, chest, grip, elbow, seated }) {
  const [hy, hz] = hip, [sy, sz] = chest, n = near ? 9 : 5;
  const lean = Math.atan2(sz - hz, sy - hy);
  limb(f.jacket, 0.155, 0.185, [0, hy - 0.03, hz], [0, sy - 0.05, sz - 0.02], b.fixed, 0, n);
  ball(f.jacket, [0, sy - 0.05, sz - 0.015], [0.195, 0.1, 0.125]);
  if (near) ball(f.trousers, [0, hy, hz], [0.165, 0.12, 0.15]);
  limb(f.skin, 0.055, 0.05, [0, sy, sz], [0, sy + 0.1, sz + 0.03], b.fixed, 0, near ? 6 : 3);
  // The shader draws the face by the normals of the head, which is a plain
  // oval. Only the nose and ears stand out from it.
  const hx = sz + 0.045;
  add(new T.SphereGeometry(1, near ? 10 : 5, near ? 6 : 3).scale(0.077, 0.116, 0.098).translate(0, sy + 0.165, hx), f.face);
  if (near) {
    add(new T.ConeGeometry(0.014, 0.05, 4, 1, true).rotateY(Math.PI / 4).rotateX(-0.3).translate(0, sy + 0.158, hx + 0.1), f.skin);
    for (const x of [-1, 1]) ball(f.skin, [x * 0.079, sy + 0.158, hx - 0.012], [0.01, 0.03, 0.019], b.fixed, 0, 0, 5);
    // Hair down to the nape, open where the face is.
    add(new T.SphereGeometry(1, 7, 4, Math.PI * 0.94, Math.PI * 1.12, 0.3, 1.5).scale(0.083, 0.12, 0.104).translate(0, sy + 0.168, hx - 0.004), f.hair);
  }
  // An open shell that sits on the forehead, with a rim turned under.
  const shell = near ? [10, 4] : [5, 2];
  add(new T.SphereGeometry(1, ...shell, 0, Math.PI * 2, 0, Math.PI * 0.53).scale(0.097, 0.096, 0.128).rotateX(-0.1).translate(0, sy + 0.206, hx - 0.012), f.helmet);
  // A small rucksack. The shader leaves it out for some.
  if (near) ball(f.pack, [0, (sy + hy) / 2 + 0.08, (sz + hz) / 2 - 0.2], [0.14, 0.21, 0.09], b.fixed, 0, lean);
  for (const x of [-1, 1]) {
    const shoulder = [x * 0.19, sy - 0.055, sz], hand = [x * grip[0], grip[1], grip[2]], bent = [x * elbow[0], elbow[1], elbow[2]];
    limb(f.jacket, 0.058, 0.048, shoulder, bent, b.fixed, 0, near ? 7 : 3);
    limb(f.jacket, 0.049, 0.036, bent, hand, b.fixed, (z) => (Math.abs(z - hand[2]) < Math.abs(z - bent[2]) ? 1 : 0), near ? 7 : 3);
    if (near) {
      ball(f.jacket, bent, [0.05, 0.05, 0.05], b.fixed, 0, 0, 6);
      ball(f.jacket, [x * 0.178, sy - 0.055, sz], [0.066, 0.066, 0.064], b.fixed, 0, 0, 6);
    }
    ball(f.shoe, [hand[0], hand[1] + 0.005, hand[2] + 0.01], [0.038, 0.032, 0.05], b.fixed, 1, 0, near ? 6 : 5);
    if (!seated) continue;
    // Bones of unit length on Y. The shader puts them between the joints.
    const side = x * bike.step;
    limb(f.trousers, 0.082, 0.062, [side, 0, 0], [side, 1, 0], b.thigh, 0, near ? 8 : 4);
    limb(f.trousers, 0.06, 0.043, [side, 0, 0], [side, 1, 0], b.shin, 0, near ? 8 : 4);
    if (near) ball(f.trousers, [side, 1, 0], [0.063, 0.075, 0.065], b.thigh, 1);
    box(f.shoe, [side, 0.055, 0.045], [0.088, 0.085, 0.27], b.pedal);
  }
}

export function bicycle(near = true) {
  const kit = builder(near ? 5 : 3, near ? 10 : 5), { add, limb, box } = kit;
  const { wheel, axle, hub, crank, hip, step } = bike, r = near ? 1 : 1.5;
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
  rider(kit, { near, hip, chest: [1.5, -0.01], grip: [0.275, 1.06, 0.13], elbow: [0.285, 1.2, -0.13], seated: true });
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
  rider(kit, { near: true, hip: [1.05, -0.1], chest: [1.6, -0.03], grip: [0.215, 1.11, 0.25], elbow: [0.29, 1.27, 0.02] });
  for (const [x, z] of [[-1, -0.16], [1, 0.08]]) {
    const knee = [x * 0.085, 0.63, z * 0.5 + 0.02];
    limb(f.trousers, 0.082, 0.06, [x * 0.08, 1.05, -0.1], knee, b.fixed, 0, 8);
    limb(f.trousers, 0.06, 0.044, knee, [x * 0.045, 0.24, z], b.fixed, 0, 8);
    box(f.shoe, [x * 0.045, 0.225, z + 0.05], [0.088, 0.085, 0.27]);
  }
  return kit.done();
}

const v2 = (a) => `vec2(${a.map((v) => v.toFixed(3))})`;
// Two bones between the hip and a pedal, in the plane the leg moves in.
export const pedalling = `
vec2 pedalAt(float side,float turn){
 float a=6.2831853*(turn+(side>0.?0.:.5));
 return ${v2(bike.crank)}+${cycling.crank.toFixed(3)}*vec2(cos(a),sin(a));
}
vec2 kneeOf(vec2 hip,vec2 ankle){
 vec2 d=ankle-hip;
 float far=min(length(d),${(thigh + shin - 0.004).toFixed(4)});
 float a=(${(thigh ** 2 - shin ** 2).toFixed(5)}+far*far)/(2.*far);
 vec2 u=d/length(d);
 // The knee always bends forward. u and its normal are (height, forward).
 return hip+u*a+vec2(u.y,-u.x)*sqrt(max(0.,${(thigh ** 2).toFixed(5)}-a*a));
}
void limbPose(inout vec3 p,inout vec3 n,float bone,float turn,float weight){
 float side=p.x;
 vec2 pedal=pedalAt(side,turn),hip=${v2(bike.hip)};
 vec2 ankle=pedal+vec2(.115,-.045);
 if(bone==${b.pedal}.){p.yz+=pedal;return;}
 vec2 knee=kneeOf(hip,ankle);
 vec2 from=bone==${b.thigh}.?hip:knee,to=bone==${b.thigh}.?knee:ankle;
 vec2 along=normalize(to-from);
 // Y runs down the bone, Z is thickness across it.
 float t=weight>.5?1.:p.y;
 float over=weight>.5?p.y-1.:0.;
 p.yz=mix(from,to,t)+along*over+vec2(along.y,-along.x)*p.z*-1.;
 n.yz=along*n.y+vec2(along.y,-along.x)*n.z*-1.;
}`;
