import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { lorry } from "./domain/road-car.js";
import { indexVehicle, uploadInstances } from "./fleet-buffers.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { passingLightGLSL, roadUniforms } from "./road-light.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// One chassis and cab with two bodies: a delivery box, or in snow a salt
// hopper with a plough and an amber light. Metres, +Z forward, no maker.
const f = { paint: 0, panel: 1, glass: 2, trim: 3, rubber: 4, rim: 5, head: 6, tail: 7, turn: 8, beacon: 9, blade: 10, salt: 11 };
const both = 0, delivery = 1, gritter = 2;
export const lorryReach = 260;
const capacity = 40;

export function lorryModel() {
  const parts = [], { half, wheel, front, rear } = lorry, w = 1.02;
  function add(g, finish, body = both) {
    g.deleteAttribute("uv");
    g = g.index ? g.toNonIndexed() : g;
    const n = g.attributes.position.count, part = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) part.set([finish, body], i * 2);
    g.setAttribute("part", new T.BufferAttribute(part, 2));
    parts.push(g);
  }
  const box = (finish, [x, y, z], [a, b, c], body, tilt = 0, yaw = 0) =>
    add(new T.BoxGeometry(a, b, c).rotateX(tilt).rotateY(yaw).translate(x, y, z), finish, body);
  // A prism across the lorry from an outline of (z, y) points.
  function prism(finish, outline, width, body) {
    const shape = new T.Shape(outline.map(([z, y]) => new T.Vector2(z, y)));
    add(new T.ExtrudeGeometry(shape, { depth: width, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 1, steps: 1 })
      .translate(0, 0, -width / 2).rotateY(-Math.PI / 2), finish, body);
  }
  const nose = half - 0.2;
  box(f.trim, [0, 0.72, -0.3], [0.9, 0.22, half * 2 - 1.1]);
  prism(f.paint, [[nose - 1.7, 0.62], [nose, 0.62], [nose, 1.28], [nose - 0.16, 1.98], [nose - 0.42, 2.42], [nose - 1.7, 2.42]], 1.94);
  box(f.trim, [0, 0.5, nose - 0.06], [2.0, 0.3, 0.34]);
  // The bar at the tail that carries the lamps, on brackets from the frame.
  box(f.trim, [0, 0.8, -half + 0.09], [2.06, 0.26, 0.08]);
  for (const x of [-0.35, 0.35]) box(f.trim, [x, 0.74, -half + 0.32], [0.09, 0.16, 0.5]);
  for (const y of [0.9, 1.0, 1.1]) box(f.trim, [0, y, nose + 0.035], [1.3, 0.055, 0.03]);
  for (const x of [-0.42, 0.42]) box(f.trim, [x, 1.36, nose + 0.0], [0.62, 0.02, 0.05], both, 0.1);
  // Glass sits a finger proud of the cab, the windscreen along its slope.
  const slope = Math.atan2(0.16, 0.7);
  box(f.glass, [0, 1.66, nose - 0.045], [1.78, 0.66, 0.03], both, -slope);
  for (const x of [-1, 1]) {
    box(f.glass, [x * w, 1.68, nose - 0.68], [0.02, 0.56, 0.78]);
    box(f.trim, [x * (w + 0.17), 1.72, nose - 0.02], [0.2, 0.44, 0.1]);
    box(f.head, [x * 0.76, 0.76, nose + 0.035], [0.34, 0.16, 0.04]);
    box(f.turn, [x * 0.99, 0.76, nose + 0.0], [0.09, 0.16, 0.1]);
    box(f.tail, [x * 0.78, 0.84, -half + 0.03], [0.3, 0.13, 0.05]);
    box(f.turn, [x * 0.97, 0.84, -half + 0.03], [0.08, 0.13, 0.05]);
    box(f.trim, [x * 0.96, 0.6, -0.1], [0.06, 0.34, 2.3]);
    for (const z of [front, rear]) {
      add(new T.CylinderGeometry(wheel, wheel, z < 0 ? 0.42 : 0.26, 14).rotateZ(Math.PI / 2).translate(x * (z < 0 ? 0.8 : 0.88), wheel, z), f.rubber);
      add(new T.CylinderGeometry(wheel * 0.58, wheel * 0.58, 0.02, 14).rotateZ(Math.PI / 2).translate(x * 1.012, wheel, z), f.rim);
      add(new T.CylinderGeometry(0.1, 0.13, 0.06, 8).rotateZ((-x * Math.PI) / 2).translate(x * 1.04, wheel, z), f.trim);
      // Dark arches over the front wheels, mudguards over the rear ones.
      if (z > 0) add(new T.CylinderGeometry(wheel + 0.13, wheel + 0.13, 0.12, 14, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).translate(x * 0.985, wheel, z), f.trim);
      else box(f.trim, [x * 0.8, wheel * 2 + 0.05, z], [0.42, 0.04, 1.1]);
    }
  }
  const back = nose - 1.82, length = back + half - 0.04;
  // The delivery body with its corner rails and a lift at the tail.
  box(f.panel, [0, 1.98, back - length / 2], [2.08, 2.22, length], delivery);
  for (const x of [-1, 1]) for (const y of [0.9, 3.08]) box(f.trim, [x * 1.035, y, back - length / 2], [0.05, 0.05, length + 0.02], delivery);
  box(f.trim, [0, 0.62, -half + 0.05], [1.9, 0.1, 0.12], delivery);
  // Hopper with salt heaped over its rim, a spreader and the amber light.
  prism(f.paint, [[-half + 0.55, 1.0], [back - 0.1, 1.0], [back + 0.0, 2.12], [-half + 0.25, 2.12]], 1.8, gritter);
  add(new T.SphereGeometry(1, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.82, 0.34, length / 2 - 0.35).translate(0, 2.1, back - length / 2 - 0.05), f.salt, gritter);
  add(new T.CylinderGeometry(0.3, 0.34, 0.14, 10).translate(0, 0.44, -half + 0.12), f.trim, gritter);
  add(new T.CylinderGeometry(0.085, 0.1, 0.17, 8).translate(0.55, 2.56, nose - 0.95), f.beacon, gritter);
  add(new T.CylinderGeometry(0.085, 0.1, 0.17, 8).translate(-0.55, 2.56, nose - 0.95), f.beacon, gritter);
  // The blade throws to the right, so its left end leads.
  for (const [y, z, tilt] of [[0.24, 0.42, 0.25], [0.52, 0.4, -0.1], [0.8, 0.47, -0.5]])
    box(f.blade, [0, y, nose + z], [2.5, 0.32, 0.035], gritter, tilt, -0.3);
  for (const x of [-0.45, 0.45]) box(f.trim, [x, 0.5, nose + 0.2], [0.09, 0.12, 0.46], gritter);
  return mergeGeometries(parts);
}

const material = new T.ShaderMaterial({
  uniforms: { daylight, waveTime, ...sunUniforms, ...lampUniforms, ...roadUniforms },
  vertexShader: `
attribute vec2 part;  // finish, and the body it belongs to
attribute vec4 duty;  // 1 delivery or 2 gritter, opacity, brake with signals, wheel turn
flat varying vec4 job;
flat varying float finish;
varying vec3 world,norm,local,pigment;
void main(){
 vec3 p=position,n=normal;
 finish=part.x;job=duty;
 if(part.y>.5&&part.y!=duty.x)p=vec3(0.);
 local=p;
 world=(instanceMatrix*vec4(p,1.)).xyz;
 norm=mat3(instanceMatrix)*n;
 pigment=instanceColor;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,
  fragmentShader: `
uniform bool daylight;
uniform float waveTime;
flat varying vec4 job;
flat varying float finish;
varying vec3 world,norm,local,pigment;
${sunlightGLSL}
${lampGLSL}
${passingLightGLSL}
${atmosphereGLSL}
void main(){
 if(job.y<.99&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>job.y)discard;
 vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
 float range=length(eye),hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
 float detail=1.-smoothstep(40.,110.,range);
 vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
   :mix(vec3(.17,.15,.155),vec3(.40,.405,.49),.5+.5*n.y)+passingLight(world,n);
 if(!daylight&&range<96.)light+=1.6*localLamp(world,n,view,0.);
 float gloss=.4;
 vec3 base=pigment,glow=vec3(0.);
 if(finish==${f.panel}.){
   // Sheet panels with rivet seams and a band in the colour of the cab.
   base=vec3(.70,.71,.71);
   float along=abs(norm.y)>.6?0.:abs(local.x)>1.?local.z:local.x;
   float seam=1.-smoothstep(.006,.02,abs(fract(along/1.12+.5)-.5)*1.12);
   float band=1.-smoothstep(0.,.02,abs(local.y-1.55-.09*sin(along*1.1))-.17);
   if(abs(norm.y)<.6)base=mix(base,pigment,band);
   if(local.z<${(-lorry.half + 0.1).toFixed(2)}&&abs(norm.y)<.6){base=mix(vec3(.62,.63,.64),vec3(.10),.7*(1.-smoothstep(.008,.022,abs(local.x))));seam=0.;}
   base*=1.-.28*seam*detail;gloss=.15;
 }else if(finish==${f.glass}.){base=vec3(.035,.042,.05);gloss=1.;}
 else if(finish==${f.trim}.){base=vec3(.045,.048,.053);gloss=.1;}
 else if(finish==${f.rubber}.){base=vec3(.034);gloss=0.;}
 else if(finish==${f.rim}.){
   // Ten bolts and round vents in a painted disc.
   vec2 q=vec2(local.y-${lorry.wheel.toFixed(2)},local.z-(local.z>0.?${lorry.front.toFixed(2)}:${lorry.rear.toFixed(2)}));
   float d=length(q)/${(lorry.wheel * 0.58).toFixed(4)},turn=atan(q.x,q.y)*1.5915494;
   base=vec3(.46,.47,.49)*(.62+.38*smoothstep(.35,.5,d)*(1.-smoothstep(.86,.92,d)));
   base*=1.-.8*(1.-smoothstep(.10,.14,length(vec2(d-.68,(fract(turn*.8)-.5)*.53))))*detail;
   base*=1.-.6*(1.-smoothstep(.02,.05,length(vec2(d-.42,(fract(turn)-.5)*.26))))*detail;
 }
 else if(finish==${f.salt}.){base=vec3(.60,.585,.56);gloss=0.;}
 else if(finish==${f.blade}.)base=mix(vec3(.78,.30,.05),vec3(.16),step(local.y,.17));
 float brake=min(.99,mod(job.z,2.)),signal=floor(job.z*.5);
 float side=local.x>0.?1.:2.;
 bool blink=(signal>2.5||signal==side)&&fract(waveTime*1.45)>.5;
 bool lamps=job.w>0.;
 if(finish==${f.head}.){base=vec3(.42);if(lamps)glow=vec3(1.,.98,.93)*(daylight?.75:1.4);}
 if(finish==${f.tail}.){base=vec3(.24,.012,.012);if(lamps)glow=vec3(1.,.05,.02)*((daylight?.2:.5)+.95*brake);}
 if(finish==${f.turn}.){base=vec3(.34,.13,.02);if(blink)glow=vec3(1.,.45,.04)*1.2;}
 if(finish==${f.beacon}.){
   // Two rotating reflectors, seen as a double flash.
   base=vec3(.55,.22,.02);
   float a=fract(waveTime*1.1+(local.x>0.?0.:.5));
   glow=vec3(1.,.50,.06)*(.25+1.6*exp(-pow((a-.25)*14.,2.)));
 }
 float facing=max(0.,dot(n,view)),fresnel=.05+.95*pow(1.-facing,5.);
 vec3 r=reflect(-view,n);
 vec3 env=daylight?mix(vec3(.36,.36,.36),horizonColor(r),smoothstep(-.05,.25,r.y)):mix(vec3(.13,.115,.115),vec3(.10,.10,.15),smoothstep(-.1,.4,r.y));
 vec3 c=mix(base*light,env,min(1.,gloss*(fresnel+(finish==${f.glass}.?.22:.06))));
 if(daylight)c+=gloss*pow(max(0.,dot(r,sunVector)),180.)*hit*1.4;
 if(finish==${f.paint}.&&detail>0.&&local.z>1.6&&abs(norm.y)<.5){
   // Door shut and a dark sill on the cab.
   float door=1.-smoothstep(.006,.02,abs(abs(local.z-${(lorry.half - 0.88).toFixed(2)})-.52));
   c*=1.-.5*door*detail;
 }
 #ifdef SNOW
 if(finish!=${f.rubber}.&&finish!=${f.blade}.&&finish!=${f.glass}.&&finish!=${f.salt}.)c=snowOn(c,vec3(n.x,n.y-.2,n.z),eye);
 #endif
 if(dot(glow,glow)>0.){selfLit=clamp(glow.r,0.,1.);c=mix(c,vec3(0.),selfLit*.6)+glow;}
 gl_FragColor=vec4(airlight(eye,c),1.);
}`,
});

const liveries = [[0.12, 0.23, 0.36], [0.70, 0.71, 0.70], [0.46, 0.09, 0.07], [0.13, 0.27, 0.20], [0.80, 0.55, 0.10]];
const municipal = [0.86, 0.42, 0.06];
export function lorries(group) {
  const mesh = new T.InstancedMesh(indexVehicle(lorryModel()), material, capacity);
  mesh.name = "Heavy vehicles";
  mesh.count = 0;
  mesh.visible = mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.setColorAt(0, new T.Color());
  const duty = new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(T.DynamicDrawUsage);
  mesh.geometry.setAttribute("duty", duty);
  group.add(mesh);
  return {
    begin() {
      mesh.count = 0;
    },
    add(matrix, tone, gritting, style) {
      if (mesh.count >= capacity) return false;
      const n = mesh.count++;
      mesh.instanceMatrix.array.set(matrix, n * 16);
      mesh.instanceColor.array.set(gritting ? municipal : liveries[Math.floor(tone * liveries.length)], n * 3);
      const at = n * 4;
      duty.array[at] = gritting ? 2 : 1;
      for (let i = 1; i < 4; i++) duty.array[at + i] = style[i];
      return true;
    },
    finish() {
      mesh.visible = mesh.count > 0;
      if (mesh.visible) for (const a of [mesh.instanceMatrix, mesh.instanceColor, duty]) uploadInstances(a, mesh.count);
    },
  };
}
