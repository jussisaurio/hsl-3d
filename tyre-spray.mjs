import { roadCar, lengthScale } from "./domain/road-car.js";
import { coaches } from "./domain/coach.js";

const busTread = coaches.bus.runningGear;
const busHalfTrack = coaches.bus.width / 2 + (busTread.inner + busTread.outer) / 2;
const carHalfTrack = roadCar.halfTrack * roadCar.widthScale;
import * as T from "three";

// One instance per rear contact patch. The quads share fixed random seeds.
// A droplet keeps some forward velocity, so the axle pulls away as it falls.
const vertexShader = `
attribute vec4 patchSpeed;
attribute vec4 direction;
attribute vec4 seed;
uniform float seconds;
uniform vec2 wind;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float speed=patchSpeed.w;
  vec2 forward=direction.xy;
  vec2 outwards=vec2(-forward.y,forward.x)*sign(direction.z);
  float bus=step(1.,abs(direction.z));
  float power=smoothstep(1.7,13.,speed);
  // Buses have a long rear overhang. Turbulent mist hangs in the wake
  // longer than coarse drops thrown directly from the tread.
  float mist=step(.33,seed.y);
  float cycles=seed.w-bus*(.65+.35*mist);
  float t=fract(seconds*cycles+seed.x+abs(direction.z));
  float age=t/cycles;
  float behind=age*speed*(.62+.36*seed.z);
  float spread=age*(.36+power*1.65)*seed.y;
  vec3 p=patchSpeed.xyz;
  p.xz+=outwards*spread-forward*behind+wind*age*age*.17;
  p.y+=4.*t*(1.-t)*(.06+(.18+.21*seed.z)*power)*(1.+.31*bus);
  float radius=mix(.015+.018*t,.12+t*(.28+.18*seed.y),mist)*(1.+.22*bus);
  vec4 view=viewMatrix*vec4(p,1.);
  view.xy+=position.xy*radius;
  gl_Position=projectionMatrix*view;
  uvSpray=position.xy;
  alpha=direction.w*mix(.68,.24,mist)*smoothstep(.0,.13,t)*(1.-smoothstep(.5,1.,t))*smoothstep(.45,1.6,-view.z);
}`;
const fragmentShader = `
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;

export function tyreSpray(compact, heightAt, roofAt) {
  const capacity = compact ? 24 : 48,
    count = compact ? 24 : 36,
    range = compact ? 42 : 66;
  const geometry = new T.InstancedBufferGeometry();
  const xy = [],
    seeds = [],
    indices = [];
  let state = 211;
  const random = () =>
    ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) >>> 8) / 16777216;
  for (let i = 0; i < count; i++) {
    const n = i * 4;
    indices.push(n, n + 1, n + 2, n + 2, n + 1, n + 3);
    xy.push(-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0);
    const y = random(),
      z = random();
    // Distinct lifetimes avoid a single repeating puff. Whole cycles over
    // the 60 second shader clock keep the wrap continuous.
    const cycles = 2.2 + Math.floor(random() * 96) / 60;
    for (let k = 0; k < 4; k++) seeds.push(i / count, y, z, cycles);
  }
  geometry.setIndex(indices);
  geometry.setAttribute("position", new T.Float32BufferAttribute(xy, 3));
  geometry.setAttribute("seed", new T.Float32BufferAttribute(seeds, 4));
  function buffer(name) {
    const attr = new T.InstancedBufferAttribute(
      new Float32Array(capacity * 4),
      4,
    );
    attr.setUsage(T.DynamicDrawUsage);
    geometry.setAttribute(name, attr);
    return attr;
  }
  const patch = buffer("patchSpeed"),
    direction = buffer("direction");
  const uniforms = {
    seconds: { value: 0 },
    wind: { value: new T.Vector2() },
    tint: { value: new T.Vector3() },
  };
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "Tyre spray";
  mesh.frustumCulled = mesh.visible = false;
  geometry.instanceCount = 0;
  let used = 0;
  const bounds = new T.Sphere(new T.Vector3(), 7);
  function collect(items, bus, eye, view, strength) {
    if (!items) return;
    for (let i = 0; i < items.length && used < capacity; i++) {
      const actor = items[i];
      if (bus && actor.mode !== "bus") continue;
      if (!(actor.speed > 1.7) || !Number.isFinite(actor.speed)) continue;
      const { x, z } = actor;
      const d2 = (x - eye.x) ** 2 + (z - eye.z) ** 2;
      if (d2 >= range * range) continue;
      const angle = bus ? (actor.angle * Math.PI) / 180 : 0;
      const dx = bus ? Math.sin(angle) : actor.dx,
        dz = bus ? -Math.cos(angle) : actor.dz;
      if (!Number.isFinite(dx + dz)) continue;
      const rear = bus ? coaches.bus.rearAxle : -roadCar.rear * lengthScale(actor.shape);
      const ax = x - rear * dx,
        az = z - rear * dz;
      const ground = heightAt(ax, az);
      bounds.center.set(ax, ground, az);
      if (!view.intersectsSphere(bounds) || roofAt(ax, az, true) > ground + 1.5)
        continue;
      const distance = Math.sqrt(d2 + (eye.y - ground) ** 2);
      if (distance >= range) continue;
      const speed = Math.min(22, actor.speed);
      const power =
        strength *
        Math.min(1, (speed - 1.7) / 8) *
        Math.min(1, (range - distance) / 14) *
        (bus ? 1 : actor.alpha);
      if (!(power > 0.01)) continue;
      const half = bus ? busHalfTrack : carHalfTrack;
      const phase = bus ? 1.25 : 0.1 + 0.8 * actor.paint;
      for (let side = -1; side <= 1; side += 2) {
        const px = ax - dz * side * half,
          pz = az + dx * side * half;
        patch.setXYZW(used, px, heightAt(px, pz) + 0.065, pz, speed);
        direction.setXYZW(used++, dx, dz, side * (phase + side * 0.08), power);
      }
    }
  }
  function update(now, wet, strength, day, eye, view, cars, buses) {
    used = 0;
    collect(buses, true, eye, view, strength);
    collect(cars, false, eye, view, strength);
    geometry.instanceCount = used;
    mesh.visible = used > 0;
    if (!used) return;
    patch.needsUpdate = direction.needsUpdate = true;
    uniforms.seconds.value = (now % 60000) / 1000;
    uniforms.wind.value.set(wet.windX, wet.windZ);
    uniforms.tint.value.set(0.79, 0.86, 0.92).multiplyScalar(day ? 1 : 0.56);
  }
  return {
    mesh,
    update,
    dispose() {
      mesh.removeFromParent();
      geometry.dispose();
      material.dispose();
    },
  };
}
