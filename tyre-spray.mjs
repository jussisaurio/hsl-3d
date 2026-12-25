import * as T from "three";
import { carDesigns, carKind, wheelTrack } from "./domain/road-car.js";
import { coaches } from "./domain/coach.js";
import { visibleVehicle } from "./domain/fleet-assets.js";

// One instance per rear contact patch. The quads share fixed random seeds.
// A droplet keeps some forward velocity, so the axle pulls away as it falls.
const vertexShader = `
attribute vec4 patchSpeed;
attribute vec4 direction;
attribute vec2 sprayPattern;
attribute vec4 seed;
uniform float seconds;
uniform vec2 wind;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float speed=patchSpeed.w;
  vec2 forward=direction.xy;
  vec2 outwards=vec2(-forward.y,forward.x)*direction.z;
  float wake=sprayPattern.y;
  float power=smoothstep(1.7,13.,speed);
  // Buses have a long rear overhang. Turbulent mist hangs in the wake
  // longer than coarse drops thrown directly from the tread.
  float mist=step(.33,seed.y);
  float cycles=seed.w-wake*(.65+.35*mist);
  float t=fract(seconds*cycles+seed.x+sprayPattern.x);
  float age=t/cycles;
  float behind=age*speed*(.62+.36*seed.z);
  float spread=age*(.36+power*1.65)*seed.y;
  vec3 p=patchSpeed.xyz;
  p.xz+=outwards*spread-forward*behind+wind*age*age*.17;
  p.y+=4.*t*(1.-t)*(.06+(.18+.21*seed.z)*power)*(1.+.31*wake);
  float radius=mix(.015+.018*t,.12+t*(.28+.18*seed.y),mist)*(1.+.22*wake);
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

export function tyreSpray(compact, heightAt, roofAt, layouts = coaches) {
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
  function buffer(name, width = 4) {
    const attr = new T.InstancedBufferAttribute(
      new Float32Array(capacity * width),
      width,
    );
    attr.setUsage(T.DynamicDrawUsage);
    geometry.setAttribute(name, attr);
    return attr;
  }
  const patch = buffer("patchSpeed"),
    direction = buffer("direction"),
    pattern = buffer("sprayPattern", 2);
  const uniforms = {
    seconds: { value: 0 },
    wind: { value: new T.Vector2() },
    tint: { value: new T.Vector3() },
  };
  const material = new T.ShaderMaterial({
    defines: { MOVES: 1 },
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
  function collect(items, transit, eye, view, strength, filter, pinned) {
    if (!items) return;
    for (let i = 0; i < items.length && used < capacity; i++) {
      const actor = items[i];
      const layout = transit ? layouts[actor.mode] : undefined;
      if (
        transit &&
        (!layout?.hasTyres ||
          !visibleVehicle(actor.mode, actor.id, filter, pinned))
      )
        continue;
      if (!(actor.speed > 1.7) || !Number.isFinite(actor.speed)) continue;
      const { x, z } = actor;
      const d2 = (x - eye.x) ** 2 + (z - eye.z) ** 2;
      if (d2 >= range * range) continue;
      const angle = layout ? (actor.angle * Math.PI) / 180 : 0;
      const dx = layout ? Math.sin(angle) : actor.dx,
        dz = layout ? -Math.cos(angle) : actor.dz;
      if (!Number.isFinite(dx + dz)) continue;
      const design = layout ? null : carDesigns[carKind(actor.shape)];
      const rear = layout ? layout.rearAxle : -design.rear;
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
        (layout ? 1 : actor.alpha);
      if (!(power > 0.01)) continue;
      const half = layout ? layout.wheelHalfTrack : wheelTrack(design);
      const phase = layout ? 1.25 : 0.1 + 0.8 * actor.paint;
      for (let side = -1; side <= 1; side += 2) {
        const px = ax - dz * side * half,
          pz = az + dx * side * half;
        patch.setXYZW(used, px, heightAt(px, pz) + 0.065, pz, speed);
        direction.setXYZW(used, dx, dz, side, power);
        pattern.setXY(used++, phase + side * 0.08, layout ? 1 : 0);
      }
    }
  }
  function update(
    now,
    wet,
    strength,
    day,
    eye,
    { view, cars, actors, filter, pinned },
  ) {
    used = 0;
    collect(actors, true, eye, view, strength, filter, pinned);
    collect(cars, false, eye, view, strength);
    geometry.instanceCount = used;
    mesh.visible = used > 0;
    if (!used) return;
    patch.needsUpdate = direction.needsUpdate = pattern.needsUpdate = true;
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
