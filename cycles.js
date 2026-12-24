import * as T from "three";
import { bike } from "./domain/cycle-rig.js";
import { bicycle, cycleBone as b, cycleFinish as f, pedalling, scooter } from "./cycle-model.js";
import { cycleStand, rack } from "./domain/parking.js";
import { indexVehicle, uploadInstances } from "./fleet-buffers.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { passingLightGLSL, roadUniforms } from "./road-light.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { roadAlong } from "./terrain.js";

const paints = [[0.05, 0.055, 0.06], [0.13, 0.19, 0.27], [0.34, 0.07, 0.06], [0.72, 0.73, 0.72], [0.1, 0.26, 0.2], [0.42, 0.34, 0.17], [0.3, 0.31, 0.33]];
// Two invented operators share the kerb.
const shared = [[0.06, 0.42, 0.40], [0.86, 0.36, 0.09]];
export const cycleReach = Object.freeze({ near: 26, far: 210, scooters: 120 });

const material = new T.ShaderMaterial({
  defines: { MOVES: 1 },
  side: T.DoubleSide,
  uniforms: { daylight, ...sunUniforms, ...lampUniforms, ...roadUniforms },
  vertexShader: `
attribute vec3 part;   // finish, bone, share of the steering
attribute vec4 ride;   // turn of the pedals, turn of the wheels, lean, steering
attribute vec4 state;  // 0 parked or 1 ridden, opacity, looks, 1 for a scooter
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${pedalling}
void main(){
 float finish=part.x,bone=part.y;
 bool ridden=state.x>.5;
 vec3 p=position,n=normal;
 float a=fract(state.z*37.7),c=fract(state.z*91.3);
 // A ridden cycle has no stand under it, and some stands are empty.
 bool gone=ridden?finish==${f.stand}.:instanceColor.r<0.&&finish!=${f.stand}.;
 if(bone==${b.rear}.||bone==${b.front}.){
   float hub=bone==${b.rear}.?-1.:1.;
   vec2 axle=state.w>.5?vec2(.129,.44*hub):vec2(${bike.hub},${bike.axle}*hub);
   float s=sin(ride.y),k=cos(ride.y);
   vec2 q=p.yz-axle;
   p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
   n.yz=vec2(k*n.y-s*n.z,k*n.z+s*n.y);
 }
 if(bone==${b.crank}.){
   float t=6.2831853*ride.x-1.5707963,s=sin(t),k=cos(t);
   vec2 axle=vec2(${bike.crank}),q=p.yz-axle;
   p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
 }else if(bone==${b.pedal}.)p.yz+=pedalAt(p.x,ride.x);
 if(part.z>0.&&bone<${b.crank}.){
   float s=sin(ride.w)*part.z,k=1.-(1.-cos(ride.w))*part.z;
   vec2 q=vec2(p.x,p.z-${bike.steering});
   p.xz=vec2(k*q.x+s*q.y,k*q.y-s*q.x+${bike.steering});
   n.xz=vec2(k*n.x+s*n.z,k*n.z-s*n.x);
 }
 if(ridden)p.x-=p.y*ride.z;
 else if(finish!=${f.stand}.){
   // Parked cycles lean on their stands, no two quite alike.
   float turn=(a-.5)*.10;
   p.x-=p.y*(.045+.03*c);
   p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
   p.z+=(c-.5)*${cycleStand.jitter};
 }
 if(gone)p=vec3(0.);
 world=(instanceMatrix*vec4(p,1.)).xyz;
 norm=mat3(instanceMatrix)*n;
 kind=finish;solid=state.y;riding=state.x;
 pigment=finish==${f.frame}.?instanceColor:finish==${f.rubber}.?vec3(.035):finish==${f.steel}.?vec3(.42,.43,.45):
   finish==${f.stand}.?vec3(.50,.52,.54):finish==${f.headlamp}.?vec3(.55):vec3(.28,.02,.02);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,
  fragmentShader: `
uniform bool daylight;
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${sunlightGLSL}
${lampGLSL}
${passingLightGLSL}
${atmosphereGLSL}
void main(){
 if(solid<.99&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>solid)discard;
 vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
 if(!gl_FrontFacing)n=-n;
 float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
 float shine=pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
 vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
   :mix(vec3(.31,.275,.27),vec3(.60,.60,.70),.5+.5*n.y)+1.7*localLamp(world,n,view,.4)+passingLight(world,n);
 vec3 c=pigment*light+(daylight?.5*shine:0.);
 #ifdef SNOW
 c=snowOn(c,n,eye);
 #endif
 if(riding>.5&&(kind==${f.headlamp}.||kind==${f.tail}.)){
   vec3 glow=kind==${f.headlamp}.?vec3(1.,.98,.92):vec3(1.,.06,.03);
   selfLit=daylight?.6:1.;c=glow*(daylight?.8:1.5);
 }
 gl_FragColor=vec4(airlight(eye,c),1.);
}`,
});

class Batch {
  constructor(group, name, geometry, capacity) {
    const mesh = (this.mesh = new T.InstancedMesh(indexVehicle(geometry), material, capacity));
    mesh.name = name;
    mesh.count = 0;
    mesh.visible = mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.setColorAt(0, new T.Color());
    for (const name of ["ride", "state"])
      mesh.geometry.setAttribute(name, new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(T.DynamicDrawUsage));
    group.add(mesh);
    this.capacity = capacity;
  }
  get room() {
    return this.capacity - this.mesh.count;
  }
  write(matrix, rgb, turn, spin, lean, steer, ridden, opacity, look, scooter) {
    const { mesh } = this, n = mesh.count++, { ride, state } = mesh.geometry.attributes;
    mesh.instanceMatrix.array.set(matrix, n * 16);
    mesh.instanceColor.array.set(rgb, n * 3);
    const k = n * 4, r = ride.array, s = state.array;
    r[k] = turn;
    r[k + 1] = spin;
    r[k + 2] = lean;
    r[k + 3] = steer;
    s[k] = ridden;
    s[k + 1] = opacity;
    s[k + 2] = look;
    s[k + 3] = scooter;
  }
  finish() {
    const { mesh } = this, { ride, state } = mesh.geometry.attributes;
    mesh.visible = mesh.count > 0;
    if (mesh.visible) for (const a of [mesh.instanceMatrix, mesh.instanceColor, ride, state]) uploadInstances(a, mesh.count);
  }
}

// Heading and slope in world space, columns first.
export function cycleMatrix(out, x, z, dx, dz) {
  const level = roadAlong(dx, dz);
  const front = level(x + dx * 0.53, z + dz * 0.53), rear = level(x - dx * 0.53, z - dz * 0.53);
  const rise = (front - rear) / 1.06, n = 1 / Math.sqrt(1 + rise * rise);
  out[0] = dz; out[1] = 0; out[2] = -dx; out[3] = 0;
  out[4] = -dx * rise * n; out[5] = n; out[6] = -dz * rise * n; out[7] = 0;
  out[8] = dx * n; out[9] = rise * n; out[10] = dz * n; out[11] = 0;
  out[12] = x; out[13] = (front + rear) / 2 + 0.006; out[14] = z; out[15] = 1;
  return out;
}

const empty = [-1, -1, -1];
export function cycles(group) {
  const near = new Batch(group, "Cycles near", bicycle(), 72), far = new Batch(group, "Cycles", bicycle(false), 240);
  const scooters = new Batch(group, "Scooters", scooter(), 72);
  const batches = [near, far, scooters];
  const local = new T.Matrix4(), slot = new T.Matrix4();
  let eye;
  const range = (m) => Math.hypot(m[12] - eye.x, m[13] - eye.y, m[14] - eye.z);
  const batchFor = (thing, distance, count) => {
    thing.close = withinDetail(distance, cycleReach.near, thing.close, 4) && near.room >= count;
    return thing.close ? near : far;
  };
  return {
    begin(from) {
      eye = from;
      for (const { mesh } of batches) mesh.count = 0;
    },
    // A rack takes the place of one car, with some of its stands empty.
    rack(space) {
      const { bikes, seed } = space, { stands, pitch, slant } = rack, distance = range(space.matrix);
      if (distance > cycleReach.far) return false;
      const batch = batchFor(space, distance, stands);
      if (batch.room < stands) return false;
      slot.fromArray(space.matrix);
      for (let i = 0, free = stands - bikes; i < stands; i++) {
        const vary = (seed * (i + 3) * 37.7) % 1, gone = free > 0 && vary * (stands - i) < free;
        if (gone) free--;
        local.makeRotationY(Math.PI / 2 + slant).setPosition(0, 0, (i - (stands - 1) / 2) * pitch).premultiply(slot);
        batch.write(local.elements, gone ? empty : paints[Math.floor(vary * 97) % paints.length], 0.1 + vary, vary * 6, 0, 0, 0, 1, vary, 0);
      }
      return true;
    },
    ride(r) {
      const { matrix } = r, distance = range(matrix);
      if (distance > cycleReach.far || (r.scooter && distance > cycleReach.scooters)) return;
      const batch = r.scooter ? scooters : batchFor(r, distance, 1);
      if (batch.room < 1) return;
      const opacity = r.alpha * Math.min(1, ((r.scooter ? cycleReach.scooters : cycleReach.far) - distance) / 15);
      const rgb = r.scooter ? shared[Math.floor(r.look * 2)] : paints[Math.floor(r.look * 97) % paints.length];
      batch.write(matrix, rgb, r.phase, r.scooter ? (r.spin * 0.355) / 0.129 : r.spin, r.lean, r.steer, 1, opacity, r.look, +r.scooter);
      return true;
    },
    // Scooters left at the kerb.
    park(group) {
      for (const s of group) {
        const distance = range(s.matrix);
        if (distance > cycleReach.scooters || scooters.room < 1) continue;
        scooters.write(s.matrix, shared[s.brand], 0, s.look * 6, 0, s.steer, 0, Math.min(1, (cycleReach.scooters - distance) / 15), s.look, 1);
      }
    },
    finish() {
      for (const batch of batches) batch.finish();
    },
  };
}
