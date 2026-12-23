import { carriageFinish as railFinish, chartFinishes, rackSlots } from "./domain/carriage-materials.js";
import { vehicleFinish, coachFinish, steeringParts } from "./domain/vehicle-finishes.js";
import { faceDepthOrigin, headFinish } from "./domain/head-parts.js";
import { mapSpan, verticalSpan } from "./domain/projection.js";
import { exteriorStream, cabinStream } from "./infrastructure/fleet-stream.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { fleetBodies } from "./domain/fleet.js";
import { railShader } from "./rail-shader.js";
import { hingeLane, railGrades } from "./domain/rail-profile.js";
import { ferryLayout } from "./domain/ferry.js";
import { finishStride } from "./domain/coach-doors.js";
import { coachDefines, doorShader } from "./presentation/coach-shader.js";
import { coaches, driverSlot } from "./domain/coach.js";
import { slowing } from "./domain/vehicle-instruments.js";
import { fleetBatches, warmBatch } from "./presentation/fleet-batches.js";
import { cabinWorker, exteriorWorker } from "./cabin-loader.js";
import { compactDevice, textureReadback } from "./device.js";
import { prepareOnce } from "./prepare.js";
import { vehicleProfiles, vehicleFamilies, cabinGroups, streetOpening, deferredOpening, fleetHorizon } from "./domain/fleet-assets.js";
import { fleetCapacity, uploadVehicle, lightInstances, uploadLights } from "./fleet-instances.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import {cabDisplay} from "./cab-display.js";
import {cabLightingGLSL} from "./cab-light.js";
import {ferryDefines,loadTimber,promenade,promenadeGLSL} from "./promenade.js";
import { ferryPose } from "./simulation/ferry-motion.js";
import { coachGrade } from "./domain/coach-grade.js";
import { loadPortraits, portraits, portraitProfile, cabinHair, portraitFragment } from "./portrait.js";
import { selectCoaches, projectCoach } from "./road-light.js";
import { createDeckLight } from "./deck-light.js";
import { cabinRange, detail, detailedTrains, vehicleTier, visitFleet } from "./domain/fleet-detail.js";
import { outsideView } from "./visibility.js";
import { waveTime } from "./look.js";
import { cabPaint } from "./sm5.js";
import { vehicleEnvironment } from "./vehicle-reflections.js";
import { routeCode, digitSurface, signShader, nearbySigns, selectedSign } from "./presentation/vehicle-signs.js";
import { vehiclePortrait } from "./presentation/vehicle-portrait.js";
import { linkCity, compileCity } from "./optics.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { heightAt } from "./terrain.js";
import { daylight, skyEpoch } from "./lighting.js";
import * as T from "three";
import { train as trainLayout } from "./domain/train.js";
import { unpackVehicle, mirrorFleet } from "./fleet-buffers.js";

const steeringVertex = steeringParts.map(id => "coat.a==" + id + ".").join("||");
const bakedCarriage = chartFinishes.map(id => "finish==" + id + ".").join("||");
// Fixed, mipmapped material maps. Generated once and shared by all instances.
const surfaces = [];
function surface(width, height, paint) {
  const slot = { value: null };
  surfaces.push(prepareOnce(() => { slot.value = paintSurface(width, height, paint); }));
  return slot;
}
function paintSurface(width, height, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d", textureReadback ? { willReadFrequently: true } : undefined);
  paint(g);
  const t = new T.CanvasTexture(canvas);
  t.wrapS = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function gradient(g, h, ...stops) {
  const ramp = g.createLinearGradient(0, 0, 0, h);
  stops.forEach((s, i) => ramp.addColorStop(i / (stops.length - 1), s));
  g.fillStyle = ramp;
}
// Seats, rails and the light strip seen through closed coaches across a street.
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
const condenser = surface(256, 512, (g) => {
  g.fillStyle = "#27343e";
  g.fillRect(0, 0, 256, 512);
  for (let h of [128, 384]) {
    g.save();
    g.translate(128, h);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "#626f7b";
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(6, 76, 45, 95);
      g.lineTo(0, 111);
      g.fill();
      g.rotate(Math.PI / 4);
    }
    for (let r = 22; r < 118; r += 9) {
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.lineWidth = r > 103 ? 5 : 3;
      g.strokeStyle = "#96a0ac";
      g.stroke();
    }
    g.fillStyle = "#99a3ae";
    g.fillRect(-2, -115, 4, 230);
    g.fillRect(-115, -2, 230, 4);
    g.beginPath();
    g.arc(0, 0, 17, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
});

// Tail panels start as plain paint. Their artwork follows on demand, so
// the opening map does not wait for something that is a few pixels wide.
let artwork;
function tail(mode, colour) {
  const slot = surface(768, 896, (g) => {
    g.fillStyle = colour;
    g.fillRect(0, 0, 768, 896);
    artwork ??= import("./vehicle-ends.js");
    artwork.then(({ drawEnd }) => {
      drawEnd(g, mode);
      slot.value.needsUpdate = true;
    }, (error) => console.warn("Tail artwork unavailable", error));
  });
  return slot;
}
const busBack = tail("bus", "#eaf1f6"), tramBack = tail("tram", "#04785a");
const digits = digitSurface(surface);
const sign = signShader();
const railFit = railShader(trainLayout.rail);
const paintShader = new T.ShaderMaterial({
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
    trainCab: surface(768, 922, cabPaint),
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
 #ifdef CARRIAGE
 uniform bool faceReady;
 ${portraitProfile}
 varying vec3 restHead;
 flat varying vec2 identity;
 #endif
 #ifdef CABIN
 varying vec3 coachNormal;
 attribute vec4 motion;
 uniform bool faceReady;
 ${portraitProfile}
 varying vec3 restHead;
 flat varying vec2 identity;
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
 #ifdef EMU
 flat varying vec2 roofCast;
 #ifdef CARRIAGE
 varying float acrossView;
 flat varying vec3 carriageRight;
 #endif
 #endif
 flat varying float finish;
 void main(){
 mat4 m=modelMatrix;
 #if defined(USE_INSTANCING) && defined(ROUTE_SIGN)
 service=lineCode;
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
 roofCast=-vec2(dot(m[0].xz,vec2(.72,.54)),dot(m[2].xz,vec2(.72,.54)));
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
 bool head=coat.a>=${headFinish.skin}.&&coat.a<=${headFinish.ear}.;
 float seat=floor(uv.x);
 float seed=fract(seat*.618034+motion.y);
 restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-${faceDepthOrigin});
 float blinkPhase=waveTime*(.217+.093*seed)+seed*31.7;
 identity=vec2(faceIndex(seed),1.-smoothstep(.004,.023,abs(fract(blinkPhase)-.5)));
 if(coat.a==${headFinish.fallback}.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
 if(head&&seat==${driverSlot}.){
   vec2 pivotHead=DRIVER_PIVOT;
   float turn=.049*sin(waveTime*.87+seed*51.)+.104*pow(max(0.,sin(waveTime*.54+seed*7.)),18.);
   mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
   p.xz=pivotHead+rot*(p.xz-pivotHead);
   nn.xz=rot*nn.xz;
 }
 if(coat.a==${coachFinish.passenger}.||(head&&seat<${driverSlot}.)){
   if(seed<.14){gl_Position=vec4(0.,0.,2.,1.);return;}
   float tilt=head?.94:smoothstep(.22,.96,uv.y);
   p.z+=.028*tilt*sin(waveTime*(.81+seed)+seed*31.);
   p.x+=.014*tilt*cos(waveTime*1.52+seed*17.);
 }
 #endif
 #ifdef CARRIAGE
 restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-${faceDepthOrigin});
 float seatSeed=fract(floor(uv.x)*.618034+(${sign.active}?0.:.328));
 float phase=waveTime*(.219+.084*seatSeed)+seatSeed*23.;
 identity=vec2(faceIndex(seatSeed),1.-smoothstep(.004,.023,abs(fract(phase)-.5)));
 if(coat.a==${headFinish.fallback}.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
 if((coat.a>=${headFinish.skin}.&&coat.a<=${headFinish.ear}.)||coat.a==${railFinish.passenger}.){
   if(!${sign.active} && seatSeed<.41){gl_Position=vec4(0.,0.,2.,1.);return;}
   float weight=coat.a==${railFinish.passenger}.?smoothstep(.14,.55,uv.y):1.;
   p.z+=.013*weight*sin(phase*4.);
   p.x+=.008*weight*cos(phase*6.);
 }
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
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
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
 vec4 wp=m*vec4(p,1.);
 N=mat3(m)*nn;
 V=cameraPosition-wp.xyz;
 lateralView=dot(V,m[2].xyz);
 #ifdef CARRIAGE
 acrossView=dot(V,m[0].xyz);
 carriageRight=m[0].xyz;
 #endif
 local=position;mapUV=uv;
 tint=coat.rgb;finish=coat.a;
 #if defined(CABIN) || defined(CARRIAGE)
 finish=floor(coat.a);
 if(coat.a==${headFinish.hair}.&&faceReady){
   ${cabinHair}
 }
 #endif
 #if defined(BUS_BODY) || defined(ARTICULATED) || defined(PREVIEW)
 if(coat.a>=${finishStride}.)finish=mod(coat.a,${finishStride}.);
 #endif
 gl_Position=projectionMatrix*viewMatrix*wp;
 }`,
  fragmentShader: `
 #ifdef DECK
 ${promenadeGLSL}
 uniform highp sampler2DShadow deckDepth;
 uniform mat4 deckProjection;
 #endif
 uniform bool daylight;
 uniform sampler2D stern,interior,panel,condenser,trainCab,busBack,tramBack,digits;
 #ifdef EMU
 uniform sampler2D trainDisplay;
 #ifdef CARRIAGE
 uniform sampler2D instruments;
 uniform bool riding;
 uniform sampler2D carriageLight;
 uniform bool litCarriage;
 varying vec3 restHead;
 flat varying vec2 identity;
 ${portraitFragment}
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
 varying vec3 restHead;
 flat varying vec2 identity;
 ${portraitFragment}
 ${cabLightingGLSL}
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
 varying vec3 tint,N,V,local;
 varying vec2 mapUV;
 varying float lateralView;
 #ifdef EMU
 flat varying vec2 roofCast;
 #ifdef CARRIAGE
 varying float acrossView;
 flat varying vec3 carriageRight;
 #endif
 #endif
 flat varying float finish;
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
 vec3 surroundings(vec3 r,vec3 p,float soft){
   vec2 a=abs(r.xz);
   vec2 hit=(p.zx+r.zx*13./max(vec2(.2),a))*.16;
   vec2 block=smoothstep(-.3,.3,sin(hit)),wing=smoothstep(-.3,.3,sin(hit*2.6+1.7));
   vec2 roof=.09+.09*block+.05*wing;
   float turn=smoothstep(-.2,.2,a.x-a.y);
   vec3 ground=vec3(.006,.007,.01),wall=vec3(.02,.016,.016)+vec3(.07,.036,.015)*exp(-26.*abs(r.y-.04)),sky=vec3(.032,.065,.114);
   if(daylight){
     vec2 lit=max(vec2(0.),-sign(r.xz)*sunRay.xz);
     wall=mix(vec3(.17,.165,.165),vec3(.23,.215,.195),mix(block.y,block.x,turn))*(vec3(.5,.56,.64)*skyLight+1.2*sunLight*mix(lit.y,lit.x,turn));
     ground=vec3(.11,.11,.105)*skyLight;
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
 float gap=0.,grime=0.;
 if(lacquer){
   // Joints and ripples are narrower than a pixel beyond 140 m.
   float side=HALF_WIDTH-abs(local.x);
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
 if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;
 if(finish==9.){
   #ifndef ROUTE_SIGN
   albedo=texture2D(stern,mapUV).rgb;
   albedo*=albedo;
   #endif
 }else if(finish==11.){
   vec2 bars=abs(mapUV*vec2(18.,11.)-vec2(6.5,5.5));
   albedo=mix(vec3(.004,.04,.22),vec3(.92),smoothstep(1.42,1.56,min(bars.x,bars.y)));
 }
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
 vec3 ambient=daylight?vec3(.44,.55,.69)*skyLight*skyLight:vec3(.19,.28,.46);
 vec3 direct=daylight?vec3(.71,.64,.53)*sunLight:vec3(.43,.36,.25);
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
 ambient*=1.-.53*ceiling-.45*bridge;
 if(!daylight){
   float glow=length(vec3(side.x,h,side.y)-DECK_LAMP);
   ambient+=vec3(.82,.53,.23)*exp(-1.28*glow);
 }
 #endif
 vec3 c=albedo*(ambient*(.87+.28*n.y)+direct*key)*ao;
 #if !defined(PREVIEW) && !defined(DECK)
 if(!daylight)c+=localLamp(cameraPosition-V,n,v,.92)*(albedo*.87+.04)*ao;
 #endif
 float spec=max(0.,dot(r,sun))*beam;
 #ifdef DECK
 if(finish==${vehicleFinish.matte}.)spec*=.1;
 #endif
 c+=vec3(.69,.75,.81)*(daylight?sunLight:vec3(.3))*pow(spec,58.)*.6;
 if(finish==${vehicleFinish.glazing}. || finish==${vehicleFinish.window}. || finish==5. || glassFraction>.001){
   #ifdef GLAZING
   // Keep the synthetic fallback diffuse while the four horizontal
   // faces resolve, or when the adaptive quality floor suspends capture.
   vec3 env=surroundings(r,cameraPosition-V,.07);
   #else
   vec3 env=surroundings(r,cameraPosition-V,.07);
   #endif
   #ifdef GLAZING
   float incidence=abs(dot(v,n));
   float edgeFade=pow(1.-clamp(incidence,0.,1.),3.);
   float strip=pow(max(0.,dot(r,sun)),98.);
   vec3 tintGlass=daylight?vec3(.015,.044,.061):vec3(.006,.014,.026);
   vec3 shine=env*(daylight?.72:.194);
   float alpha=(daylight?.46:.275)+.39*edgeFade;
   if(!gl_FrontFacing){alpha=.73;shine*=.29;}
   bool onboard=${sign.active} && length(V)<1.9 && !gl_FrontFacing;
   if(onboard){alpha=.085+.14*edgeFade;shine*=.24;}
   vec3 coated=tintGlass+shine*(.47+.53*edgeFade)+strip*.31*beam;
   #if defined(ARTICULATED) || defined(BUS_BODY)
   // Trace the inner pane back to the opposite ceiling diffuser. The
   // reflection stays with the cabin as the scenery moves past the lens.
   if(onboard && !rear && abs(n.y)<.2 && abs(local.x)>1.){
     float across=max(.12,incidence);
     vec3 tubeMount=CEILING_LIGHT;
     float reach=abs(local.x)+tubeMount.x;
     float y=h-v.y*reach/across;
     float z=local.z-lateralView*reach/(length(V)*across);
     #ifdef ARTICULATED
     float bay=abs(mod(z+(CAR_LENGTH*.5),CAR_LENGTH)-(CAR_LENGTH*.5));
     #else
     float bay=abs(z);
     #endif
     float inside=1.-smoothstep(tubeMount.z-.15,tubeMount.z,bay);
     float d=abs(y-tubeMount.y);
     float tube=1.-smoothstep(.013,.041,d);
     float glow=1.-smoothstep(0.,.21,d);
     coated+=inside*vec3(1.,.84,.63)*(daylight?.45:1.28)*(.55*tube+.15*glow);
   }
   #endif
   #ifdef EMU
   if(!gl_FrontFacing){
     // Reflect the ceiling lamps and luggage shelves in the inner glazing.
     float across=max(.05,abs(dot(n,v)));
     float slope=-v.y/across;
     float y=h+slope*1.59;
     float z=local.z-lateralView/max(.01,length(V)*across)*1.59;
     float led=(1.-smoothstep(.021,.055,abs(y-2.95)))*(1.-smoothstep(.43,.49,abs(fract(z/1.69)-.5)));
     float rack=1.-smoothstep(.018,.056,abs(h+2.6*slope-2.68));
     float film=exp(-abs(y-2.91)*3.);
     coated+=vec3(1.,.823,.614)*(.5*led+.13*rack+.093*film);
     alpha+=daylight?.04:.17;
   }
   #endif
   if(rear)coated+=albedo*.25;
   // Windscreen frit and a graduated tint under the destination hood.
   #ifdef ARTICULATED
   bool screen=local.z < -14.;
   #else
   bool screen=local.z < -6.4;
   #endif
   #ifdef EMU
   screen=false;
   if(!gl_FrontFacing){alpha=.136+.24*edgeFade;shine*=.52;}
   else alpha=(daylight?.405:.257)+.38*edgeFade;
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
   return;
   #endif
   vec2 cabinUV=vec2((local.z-.74*lateralView/length(V))/8.9,(h-1.42)/1.31);
     vec3 cabin=texture2D(interior,cabinUV).rgb;
   cabin*=cabin;
   vec3 light=daylight?vec3(.42,.54,.64):vec3(1.,.73,.42);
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
   #endif
 }
 #if defined(PANEL) && !defined(GLAZING)
 else if(lacquer){
   // Two layers: pigment below, clear coat on top. Rubber and tyres keep
   // only a trace of the upper layer.
   float metal=finish==${coachFinish.wheel}.?smoothstep(.08,.3,tint.g):0.;
   float dull=finish==${vehicleFinish.rubber}.||finish==${coachFinish.wheel}.?.12+metal:1.;
   float coat=(.04+.4*fres+.4*metal)*dull*(1.-.75*grime)*(1.-gap)*(n.y>.6&&h>3.?.35:1.);
   // The coat adds to the paint. Only a shallow glance hides pigment.
   c=c*(1.-.7*coat)+surroundings(r,cameraPosition-V,.045+.3*metal)*coat*(daylight?1.35:2.5);
   c+=vec3(1.,.95,.87)*(daylight?sunLight:vec3(.12))*pow(spec,900.)*3.*dull*(1.-grime);
 }
 #endif
 else c+=vec3(.6,.79,1.)*(.018+.12*fres)*smoothstep(-.28,.56,r.y);
 #ifdef CABIN
 if((finish>=${vehicleFinish.matte}. && finish<=${coachFinish.passenger}.)||finish>=${headFinish.skin}.){
   if(faceReady&&finish==${headFinish.skin}.){
     // Preserve the base complexion through the transition at the jaw.
     // The neutral values approximate the cheeks on the portrait sheet.
     vec3 neutral=cheekColour(identity.x);
     vec3 detail=complexion(restHead,neutral,identity)/neutral;
     albedo*=pow(clamp(detail,vec3(.07),vec3(1.68)),vec3(1.87));
   }
   vec3 fill=daylight?vec3(.68,.76,.82)*skyLight:vec3(1.,.844,.63);
   float lightBar=1.-smoothstep(.0,.83,abs(abs(local.x)-.59));
   float falloff=smoothstep(.88,2.5,h);
   float diffuse=.57+.32*n.y+.24*falloff+.19*lightBar;
   c=albedo*fill*diffuse;
   if(daylight)c+=albedo*key*.23;
   if(finish==${headFinish.skin}.||finish==${headFinish.ear}.||finish==${coachFinish.hand}.) {
     c*=vec3(1.09,1.08,1.06);
     if(!daylight)c+=albedo*vec3(.14,.211,.342)*max(0.,-n.y+.34);
   }
   c=insideLight(c,albedo,local,n,v,key,finish);
   if(finish==${headFinish.hair}.) {
     // Group fibres into locks that curl away from the crown. Attenuate
     // each frequency separately as its period drops below two pixels.
     #ifdef ARTICULATED
     float sweep=-1.;
     #else
     float sweep=1.;
     #endif
     float t=local.y-2.067;
     float u=local.x+sweep*(.49*t+2.7*t*t)+.002*sin(111.*local.y);
     float phase=491.*u+1.8*sin(165.*u)+.67*sin(394.*u+local.y*92.);
     float fine=1210.*u+2.*sin(phase);
     float locks=sin(phase)*(1.-smoothstep(.95,3.8,fwidth(phase)));
     float fibre=sin(fine)*(1.-smoothstep(.95,3.8,fwidth(fine)));
     float satin=pow(max(0.,dot(normalize(coachNormal),normalize(vec3(.24,.56,-1.)))),12.);
     c*=.71+.135*locks+.215*fibre+.22*max(0.,n.y);
     c+=vec3(.018,.016,.014)*satin*(1.+.44*locks+.57*fibre);
   }
   if(finish==${headFinish.skin}. && faceReady){
     // Preserve contrast in the eye sockets through tinted laminated glass.
     float x=abs(restHead.x), y=restHead.y;
     float eye=1.-smoothstep(.003,.010,abs(y-1.665));
     eye*=1.-smoothstep(.008,.018,abs(x-.032));
     eye*=smoothstep(.06,.099,restHead.z)*(1.-identity.y);
     c*=1.-.33*eye;
     vec2 shine=vec2(restHead.x-sign(restHead.x)*.032+.002,y-1.667);
     c+=vec3(.55,.64,.76)*eye*(1.-smoothstep(.0005,.0018+fwidth(y)*.44,length(shine)));
   }
   if(finish==${coachFinish.diffuser}.){
     c=albedo*(daylight?1.:1.55);
     if(riding&&${sign.active}&&h<2.1&&coachNormal.z>.71){
       #ifdef ARTICULATED
       float band=abs(local.x)<.21?2.:local.x>0.?1.:0.;
       #else
       float band=local.x>.44?2.:0.;
       #endif
       vec2 q=vec2(mapUV.x,(2.-band+mapUV.y)/3.);
       vec3 lcd=texture2D(instruments,q).rgb;
       c=lcd*lcd*(daylight?1.06:.86)+vec3(.003,.008,.012);
       c+=vec3(.024,.037,.052)*pow(1.-abs(dot(v,n)),2.);
     }
   }
   if(finish==${coachFinish.grip}.){
     // Brushed grab rail. Broad window and narrow ceiling reflections.
     float sky=smoothstep(-.4,.15,r.y);
     float strip=1.-smoothstep(.025,.11,abs(r.y-.67));
     float sill=1.-smoothstep(.04,.19,abs(r.y+.26));
     float collar=smoothstep(1.74,1.752,h);
     c=fill*(vec3(.055,.058,.062)+sky*albedo*.56+strip*.48+sill*.14+.22*fres)*collar;
   }
   if(finish==${coachFinish.pad}.){
     // Woven two-tone lozenges. Fade threads below pixel resolution.
     vec2 q=vec2(local.x+local.y,local.x-local.y);
     vec2 yarn=q*1440.;
     float thread=(1.-smoothstep(1.,3.,length(fwidth(yarn))))*sin(yarn.x)*sin(yarn.y);
     vec2 motif=q*30.;
     float mark=length(fract(motif)-.5);
     float dotAA=min(.18,length(fwidth(motif)));
     c*=.93+.26*thread;
     c+=fill*.08*(1.-smoothstep(.085-dotAA,.14+dotAA,mark))*(1.-smoothstep(.06,.18,dotAA));
   }
   if(finish==${coachFinish.floor}.){
     // Scuffed rubber aisle, warmer reflection below each light strip.
     float x=abs(local.x), groove=abs(fract(local.z*.71)-.5);
     float joint=1.-smoothstep(.0008,.0018+fwidth(groove),groove);
     float wear=1.-smoothstep(.07,.38,x);
     float bar=exp(-19.*abs(x-.59));
     c=c*(.55+.45*wear-.21*joint)+vec3(.034,.031,.027)*bar*fres;
   }
   if(finish==${coachFinish.moulding}. || finish==${coachFinish.upholstery}.){
     // UV derivatives convert each face to metres without another
     // attribute. Keep the 2 mm rolled edges stable at grazing angles.
     vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
     float det=abs(du.x*dv.y-du.y*dv.x);
     vec3 dx=dFdx(local), dy=dFdy(local);
     vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
     vec2 edge=min(mapUV,1.-mapUV)*size;
     float d=min(edge.x,edge.y);
     float aa=max(.0006,.6*fwidth(d));
     if(finish==${coachFinish.moulding}.){
       float lip=1.-smoothstep(.0012-aa,.0012+aa,d);
       float bevel=min(1.,.0018/aa)*lip;
       float glint=edge.y<edge.x ? mapUV.y : .39;
       c+=vec3(.042,.051,.06)*bevel*(glint-.19);
       if(min(size.x,size.y)>.11){
         // Recessed fasteners at the corners of service panels.
         float radius=length(edge-.012);
         float screw=1.-smoothstep(.004-aa,.004+aa,radius);
         c=mix(c,vec3(.009)+.047*step(.012,edge.y)*smoothstep(.001,.002,abs(edge.x-edge.y)),screw*min(1.,.002/aa));
       }
     }else{
       float seam=1.-smoothstep(.0008,.0016+aa,abs(d-.009));
       c*=1.-.56*seam*min(1.,.002/aa);
       vec2 weave=vec2(local.x+local.y,local.y-local.x)*187.;
       c*=1.+.17*sin(weave.x)*sin(weave.y)*(1.-smoothstep(1.,3.,length(fwidth(weave))));
     }
   }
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
    float count=1.+step(.5,service.y)+step(.5,service.z)+step(.5,service.w);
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
 if(finish>=${railFinish.lining}. || (finish>=${headFinish.skin}.&&finish<=${headFinish.ear}.)){
   if(finish==${headFinish.skin}. && faceReady){
     vec3 neutral=cheekColour(identity.x);
     albedo*=pow(clamp(complexion(restHead,neutral,identity)/neutral,vec3(.07),vec3(1.68)),vec3(1.87));
   }
   vec3 p=local;
   float x=abs(p.x);
   float ceiling=1.-smoothstep(.0,1.63,x);
   float edge=1.-smoothstep(1.18,1.53,x);
   float up=smoothstep(.86,2.88,h);
   float panel=abs(fract(p.z/1.69)-.5);
   float warmth=(.44+.33*up+.14*n.y+.18*ceiling)*(1.-.16*smoothstep(.36,.5,panel)*up);
   float shadow=1.-.28*smoothstep(1.21,1.48,x);
   shadow*=1.-.27*exp(-abs(h-2.67)*7.)*smoothstep(.97,1.37,x);
   shadow*=1.-.32*exp(-abs(h-1.58)*12.)*smoothstep(1.24,1.48,x);
   vec3 indirect=mix(vec3(.24,.275,.34),vec3(.44,.49,.59),edge);
   vec3 lit=vec3(1.,.817,.614)*warmth*(daylight?.54:1.)+indirect*(daylight?.9:.34);
   // Ray-traced visibility is stored in the undeformed carriage frame.
   // Preserve the dynamic solar patch, passengers and emissive fittings.
   bool baked=litCarriage&&(${bakedCarriage});
   if(baked){
     vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
     vec3 skylight=energy.x*vec3(.89,1.04,1.27);
     vec3 lamp=energy.y*vec3(1.,.844,.677);
     lit=daylight?1.31*skylight+.47*lamp:1.55*lamp+.12*skylight;
     shadow=.95+.05*shadow;
   }
   vec3 surface=albedo;
   if(finish==${railFinish.floor}.){
     float aisle=1.-smoothstep(.18,.37,abs(p.x-.235));
     float lampDistance=abs(p.x-2.08*acrossView/max(.1,V.y));
     float glint=exp(-lampDistance*5.7);
     float floorGrain=sin(177.*p.x+85.*p.z)*sin(p.z*212.-67.*p.x);
     surface*=1.+.055*floorGrain*(1.-smoothstep(.004,.012,length(fwidth(p.xz))));
     if(!baked){
       surface*=.43+.58*aisle;
       shadow*=.53+.47*aisle;
     }
     lit+=vec3(.68,.53,.39)*glint;
   }
   if(finish==${railFinish.upholstery}.||finish==${railFinish.headrest}.){
     vec2 weave=vec2(p.x,h+p.z)*116.;
     float fade=1.-smoothstep(.2,.82,length(fwidth(weave)));
     float thread=sin(weave.x*6.28)*sin(weave.y*6.28);
     surface*=1.+.139*thread*fade;
     if(!baked)surface*=.65+.35*smoothstep(1.28,1.62,h);
     float centre=abs(fract((p.x+(p.x<.18?.29:-.755))/.47+.5)-.5);
     shadow*=1.-.29*smoothstep(.39,.5,centre);
     if(finish==${railFinish.upholstery}.)shadow*=1.-.44*exp(-15.*abs(h-1.809))*(1.-smoothstep(.28,.37,centre));
   }
   if(finish==${railFinish.threshold}.){
     vec2 grid=p.xz*48.;
     float d=length(fract(grid)-.5);
     float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
     surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
   }
   if(finish==${railFinish.partition}.){
     vec2 q=vec2(x-1.189,h-2.32);
     float seam=max(abs(q.x)-.172,abs(q.y)-.281);
     surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
     float latch=length(vec2(q.x-.128,q.y));
     surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
     surface*=.7+.3*smoothstep(.637,.74,x);
   }
   if(finish==${railFinish.metal}.)lit*=.21+.84*abs(r.y)+.81*fres;
   if(finish==${railFinish.passenger}.||finish==${headFinish.skin}.||finish==${headFinish.hair}.){
     shadow*=.76+.24*n.y+.13*abs(dot(n,v));
     shadow*=.6+.4*smoothstep(1.3,1.81,h);
   }
   if(finish==${railFinish.grille}.){
     float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
     surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
   }
   if(finish==${railFinish.rack}. && abs(n.y)>.3 && abs(fract(p.z*${rackSlots.frequency.toFixed(6)})-.5)<${rackSlots.halfGap} && x<${rackSlots.edge})discard;
   if(finish==${railFinish.bellows}.)surface*=.78+.22*cos(p.z*56.);
   if(daylight){
     // Ray to the sun meets the side glazing or the solid roof.
     float rise=(1.59+sign(roofCast.x)*p.x)/max(.001,abs(roofCast.x));
     float hit=h+rise;
     float pane=1.-smoothstep(.47,.57,abs(hit-2.191));
     float stanchion=abs(fract((p.z-roofCast.y*rise+.29)/2.055+.5)-.5);
     float sunPatch=pane*smoothstep(.027,.058,stanchion);
     lit+=vec3(.89,.99,1.21)*(.12*smoothstep(.32,1.5,x)+2.12*key*sunPatch);
   }
   c=surface*lit*shadow;
   if(finish==${headFinish.hair}.){
     float sweep=local.x+.18*local.y+.008*sin(19.*local.y);
     float lock=sin(367.*sweep+sin(595.*sweep))*(1.-smoothstep(.003,.011,fwidth(sweep)));
     c*=.53+.15*lock+.29*max(0.,n.y);
     c+=vec3(.034,.031,.028)*pow(max(0.,dot(n,normalize(vec3(.39,.75,.49)))),7.);
   }
   if(finish==${railFinish.headrest}.||finish==${railFinish.metal}.){
     // The long centre lamp produces a line highlight on headrest vinyl
     // and a sharper reflection along the polished metal hand loops.
     vec2 axis=normalize(vec2(-p.x,2.947-h)+.0001);
     float alignment=dot(vec2(dot(r,carriageRight),r.y),axis);
     float band=pow(max(0.,alignment),finish==${railFinish.headrest}.?13.:38.);
     c+=vec3(.53,.452,.347)*band*(finish==${railFinish.headrest}.?.26:1.04)+vec3(.12,.109,.105)*fres;
     if(finish==${railFinish.headrest}.){
       float top=1.-smoothstep(.0,.053,abs(h-2.059));
       c+=vec3(.039,.022,.018)*top;
     }
   }
   if(finish==${railFinish.lamp}.){
     float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
     c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
   }
   if(finish==${railFinish.monitor}.){
     vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
     vec3 screen=texture2D(instruments,q).rgb;
     c=${sign.active} && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
     c+=.02*fres;
   }
   if(finish==${railFinish.destination}.)c=${sign.active}?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);
 }
 #endif
 #ifndef PREVIEW
 // Blend distant silhouettes into the same marine haze as the streets.
 float airDistance=length(V.xz);
 float mist=(1.-exp2(-.00042*airDistance))*smoothstep(165.,550.,airDistance);
 vec3 horizon=daylight?skyAway*mix(vec3(1.),skyAway,skyParams.y):vec3(.122,.196,.321);
 c=mix(c,horizon,mist*(1.-.72*smoothstep(.45,.94,v.y)));
 #endif
 gl_FragColor=vec4(c,1.);
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 #ifndef PREVIEW
 if(daylight&&skyParams.y>0.){
   // Match the low-sun veil that airlight lays over the street.
   float facing=pow(max(0.,dot(-v,sun)),6.);
   float level=1.-smoothstep(.2,.8,abs(v.y));
   float veil=1.-exp2(-airDistance*skyParams.y*level*(.0006+.0036*facing));
   float toward=max(0.,dot(normalize(-v.xz),normalize(sunRay.xz)));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(skyAway,skyGlow,toward*toward),veil);
 }
 #endif
 }`,
});
// One transparent draw for contact shadows, dipped beams and rear light spill.
function roadLight(scene) {
  const geometry = new T.PlaneGeometry(1, 1, 1, 6).rotateX(-Math.PI / 2);

  const material = new T.ShaderMaterial({
    uniforms: { daylight },
    transparent: true,
    depthWrite: false,
    vertexShader: `
  ${railFit}
  attribute vec2 footprint;
  varying vec2 offset;
  varying float halfLength, lightWeight;
  varying vec2 contactProfile;
  varying vec2 sunCast;
  void main(){
   float depth=length(instanceMatrix[2].xyz);
   halfLength=depth*.5-12.;
   lightWeight=1.-smoothstep(575.,845.,distance(cameraPosition,instanceMatrix[3].xyz));
   vec2 fall=sunThrow()*3.27;
   vec3 shadow=vec3(fall.x,0.,fall.y);
   sunCast=vec2(dot(shadow,instanceMatrix[0].xyz)/12.,dot(shadow,instanceMatrix[2].xyz)/depth);
   vec3 p=position;
   contactProfile=footprint;
   if(footprint.y>.5){
     if(abs(p.z)<.49)p.z*=3.*halfLength/depth;
     float z=p.z*depth;
     p.x+=railShift(railPair(offsets,z),z)/12.;
     p.y+=railShift(railPair(grades,z),z);
   }
   offset=vec2(position.x*12.,p.z*depth);
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
  }`,
    fragmentShader: `
  uniform bool daylight;
  varying vec2 offset;
  varying float halfLength, lightWeight;
  varying vec2 contactProfile;
  varying vec2 sunCast;
  void main(){
   float x=abs(offset.x),z=offset.y;
   float rail=contactProfile.y;
   float width=contactProfile.x-rail*.26*smoothstep(halfLength-2.,halfLength,abs(z));
   float ao=1.-smoothstep(.0,1.05,length(max(vec2(x-width+.17,abs(z)-halfLength+.25),vec2(0.))));
   float f=-z-halfLength;
   float beam=smoothstep(-.05,.5,f)*(1.-smoothstep(1.,11.,f))*(1.-smoothstep(.0,.85+max(f,0.)*.36,abs(x-.89)));
   // Elevated rear markers cast only a faint spill beyond the coupler.
   float tail=exp(-length(vec2(x-.95,z-halfLength-.55*rail)*vec2(1.8,1.1)))
              *mix(1.,.24*smoothstep(-.35,.72,z-halfLength),rail);
   if(daylight){
     // Sweep the body footprint along the light vector to meet the road.
     vec2 halfBody=vec2(width,halfLength);
     vec2 q=offset-sunCast*.5;
     vec2 boxDist=abs(q)-halfBody-abs(sunCast)*.5;
     vec2 axis=vec2(-sunCast.y,sunCast.x)/max(.001,length(sunCast));
     float diagonal=abs(dot(q,axis))-dot(abs(axis),halfBody);
     float edge=max(diagonal,max(boxDist.x,boxDist.y));
     float shadeCoverage=(1.-smoothstep(-.19,.25,edge))*min(1.,sunLight.r);
     gl_FragColor=vec4(.055,.105,.17,lightWeight*(.48*shadeCoverage+ao*(.76-.38*shadeCoverage)));
     return;
   }
   vec3 color=mix(vec3(.008,.015,.037),vec3(.76,.87,1.),smoothstep(0.,.26,beam));
   color+=vec3(.95,.06,.012)*tail;
   gl_FragColor=vec4(color,lightWeight*(ao*.79+beam*.48+tail*.36));
  }`,
  });
  const mesh = new T.InstancedMesh(geometry, material, fleetCapacity);
  lightInstances(mesh);
  warmBatch(mesh);
  scene.add(mesh);
  return mesh;
}

export function fleet({ scene, renderer, card, receiveCrowd, receiveCars, doors, wheels, quality }) {
  const effects = roadLight(scene),
    lightTransform = new T.Object3D();
  const paints = {};
  for (const [mode, layout] of Object.entries(coaches)) {
    const paint = paintShader.clone();
    paint.uniforms = paintShader.uniforms;
    paint.defines = coachDefines(layout);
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
    EMU: 1, ROUTE_SIGN: 1, HALF_WIDTH: "1.6", CAR_LENGTH: "1e4", PANEL: "vec3(1.94,0.,1.49)",
  };
  const { uniforms: deckLight, shade: shadeDeck } = createDeckLight();
  const vesselPaint = paintShader.clone();
  vesselPaint.uniforms = { ...paintShader.uniforms, ...promenade, ...deckLight };
  vesselPaint.defines = ferryDefines(ferryLayout);
  const obj = new T.Object3D();
  // Build once off the animation thread. Until a pair is ready the
  // existing closed model keeps the whole fleet visible and selectable.
  const dashboard=cabDisplay();
  const signs = nearbySigns();
  paintShader.uniforms.nearbyDisplay = { value: signs.texture };
  const camera = new T.OrthographicCamera();
  const batches = fleetBatches({
    scene, dashboard,
    link: staging => linkCity(renderer, staging, camera, quality(), scene),
    paint(mode, near) {
      if (surfaces.length) {
        for (const ensure of surfaces) ensure();
        surfaces.length = 0;
      }
      if (vehicleProfiles[mode].family === "rail") return trainPaint;
      if (vehicleProfiles[mode].deck && near) {
        loadTimber();
        return vesselPaint;
      }
      return paints[mode] ?? paintShader;
    },
  });
  const { batch } = batches;
  const cabinLinked = mode => batches.has(mode, detail.interior);
  const exteriors = exteriorStream({
    spawn: exteriorWorker,
    preloaded: globalThis.__hslShell,
    receive(data) {
      const { mode, parts } = data;
      if (mode !== "cars" && mode !== "pedestrians") return batches.offerShell(data);
      const models = { near: unpackVehicle(parts.near), far: unpackVehicle(parts.far) };
      if (mode === "cars") receiveCars(models);
      else {
        receiveCrowd(models);
        performance.mark("hsl-crowd");
      }
    },
  });
  globalThis.__hslShell = null;
  const prepareCabins = cabinStream({spawn: cabinWorker, receive: batches.install});
  const syncDisplay = selectedSign(paintShader.uniforms.frontDisplay, trainPaint.uniforms.trainDisplay);
  const show = vehiclePortrait({
    renderer, card, paintShader,
    geometry: mode => batch(mode, detail.exterior).geometry,
  });
  const zero = trainLayout.rail.stations.map(() => 0), grades = zero.slice();
  function fit(mesh, offsets) {
    mesh.geometry.attributes.offsets.setXYZW(mesh.count, ...offsets);
    mesh.geometry.attributes.grades.setXYZW(mesh.count, ...grades);
  }
  // Link remaining silhouettes separately from the opening street view.
  if (renderer.extensions.has("KHR_parallel_shader_compile")) {
    for (const mode of deferredOpening) {
      prepareOnce(() => {
        if (batches.has(mode, detail.distant)) return;
        const mesh = batch(mode, detail.distant);
        mesh.visible = false;
        mesh.userData.linking = true;
        compileCity(renderer, mesh, camera, quality(), scene).finally(() => {
          mesh.userData.linking = false;
        });
      });
    }
  }
  // Link distant fleet variants separately before the first feed batch.
  // Empty batches upload once, then stay hidden until a vehicle is in view.
  if (compactDevice() && renderer.extensions.has("KHR_parallel_shader_compile")) {
    for (const mode of streetOpening)
      prepareOnce(() => {
        const mesh = batch(mode, detail.distant);
        if (!renderer.properties.has(mesh.material))
          renderer.compileAsync(mesh, camera, scene).then(() => {
            if (renderer.properties.has(mesh.material))
              renderer.properties.get(mesh.material).currentProgram?.getUniforms();
          }).catch(() => {});
      });
  }
  const grade = { slope: -0, bank: -0, level: -0 };
  const tiers = new WeakMap();
  const reach = new T.Sphere(), view = new T.Frustum(), vp = new T.Matrix4();
  const forward = new T.Vector3();
  function draw({ vehicles, selected, x, z, dist, mount, lens, regional, hidePreview, path, instrumentTime, priority }) {
    if (lens) view.setFromProjectionMatrix(vp.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse));
    if (dist < cabinRange) loadPortraits();
    // Interiors are only drawn within roughly 100 m. Leave headroom for
    // an approach without building seats and cab shaders on the opening map.
    const streetGroup = vehicleFamilies.coach.cabin;
    if (dist < 500 || selected || lens?.position.y < 130) prepareCabins(streetGroup);
    const selectedGroup = vehicleProfiles[selected?.mode]?.cabin;
    if (selectedGroup && selectedGroup !== streetGroup) prepareCabins(selectedGroup);
    const family = vehicleProfiles[selected?.mode]?.family;
    const display = syncDisplay(selected, family);
    show(selected, family, display, daylight.value, hidePreview);
    if (regional) return dashboard.update(null);
    signs.begin();
    const eye = lens?.position;
    const railDetail = detailedTrains(vehicles, {
      selected, eye: eye ?? {x,z}, range: dist, seated: mount?.interior,
      forward: mount?.interior ? lens?.getWorldDirection(forward) : undefined,
    });
    let instrumentVehicle = null;
    const lensScale = lens ? verticalSpan(lens.fov) / mapSpan : 1;
    const nearby = selectCoaches(vehicles, selected, x, z, dist, eye);
    effects.count = 0;
    let trainEffects = 0;
    deckLight.shipCenter.value.set(0, -100, 0);
    for (const mesh of batches.values()) {
      mesh.count = 0;
    }
    if (dist <= 5800) visitFleet(vehicles, selected, v => {
      const profile = vehicleProfiles[v.mode];
      const length = fleetBodies[v.mode].length;
      const dx = v.x - (eye?.x ?? x), dz = v.z - (eye?.z ?? z);
      const horizontal2 = dx * dx + dz * dz;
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
      const base = heightAt(v.x, v.z);
      const d = Math.sqrt(horizontal2 + ((eye?.y ?? base + dist) - base - 2) ** 2);
      if (cull && d > 85) {
        reach.center.set(v.x, base + 2, v.z);
        reach.radius = length * .5 + 21;
        if (!view.intersectsSphere(reach)) return;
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
      if (mesh.count >= mesh.instanceMatrix.count) return;
      if (open) {
        mesh.loadLight?.();
        if (v === selected && (rail || mount?.interior)) instrumentVehicle = v;
      }
      const yaw = (-v.angle * Math.PI) / 180;
      let level = base,
        slope = 0,
        bank = 0;
      const offsets = v.railOffsets ?? zero;
      if (rail) {
        railGrades(trainLayout.rail, v, heightAt, level, Math.sin(yaw), Math.cos(yaw), grades);
      } else if (profile.deck) {
        ({ level, slope, bank } = ferryPose(v, waveTime.value));
      } else if (d < 1050) {
        ({ slope, bank, level } = coachGrade(
          v,
          yaw,
          fleetBodies[v.mode].length,
          heightAt,
          level,
          grade,
        ));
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
      const braking = slowing(v);
      if (nearby.includes(v))
        projectCoach(v, yaw, level, slope, bank, coaches[v.mode], braking);
      else if (d < 850 && profile.surface !== "water" && effects.count < effects.instanceMatrix.count) {
        effects.geometry.attributes.footprint.setXY(effects.count,
          fleetBodies[v.mode].width / 2, rail ? 1 : 0);
        lightTransform.position.set(v.x, level + 0.12, v.z);
        lightTransform.rotation.copy(obj.rotation);
        lightTransform.scale.set(12, 1, 24 + fleetBodies[v.mode].length);
        lightTransform.updateMatrix();
        if (rail) {
          fit(effects, offsets);
          trainEffects = effects.count + 1;
        }
        effects.setMatrixAt(effects.count++, lightTransform.matrix);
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
        routeCode(mesh.geometry.attributes.lineCode, mesh.count, v.line, braking, v === selected);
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
      mesh.setMatrixAt(mesh.count++, obj.matrix);
    });
    dashboard.update(instrumentVehicle, path, instrumentTime, priority);
    effects.visible = effects.count > 0 || !effects.userData.resident;
    uploadLights(effects, trainEffects);
    for (const mesh of batches.values()) {
      const { count, glazing } = mesh;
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
    // Link signed exteriors alongside the skyline.
    prepareOpening() {
      for (const mode of streetOpening) batch(mode, detail.distant);
    },
    openingLandmarks: exteriors.landmarks,
    warmCabins() {
      for (const group of Object.keys(cabinGroups)) prepareCabins(group);
    },
  };
}
