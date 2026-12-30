import { pictureOnly } from "./presentation/card-only.js";
import { drawOrder } from "./domain/draw-order.js";
import { warmup } from "./presentation/warmup-state.js";
import { carriageFinish as railFinish } from "./domain/carriage-materials.js";
import { nearEntrance, nearRails } from "./domain/metro-stretch.js";
import { vehicleFinish, coachFinish, steeringParts } from "./domain/vehicle-finishes.js";
import { headFinish } from "./domain/head-parts.js";
import { mapSpan, verticalSpan } from "./domain/projection.js";
import { exteriorStream, cabinStream } from "./infrastructure/fleet-stream.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { fleetBodies } from "./domain/fleet.js";
import { railShader } from "./rail-shader.js";
import { hingeLane, railGrades, railLevel } from "./domain/rail-profile.js";
import { ferryLayout } from "./domain/ferry.js";
import { below } from "./presentation/underground.js";
import { finishStride } from "./domain/coach-doors.js";
import { coachDefines, doorShader } from "./presentation/coach-shader.js";
import { coaches } from "./domain/coach.js";
import { slowing } from "./domain/vehicle-instruments.js";
import { shownFrom } from "./broad-first.js";
import { bodiesAreFar, farBody } from "./presentation/far-bodies.js";
import { fleetBatches, warmBatch } from "./presentation/fleet-batches.js";
import { nearInsides } from "./domain/near-insides.js";
import { cabinWorker, exteriorWorker, lateWorker } from "./cabin-loader.js";
import { compactDevice, textureReadback } from "./device.js";
import { prepareOnce } from "./prepare.js";
import { vehicleProfiles, vehicleFamilies, cabinGroups, streetOpening, deferredOpening, fleetHorizon, lateRequest } from "./domain/fleet-assets.js";
import { fleetCapacity, uploadVehicle, lightInstances, uploadLights } from "./fleet-instances.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import {ferryDefines,loadTimber,promenade,promenadeGLSL} from "./promenade.js";
import { ferryPose } from "./simulation/ferry-motion.js";
import { coachGrade } from "./domain/coach-grade.js";
import { portraits } from "./portrait-uniforms.js";
import { onGround, selectCoaches, projectCoach, coachShare, litWithinGLSL } from "./road-light.js";
import { castCoach, clearCasts } from "./coach-shade.js";
import { createDeckLight } from "./deck-light.js";
import { cabinRange, detail, detailedTrains, vehicleTier, visitFleet } from "./domain/fleet-detail.js";
import { outsideView } from "./visibility.js";
import { bodyLean } from "./simulation/body-lean.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { vehicleEnvironment } from "./vehicle-reflections.js";
import { routeCode, digitSurface, signShader, nearbySigns, selectedSign } from "./presentation/vehicle-signs.js";
import { onDemand } from "./application/on-demand.js";
import { compileCity, sceneSize } from "./optics.js";
import { linkWhole } from "./presentation/link-whole.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { heightAt, roadAlong } from "./terrain.js";
import { daylight, lampsLit, skyEpoch } from "./lighting.js";
import { hiddenFrom } from "./presentation/behind-houses.js";
import * as T from "three";
import { train as trainLayout } from "./domain/train.js";
import { unpackVehicle, mirrorFleet, nearCorner } from "./fleet-buffers.js";

const steeringVertex = steeringParts.map(id => "coat.a==" + id + ".").join("||");
// Fixed, mipmapped material maps. Generated once and shared by all instances.
const surfaces = [];
function surface(width, height, paint, later) {
  const slot = { value: null };
  surfaces.push(prepareOnce(() => { slot.value = paintSurface(width, height, paint, later); }));
  return slot;
}
// With `later` more is painted on it, and the canvas has to stay until then.
// The tail of a bus has 320 texels a metre. Where it fills the screen of a phone, that
// shows less than half as many, so a phone paints at half the size.
function paintSurface(width, height, paint, later) {
  const canvas = document.createElement("canvas"), scale = compactDevice() ? 0.5 : 1;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const g = canvas.getContext("2d", textureReadback ? { willReadFrequently: true } : undefined);
  g.scale(scale, scale);
  paint(g);
  const t = new T.CanvasTexture(canvas);
  if (!later) pictureOnly(t);
  t.wrapS = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function gradient(g, h, ...stops) {
  const ramp = g.createLinearGradient(0, 0, 0, h);
  stops.forEach((s, i) => ramp.addColorStop(i / (stops.length - 1), s));
  g.fillStyle = ramp;
}
// Seats, rails, riders and the light strip seen through closed coaches across a street.
const interior = surface(1024, 256, (g) => {
  gradient(g, 256, "#616268", "#a09e88", "#555c64", "#1b232f");
  g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 12; i++) {
    const x = i * 85.3 + 8;
    for (const [colour, a, y, w, h] of [
      ["#2c4258", 0, 62, 77, 124],
      ["#ead291", 3, 42, 5, 168],
      ["#fff6d6", 0, 9, 77, 12],
      i % 3 && ["#4a3a3c", 20, 104, 40, 70],
      ["#101f33", 13, 160, 59, 96],
      ["#396a91", 17, 165, 51, 91],
    ].filter(Boolean)) {
      g.fillStyle = colour;
      g.fillRect(x + a, y, w, h);
    }
    if (i % 5 < 3) {
      // Head and shoulders above the seat back.
      const at = x + 46 + (i * 7) % 13, top = 92 + (i * 11) % 17;
      g.fillStyle = ["#2b2a33", "#41352f", "#26343a", "#4b3036"][i % 4];
      g.beginPath();
      g.ellipse(at, top, 8, 13, 0, 0, 7);
      g.ellipse(at, top + 46, 19, 32, 0, 0, 7);
      g.fill();
    }
  }
});
// A low-cost reflection panorama for glass and clear coat.
export const skyline = {value: paintSurface(1024, 256, (g) => {
  gradient(g, 256, "#779dd3", "#e9f4f9", "#415066", "#161e2d");
  g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 16; i++) {
    const x = i * 64,
      h = 28 + ((i * 43) % 59);
    g.fillStyle = ["#696e7b", "#8e807b", "#617984"][i % 3];
    g.fillRect(x, h, 64, 178 - h);
    g.fillStyle = "#3c4657";
    g.fillRect(x, h, 64, 7);
    for (let y = h + 13; y < 145; y += 17)
      for (let j = 0; j < 4; j++) {
        g.fillStyle = (j + i + y) % 7 ? "#27394f" : "#ffcb7e";
        g.fillRect(x + j * 16 + 3, y, 9, 12);
      }
  }
})};
const panel = surface(2048, 128, (g) => {
  g.fillStyle = "#0074d0";
  g.fillRect(0, 0, 2048, 128);
  // White tail with a pale echo of the sweep ahead of it.
  for (const [x, colour] of [[-46, "#3b9be2"], [0, "#f1f6fa"]]) {
    g.fillStyle = colour;
    g.beginPath();
    g.moveTo(1320 + x, 0);
    g.bezierCurveTo(1470 + x, 0, 1500 + x, 130, 1650 + x, 130);
    g.lineTo(2048, 130);
    g.lineTo(2048, 0);
    g.fill();
  }
  for (let i = 0; i < 8; i++) {
    g.fillStyle = "#22394d";
    g.fillRect(1840, 17 + i * 10, 158, 6);
  }
  g.strokeStyle = g.fillStyle = "#fff";
  g.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.ellipse(747, 61, 44, 19, (i * Math.PI) / 3, 0, Math.PI * 2);
    g.stroke();
  }
  g.font = "bold 51px Arial";
  g.fillText("HSL", 804, 78);
});
// Tail panels, train cabs and roof fans start as plain paint. Their artwork follows
// on demand, so the opening map does not wait for a few pixels.
let artwork;
function tail(mode, colour, height = 896, width = 768) {
  const slot = surface(width, height, (g) => {
    g.fillStyle = colour;
    g.fillRect(0, 0, width, height);
    artwork ??= import("./vehicle-ends.js");
    artwork.then(({ drawEnd }) => {
      drawEnd(g, mode);
      pictureOnly(slot.value).needsUpdate = true;
    }, (error) => console.warn("Tail artwork unavailable", error));
  }, true);
  return slot;
}
const busBack = tail("bus", "#eaf1f6"), tramBack = tail("tram", "#04785a"), condenser = tail("fan", "#27343e", 512, 256);
// Riders show within about 100 m.
const loadPortraits = onDemand(async () => {
  const faces = await import("./portrait.js");
  return (dist) => { if (dist < cabinRange) faces.loadPortraits(); };
}, { needed: (dist) => dist < cabinRange });
warmup.opened.then(loadPortraits.prepare);
const digits = digitSurface(surface);
const sign = signShader();
const railFit = railShader(trainLayout.rail);
const paintShader = new T.ShaderMaterial({
  defines: { MOVES: 1 },
  uniforms: {
    daylight,
    ...lampUniforms, ...sunUniforms,
    ...vehicleEnvironment,
    ...portraits,
    waveTime,
    stern: surface(768, 128, (g) => {
      gradient(g, 128, "#ccd2d3", "#f3f5f2", "#dbe0de");
      g.fillRect(0, 0, 768, 128);
      g.fillStyle = "#13273c";
      g.textAlign = "center";
      g.font = "bold 80px Arial";
      g.fillText("SUOMENLINNA II", 384, 80, 728);
      g.font = "bold 31px Arial";
      g.fillText("HELSINKI  •  HELSINGFORS", 384, 117);
    }),
    frontDisplay: { value: null },
    trainCab: tail("train", "#eaf0f8", 922),
    busBack,
    tramBack,
    digits,
    interior,
    panel,
    condenser,
  },
  vertexShader: `
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 attribute vec2 hinges;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 ${railFit}
 #endif
 uniform float waveTime;
 attribute vec4 coat;
 #if defined(BUS_BODY) || defined(ARTICULATED)
 attribute float doorSlide;
 #endif
 #ifdef CABIN
 varying vec3 coachNormal;
 attribute vec4 motion;
 flat varying float row;
 attribute vec4 fleetCode;
 #endif
 #if defined(USE_INSTANCING) && defined(ROUTE_SIGN)
 attribute vec4 lineCode;
 #endif
 #ifdef DECK
 flat varying float onDeck;
 uniform vec3 shipCenter;
 #endif
 flat varying vec4 service;
 varying vec3 tint,N,V,local;
 varying vec2 mapUV;
 varying float lateralView;
 #ifdef CLOUD_ABOVE
 varying float cloudAbove;
 #endif
 #ifdef EMU
 flat varying vec2 roofCast;
 #endif
 flat varying float finish;
 #ifdef FURNISHED
 INTERIOR_VARYINGS;
 #endif
 void main(){
 mat4 m=modelMatrix;
 #if defined(USE_INSTANCING) && defined(ROUTE_SIGN)
 service=lineCode;
 ${sign.blink}
 #else
 service=vec4(0.);
 #endif
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 #endif
 #ifdef DECK
 onDeck=float(distance(m[3].xyz,shipCenter)<.1);
 #endif
 #ifdef EMU
 roofCast=sunThrow()*mat2(m[0].xz,m[2].xz);
 #endif
 vec3 p=position,nn=normal;
 #if defined(BUS_BODY) || defined(ARTICULATED)
 ${doorShader}
 #endif
 #ifdef CABIN
 coachNormal=normal;
 row=motion.z;
 if(coat.a==${coachFinish.fleetNumber}.)service=fleetCode;
 if(coat.a==${coachFinish.wheel}.){
   vec2 axle=vec2(AXLE_HEIGHT,sign(p.z)*AXLE_OFFSET);
   float cs=cos(motion.x),sn=sin(motion.x);
   mat2 roll=mat2(cs,sn,-sn,cs);
   p.yz=axle+roll*(p.yz-axle);
   nn.yz=roll*nn.yz;
 }
 #ifdef STEERING_HUB
 // Rotate the hands and spokes about the pitched steering column.
 // Blend the sleeves back to the fixed elbows.
 if(${steeringVertex}){
   vec3 axis=vec3(0.,sin(STEERING_PITCH),cos(STEERING_PITCH));
   vec3 hub=STEERING_HUB;
   float angle=motion.w*(coat.a==${coachFinish.sleeve}.?smoothstep(.085,.297,DRIVER_Z-p.z):1.);
   float c=cos(angle),s=sin(angle);
   vec3 q=p-hub;
   p=hub+c*q+s*cross(axis,q)+(1.-c)*axis*dot(axis,q);
   nn=c*nn+s*cross(axis,nn)+(1.-c)*axis*dot(axis,nn);
 }
 #endif
 #endif
 #ifdef DECK
 if(coat.a==${vehicleFinish.matte}.){
   float lean=smoothstep(0.58,1.36,p.y-DECK_HEIGHT);
   p.x+=.025*lean*sin(waveTime*.89+uv.x);
   p.z+=.021*lean*cos(waveTime*1.19+uv.x*2.7);
 }
 #endif
 if(coat.a==11.){
   float phase=uv.x*9.-waveTime*6.2+uv.y;
   float fold=sin(phase)+.27*sin(phase*2.7);
   p+=uv.x*vec3(-.14*fold,.07*sin(phase*.56)-.16,.11*fold);
   nn.xz+=sign(nn.z)*vec2(.45,.56)*uv.x*cos(phase);
 }
 #ifdef FURNISHED
 INTERIOR_MOTION;
 #endif
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 // The wheels stand along the rail: where a section is not yet in the bend, or
 // already further round, they turn under it by their share of the joint.
 if(coat.a==${vehicleFinish.rubber}.&&p.y<.7){
   float side=sign(p.z),far=abs(p.z),middle=far>.5*CAR_LENGTH?CAR_LENGTH:0.;
   float axle=middle+sign(far-middle)*(middle>0.?AXLE_OFFSET:INNER_AXLE);
   if(abs(far-axle)<.75){
     float turn=(p.z<0.?hinges.x:hinges.y)*(axle-middle)/CAR_LENGTH;
     vec2 hub=vec2(0.,side*axle);
     mat2 yaw=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
     p.xz=yaw*(p.xz-hub)+hub;
     nn.xz=yaw*nn.xz;
   }
 }
 float pivot=sign(p.z)*HINGE_PIVOT;
 float bend=(p.z<0.?hinges.x:hinges.y)*smoothstep(-HINGE_BLEND,HINGE_BLEND,abs(p.z)-abs(pivot));
 float cs=cos(bend),sn=sin(bend);
 mat2 joint=mat2(cs,-sn,sn,cs);
 p.xz=joint*(p.xz-vec2(0.,pivot))+vec2(0.,pivot);
 nn.xz=joint*nn.xz;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 // Lateral offsets at the five bogie stations. Linearly interpolate
 // along each car, with the centre bogie as the local origin.
 float wheelbase=railSegment;
 vec2 lateral=railPair(offsets,p.z),vertical=railPair(grades,p.z);
 p.x+=railShift(lateral,p.z);
 p.y+=railShift(vertical,p.z);
 nn.z-=dot(nn.xy,vec2(lateral.y-lateral.x,vertical.y-vertical.x))*sign(p.z)/wheelbase;
 #endif
 // By way of modelViewMatrix, where only small numbers meet. World positions
 // lose millimetres thirty kilometres out, which shakes a cabin.
 vec4 seen=vec4(p,1.);
 #ifdef USE_INSTANCING
 seen=instanceMatrix*seen;
 #endif
 seen=modelViewMatrix*seen;
 N=mat3(m)*nn;
 V=-seen.xyz*mat3(viewMatrix);
 vec3 wp=cameraPosition-V;
 lateralView=dot(V,m[2].xyz);
 #ifdef FURNISHED
 INTERIOR_AXES;
 #endif
 local=position;mapUV=uv;
 tint=coat.rgb;finish=coat.a;
 #if defined(CABIN) || defined(CARRIAGE)
 finish=floor(coat.a);
 INTERIOR_DYE;
 #endif
 #if defined(BUS_BODY) || defined(ARTICULATED) || defined(PREVIEW)
 if(coat.a>=${finishStride}.)finish=mod(coat.a,${finishStride}.);
 #endif
 #ifdef CLOUD_ABOVE
 cloudAbove=cloudSun(wp);
 #endif
 gl_Position=projectionMatrix*seen;
 }`,
  fragmentShader: `
 #ifdef DECK
 ${promenadeGLSL}
 uniform highp sampler2DShadow deckDepth;
 uniform mat4 deckProjection;
 #endif
 uniform bool daylight;
 ${litWithinGLSL}
 const vec3 saloonLamp=vec3(1.,.84,.64);
 uniform sampler2D stern,interior,panel,condenser,trainCab,busBack,tramBack,digits;
 #ifdef EMU
 uniform sampler2D trainDisplay;
 #ifdef CARRIAGE
 uniform sampler2D instruments;
 uniform bool riding;
 uniform sampler2D carriageLight;
 uniform bool litCarriage;
 #endif
 #endif
 #ifdef PREVIEW
 uniform vec3 previewPanel;
 #endif
 #if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
 #define ROAD_FRONT
 uniform sampler2D frontDisplay;
 #ifdef CABIN
 uniform sampler2D nearbyDisplay;
 uniform sampler2D instruments;
 uniform bool riding;
 flat varying float row;
 #endif
 #endif
 uniform samplerCube streetscape;
 uniform vec3 probeEye;
 uniform float probeWeight;
 #ifdef DECK
 flat varying float onDeck;
 uniform vec3 shipCenter;
 #endif
 flat varying vec4 service;
 ${sunlightGLSL}
 ${lampGLSL}
 ${atmosphereGLSL}
 varying vec3 tint,N,V,local;
 varying vec2 mapUV;
 varying float lateralView;
 #ifdef EMU
 flat varying vec2 roofCast;
 #endif
 flat varying float finish;
 #ifdef CABIN
 CABIN_DECLARE;
 #elif defined(CARRIAGE)
 CARRIAGE_DECLARE;
 #elif defined(GLAZING)
 WINDOW_DECLARE;
 #endif
 #ifdef EMU
 float linkShadow(vec2 p,vec2 a,vec2 b,float radius,float blur){
   vec2 axis=b-a;
   float t=clamp(dot(p-a,axis)/max(.0001,dot(axis,axis)),0.,1.);
   return 1.-smoothstep(radius*.5,radius+blur,length(p-a-t*axis));
 }
 float collectorShadow(vec2 p,float h,float blur){
   float occlusion=0.;
   for(int i=0;i<2;i++){
     float s=i==0?-1.:1.;
     vec2 foot=vec2(.56*s,-7.95)+roofCast*(4.411-h);
     vec2 elbow=vec2(.56*s,-10.51)+roofCast*(5.02-h);
     vec2 head=vec2(.41*s,-8.25)+roofCast*(5.635-h);
     occlusion=max(occlusion,linkShadow(p,foot,elbow,.054,blur));
     occlusion=max(occlusion,linkShadow(p,elbow,head,.035,blur+.015));
     vec2 q=p-roofCast*(5.76-h);
     occlusion=max(occlusion,linkShadow(q,vec2(-.99,-8.25+.171*s),vec2(.99,-8.25+.171*s),.041,blur+.026));
   }
   return occlusion;
 }
 #endif
 // Linear light arriving along a mirror ray r at world point p. A soft
 // street: pavement, a row of frontages 13 m away in map axes, open sky.
 // Being pinned to the map it slides along a moving body, and having no
 // fine detail it neither shimmers nor smears around a curved pillar.
 // Sun on the fronts across the street, from the light they throw back.
 float wallSun=1.;
 vec3 surroundings(vec3 r,vec3 p,float soft){
   vec2 a=abs(r.xz);
   vec2 hit=(p.zx+r.zx*13./max(vec2(.2),a))*.16;
   vec2 block=smoothstep(-.3,.3,sin(hit)),wing=smoothstep(-.3,.3,sin(hit*2.6+1.7));
   vec2 roof=.09+.09*block+.05*wing;
   float turn=smoothstep(-.2,.2,a.x-a.y);
   vec3 ground=vec3(.006,.007,.01),wall=vec3(.02,.016,.016)+vec3(.07,.036,.015)*exp(-26.*abs(r.y-.04)),sky=vec3(.032,.065,.114);
   if(daylight){
     vec2 lit=max(vec2(0.),-sign(r.xz)*sunRay.xz);
     wall=mix(vec3(.17,.165,.165),vec3(.23,.215,.195),mix(block.y,block.x,turn))*(vec3(.5,.56,.64)*skyLight+1.2*wallSun*sunLight*mix(lit.y,lit.x,turn));
     ground=vec3(.11,.11,.105)*skyLight;
     #ifndef PREVIEW
     // The paving a low glance would meet, in the sun or in the shade of
     // the houses and of this body.
     if(r.y<soft&&wallSun>0.){
       vec2 out_=r.xz*min(9.,max(.2,local.y)/max(.05,-r.y)),fall=sunThrow()*3.27;
       float along=dot(out_,fall)/max(.1,dot(fall,fall));
       float own=smoothstep(-.2,.3,along)*(1.-smoothstep(.75,1.,along));
       ground+=vec3(.27,.25,.22)*sunLight*min(1.,1.6*sunRay.y)*(1.-own)*citySun(vec3(p.x+out_.x,p.y-local.y+.3,p.z+out_.y),vec3(0.,.01,0.),.6);
     }
     #endif
     sky=mix(vec3(.59,.72,.83)*skyLight,skyZenith,smoothstep(.0,.9,r.y));
   }
   vec3 env=mix(ground,wall,smoothstep(-soft,soft,r.y+.02));
   env=mix(env,sky*sky,smoothstep(-soft,soft,r.y-mix(roof.y,roof.x,turn)));
   #if defined(GLAZING) && !defined(PREVIEW)
   // Within arm's reach of a pane, show the actual street from the probe.
   vec3 delta=p-probeEye;
   float weight=probeWeight*(1.-smoothstep(20.,50.,length(delta)))*(1.-smoothstep(3.,8.,distance(p,cameraPosition)));
   if(weight>0.){
     // Approximate parallax against the opposite street frontage.
     vec3 d=normalize(r+delta*.033);
     float edge=1.-smoothstep(.84,1.,abs(d.y)/max(.001,max(abs(d.x),abs(d.z))));
     vec4 real=textureCube(streetscape,d);
     vec3 street=mix(vec3(.24,.23,.21),sky,smoothstep(-.31,.04,d.y));
     // The probe clears to transparent black. Bilinear samples at a
     // skyline already contain coverage, so avoid multiplying it twice.
     vec3 colour=street+edge*(real.rgb-real.a*street);
     env=mix(env,colour*colour*(daylight?1.:3.4),weight);
   }
   #endif
   return env;
 }
 void main(){
 vec3 n=normalize(N),v=normalize(V);
 #if defined(PANEL) && !defined(GLAZING)
 // Pressed panels: every sheet leans and bows by a fraction of a degree,
 // which is what makes a reflection break at the joints between them.
 #ifdef EMU
 bool lacquer=finish<15.;
 #else
 bool lacquer=finish<15.||finish==${coachFinish.badge}.||finish==${coachFinish.fleetNumber}.;
 #endif
 float gap=0.,grime=0.,tread=1.;
 if(lacquer){
   // Joints and ripples are narrower than a pixel beyond 140 m.
   float side=BODY_SIDE-abs(local.x);
   float along=mod(local.z+.5*CAR_LENGTH,CAR_LENGTH)-.5*CAR_LENGTH;
   // Horizontal caps end at the cut too. On an edge sample their
   // interpolated position can fall well outside the panel.
   bool cap=abs(n.y)>.5&&finish!=${vehicleFinish.rubber}.;
   #ifdef BUS_BODY
   // Open the wheel housings through the paint and the liner behind it.
   if(finish!=${coachFinish.wheel}.&&(cap?side<.3:side<.15&&side>-.06)&&distance(vec2(abs(local.z),local.y),vec2(AXLE_OFFSET,AXLE_HEIGHT))<.585)discard;
   #elif defined(ARTICULATED)
   vec2 well=abs(vec2(abs(along)-(abs(local.z)<.5*CAR_LENGTH?INNER_AXLE:AXLE_OFFSET),local.y-.25))-vec2(.42,.1);
   if((cap?side<.3:side<.07&&side>-.06)&&length(max(well,0.))<.17)discard;
   #elif defined(EMU)
   // Bogies sit under the three joints and behind each cab.
   float axle=min(abs(mod(local.z+${(trainLayout.segment/2).toFixed(2)},${trainLayout.segment.toFixed(2)})-${(trainLayout.segment/2).toFixed(2)}),abs(abs(local.z)-${trainLayout.bogies.at(-1).toFixed(2)}));
   vec2 well=abs(vec2(axle,local.y-.2))-vec2(1.78,.36);
   if((finish==0.&&side<.18||finish==8.&&side<.33)&&length(max(well,0.))<.16)discard;
   if(finish==${coachFinish.wheel}.){
     // Turned steel on a flat quad: bevelled tyre, dished web, raised hub.
     vec2 w=mapUV*2.-1.;
     float q=length(w);
     if(q>1.)discard;
     tread=smoothstep(.74,.8,q)+.6*(1.-smoothstep(.34,.4,q));
     float slope=1.1*smoothstep(.91,.98,q)-.9*(smoothstep(.7,.76,q)-smoothstep(.8,.85,q))+.9*(smoothstep(.27,.33,q)-smoothstep(.37,.43,q));
     n=normalize(n+slope*(cross(vec3(0.,1.,0.),n)*w.x+vec3(0.,w.y,0.)));
   }
   #endif
   grime=smoothstep(1.35,.25,local.y)*(.6+.25*sin(local.z*2.9+2.*sin(local.z*.83+local.y*4.))+.07*sin(local.z*31.+3.*sin(local.z*7.)));
   if(side<.03&&abs(n.y)<.5&&dot(V,V)<2.e4&&finish!=${vehicleFinish.rubber}.&&finish!=${coachFinish.wheel}.){
     float cell=along/PANEL.x+PANEL.y;
     float sheet=floor(cell),near=(.5-abs(fract(cell)-.5))*PANEL.x;
     float aa=max(.002,.7*fwidth(local.z));
     if(local.y<PANEL.z){
       gap=(1.-smoothstep(.005,.005+aa,near))*min(1.,.012/aa);
       aa=max(.002,.7*fwidth(local.y));
       #ifdef BUS_BODY
       float rail=.43; // Clear of the lettering.
       #else
       float rail=.6*PANEL.z;
       #endif
       gap=max(gap,.8*(1.-smoothstep(.004,.004+aa,abs(local.y-rail)))*min(1.,.008/aa));
     }
     float lean=fract(sin(sheet*12.99+sign(local.x)*3.1)*437.5)-.5;
     vec2 bow=vec2(.022*lean+.004*sin(local.z*4.1+local.y*2.)+.2*(1.-smoothstep(.0,.022,near))*sign(fract(cell)-.5)*step(local.y,PANEL.z),
                   .014*sin(sheet*5.+local.y*3.4)+.005*sin(local.z*2.3));
     n=normalize(n+vec3(-n.z,0.,n.x)*bow.x+vec3(0.,bow.y,0.));
   }
 }
 #endif
 vec3 sun=daylight?sunRay:normalize(vec3(-.6,.8,-.4));
 float beam=1.;
 #ifndef PREVIEW
 if(daylight)beam=exposureAt(cameraPosition-V,n,1.);
 #endif
 #ifdef DECK
 if(daylight && onDeck>.5){
   vec3 uvw=(deckProjection*vec4(local,1.)).xyz*.5+.5;
   uvw.z-=.00038;
   vec3 d=vec3(.00089,.00039,0.);
   vec3 e=vec3(-d.y,d.x,0.);
   beam*=.25*(texture(deckDepth,uvw+d)+texture(deckDepth,uvw-d)+texture(deckDepth,uvw+e)+texture(deckDepth,uvw-e));
 }
 #endif
 float key=max(0.,dot(n,sun))*beam;
 vec3 r=reflect(-v,n);
 float fres=pow(1.-clamp(dot(v,n),0.,1.),4.);
 float h=local.y;
 vec3 albedo=tint;
 #if defined(EMU) && !defined(GLAZING)
 if(finish==${coachFinish.wheel}.)albedo*=.1+.9*tread;
 // The edge of the floor slab shows below the painted panels.
 if(finish==${railFinish.floor}.&&abs(local.x)>1.57)albedo=vec3(.008);
 #endif
 if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;
 // The glass layer holds panes and the two end windows. Everything else is
 // left out of its program, which halves the work of linking it.
 #ifndef GLAZING
 if(finish==9.){
   #ifndef ROUTE_SIGN
   albedo=texture2D(stern,mapUV).rgb;
   albedo*=albedo;
   #endif
 }
 #ifndef ROUTE_SIGN
 else if(finish==11.){
   vec2 bars=abs(mapUV*vec2(18.,11.)-vec2(6.5,5.5));
   albedo=mix(vec3(.004,.04,.22),vec3(.92),smoothstep(1.42,1.56,min(bars.x,bars.y)));
 }
 #endif
 #endif
 bool cab=finish==8.;bool rear=finish==6.||finish==7.||cab;
 float glassFraction=0.,emission=0.;
 if(rear){
   // Keep the road and rail variants below 16 fragment texture units.
   // Preview materials handle every vehicle, but batches share one mode.
   #ifdef EMU
   vec4 layer=texture2D(trainCab,mapUV);
   #elif defined(ARTICULATED)
   vec4 layer=texture2D(tramBack,mapUV);
   #elif defined(ROUTE_SIGN)
   vec4 layer=texture2D(busBack,mapUV);
   #else
   vec4 layer=cab?texture2D(trainCab,mapUV):finish==6.?texture2D(tramBack,mapUV):texture2D(busBack,mapUV);
   #endif
   albedo=layer.rgb*layer.rgb;
   glassFraction=1.-smoothstep(.06,.14,abs(layer.a-.706));
   emission=1.-smoothstep(.44,.55,layer.a);
 }
 #ifdef CABIN
 if(rear&&glassFraction>.48&&mapUV.y>.32&&mapUV.y<.815)discard;
 #endif
 #ifdef GLAZING
 if(rear&&(glassFraction<=.48||mapUV.y<=.32||mapUV.y>=.815))discard;
 #endif
 #ifndef GLAZING
 #if defined(PREVIEW) || defined(BUS_BODY) || defined(ARTICULATED)
 if(finish==3.) {
   #ifdef PREVIEW
   vec3 dimensions=previewPanel;
   #else
   vec3 dimensions=vec3(BODY_LENGTH,AXLE_OFFSET,AXLE_HEIGHT);
   #endif
   vec2 panelUV=vec2(local.z/dimensions.x+.5,(h-.32)/.72);
   if(local.x<0. && abs(panelUV.x-.393)<.065)panelUV.x=.786-panelUV.x;
   albedo=texture2D(panel,panelUV).rgb;
   albedo*=albedo;
   float wheel=distance(vec2(abs(local.z),h),dimensions.yz);
   albedo*=.19+.81*smoothstep(.57,.71,wheel);
 }
 #endif
 #ifdef ROAD_FRONT
 if(finish==${coachFinish.badge}.){
   vec3 logo=texture2D(panel,mapUV).rgb;
   albedo=mix(tint,vec3(.94),smoothstep(.17,.91,logo.r));
 }
 #endif
 if(finish==4.){
   albedo=texture2D(condenser,mapUV).rgb;
   albedo*=albedo;
 }
 #if defined(PANEL) && !defined(GLAZING)
 // Road film settles low and dulls the lacquer. Joints are open shadow.
 if(lacquer){
   if(n.y>.6&&h>3.)grime=.3+.2*sin(local.x*9.+3.*sin(local.z*1.7))*sin(local.z*5.+local.x*4.);
   albedo=mix(albedo,vec3(.11,.1,.088),.42*grime)*(1.-.8*gap);
 }
 #endif
 vec3 ambient=vec3(.19,.28,.46),direct=vec3(.43,.36,.25);
 #ifdef PREVIEW
 // The card is a studio. It keeps one key light by day and by night.
 sun=normalize(vec3(sign(cameraPosition.x)*.62,.72,-.52));
 ambient=vec3(.62,.67,.76);
 direct=vec3(.86,.81,.72);
 #endif
 #ifdef PANEL
 float ao=.6+.4*smoothstep(.15,1.,h);
 #else
 float ao=.48+.52*smoothstep(.19,1.3,h);
 #endif
 #if defined(BUS_BODY) || defined(ARTICULATED)
 if(finish==0.&&h>3.19&&h<3.72){
   // Roof plant. Folded lids over louvred flanks on a dark walkway mat.
   vec2 q=vec2(abs(n.x)>.5||n.y>.6?local.z:local.x,h);
   vec2 aa=max(vec2(.002),fwidth(q));
   if(n.y>.6){
     float seam=abs(fract(q.x/.91)-.5)*.91;
     albedo*=(1.-.6*(1.-smoothstep(.006,.006+aa.x,seam))*min(1.,.02/aa.x))*(h<3.235?.3:.94+.06*sin(floor(q.x/.91+.5)*7.));
   }else{
     float slat=fract((h-3.265)/.036);
     float frame=smoothstep(.03,.03+aa.x,abs(fract(q.x/.65)-.5)*.65)*smoothstep(3.265,3.265+aa.y,h)*(1.-smoothstep(3.42,3.42+aa.y,h));
     albedo*=mix(1.,mix(.5,.16+.75*slat,1.-smoothstep(.012,.03,aa.y)),frame);
     ao*=.35+.65*smoothstep(3.2,3.36,h);
   }
 }
 #endif
 #ifdef ARTICULATED
 // The skirt keeps daylight off the upper half of each wheel.
 if(finish==${vehicleFinish.rubber}.&&h<.6)ao*=.3+.9*smoothstep(.5,.12,h);
 #endif
 #ifdef EMU
 if(h>3.97 && finish==0.){
   // Folded roof seams, wash streaks and accumulated dirt. Filter each
   // pattern independently as it becomes smaller than a screen pixel.
   vec2 p=local.xz;
   vec2 cell=p*vec2(8.,1./1.14);
   vec2 aa=fwidth(cell);
   vec2 seam=abs(fract(cell+.5)-.5);
   vec2 rib=(1.-smoothstep(vec2(.012),vec2(.045)+aa,seam))*(1.-smoothstep(.15,.55,aa));
   float stain=sin(p.x*21.+sin(p.y*2.7))*.033+sin(p.y*7.+.7*sin(p.x*3.))*.038;
   albedo*=.92+stain;
   if(h<4.03 && abs(p.x)<.94){
     albedo*=.79+.18*rib.x+.43*rib.y;
     vec2 foot=vec2(abs(p.x)-.56,abs(p.y+9.)-1.07);
     ao*=1.-.73*exp(-dot(foot,foot)*21.);
     ao*=1.-.27*exp(-abs(foot.x)*5.)*(1.-smoothstep(.0,.45,foot.y));
   }
   if(daylight && h<4.39 && p.y> -12. && p.y< -6. && n.y>.55){
     float footprint=max(aa.x*.125,aa.y*1.14);
     float occlusion=collectorShadow(p,h,.018+min(.16,footprint))*(1.-smoothstep(.07,.28,footprint));
     key*=1.-occlusion;
     ao*=1.-.24*occlusion*beam;
   }
   if(h>4.38)albedo*=.81+.32*abs(n.y);
 }
 #endif
 #ifdef DECK
 albedo=promenadeSurface(albedo,local,finish,mapUV);
 vec2 side=abs(local.xz);
 vec2 underDeck=DECK_EDGE-side-.06;
 vec2 underBridge=BRIDGE_EDGE-side+vec2(-.01,.13);
 float ceiling=clamp(min(underDeck.x,underDeck.y)*2.,0.,1.)*smoothstep(LOWER_DECK,DECK_HEIGHT-.25,h)*(1.-step(DECK_HEIGHT-.2,h));
 float bridge=clamp(min(underBridge.x,underBridge.y),0.,1.)*smoothstep(DECK_HEIGHT-.05,BRIDGE_BASE-.04,h)*(1.-step(BRIDGE_BASE-.04,h));
 float covered=1.-.53*ceiling-.45*bridge;
 ambient*=covered;
 ao*=daylight?covered:1.;
 if(!daylight){
   float glow=length(vec3(side.x,h,side.y)-DECK_LAMP);
   ambient+=vec3(.82,.53,.23)*exp(-1.28*glow);
 }
 #endif
 // Fittings take the light of the saloon further down. Nothing of the
 // street light computed here would survive on them, or behind a pane.
 bool saloon=false;
 #ifdef CABIN
 saloon=(finish==0. && coachNormal.x*local.x<-.5 && h>.6 && h<2.72)
   ||(finish>=${vehicleFinish.matte}. && finish<=${coachFinish.passenger}.)||finish>=${headFinish.skin}.;
 #elif defined(CARRIAGE)
 saloon=finish>=${railFinish.lining}. || (finish>=${headFinish.skin}.&&finish<=${headFinish.ear}.);
 #endif
 vec3 light=(ambient*(.87+.28*n.y)+direct*key)*ao,graded=vec3(1.);
 #ifndef PREVIEW
 if(daylight){
   // The same fill, key and grade as the cars and the fronts beside them.
   // Those work in display colour, this one adds its reflections as light.
   vec3 at=cameraPosition-V;
   sunHit=sunUsed=key;
   vec4 city=cityLight(at,n);
   wallSun=smoothstep(.09,.30,dot(city.rgb,vec3(.333)));
   graded=streetLight(at,city);
   vec3 fill=skyTone*(.8+.2*n.y);
   light=(fill*pow(ao,.6)+sunTone*key*mix(1.,ao,.4))*graded;
   // Full sun would wash a deep livery out. Roll the light off, not the paint.
   float peak=max(light.r,max(light.g,light.b));
   light=pow(light*(peak>1.?(.55+.45*peak)/peak:1.),vec3(2.2));
 }
 #endif
 vec3 c=albedo*light;
 #if !defined(PREVIEW) && !defined(DECK) && !defined(GLAZING)
 if(!daylight&&!saloon)c+=localLamp(cameraPosition-V,n,v,.92)*(albedo*.87+.04)*ao;
 #endif
 float spec=max(0.,dot(r,sun))*beam;
 #ifdef DECK
 if(finish==${vehicleFinish.matte}.)spec*=.1;
 #endif
 if(!saloon)c+=vec3(.69,.75,.81)*(daylight?sunLight:vec3(.3))*pow(spec,58.)*.6;
 if(finish==${vehicleFinish.glazing}. || finish==${vehicleFinish.window}. || finish==5. || glassFraction>.001){
   vec3 env=surroundings(r,cameraPosition-V,.07);
   vec2 cabinUV=vec2((local.z-.74*lateralView/length(V))/8.9,(h-1.42)/1.31);
     vec3 cabin=texture2D(interior,cabinUV).rgb;
   cabin*=cabin;
   #ifdef PREVIEW
   vec3 light=daylight?vec3(.42,.54,.64):vec3(1.,.73,.42);
   #else
   float within=litWithin();
   vec3 light=mix(vec3(.42,.54,.64),2.6*saloonLamp,within);
   #endif
   vec3 original=c;
   c=albedo*(rear?1.06:.25)+(finish==5.?cabin*light:vec3(.003));
   #if defined(ROUTE_SIGN) && !defined(EMU)
   // Resolve window bays on the cheap exterior without individual panes.
   if(finish==${vehicleFinish.window}. && abs(n.y)<.5){
     float bay=local.z/1.49;
     float mullion=1.-smoothstep(.035,.035+max(.01,fwidth(bay)),abs(fract(bay)-.5));
     c+=cabin*light*(1.-mullion)*.58;
     env*=1.-.7*mullion;
   }
   #elif defined(EMU)
   // Trains and the metro from afar: one band of glass on either side.
   if(finish==${vehicleFinish.window}. && abs(local.x)>1.3)c+=cabin*light*.58*within;
   #endif
   if(rear){
     float paneX=(mapUV.x-.5)*2.;
     float cabinWidth=abs(paneX);
     float depth=smoothstep(.44,.8,mapUV.y);
     c+=vec3(.98,.786,.49)*smoothstep(.707,.722,mapUV.y)*(1.-smoothstep(.743,.752,mapUV.y))*(.1+.4*cabinWidth);
     c+=texture2D(interior,vec2(paneX*.163+.45-.05*dot(v,n),depth)).rgb*light*.058;
     env*=.39+.32*depth;
   }
   c=mix(c,env*(daylight?.83:.25),.34+.56*fres);
   c+=.013*vec3(.7,.95,1.)+(daylight?.43:.06)*pow(spec,120.);
   if(rear)c=mix(original,c,glassFraction);
 }else if(finish==${vehicleFinish.lamp}. || finish==${vehicleFinish.brakeLamp}.){
   // A bright filament behind the lens, falling off towards its rim.
   c=tint*(daylight?.76:1.75)*(.72+.75*exp(-9.*dot(mapUV-.5,mapUV-.5)));
   if(abs(mapUV.x-.5)>.6){
     // Headlamp. Shift the reflector and projector by their depth behind
     // the cover glass, using the screen derivatives of the lens UVs.
     vec3 a=dFdx(V),b=dFdy(V),s=(v-n*dot(v,n))/max(.3,dot(v,n));
     vec3 p=cross(b,n),q=cross(n,a);
     vec2 disc=fract(mapUV)*2.-1.;
     vec2 deep=disc+.09*(dFdx(mapUV)*dot(p,s)/dot(p,a)+dFdy(mapUV)*dot(q,s)/dot(q,b));
     float at=length(deep),bulb=1.-smoothstep(.3,.42,at);
     float bowl=smoothstep(.42,.6,at)*(.3+.5*smoothstep(-.6,.9,deep.y)+.25*cos(12.*atan(deep.y,deep.x)));
     c=tint*(daylight?1.:2.4)*bulb+tint*(daylight?.42:.8)*bowl*(1.-bulb);
     c*=1.-.85*smoothstep(.86,.97,length(disc));
     c+=vec3(.5)*(daylight?1.:.25)*(1.-smoothstep(.1,.22,length((disc-vec2(-.4,.45))*vec2(.7,1.5))));
   }
   #if defined(BUS_BODY) || defined(ARTICULATED)
   if(finish==${vehicleFinish.brakeLamp}. && ${sign.braking})
     c+=vec3(.92,.08,.026);
   // The ring of the running light turns amber while it indicates. The doors,
   // and so the right-hand side, are at negative x.
   if(abs(mapUV.x-.5)<.6&&${sign.indicator}*local.x<-.1)c=vec3(1.,.32,.02)*(daylight?1.5:1.2);
   #endif
 }
 #if defined(PANEL) && !defined(GLAZING)
 else if(lacquer){
   // Two layers: pigment below, clear coat on top. Rubber and tyres keep
   // only a trace of the upper layer.
   float metal=finish==${coachFinish.wheel}.?smoothstep(.08,.3,tint.g)*tread:0.;
   float dull=finish==${vehicleFinish.rubber}.||finish==${coachFinish.wheel}.?.12+metal:1.;
   float coat=(.04+.4*fres+.4*metal)*dull*(1.-.75*grime)*(1.-gap)*(n.y>.6&&h>3.?.35:1.);
   // The coat adds to the paint. Only a shallow glance hides pigment.
   c=c*(1.-.7*coat)+surroundings(r,cameraPosition-V,.045+.3*metal)*coat*(daylight?1.35:2.5);
   c+=vec3(1.,.95,.87)*(daylight?sunLight:vec3(.12))*pow(spec,900.)*3.*dull*(1.-grime);
 }
 #endif
 else c+=vec3(.6,.79,1.)*(.018+.12*fres)*smoothstep(-.28,.56,r.y);
 #if !defined(ROUTE_SIGN) && !defined(PREVIEW)
 // The ferry's saloon is lit after dark. The wheelhouse stays dark.
 if(!daylight&&finish==${vehicleFinish.rubber}.&&h<${ferryLayout.deck.height.toFixed(2)}){
   vec3 lit=texture2D(interior,vec2((abs(n.x)>.5?local.z:local.x)/8.9,(h-1.9)/2.3)).rgb;
   c+=lit*lit*vec3(1.,.73,.42)*.75;
 }
 #endif
 #ifdef CABIN
 // Bare structure facing inwards counts as a fitting too.
 if(saloon){
   CABIN_LIGHT;
   CABIN_FINISH;
 }
 #endif
 if(rear||finish==${coachFinish.sideDisplay}.||finish==${coachFinish.frontDisplay}.||finish==${coachFinish.fleetNumber}.){
    float power=daylight?1.13:2.14;
    #if defined(BUS_BODY) || defined(ARTICULATED)
    // Keep roof clearance lights constant. The centre bar is dark
    // between decelerations and the side clusters retain running lights.
    if(rear && mapUV.y<.59){
      bool brake=${sign.braking};
      power*=brake?2.45:(abs(mapUV.x-.5)<.2?.14:.74);
      if(brake)albedo*=vec3(1.,.72,.59);
      if(${sign.indicator}*local.x<-.1){
        float on=1.-smoothstep(18.,25.,length((vec2(abs(mapUV.x-.5),mapUV.y)-vec2(.4193,.2388))*vec2(768.,896.)));
        albedo=mix(albedo,vec3(1.,.32,.015),on);
        power=mix(power,daylight?1.5:1.2,on);
        emission=max(emission,on);
      }
    }
    #endif
    c=mix(c,albedo*power,emission);
    #ifdef EMU
    if(${sign.active}){
      // Conform the destination matrix to the curved glass on both cabs.
      vec2 uv=(mapUV-vec2(.5,.869))/vec2(.462,.077)+.5;
      vec3 signColour=texture2D(trainDisplay,clamp(uv,.0,1.)).rgb;
      if(all(lessThan(abs(uv-.5),vec2(.5)))) c=signColour*(daylight?1.18:2.);
    }else{
    #endif
    float count=1.+step(.5,${sign.second})+step(.5,service.z)+step(.5,service.w);
    vec2 grid=(cab?(mapUV-vec2(.5,.869))*vec2(13.,12.):(mapUV-vec2(.5,.871))*vec2(12.,9.85))+vec2(.5*count,.5);
    if(finish==${coachFinish.sideDisplay}.){
      grid=(mapUV-.5)*vec2(4.32,1.08)+vec2(.5*count,.5);
      c=vec3(.003,.005,.006);
    }
    if(finish==${coachFinish.frontDisplay}.){
      grid=(mapUV-.5)*vec2(10.,1.24)+vec2(.5*count,.5);
      c=vec3(.002,.004,.006);
    }
    if(finish==${coachFinish.fleetNumber}.)grid=(mapUV-.5)*vec2(4.,1.)+vec2(.5*count,.5);
    ${sign.digits}
    if(grid.x>=0.&&grid.x<count&&grid.y>=0.&&grid.y<1.){
      if(finish==${coachFinish.fleetNumber}.){
        #ifdef ARTICULATED
        c=mix(c,vec3(.009,.025,.02),led);
        #else
        c=mix(c,vec3(daylight?.84:.38),led);
        #endif
      }else{
        vec3 hue=vec3(1.,.51,.068);
        #if !defined(ARTICULATED) && !defined(EMU)
        if(finish==${coachFinish.frontDisplay}.||finish==${coachFinish.sideDisplay}.)hue=vec3(.87,.97,1.);
        #endif
        c+=led*hue*(daylight?1.:1.65);
      }
    }
    #ifdef EMU
    }
    #endif
    #ifdef ROAD_FRONT
    #ifdef PREVIEW
      bool selectedFront=true;
    #else
      bool selectedFront=${sign.active};
    #endif
    bool readable=selectedFront;
    #ifdef CABIN
    readable=readable || row>=0.;
    #endif
    if(finish==${coachFinish.frontDisplay}. && readable){
      vec2 uv=clamp(mapUV*1.07-.035,.0,1.);
      vec3 pixels;
      #ifdef CABIN
      if(!selectedFront){
        vec2 st=${sign.nearby};
        pixels=texture2D(nearbyDisplay,st).rgb;
      }else
      #endif
      pixels=texture2D(frontDisplay,uv).rgb;
      vec2 cell=uv*vec2(128.,24.);
      float detail=1.-smoothstep(.33,1.,length(fwidth(cell)));
      float dotMask=1.-smoothstep(.29,.55,length(fract(cell)-.5));
      c=pixels*(daylight?1.13:1.75)*mix(1.,.51+.77*dotMask,detail);
      c+=vec3(.004,.006,.009)*(.5+fres);
    }
    #endif
 }
 #ifdef CARRIAGE
 if(saloon){
   CARRIAGE_LIGHT;
   CARRIAGE_FINISH;
 }
 #endif
 gl_FragColor=vec4(c,1.);
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 #ifdef SNOW
 #if !defined(PREVIEW) && !defined(DECK)
 #ifdef EMU
 if(h>3.9&&!saloon)
 #else
 if(h>2.55&&!saloon)
 #endif
 gl_FragColor.rgb=mix(gl_FragColor.rgb,snowOn(gl_FragColor.rgb/graded,n,V)*graded,.86);
 #endif
 #endif
 #ifndef PREVIEW
 gl_FragColor.rgb=inAir(V,shown(gl_FragColor.rgb));
 #endif
 #else
   // Keep the synthetic fallback diffuse while the four horizontal
   // faces resolve, or when the adaptive quality floor suspends capture.
   // Every pane of the vehicle around the camera is clean from within.
   vec3 seat=local+vec3(dot(V,cabinX),V.y,dot(V,cabinZ));
   bool onboard=${sign.active} && !gl_FrontFacing && abs(seat.x)<1.5 && abs(seat.y-1.9)<.95;
   #ifdef BODY_LENGTH
   onboard=onboard && abs(seat.z)<BODY_LENGTH*.5;
   #endif
   // From a seat the pane mirrors the cabin. A plain sky stands in for the
   // street, which would add less than one display level.
   vec3 env=onboard?(daylight?vec3(.34,.42,.5)*skyLight*smoothstep(-.3,.6,r.y)+.05:vec3(.02)):surroundings(r,cameraPosition-V,.07);
   float incidence=abs(dot(v,n));
   float edgeFade=pow(1.-clamp(incidence,0.,1.),3.);
   float strip=pow(max(0.,dot(r,sun)),98.);
   vec3 tintGlass=daylight?vec3(.015,.044,.061):vec3(.006,.014,.026);
   vec3 shine=env*(daylight?.72:.194);
   // The brighter the saloon, the less a pane hides of it.
   float within=litWithin();
   float alpha=mix(.46,.2,within)+.39*edgeFade;
   if(!gl_FrontFacing){alpha=.73;shine*=.29;}
   #ifdef EMU
   if(!gl_FrontFacing){alpha=.136+.24*edgeFade;shine*=.52;}
   else alpha=mix(.405,.19,within)+.38*edgeFade;
   #endif
   // At night a clean pane hides nothing of the street.
   if(onboard){alpha=(daylight?.085:.03)+.14*edgeFade;shine*=.24;}
   vec3 coated=tintGlass+shine*(.47+.53*edgeFade)+strip*.31*beam;
   // The far row of windows mirrors the lit room to the street.
   if(!onboard&&!gl_FrontFacing)coated+=.36*within*vec3(1.,.78,.52);
   WINDOW_FINISH;
   if(rear)coated+=albedo*.25;
   // Windscreen frit and a graduated tint under the destination hood.
   #ifdef ARTICULATED
   bool screen=local.z < -14.;
   #else
   bool screen=local.z < -6.4;
   #endif
   #ifdef EMU
   screen=false;
   #endif
   if(!screen&&!rear){
     // Bonded pane: ceramic border with rounded corners around clear glass.
     vec2 du=dFdx(mapUV),dv=dFdy(mapUV);
     vec3 dx=dFdx(local),dy=dFdy(local);
     vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(abs(du.x*dv.y-du.y*dv.x),1.e-10);
     vec2 q=abs(mapUV-.5)*size-size*.5+.115;
     float rim=length(max(q,0.))+min(0.,max(q.x,q.y))-.075;
     float aa=max(.001,fwidth(rim));
     rim=smoothstep(-aa,aa,rim);
     coated=mix(coated,vec3(.004,.006,.008)+shine*.3,rim);
     alpha=mix(alpha,.96,rim);
   }
   if(screen){
      alpha*=.83+.17*edgeFade;
      vec2 margin=min(mapUV,1.-mapUV)*vec2(2.,1.21);
      float rim=1.-smoothstep(.017,.043,min(margin.x,margin.y));
      float shade=smoothstep(.71,.99,mapUV.y);
      coated=mix(coated,vec3(.003,.011,.016)+shine*.12,max(rim,.52*shade));
      alpha=mix(alpha,.96,max(rim,.33*shade));
   }
   if(onboard&&screen){
     // The wiped sector has a cleaner film. Keep the fine scattering
     // pattern on the glass as the reflected street moves behind it.
     vec2 glass=vec2(local.x,h-1.29);
     float radius=length(glass);
     float smear=smoothstep(.98,1.12,radius);
     float arcs=.5+.5*cos(radius*345.+.42*sin(radius*131.));
     vec2 dotUV=glass*98.;
     vec2 cell=floor(dotUV);
     float seed=fract(sin(dot(cell,vec2(16.197,75.61)))*4371.53);
     float dust=step(.956,seed)*(1.-smoothstep(.017,.169,length(fract(dotUV)-vec2(seed*.56,fract(seed*49.)))));
     alpha+=.037*smear+.013*arcs+.19*dust;
     coated+=vec3(.195,.183,.16)*dust+.038*smear;
   }
   gl_FragColor=vec4(coated,alpha);
   gl_FragColor=sRGBTransferOETF(gl_FragColor);
 #endif
 }`,
});
// One transparent draw for contact shadows, dipped beams and rear light spill.
function roadLight(scene) {
  const geometry = new T.PlaneGeometry(1, 1, 1, 6).rotateX(-Math.PI / 2);

  const material = new T.ShaderMaterial({
    defines: { MOVES: 1 },
    uniforms: { daylight },
    transparent: true,
    depthWrite: false,
    ...onGround,
    vertexShader: `
  ${railFit}
  attribute vec2 footprint;
  varying vec2 offset;
  varying float halfLength, lightWeight;
  varying vec2 contactProfile;
  varying vec2 sunCast;
  varying vec3 ground;
  void main(){
   float depth=length(instanceMatrix[2].xyz);
   halfLength=depth*.5-12.;
   lightWeight=1.-smoothstep(575.,845.,distance(cameraPosition,instanceMatrix[3].xyz));
   vec2 fall=sunThrow()*3.27;
   vec3 shadow=vec3(fall.x,0.,fall.y);
   sunCast=vec2(dot(shadow,instanceMatrix[0].xyz)/12.,dot(shadow,instanceMatrix[2].xyz)/depth);
   vec3 p=position;
   contactProfile=footprint;
   // Room for the lamps after dark, and for the whole shadow by day.
   vec2 body=vec2(footprint.x,halfLength)+1.1,low=-body,high=body;
   if(lampMix>0.){low=vec2(-6.,-halfLength-12.);high=-low;}
   if(dayMix>0.){low=min(low,sunCast-body);high=max(high,sunCast+body);}
   p.x=mix(low.x,high.x,position.x+.5)/12.;
   p.z=abs(position.z)<.49?position.z*3.*halfLength/depth:(position.z<0.?low.y:high.y)/depth;
   if(footprint.y>.5){
     float z=p.z*depth;
     p.x+=railShift(railPair(offsets,z),z)/12.;
     p.y+=railShift(railPair(grades,z),z);
   }
   offset=vec2(mix(low.x,high.x,position.x+.5),p.z*depth);
   ground=(instanceMatrix*vec4(p,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
  }`,
    fragmentShader: `
  uniform bool daylight;
  varying vec2 offset;
  varying float halfLength, lightWeight;
  varying vec2 contactProfile;
  varying vec2 sunCast;
  varying vec3 ground;
  ${litWithinGLSL}
  void main(){
   float x=abs(offset.x),z=offset.y;
   float rail=max(0.,contactProfile.y),taken=max(0.,-contactProfile.y);
   float width=contactProfile.x-rail*.26*smoothstep(halfLength-2.,halfLength,abs(z));
   float ao=1.-smoothstep(.0,1.05,length(max(vec2(x-width+.17,abs(z)-halfLength+.25),vec2(0.))));
   float f=-z-halfLength;
   float beam=smoothstep(.55*rail-.05,.5+3.*rail,f)*(1.-smoothstep(1.,11.,f))*(1.-smoothstep(.0,.85+max(f,0.)*.36,abs(x-.89)));
   // Elevated rear markers cast only a faint spill beyond the coupler.
   float tail=exp(-length(vec2(x-.95,z-halfLength-.55*rail)*vec2(1.8,1.1)))
              *mix(1.,.24*smoothstep(-.35,.72,z-halfLength),rail);
   // Light from the windows, on both sides of whatever road-light.js leaves out.
   float spill=taken>0.?0.:.26*litWithin()*smoothstep(.0,.8,x-width)*(1.-smoothstep(.8,4.4,x-width))*(1.-smoothstep(halfLength-1.,halfLength+.6,abs(z)));
   if(daylight){
     // Sweep the body footprint along the light vector to meet the road.
     vec2 halfBody=vec2(width,halfLength);
     vec2 q=offset-sunCast*.5;
     vec2 boxDist=abs(q)-halfBody-abs(sunCast)*.5;
     vec2 axis=vec2(-sunCast.y,sunCast.x)/max(.001,length(sunCast));
     float diagonal=abs(dot(q,axis))-dot(abs(axis),halfBody);
     float edge=max(diagonal,max(boxDist.x,boxDist.y));
     float shadeCoverage=(1.-smoothstep(-.19,.25,edge))*min(1.,sunLight.r)*sunThrown();
     if(shadeCoverage>0.)shadeCoverage*=citySun(ground,vec3(0.,1.,0.),1.);
     float dark=.48*shadeCoverage+ao*(.76-.38*shadeCoverage);
     gl_FragColor=vec4(mix(vec3(.055,.105,.17),vec3(1.,.8,.56),spill/(dark+spill+.001)),lightWeight*(dark+spill));
     return;
   }
   vec3 color=mix(vec3(.008,.015,.037),vec3(.76,.87,1.),smoothstep(0.,.26,beam));
   color+=vec3(.95,.06,.012)*tail;
   float cover=ao*.79+beam*.48+tail*.36;
   color=mix(color,vec3(1.,.8,.56),spill/(cover+spill+.001));
   gl_FragColor=vec4(color,lightWeight*(cover+spill));
  }`,
  });
  const mesh = new T.InstancedMesh(geometry, material, fleetCapacity);
  mesh.renderOrder = drawOrder.vehicleShade;
  lightInstances(mesh);
  warmBatch(mesh);
  scene.add(mesh);
  return mesh;
}

const unpackParts = ({ parts }) => Object.fromEntries(Object.entries(parts).map(([role, part]) => [role, unpackVehicle(part)]));

// Whoever asked for less motion gets bodies that stay upright.
const still = matchMedia("(prefers-reduced-motion: reduce)"), upright = { roll: 0, pitch: 0, drop: 0 };
export function fleet({ scene, renderer, card, receiveCrowd, receiveCars, doors, wheels, quality, ready }) {
  const effects = roadLight(scene),
    lightTransform = new T.Object3D();
  const paints = {};
  for (const [mode, layout] of Object.entries(coaches)) {
    const paint = paintShader.clone();
    paint.uniforms = paintShader.uniforms;
    paint.defines = { MOVES: 1, ...coachDefines(layout), CLOUD_ABOVE: 1 };
    // Distant models share the program but have no movable leaves.
    paint.defaultAttributeValues.doorSlide = [0];
    paints[mode] = paint;
  }
  const trainPaint = paintShader.clone();
  trainPaint.uniforms = {
    ...paintShader.uniforms,
    trainDisplay: { value: null },
  };
  trainPaint.defines = {
    MOVES: 1, EMU: 1, ROUTE_SIGN: 1, BODY_SIDE: "1.6", CAR_LENGTH: "1e4", PANEL: "vec3(1.94,0.,1.49)",
  };
  const { uniforms: deckLight, shade: shadeDeck } = createDeckLight();
  const vesselPaint = paintShader.clone();
  vesselPaint.uniforms = { ...paintShader.uniforms, ...promenade, ...deckLight };
  vesselPaint.defines = { MOVES: 1, ...ferryDefines(ferryLayout) };
  const obj = new T.Object3D();
  // Build once off the animation thread. Until a pair is ready the
  // existing closed model keeps the whole fleet visible and selectable.
  // Interior materials and instruments travel with the first cabin.
  let interior;
  const signs = nearbySigns();
  paintShader.uniforms.nearbyDisplay = { value: signs.texture };
  const camera = new T.OrthographicCamera();
  const link = staging => linkWhole(renderer, staging, camera, quality(), scene);
  const batches = fleetBatches({
    scene, furnish: () => interior?.furnish, link,
    paint(mode, near) {
      if (surfaces.length) {
        for (const ensure of surfaces) ensure();
        surfaces.length = 0;
      }
      if (vehicleProfiles[mode].carriage) return trainPaint;
      if (vehicleProfiles[mode].deck && near) {
        loadTimber();
        return vesselPaint;
      }
      return paints[mode] ?? paintShader;
    },
  });
  const { batch } = batches;
  const cabinLinked = mode => batches.has(mode, detail.interior) && (mode !== "metro" || !!metro?.draw);
  const exteriors = exteriorStream({
    spawn: exteriorWorker,
    preloaded: globalThis.__hslShell,
    receive(data) {
      if (data.mode === "cars") receiveCars(unpackParts(data));
      else batches.offerShell(data);
    },
  });
  warmup.preparing.then(() => exteriorStream({
    spawn: lateWorker, parts: lateRequest,
    receive(data) {
      receiveCrowd(unpackParts(data));
      performance.mark("hsl-crowd");
    },
  }));
  globalThis.__hslShell = null;
  const approach = compactDevice() ? 220 : 500;
  const prepareCabins = cabinStream({
    spawn: cabinWorker,
    async receive(data) {
      interior ??= await import("./interior-finish.js");
      await batches.install(data);
    },
  });
  const insidesNear = nearInsides(cabinGroups[vehicleFamilies.coach.cabin], {
    fetch: (mode) => prepareCabins(vehicleFamilies.coach.cabin, mode),
    release: (mode) => batches.store(mode) && prepareCabins.again(vehicleFamilies.coach.cabin, mode),
  });
  const syncDisplay = selectedSign(paintShader.uniforms.frontDisplay, trainPaint.uniforms.trainDisplay);
  // It draws on the map's own canvas, so only ever within a frame.
  let show;
  const portrait = onDemand(async () => {
    const { vehiclePortrait } = await import("./presentation/vehicle-portrait.js");
    show = vehiclePortrait({
      renderer, card, paintShader,
      geometry: mode => batch(mode, detail.exterior)?.geometry,
    });
    return () => {};
  }, { needed: Boolean, ready });
  warmup.opened.then(portrait.prepare);
  const zero = trainLayout.rail.stations.map(() => 0), grades = zero.slice();
  function fit(mesh, offsets) {
    mesh.geometry.attributes.offsets.setXYZW(mesh.count, ...offsets);
    mesh.geometry.attributes.grades.setXYZW(mesh.count, ...grades);
  }
  // Link remaining silhouettes separately from the opening street view.
  for (const mode of deferredOpening) {
    prepareOnce(() => {
      if (batches.has(mode, detail.distant)) return;
      const mesh = batch(mode, detail.distant);
      if (!mesh) return;
      mesh.visible = false;
      mesh.userData.linking = true;
      warmup.follow(() => compileCity(renderer, mesh, camera, quality(), scene)).finally(() => {
        mesh.userData.linking = false;
      });
    });
  }
  // Link distant fleet variants separately before the first feed batch.
  // Empty batches upload once, then stay hidden until a vehicle is in view.
  if (compactDevice()) {
    for (const mode of streetOpening)
      prepareOnce(() => {
        const mesh = batch(mode, detail.distant);
        if (mesh && !renderer.properties.has(mesh.material))
          renderer.compileAsync(mesh, camera, scene).then(() => {
            if (renderer.properties.has(mesh.material))
              renderer.properties.get(mesh.material).currentProgram?.getUniforms();
          }).catch(() => {});
      });
  }
  // Rails, viaduct and trains of the metro's surface stretch in the east.
  let metro, front;
  function castMetro({ x, y, z, yaw, offsets, grades: rise }) {
    if (effects.count >= effects.instanceMatrix.count) return;
    rise.forEach((h, i) => { grades[i] = h; });
    obj.rotation.set(0, yaw, 0);
    cast("train", x, y, z, offsets);
  }
  function cast(mode, x, y, z, offsets, taken = 0) {
    const { width, length } = fleetBodies[mode];
    effects.geometry.attributes.footprint.setXY(effects.count, width / 2, offsets ? 1 : -taken);
    lightTransform.position.set(x, y + 0.12, z);
    lightTransform.rotation.copy(obj.rotation);
    lightTransform.scale.set(12, 1, 24 + length);
    lightTransform.updateMatrix();
    if (offsets) fit(effects, offsets);
    effects.setMatrixAt(effects.count++, lightTransform.matrix);
  }
  const grade = { slope: -0, bank: -0, level: -0 };
  const tiers = new WeakMap();
  const reach = new T.Sphere(), view = new T.Frustum(), vp = new T.Matrix4();
  const forward = new T.Vector3();
  function draw({ vehicles, selected, x, z, dist, mount, lens, regional, hidePreview, path, instrumentTime, priority, next, panes }) {
    if (lens) view.setFromProjectionMatrix(vp.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse));
    loadPortraits(dist);
    // Interiors are only drawn within roughly 100 m. Leave headroom for
    // an approach without building seats and cab shaders on the opening map.
    // A phone waits longer: many visits never come that near.
    const streetGroup = vehicleFamilies.coach.cabin, insides = compactDevice() ? insidesNear : undefined;
    if (!insides && (dist < approach || selected || lens?.position.y < 130)) prepareCabins(streetGroup);
    const selectedGroup = vehicleProfiles[selected?.mode]?.cabin;
    if (selectedGroup && selectedGroup !== streetGroup && (selected.mode !== "metro" || selected.surfaced)) prepareCabins(selectedGroup);
    const family = vehicleProfiles[selected?.mode]?.family;
    const display = syncDisplay(selected, family);
    if (show) show(selected, family, display, daylight.value, hidePreview);
    else portrait(selected);
    if (regional) return interior?.instruments(null);
    signs.begin();
    const eye = lens?.position;
    const railDetail = detailedTrains(vehicles, {
      selected, eye: eye ?? {x,z}, range: dist, seated: mount?.interior,
      forward: mount?.interior ? lens?.getWorldDirection(forward) : undefined,
    });
    let instrumentVehicle = null;
    // A window pane may show what a house hides from the eye.
    const hidden = lens && !panes ? hiddenFrom(eye) : undefined;
    const lensScale = lens ? verticalSpan(lens.fov) / mapSpan : 1;
    const nearby = selectCoaches(vehicles, selected, x, z, dist, eye);
    clearCasts();
    effects.count = 0;
    let trainEffects = 0;
    deckLight.shipCenter.value.set(0, -100, 0);
    const corner = nearCorner(eye ?? { x, z });
    // Pixels of one metre, one metre away.
    const pixels = lens ? 0.5 * sceneSize(renderer).height * lens.projectionMatrix.elements[5] : Infinity;
    const far = !!lens && bodiesAreFar(eye.y, pixels);
    for (const mesh of batches.values()) {
      mesh.count = 0;
      mesh.userData.nearest = Infinity;
      if (mesh.userData.distant) farBody(mesh, far);
    }
    if (dist <= 5800) visitFleet(vehicles, selected, v => {
      const profile = vehicleProfiles[v.mode];
      const length = fleetBodies[v.mode].length;
      const dx = v.x - (eye?.x ?? x), dz = v.z - (eye?.z ?? z);
      const horizontal2 = dx * dx + dz * dz;
      if (profile.cabin === streetGroup) insides?.met(v, horizontal2, eye?.y ?? dist);
      // Beyond the local streets only the inexpensive exterior is needed.
      // Keep ferries along long open water sightlines and leave room for
      // articulated ends, rail curves, lamps and projected shadows.
      const horizon = fleetHorizon(dist, profile);
      if (horizontal2 > horizon * horizon && v !== selected) return;
      const rail = profile.family === "rail";
      const closeTrain = railDetail.includes(v);
      const cull = lens && !closeTrain && v !== selected &&
        profile.surface !== "water" && !nearby.includes(v);
      if (cull && horizontal2 > 85 * 85 &&
          outsideView(view.planes, v.x, v.z, 2, length * .5 + 21)) return;
      const yaw = (-v.angle * Math.PI) / 180;
      // Ferries keep to a level of their own.
      const surface = profile.family === "coach" || rail ? roadAlong(Math.sin(yaw), Math.cos(yaw)) : heightAt;
      const base = surface(v.x, v.z);
      const d = Math.sqrt(horizontal2 + ((eye?.y ?? base + dist) - base - 2) ** 2);
      if (cull && d > 85) {
        reach.center.set(v.x, base + 2, v.z);
        reach.radius = length * .5 + 21;
        if (!view.intersectsSphere(reach)) return;
        // By night its lamps light the street ahead, also around a corner.
        const spare = lampsLit() ? 20 : 6, half = length * .5, sin = Math.abs(Math.sin(yaw)), cos = Math.abs(Math.cos(yaw));
        if (hidden?.(v.x, v.z, base - 1, base + 5, half * sin + spare, half * cos + spare)) return;
      }
      if (rail && d < 145 && profile.cabin !== selectedGroup) prepareCabins(profile.cabin);
      const apparent = Math.max(0, d - length * .25) * lensScale;
      const tier = vehicleTier({
        profile, range: apparent, previous: tiers.get(v), linked: cabinLinked(v.mode),
        selected: v === selected, mount, closeTrain,
      });
      tiers.set(v, tier);
      const open = tier === detail.interior;
      const waiting = tier === detail.exterior && v !== selected && exteriors.waitingFor(v.mode);
      const mesh = batch(v.mode, waiting ? detail.distant : tier);
      // A body and its lighting share one admission decision.
      if (!mesh || mesh.count >= mesh.instanceMatrix.count) return;
      if (open) {
        mesh.loadLight?.();
        if (v === selected && (rail || mount?.interior)) instrumentVehicle = v;
      }
      let level = base,
        slope = 0,
        bank = 0;
      const offsets = v.railOffsets ?? zero;
      if (rail) {
        const rough = pixels < 3 * d;
        level = railLevel(v, surface, Math.sin(yaw), Math.cos(yaw), rough);
        railGrades(trainLayout.rail, v, surface, level, Math.sin(yaw), Math.cos(yaw), grades, rough);
      } else if (profile.deck) {
        ({ level, slope, bank } = ferryPose(v, waveTime.value));
      } else if (d < 1050) {
        ({ slope, bank, level } = coachGrade(
          v,
          yaw,
          fleetBodies[v.mode].length,
          surface,
          level,
          grade,
        ));
      }
      if (d < 300 && !profile.deck) {
        const lean = still.matches ? upright : bodyLean(v, yaw, waveTime.value, doors.value(v));
        // Aboard, the straps already show it. The horizon must hold still.
        if (!(v === selected && mount?.interior)) {
          bank += lean.roll;
          level -= lean.drop;
          if (!rail) slope += lean.pitch * Math.min(1, 12 / length);
        }
      }
      obj.rotation.set(slope, yaw, bank, "YXZ");
      obj.position.set(v.x, level + bodyLift, v.z);
      obj.updateMatrix();
      if (
        mesh.material === vesselPaint &&
        daylight.value &&
        (v === selected ||
          (!selected && d < 125 && deckLight.shipCenter.value.y === -100))
      )
        shadeDeck(renderer, mesh.geometry, obj);
      const braking = !!v.brakes || slowing(v);
      if (nearby.includes(v)) {
        const layout = coaches[v.mode], strength = coachShare(v);
        projectCoach(v, yaw, level, slope, bank, layout, braking);
        castCoach({ x: v.x, z: v.z, yaw, level, slope, hinges: v.hinges, layout, strength });
        // The card takes over what the boxes leave.
        if (strength < 1) cast(v.mode, v.x, level, v.z, undefined, Math.max(strength, 0.001));
      } else if (d < 850 && profile.surface !== "water" && effects.count < effects.instanceMatrix.count) {
        cast(v.mode, v.x, level, v.z, rail && offsets);
        if (rail) trainEffects = effects.count;
      }
      const slide=mesh.geometry.attributes.doorSlide;
      if (slide) {
        const value = doors.value(v);
        slide.setX(mesh.count, value);
      }
      if (open && profile.family === "coach") {
        const state = wheels.value(v);
        routeCode(mesh.geometry.attributes.fleetCode, mesh.count, state.number);
        mesh.geometry.attributes.motion.setXYZW(
          mesh.count,
          state.angle,
          state.seed,
          v === selected ? -1 : signs.index(v),
          -state.steer,
        );
      }
      if (profile.articulated)
        mesh.geometry.attributes.hinges.setXY(
          mesh.count,
          -(v.hinges?.[hingeLane.front] || 0),
          -(v.hinges?.[hingeLane.rear] || 0),
        );
      if (rail) fit(mesh, offsets);
      if (mesh.geometry.attributes.lineCode)
        routeCode(mesh.geometry.attributes.lineCode, mesh.count, v.line, braking, v === selected, v.signal);
      obj.matrix.elements[12] -= corner.x;
      obj.matrix.elements[14] -= corner.z;
      if (mesh.scale.x < 0) {
        // S (S M S) = M S. Keep instance determinants positive and
        // translations correct, including when clipping cabin ranges.
        const e = obj.matrix.elements;
        e[1] *= -1;
        e[2] *= -1;
        e[4] *= -1;
        e[8] *= -1;
        e[12] *= -1;
      }
      mesh.userData.nearest = Math.min(mesh.userData.nearest, d - length / 2 - 4);
      mesh.setMatrixAt(mesh.count++, obj.matrix);
    });
    // One list for all of a kind, so the nearest decides.
    for (const { count, geometry, userData: { nearest } } of batches.values())
      if (count && geometry.userData.ends) geometry.userData.shown = lens ? shownFrom(geometry.userData.ends, nearest, pixels) : Infinity;
    if (!front && nearEntrance(x, z, eye?.y ?? dist))
      front = import("./station-front.js").then((m) => m.stationFront({ scene, link })).then((update) => { front = update; }, console.warn);
    insides?.settle(selected?.mode);
    const wanted = front?.call && front(eye ?? { x, y: dist, z });
    if (!metro && (wanted || selected?.mode === "metro" || below.sheltered || dist < 3000 && nearRails(x, z)))
      metro = import("./metro.js").then((m) => m.metroLine({ scene, renderer, camera, paint: batch("train", detail.distant).material, link }))
        .then((line) => { metro = line; }, console.warn);
    if (metro?.draw) {
      const before = effects.count;
      const seat = selected?.mode === "metro" && mount?.interior && cabinLinked("metro") ? selected : undefined;
      // Whoever may get in soon finds the cabin ready, or boarding waits for it.
      if (metro.draw(vehicles, eye ?? { x, y: dist, z }, dist, castMetro, seat, cabinLinked("metro") && batch("metro", detail.interior))) prepareCabins(vehicleFamilies.metro.cabin);
      if (seat) instrumentVehicle = seat;
      if (effects.count > before) trainEffects = effects.count;
    }
    interior?.instruments(instrumentVehicle, path, instrumentTime, priority, next);
    effects.visible = effects.count > 0 || !effects.userData.resident;
    uploadLights(effects, trainEffects);
    for (const mesh of batches.values()) {
      const { count, glazing } = mesh;
      mesh.position.copy(corner);
      glazing?.position.copy(corner);
      mesh.visible = count > 0 || (!mesh.userData.resident && !mesh.userData.linking);
      if (glazing) {
        glazing.visible = mesh.visible;
        glazing.count = count;
      }
      if (count) uploadVehicle(mesh);
    }
  }

  return {
    draw,
    mirror: view => mirrorFleet(batches, view),
    cabinLinked,
    deckReady: batches.deckReady,
    lean: (camera, now) => interior?.lean(camera, now),
    // Link signed exteriors alongside the skyline.
    prepareOpening() {
      for (const mode of streetOpening) batch(mode, detail.distant);
    },
    // Also the bodies of kinds that nobody has met yet, such as the ferry.
    warmFleet() {
      for (const mode of Object.keys(vehicleProfiles)) if (mode !== "metro")
        for (const tier of [detail.distant, detail.exterior]) batch(mode, tier);
      return this.warmCabins();
    },
    // The inside of the vehicle that somebody may board next. A phone has no other.
    expectRide(mode) { insidesNear.expect(mode); prepareCabins(vehicleProfiles[mode]?.cabin, mode); },
    // Where the eye will stand when a flight that begins now is over.
    heads: insidesNear.heads,
    // Resolves when all are there, or not to be had soon.
    async warmCabins() {
      const groups = Object.keys(cabinGroups).filter(group => group !== "metro");
      groups.forEach(group => prepareCabins(group));
      const end = performance.now() + 6000, modes = groups.flatMap(group => cabinGroups[group]);
      while (performance.now() < end && !modes.every(cabinLinked)) await new Promise(resolve => setTimeout(resolve, 50));
    },
  };
}
