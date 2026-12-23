import { CrowdBatch, closeLimit, crowdLimit, pedestrianFrame, writePedestrian } from "./presentation/crowd-instances.js";
import { hipHeight, thigh, shin } from "./domain/pedestrian-rig.js";
import { bookshopFrame } from "./presentation/bookshop-frame.js";
import { crowdRange } from "./domain/street.js";
import { bringsLoad, props } from "./domain/street-life.js";
import { createCrowdDrawList } from "./crowd-draw.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { outsideView, walkerWardrobeRange } from "./visibility.js";
import {walkingSurface} from "./island-spans.js";
import {passingLightGLSL,roadUniforms} from "./road-light.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import { loadPortraits, portraits } from "./portrait.js";
import { syncSteps, reflectCommuter } from "./subway-entry.js";
import { walkerVertex, walkerSurface, lensFade } from "./pedestrian-shader.js";
import { snowCover } from "./snow.js";
import { poseWalker } from "./simulation/walk-cycle.js";
import * as T from "three";

import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";

// Keep the shadow and body on the same coverage ramp.
const crowdExtent = { value: new T.Vector4() };
const crowdFade = `
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`;
// Distance to the near plane of the main view: a metre on the map, less on board.
const lensNear = { value: 1 };
const uniforms = { crowdExtent, lensNear, daylight, ...lampUniforms, ...roadUniforms, ...sunUniforms };
// How warmly people dress: 0 in July, 1 in January or on snow.
const chill = { value: 1 };
// Share of people who would sit down outside.
export const mildness = () => 1 - 0.85 * Math.min(1, Math.max(0, chill.value));
const shader = new T.ShaderMaterial({
  uniforms: { ...uniforms, ...portraits, chill },
  vertexShader: walkerVertex,
  // Edges of hair and a figure's brief fade resolve in the samples of a
  // pixel instead of a pattern of dots.
  alphaToCoverage: true,
  fragmentShader: `
 uniform bool daylight;
 ${walkerSurface}
 ${sunlightGLSL}
 ${lampGLSL}
${passingLightGLSL}
${bookshopFrame}
 ${atmosphereGLSL}
 ${crowdFade}
 void main(){
  float coverage=pedestrianCoverage(wPos.xz)*eyeCoverage;
  if(coverage<=0.)discard;
  vec3 n=normalize(N);
  vec3 dye=pigment;
  vec3 eye=cameraPosition-wPos;
  float range=length(eye),gloss=0.;
  if(range<52.)gloss=dress(dye,n,eye/range,range);
  coverage*=opacity;
  flesh=flesh||(garment.x==1.&&range>=34.)||garment.x==19.5;
  if(flesh)dye*=vec3(1.,.955,.89);
  float lit=exposureAt(wPos,n,1.);
  float slope=dot(n,sunVector);
  // Light bleeds past the terminator on skin, and turns red there.
  vec3 sun=lit*(flesh?smoothstep(vec3(-.2,-.1,-.07),vec3(1.1),vec3(slope))*.72:vec3(max(slope,0.)));
  vec3 key=daylight?vec3(.56,.64,.745)*shading.x*(.86+.30*n.y)+vec3(.09,.075,.058)*max(0.,-n.y)+sun*vec3(1.02,.87,.61)*(.6+.4*shading.x):
    (vec3(.44,.397,.38)+n.y*.18)*shading.x;
  if(gloss>0.&&daylight){
    float spec=max(0.,dot(n,normalize(sunVector+eye/range)));
    dye+=gloss*lit*pow(spec,garment.x==17.?90.:22.)*vec3(1.,.93,.8);
  }
  if(range<52.){
    float rim=1.-max(0.,dot(n,eye/range));
    key+=.16*rim*rim*max(.0,n.y+.3)*shading.x;
  }
  if(!daylight){
    key+=localLamp(wPos,n,eye/range,.12)+passingLight(wPos,n);
    if(wPos.x>232.&&wPos.x<278.&&wPos.z>722.&&wPos.z<736.){
      float z=shopCoords(wPos.xz).y;
      float bounce=smoothstep(-3.,.0,z)*(1.-smoothstep(.0,7.,z));
      key+=vec3(.69,.46,.263)*bounce*max(.0,.32-.61*n.z+.24*n.y);
    }
    if(waiting>.5){
     key+=vec3(.47,.523,.547)*(.58+.42*n.y)*smoothstep(.24,1.71,cloth.y);
     if(flesh)key+=vec3(.164,.209,.248)*max(0.,-n.y);
    }
    // Light spilling from the concourse onto people crossing the forecourt.
    vec2 local=mat2(.9985,.054,-.054,.9985)*(wPos.xz-vec2(140.5,395.5));
    float pool=(1.-smoothstep(27.,36.,abs(local.x)))*exp(-.235*abs(local.y-3.));
    key+=vec3(.92,.62,.345)*pool*(.56+.42*n.y-.31*n.z);
  }
  if(wPos.x>99.&&wPos.x<184.&&wPos.z>390.&&wPos.z<405.){
    vec2 delta=wPos.xz-vec2(140.5,395.5);
    vec2 q=mat2(.99854,.05397,-.05397,.99854)*delta;
    float d=34.5-abs(q.x);
    float lit=smoothstep(-3.,.5,d)*(1.-smoothstep(2.,3.45,abs(q.y-1.8)))*(1.-smoothstep(16.,21.,d));
    key=mix(key,vec3(1.06,.852,.647)*(.76+.26*n.y+.09*cos(d*5.37)),lit);
  }
  if(flesh){
    vec3 fill=daylight?vec3(.2,.15,.115):vec3(.162,.143,.126);
    key+=fill*(1.-smoothstep(.68,1.33,key.g))*smoothstep(1.51,1.59,cloth.y);
  }
  if(garment.x==41.)key=vec3(1.);
  gl_FragColor=vec4(airlight(eye,dye*key*(daylight?1.:.91+.18*n.y)),
   coverage);
 }`,
});
const shade = new T.ShaderMaterial({
  uniforms,
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  vertexShader: `
 attribute vec4 legs;
 attribute vec3 origin,axisScale;
 attribute vec4 pavement;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 flat varying vec4 load;
 flat varying vec2 bulk;
 void main(){
   foot=origin;
   forward=axisScale.yx;
   size=length(forward);
   vec2 sun=vec2(-.72,-.54)*size;
   vec2 side=vec2(axisScale.x,-axisScale.y)*.078;
   vec2 hip=sun*(${hipHeight}+pavement.z);
   knees.xy=hip+side-${thigh}*(forward*sin(legs.x)+sun*cos(legs.x));
   knees.zw=hip-side-${thigh}*(forward*sin(legs.z)+sun*cos(legs.z));
   ankles.xy=knees.xy-${shin}*(forward*sin(legs.x+legs.y)+sun*cos(legs.x+legs.y));
   ankles.zw=knees.zw-${shin}*(forward*sin(legs.z+legs.w)+sun*cos(legs.z+legs.w));
   vec2 thighAngle=legs.xz;
   vec2 shinAngle=legs.xz+legs.yw;
   vec2 elevation=vec2(${hipHeight}+pavement.z)-${thigh}*cos(thighAngle)-${shin}*cos(shinAngle);
   // Remove the cast shadow displacement from each ankle. The planted
   // sole darkens only its own footprint, independent of sun direction.
   soles=ankles-vec4(sun*elevation.x,sun*elevation.y);
   weight=1.-smoothstep(vec2(.104),vec2(.174),elevation);
   offset=position.xz;
   // What stands beside or ahead: a line on the ground, its radius and height.
   bulk=vec2(0.);
   load=vec4(9.);
   if(pavement.w>.5&&pavement.w<3.5){
     float moving=smoothstep(.02,.2,max(abs(legs.x-legs.z),max(abs(legs.y),abs(legs.w))));
     vec3 line=pavement.w<1.5?vec3(.27,mix(-.1,-.72,moving),mix(-.18,-.95,moving)):
               pavement.w<2.5?vec3(0.,.5,1.1):vec3(.44,-.08,.36);
     bulk=pavement.w<1.5?vec2(.13,.35):pavement.w<2.5?vec2(.27,.65):vec2(.1,.3);
     vec2 across=vec2(axisScale.x,-axisScale.y)*line.x;
     load=vec4(across+forward*line.y,across+forward*line.z);
     offset=(offset-vec2(-.52,-.42))*1.4+vec2(-.52,-.42)*.7+.5*(load.xy+load.zw);
   }
   vec3 surface=foot+vec3(offset.x,position.y+dot(offset,pavement.xy),offset.y);
   gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 flat varying vec4 load;
 flat varying vec2 bulk;
 ${sunlightGLSL}
 ${lensFade}
 ${crowdFade}
 float capsule(vec2 a,vec2 b,float radius,float blur){
   vec2 ab=b-a;
   float t=clamp(dot(offset-a,ab)/max(.00001,dot(ab,ab)),0.,1.);
   return 1.-smoothstep(radius*size-blur,radius*size+blur,length(offset-a-ab*t));
 }
 void main(){
   // Keep the original depth interpolation at ground contact. Outside
   // the sole capsules and ambient disc, night shading is fully clear.
   if(!daylight){
     float reach=.235*size+.057;
     vec2 lo=min(vec2(-.541),min(soles.xy,soles.zw)-reach);
     vec2 hi=max(vec2(.541),max(soles.xy,soles.zw)+reach);
     if(bulk.x>0.){lo=min(lo,min(load.xy,load.zw)-.6);hi=max(hi,max(load.xy,load.zw)+.6);}
     if(any(lessThan(offset,lo))||any(greaterThan(offset,hi))){
       gl_FragColor=vec4(0.);
       return;
     }
   }
   vec2 d=sunThrow()*size;
   float ao=.28*(1.-smoothstep(.0,.54,length(offset)));
   float contact=max(weight.x*capsule(soles.xy-.062*forward,soles.xy+.146*forward,.089,.056),
                     weight.y*capsule(soles.zw-.062*forward,soles.zw+.146*forward,.089,.056));
   if(bulk.x>0.)ao=max(ao,.4*capsule(load.xy,load.zw,bulk.x,.12));
   float shadow=0.;
   if(daylight){
     float light=exposureAt(foot+vec3(0.,1.,0.),vec3(0.,1.,0.),1.);
     float upper=max(capsule(.85*d,1.39*d,.239,.088),capsule(1.47*d,1.68*d,.128,.083));
     float lower=max(capsule(.93*d,knees.xy,.116,.06),capsule(.93*d,knees.zw,.116,.06));
     lower=max(lower,max(capsule(knees.xy,ankles.xy,.082,.041),capsule(knees.zw,ankles.zw,.082,.041)));
     if(bulk.x>0.)upper=max(upper,capsule(load.xy+bulk.y*d,load.zw+bulk.y*d,bulk.x,.07));
     shadow=.45*max(upper,lower)*light*min(1.,sunLight.r);
   }
   gl_FragColor=vec4(.023,.037,.058,max(ao+.63*contact,shadow)*pedestrianCoverage(foot.xz)*lensCoverage(foot));
 }`,
});
let closeWalker, middleWalker, walker, shadows, crowdScene, batches;
let requestedMiddle = false;

// Only the index buffer changes. Keep the high-detail mesh until the
// optional asset arrives, including on slow connections and offline.
export function installMiddle(indices) {
  if (middleWalker || !closeWalker) return;
  const g = new T.InstancedBufferGeometry();
  for (const name of ["position", "normal", "joint"])
    g.setAttribute(name, closeWalker.geometry.attributes[name]);
  g.setIndex(new T.BufferAttribute(indices, 1));
  middleWalker = new CrowdBatch(g, shader, "middle");
  batches.push(middleWalker);
  crowdScene.add(middleWalker);
}
function requestMiddle() {
  if (requestedMiddle || typeof document === "undefined") return;
  requestedMiddle = true;
  fetch(new URL("./walker-mid.bin", import.meta.url))
    .then(r => {
      if (!r.ok) throw Error(r.statusText);
      return r.arrayBuffer();
    })
    .then(bytes => {
      const ids = new Uint16Array(bytes);
      if (ids.length && ids.length % 3 === 0 &&
          ids.every(i => i < closeWalker.geometry.attributes.position.count))
        installMiddle(ids);
    })
    .catch(() => {}); // Full detail is already resident.
}
function createCrowd(near, far) {
  closeWalker = new CrowdBatch(near, shader, "near");
  walker = new CrowdBatch(far, shader, "far");
  shadows = new CrowdBatch(
    new T.PlaneGeometry(2.4, 2.4)
      .rotateX(-Math.PI / 2)
      .translate(-0.52, 0.012, -0.42),
    shade,
    "shadow",
  );
  batches = [walker, closeWalker, shadows];
  crowdScene.add(walker, closeWalker, shadows);
}
const frame = pedestrianFrame();
const { position, footing } = frame;
// The figures are built in a worker. Nobody is drawn before they arrive.
export function installCrowd(scene) {
  crowdScene = scene;
  return (near, far) => {
    if (!walker) createCrowd(near, far);
    return [shadows, walker];
  };
}
// Helsinki is coldest around the end of January.
function dressing(date = Date.now()) {
  const year = (date / 86400000 - 10983) / 365.2425;
  return 0.5 + 0.52 * Math.cos(2 * Math.PI * year);
}
const selectCrowd = createCrowdDrawList();
const reflectedOnly = [];
let frontNear=0,frontMiddle=0,frontFar=0;
export function forwardCrowd(){
  if (!walker) return;
  closeWalker.count=frontNear;
  walker.count=frontFar;
  if (middleWalker) {
    middleWalker.count = frontMiddle;
    middleWalker.visible = frontMiddle > 0;
  }
  shadows.count=frontNear+frontMiddle+frontFar;
  walker.visible = frontFar > 0;
  closeWalker.visible = frontNear > 0;
  shadows.visible = shadows.count > 0;
}
const pedestrianBounds = new T.Sphere(new T.Vector3(), 4);
export function drawCrowd({x, z, range: dist, time, radius, actors},
  {eye, frustum, mirrorView, umbrellas, filter, pinned, benchVisible, date, fineRange = 25}) {
  frontNear=frontMiddle=frontFar=0;
  reflectedOnly.length=0;
  if (radius) syncSteps(time);
  const visible = selectCrowd(actors, crowdLimit, filter, eye, pinned, benchVisible);
  if (!walker) {
    umbrellas?.finish();
    return;
  }
  if (frustum?.planes) lensNear.value = -frustum.planes[5].distanceToPoint(eye);
  if (radius) {
    chill.value = Math.max(dressing(date), snowCover.value > 0 ? 1 : 0);
    crowdExtent.value.set(x,z,radius,1 - T.MathUtils.smoothstep(dist,420,crowdRange));
    // The head and clothing sheets only contribute to the 52 m batch.
    // Prefetch on approach, skipping aerial views above every pedestrian.
    if (dist < 175 && visible.some(p => p.distance < 72 ** 2)) {
      loadPortraits();
      requestMiddle();
    }
  }
  writeCrowd(visible, time, eye, frustum, mirrorView, umbrellas, fineRange);
  umbrellas?.finish();
}

// Separate the per-tile scan from per-instance animation and buffer writes.
// The latter is only hot at street level.
function writeCrowd(visible, time, eye, frustum, mirrorView, umbrellas, fineRange) {
  let n = 0,
    near = 0,
    middle = 0,
    far = 0;
  const wardrobeRange = walkerWardrobeRange(fineRange);
  // Keep the main view first. Both cameras draw prefixes of the same
  // instance data, with a single upload covering their union.
  for (let index = 0; index < visible.length + reflectedOnly.length; index++) {
    const front = index < visible.length;
    const record = front ? visible[index] : reflectedOnly[index - visible.length];
    const p = record.actor;
    const px = p.px,
      pz = p.pz;
    if (front && p.riding) reflectCommuter(p);
    const ground = p.ground ?? 1;
    if (
      front &&
      ground === 1 &&
      frustum?.planes &&
      outsideView(frustum.planes, px, pz, p.raise, 4) &&
      (!mirrorView ||
        (mirrorView.planes && outsideView(mirrorView.planes, px, pz, p.raise, 4)))
    )
      continue;
    if (ground) walkingSurface(px, pz, footing);
    const base = ground === 1 ? footing[0] + p.raise : p.y;
    // Cull only the draw. Keep the complete list for steering and cars.
    if (front && frustum) {
      pedestrianBounds.center.set(px, base + 1, pz);
      if (!frustum.intersectsSphere(pedestrianBounds)) {
        if (mirrorView?.intersectsSphere(pedestrianBounds))
          reflectedOnly.push(record);
        continue;
      }
    }
    poseWalker(p, frame);
    position.set(px, base + 0.002, pz);
    // Yaw and uniform scale only. Reuse the same transform for shadows.
    const yaw = p.dir + p.lean;
    frame.c = Math.cos(yaw) * p.size;
    frame.s = Math.sin(yaw) * p.size;
    frame.ground = ground;
    frame.time = time;
    const distance = eye.distanceTo(position);
    const close =
      near + middle < closeLimit && withinDetail(distance, wardrobeRange, record.detailed, 7);
    record.detailed = close;
    const range = fineRange * p.size;
    record.fine = close && withinDetail(distance, range, record.fine, range * 0.2);
    const mid = close && middleWalker && !record.fine;
    const batch = mid ? middleWalker : close ? closeWalker : walker,
      i = mid ? middle++ : close ? near++ : far++;
    frame.grip = p.bench || (!p.grip && (bringsLoad(p.prop) || p.prop === props.bench))
      ? null
      : p.grip ?? umbrellas?.carry(p, position.y, frame.c, frame.s, eye, lensNear.value);
    writePedestrian(batch, i, shadows, n, p, frame);
    if (front) {
      frontNear = near;
      frontMiddle = middle;
      frontFar = far;
    }
    n++;
  }
  walker.count = far;
  closeWalker.count = near;
  if (middleWalker) middleWalker.count = middle;
  shadows.count = n;
  for (const batch of batches) batch.upload();
  if (mirrorView) {
    // Drop trailing instances outside the reflection. The upload ranges
    // above still cover every walker needed after forwardCrowd restores
    // the primary counts, including when a mirror prefix is empty.
    trimMirror(closeWalker, mirrorView);
    if (middleWalker) trimMirror(middleWalker, mirrorView);
    trimMirror(walker, mirrorView);
    trimMirror(shadows, mirrorView);
  }
}
function trimMirror(batch, view) {
  while (batch.count) {
    pedestrianBounds.center.fromBufferAttribute(batch.geometry.attributes.origin, batch.count - 1);
    pedestrianBounds.center.y += 1;
    if (view.intersectsSphere(pedestrianBounds)) break;
    batch.count--;
  }
  batch.visible = batch.count > 0;
}
