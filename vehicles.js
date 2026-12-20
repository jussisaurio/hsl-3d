import {doorShader,finishStride} from "./coach-doors.js";
import { coaches, driverSlot, axleHeight } from "./domain/coach.js";
import { slowing } from "./vehicle-instruments.js";
import { aperture } from "./bus-door-motion.js";
import { clipCarriage } from "./carriage-view.js";
import { cabinWorker } from "./cabin-loader.js";
import { compactDevice, textureReadback } from "./device.js";
import { prepareOnce } from "./prepare.js";
import {carriageLighting} from "./carriage-light.js";
import {detailedTrains} from "./carriage.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import {cabDisplay} from "./cab-display.js";
import {cabLighting, cabLightingGLSL} from "./cab-light.js";
import {loadTimber,promenade,promenadeGLSL} from "./promenade.js";
import { ferryPose } from "./ferry-motion.js";
import { coachGrade } from "./cab-view.js";
import { loadPortraits, portraits, portraitFragment } from "./portrait.js";
import { selectCoaches, projectCoach } from "./road-light.js";
import { steering, updateWheel } from "./wheel-motion.js";
import { shadeDeck, deckLight } from "./deck-light.js";
import { fleetTier, outsideView } from "./visibility.js";
import { waveTime } from "./look.js";
import { cabPaint } from "./sm5.js";
import { vehicleEnvironment } from "./vehicle-reflections.js";
import { alphabet, routeCode } from "./vehicle-shell.js";
import { drawEnd } from "./vehicle-ends.js";
import { cityCompileTarget, compileCity, displayMaterial, renderPortrait } from "./optics.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { heightAt } from "./terrain.js";
import { daylight, sunset, directSunGLSL, sunsetAirGLSL } from "./lighting.js";
import * as T from "three";
import { trainLength } from "./station.js";
import { specs, model } from "./vehicle-model.js";
import { indexVehicle, unpackVehicle, uploadInstances, mirrorFleet, mirrorRadius } from "./fleet-buffers.js";
export { dimensions } from "./vehicle-model.js";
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
const interior = surface(1024, 256, (g) => {
  gradient(g, 256, "#616268", "#a09e88", "#555c64", "#1b232f");
  g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 6; i++) {
    const x = (i * 1024) / 6;
    g.fillStyle = "#26323c";
    g.fillRect(x + 4, 58, 162, 136);
    gradient(g, 160, "#273c54", "#435d72", "#1f2636");
    g.fillRect(x + 10, 65, 150, 120);
    g.fillStyle = "#ead291";
    g.fillRect(x + 18, 42, 6, 168);
    g.fillStyle = "#fff6d6";
    g.fillRect(x + 5, 9, 156, 12);
    for (let j = 0; j < 2; j++) {
      const a = x + 39 + j * 73;
      if ([1, 4, 8].includes(i * 2 + j)) {
        g.fillStyle = "#28252a";
        g.beginPath();
        g.ellipse(a + 25, 119, 21, 26, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(a + 25, 183, 37, 48, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = "#101f33";
      g.beginPath();
      g.roundRect(a, 162, 59, 101, 12);
      g.fill();
      g.fillStyle = "#396a91";
      g.beginPath();
      g.roundRect(a + 4, 166, 51, 101, 9);
      g.fill();
      g.fillStyle = "#8ca1ab";
      g.fillRect(a + 12, 161, 34, 6);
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
  gradient(g, 128, "#007dc5", "#0093df", "#0068b3", "#005396");
  g.fillRect(0, 0, 2048, 128);
  g.fillStyle = "#eaf4fb";
  g.beginPath();
  g.moveTo(1320, 0);
  g.bezierCurveTo(1470, 0, 1500, 130, 1650, 130);
  g.lineTo(2048, 130);
  g.lineTo(2048, 0);
  g.fill();
  g.fillStyle = "#0e2b4955";
  for (let x = 14; x < 2048; x += 226) {
    g.fillRect(x, 0, 3, 128);
    g.fillRect(x + 175, 18, 28, 5);
  }
  for (let i = 0; i < 8; i++) {
    g.fillStyle = "#254663";
    g.fillRect(1840, 17 + i * 10, 158, 5);
  }
  g.strokeStyle = "#fff";
  g.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.ellipse(663, 61, 44, 19, (i * Math.PI) / 3, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = "#fff";
  g.font = "bold 51px Arial";
  g.fillText("HSL", 720, 78);
  g.fillStyle = "#0c223d";
  g.fillRect(0, 112, 2048, 16);
  g.fillStyle = "#ffc03b";
  for (let x = 85; x < 2048; x += 610) g.fillRect(x, 87, 28, 8);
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

const busBack = surface(768, 896, (g) => drawEnd(g, "bus"));
const tramBack = surface(768, 896, (g) => drawEnd(g, "tram"));
const digits = surface(512, 384, (g) => {
  g.fillStyle = "#000";
  g.fillRect(0, 0, 512, 384);
  g.font = "bold 54px Arial";
  g.textBaseline = "middle";
  g.textAlign = "center";
  g.fillStyle = "#fff";
  for (let i = 1; i < alphabet.length; i++)
    g.fillText(alphabet[i], (i % 8) * 64 + 32, Math.floor(i / 8) * 64 + 34, 53);
});
const railFit = `
 attribute vec4 offsets,grades;
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/${(trainLength / 4).toFixed(3)};
   vec2 ends=z<0.?values.yx:values.zw;
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/${(trainLength / 4).toFixed(3)};
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`;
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
    skyline,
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
 varying vec3 restHead;
 flat varying vec2 identity;
 #endif
 #ifdef CABIN
 varying vec3 coachNormal;
 attribute vec4 motion;
 uniform bool faceReady;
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
 if(coat.a==21.)service=fleetCode;
 if(coat.a==14.){
   vec2 axle=vec2(${axleHeight},sign(p.z)*${coaches.bus.cars[0].axle.toFixed(4)});
   float cs=cos(motion.x),sn=sin(motion.x);
   mat2 roll=mat2(cs,sn,-sn,cs);
   p.yz=axle+roll*(p.yz-axle);
   nn.yz=roll*nn.yz;
 }
 #ifndef ARTICULATED
 // Rotate the hands and spokes about the pitched steering column.
 // Blend the sleeves back to the fixed elbows.
 if(coat.a==26.||coat.a==27.||coat.a==28.){
   vec3 axis=vec3(0.,sin(.83),cos(.83));
   vec3 hub=vec3(${coaches.bus.wheel.x},${coaches.bus.wheel.y},${coaches.bus.wheel.z.toFixed(4)});
   float angle=motion.w*(coat.a==28.?smoothstep(.085,.297,-p.z-5.49):1.);
   float c=cos(angle),s=sin(angle);
   vec3 q=p-hub;
   p=hub+c*q+s*cross(axis,q)+(1.-c)*axis*dot(axis,q);
   nn=c*nn+s*cross(axis,nn)+(1.-c)*axis*dot(axis,nn);
 }
 #endif
 bool head=coat.a>=22.&&coat.a<=25.;
 float seat=floor(uv.x);
 float seed=fract(seat*.618034+motion.y);
 restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-22.25);
 float blinkPhase=waveTime*(.217+.093*seed)+seed*31.7;
 identity=vec2(min(15.,floor(seed*16.)),1.-smoothstep(.004,.023,abs(fract(blinkPhase)-.5)));
 if(coat.a==23.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
 if(head&&seat==${driverSlot}.){
   #ifdef ARTICULATED
   vec2 pivotHead=vec2(${coaches.tram.driver.x.toFixed(3)},${coaches.tram.driver.headZ.toFixed(3)});
   #else
   vec2 pivotHead=vec2(${coaches.bus.driver.x.toFixed(3)},${coaches.bus.driver.headZ.toFixed(3)});
   #endif
   float turn=.049*sin(waveTime*.87+seed*51.)+.104*pow(max(0.,sin(waveTime*.54+seed*7.)),18.);
   mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
   p.xz=pivotHead+rot*(p.xz-pivotHead);
   nn.xz=rot*nn.xz;
 }
 if(coat.a==19.||(head&&seat<${driverSlot}.)){
   if(seed<.14){gl_Position=vec4(0.,0.,2.,1.);return;}
   float tilt=head?.94:smoothstep(.22,.96,uv.y);
   p.z+=.028*tilt*sin(waveTime*(.81+seed)+seed*31.);
   p.x+=.014*tilt*cos(waveTime*1.52+seed*17.);
 }
 #endif
 #ifdef CARRIAGE
 restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-22.25);
 float seatSeed=fract(floor(uv.x)*.618034+(service.x>=128.?0.:.328));
 float phase=waveTime*(.219+.084*seatSeed)+seatSeed*23.;
 identity=vec2(floor(16.*seatSeed),1.-smoothstep(.004,.023,abs(fract(phase)-.5)));
 if(coat.a==23.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
 if((coat.a>=22.&&coat.a<=25.)||coat.a==41.){
   if(service.x<128. && seatSeed<.41){gl_Position=vec4(0.,0.,2.,1.);return;}
   float weight=coat.a==41.?smoothstep(.14,.55,uv.y):1.;
   p.z+=.013*weight*sin(phase*4.);
   p.x+=.008*weight*cos(phase*6.);
 }
 #endif
 #ifdef DECK
 if(coat.a==15.){
   float lean=smoothstep(5.43,6.21,p.y);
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
 float pivot=sign(p.z)*${(coaches.tram.segment/2).toFixed(7)};
 float bend=(p.z<0.?hinges.x:hinges.y)*smoothstep(4.44,4.89,abs(p.z));
 float cs=cos(bend),sn=sin(bend);
 mat2 joint=mat2(cs,-sn,sn,cs);
 p.xz=joint*(p.xz-vec2(0.,pivot))+vec2(0.,pivot);
 nn.xz=joint*nn.xz;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 // Lateral offsets at the five bogie stations. Linearly interpolate
 // along each car, with the centre bogie as the local origin.
 float wheelbase=${(trainLength / 4).toFixed(3)};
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
 if(coat.a==24.&&faceReady){
   if(identity.x<8.)tint*=.44;
   if(identity.x==11.||identity.x==13.||identity.x==15.)tint=mix(tint,vec3(.143,.132,.107),.78);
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
 uniform sampler2D stern,interior,skyline,panel,condenser,trainCab,busBack,tramBack,digits;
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
 ${sunsetAirGLSL}
 void main(){
 vec3 n=normalize(N),v=normalize(V);
 vec3 sun=daylight?${directSunGLSL}:normalize(vec3(-.6,.8,-.4));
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
 if(finish==3.) {
   vec2 panelUV=vec2(local.z/${coaches.bus.length.toFixed(3)}+.5,(h-.32)/.72);
   if(local.x<0. && abs(panelUV.x-.365)<.065)panelUV.x=.73-panelUV.x;
   albedo=texture2D(panel,panelUV).rgb;
   albedo*=albedo;
   float wheel=distance(vec2(abs(local.z),h),vec2(${coaches.bus.cars[0].axle.toFixed(4)},${axleHeight}));
   albedo*=.19+.81*smoothstep(.57,.71,wheel);
 }
 #ifdef ROAD_FRONT
 if(finish==20.){
   vec3 logo=texture2D(panel,mapUV).rgb;
   albedo=mix(tint,vec3(.94),smoothstep(.17,.91,logo.r));
 }
 #endif
 if(finish==4.){
   albedo=texture2D(condenser,mapUV).rgb;
   albedo*=albedo;
 }
 vec3 ambient=daylight?vec3(.44,.55,.69):vec3(.19,.28,.46);
 vec3 direct=daylight?vec3(.71,.64,.53):vec3(.43,.36,.25);
 float ao=.48+.52*smoothstep(.19,1.3,h);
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
 float ceiling=clamp(min(4.0-side.x,14.22-side.y)*2.,0.,1.)*smoothstep(2.,4.6,h)*(1.-step(4.65,h));
 float bridge=clamp(min(3.55-side.x,3.8-side.y),0.,1.)*smoothstep(4.8,7.5,h)*(1.-step(7.5,h));
 ambient*=1.-.53*ceiling-.45*bridge;
 if(!daylight){
   float glow=length(vec3(abs(side.x-2.99),h-4.41,side.y-13.57));
   ambient+=vec3(.82,.53,.23)*exp(-1.28*glow);
 }
 #endif
 vec3 c=albedo*(ambient*(.87+.28*n.y)+direct*key)*ao;
 #if !defined(PREVIEW) && !defined(DECK)
 if(!daylight)c+=localLamp(cameraPosition-V,n,v,.92)*(albedo*.87+.04)*ao;
 #endif
 float spec=max(0.,dot(r,sun))*beam;
 #ifdef DECK
 if(finish==15.)spec*=.1;
 #endif
 c+=vec3(.69,.75,.81)*pow(spec,58.)*.6;
 if(finish==13. || finish==1. || finish==10. || finish==5. || glassFraction>.001){
   // Parallax between the glass, interior fittings and reflected skyline.
   vec2 st=vec2(atan(r.x,r.z)*.63662,.48+r.y*.54+.12*(h-2.));
   #ifdef GLAZING
   // Keep the synthetic fallback diffuse while the four horizontal
   // faces resolve, or when the adaptive quality floor suspends capture.
   vec3 env=texture2D(skyline,st,3.8*(1.-smoothstep(4.,9.,length(V)))).rgb;
   #else
   vec3 env=texture2D(skyline,st).rgb;
   #endif
   env*=env;
   #ifndef PREVIEW
   vec3 delta=cameraPosition-V-probeEye;
   if(probeWeight>.0&&length(delta)<50.){
     // Approximate parallax against the opposite street frontage.
     vec3 direction=normalize(r+delta*.033);
     float edge=1.-smoothstep(.84,1.,abs(direction.y)/max(.001,max(abs(direction.x),abs(direction.z))));
     vec4 real=textureCube(streetscape,direction);
     #ifdef GLAZING
     // A laminated pane spreads reflected edges over a small solid angle.
     // Sample in the tangent plane so the footprint crosses cube seams.
     if(length(V)<7.){
       vec3 u=normalize(vec3(direction.z,0.,-direction.x))*.0064;
       vec3 t=cross(direction,u);
       vec3 a=.87*u+.5*t,b=.87*t-.5*u;
       real=real*.28+.18*(textureCube(streetscape,direction+a)+textureCube(streetscape,direction-a)
                         +textureCube(streetscape,direction+b)+textureCube(streetscape,direction-b));
     }
     #endif
     vec3 sky=daylight?vec3(.59,.72,.83):vec3(.032,.065,.114);
     vec3 street=mix(vec3(.24,.23,.21),sky,smoothstep(-.31,.04,direction.y));
     // The probe clears to transparent black. Bilinear samples at a
     // skyline already contain coverage, so avoid multiplying it twice.
     vec3 colour=street+edge*(real.rgb-real.a*street);
     env=mix(env,colour*colour*(daylight?1.:3.4),probeWeight*(1.-smoothstep(20.,50.,length(delta))));
   }
   #endif
   #ifdef GLAZING
   float incidence=abs(dot(v,n));
   float edgeFade=pow(1.-clamp(incidence,0.,1.),3.);
   float strip=pow(max(0.,dot(r,sun)),98.);
   vec3 tintGlass=daylight?vec3(.015,.044,.061):vec3(.006,.014,.026);
   vec3 shine=env*(daylight?.72:.194);
   float alpha=(daylight?.46:.275)+.39*edgeFade;
   if(!gl_FrontFacing){alpha=.73;shine*=.29;}
   bool onboard=service.x>=128. && length(V)<1.9 && !gl_FrontFacing;
   if(onboard){alpha=.085+.14*edgeFade;shine*=.24;}
   vec3 coated=tintGlass+shine*(.47+.53*edgeFade)+strip*.31*beam;
   #if defined(ARTICULATED) || defined(BUS_BODY)
   // Trace the inner pane back to the opposite ceiling diffuser. The
   // reflection stays with the cabin as the scenery moves past the lens.
   if(onboard && !rear && abs(n.y)<.2 && abs(local.x)>1.){
     float across=max(.12,incidence);
     float reach=abs(local.x)+.59;
     float y=h-v.y*reach/across;
     float z=local.z-lateralView*reach/(length(V)*across);
     #ifdef ARTICULATED
     float bay=abs(mod(z+${(coaches.tram.segment/2).toFixed(5)},${coaches.tram.segment.toFixed(5)})-${(coaches.tram.segment/2).toFixed(5)});
     float inside=1.-smoothstep(4.19,4.35,bay);
     #else
     float inside=1.-smoothstep(6.17,6.32,abs(z));
     #endif
     float d=abs(y-2.59);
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
   if(finish==10.) cabinUV=vec2((local.z+local.x)/8.9+.08*v.x,mapUV.y);
   vec3 cabin=texture2D(interior,cabinUV).rgb;
   cabin*=cabin;
   vec3 light=daylight?vec3(.42,.54,.64):vec3(1.,.73,.42);
   vec3 original=c;
   c=albedo*(rear?1.06:.25)+(finish==5.?cabin*light:vec3(.003));
   #if defined(ROUTE_SIGN) && !defined(EMU)
   // Resolve window bays on the cheap exterior without individual panes.
   if(finish==1. && abs(n.y)<.5){
     float bay=local.z/1.49;
     float mullion=1.-smoothstep(.035,.035+max(.01,fwidth(bay)),abs(fract(bay)-.5));
     c+=cabin*light*(1.-mullion)*.58;
     env*=1.-.7*mullion;
   }
   #endif
   if(finish==10.){
     c=(.04+cabin)*(daylight?vec3(.16,.29,.34):vec3(1.55,1.03,.54));
     env*=.48;
   }
   if(rear){
     float paneX=(mapUV.x-.5)*2.;
     float cabinWidth=abs(paneX);
     float depth=smoothstep(.44,.8,mapUV.y);
     c+=vec3(.98,.786,.49)*smoothstep(.707,.722,mapUV.y)*(1.-smoothstep(.743,.752,mapUV.y))*(.1+.4*cabinWidth);
     c+=texture2D(interior,vec2(paneX*.163+.45-.05*dot(v,n),depth)).rgb*light*.058;
     env*=.39+.32*depth;
   }
   c=mix(c,env*(daylight?.83:.25),.34+.56*fres);
   c+=.013*vec3(.7,.95,1.)+.43*pow(spec,120.);
   if(rear)c=mix(original,c,glassFraction);
 }else if(finish==2.){
   c=tint*(daylight?.76:1.75);
   #if defined(BUS_BODY) || defined(ARTICULATED)
   if(local.z>0. && tint.r>tint.g*6. && mod(service.x,128.)>=64.)
     c+=vec3(.92,.08,.026);
   #endif
 }
 else c+=vec3(.6,.79,1.)*(.018+.12*fres)*smoothstep(-.28,.56,r.y);
 #ifdef CABIN
 if((finish>=15. && finish<20.)||finish>=22.){
   if(faceReady&&finish==22.){
     // Preserve the base complexion through the transition at the jaw.
     // The neutral values approximate the cheeks on the portrait sheet.
     vec3 neutral=identity.x<3.?vec3(.663,.48,.408):vec3(.758,.582,.531);
     vec3 detail=complexion(restHead,neutral,identity)/neutral;
     albedo*=pow(clamp(detail,vec3(.07),vec3(1.68)),vec3(1.87));
   }
   vec3 fill=daylight?vec3(.68,.76,.82):vec3(1.,.844,.63);
   float lightBar=1.-smoothstep(.0,.83,abs(abs(local.x)-.59));
   float falloff=smoothstep(.88,2.5,h);
   float diffuse=.57+.32*n.y+.24*falloff+.19*lightBar;
   c=albedo*fill*diffuse;
   if(daylight)c+=albedo*key*.23;
   if(finish==22.||finish==25.||finish==26.) {
     c*=vec3(1.09,1.08,1.06);
     if(!daylight)c+=albedo*vec3(.14,.211,.342)*max(0.,-n.y+.34);
   }
   c=insideLight(c,albedo,local,n,v,key,finish);
   if(finish==24.) {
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
   if(finish==22. && faceReady){
     // Preserve contrast in the eye sockets through tinted laminated glass.
     float x=abs(restHead.x), y=restHead.y;
     float eye=1.-smoothstep(.003,.010,abs(y-1.665));
     eye*=1.-smoothstep(.008,.018,abs(x-.032));
     eye*=smoothstep(.06,.099,restHead.z)*(1.-identity.y);
     c*=1.-.33*eye;
     vec2 shine=vec2(restHead.x-sign(restHead.x)*.032+.002,y-1.667);
     c+=vec3(.55,.64,.76)*eye*(1.-smoothstep(.0005,.0018+fwidth(y)*.44,length(shine)));
   }
   if(finish==16.){
     c=albedo*(daylight?1.:1.55);
     if(riding&&service.x>=128.&&h<2.1&&coachNormal.z>.71){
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
   if(finish==31.){
     // Brushed grab rail. Broad window and narrow ceiling reflections.
     float sky=smoothstep(-.4,.15,r.y);
     float strip=1.-smoothstep(.025,.11,abs(r.y-.67));
     float sill=1.-smoothstep(.04,.19,abs(r.y+.26));
     float collar=smoothstep(1.74,1.752,h);
     c=fill*(vec3(.055,.058,.062)+sky*albedo*.56+strip*.48+sill*.14+.22*fres)*collar;
   }
   if(finish==32.){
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
   if(finish==30.){
     // Scuffed rubber aisle, warmer reflection below each light strip.
     float x=abs(local.x), groove=abs(fract(local.z*.71)-.5);
     float joint=1.-smoothstep(.0008,.0018+fwidth(groove),groove);
     float wear=1.-smoothstep(.07,.38,x);
     float bar=exp(-19.*abs(x-.59));
     c=c*(.55+.45*wear-.21*joint)+vec3(.034,.031,.027)*bar*fres;
   }
   if(finish==29. || finish==17.){
     // UV derivatives convert each face to metres without another
     // attribute. Keep the 2 mm rolled edges stable at grazing angles.
     vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
     float det=abs(du.x*dv.y-du.y*dv.x);
     vec3 dx=dFdx(local), dy=dFdy(local);
     vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
     vec2 edge=min(mapUV,1.-mapUV)*size;
     float d=min(edge.x,edge.y);
     float aa=max(.0006,.6*fwidth(d));
     if(finish==29.){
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
 if(rear||finish==18.||finish==12.||finish==21.){
    float power=daylight?1.13:2.14;
    #if defined(BUS_BODY) || defined(ARTICULATED)
    // Keep roof clearance lights constant. The centre bar is dark
    // between decelerations and the side clusters retain running lights.
    if(rear && mapUV.y<.59){
      bool brake=mod(service.x,128.)>=64.;
      power*=brake?2.45:(abs(mapUV.x-.5)<.2?.14:.74);
      if(brake)albedo*=vec3(1.,.72,.59);
    }
    #endif
    c=mix(c,albedo*power,emission);
    #ifdef EMU
    if(service.x>=128.){
      // Conform the destination matrix to the curved glass on both cabs.
      vec2 uv=(mapUV-vec2(.5,.869))/vec2(.462,.077)+.5;
      vec3 signColour=texture2D(trainDisplay,clamp(uv,.0,1.)).rgb;
      if(all(lessThan(abs(uv-.5),vec2(.5)))) c=signColour*(daylight?1.18:2.);
    }else{
    #endif
    float count=1.+step(.5,service.y)+step(.5,service.z)+step(.5,service.w);
    vec2 grid=(cab?(mapUV-vec2(.5,.869))*vec2(13.,12.):(mapUV-vec2(.5,.871))*vec2(12.,9.85))+vec2(.5*count,.5);
    if(finish==18.){
      grid=(mapUV-.5)*vec2(4.32,1.08)+vec2(.5*count,.5);
      c=vec3(.003,.005,.006);
    }
    if(finish==12.){
      grid=(mapUV-.5)*vec2(10.,1.24)+vec2(.5*count,.5);
      c=vec3(.002,.004,.006);
    }
    if(finish==21.)grid=(mapUV-.5)*vec2(4.,1.)+vec2(.5*count,.5);
    float id=mod(service[clamp(int(floor(grid.x)),0,3)],64.);
    vec2 st=(vec2(mod(id,8.),5.-floor(id/8.))+fract(grid))/vec2(8.,6.);
    float led=textureGrad(digits,st,dFdx(grid)/vec2(8.,6.),dFdy(grid)/vec2(8.,6.)).r;
    if(grid.x>=0.&&grid.x<count&&grid.y>=0.&&grid.y<1.){
      if(finish==21.){
        #ifdef ARTICULATED
        c=mix(c,vec3(.009,.025,.02),led);
        #else
        c=mix(c,vec3(daylight?.84:.38),led);
        #endif
      }else{
        vec3 hue=vec3(1.,.51,.068);
        #if !defined(ARTICULATED) && !defined(EMU)
        if(finish==12.||finish==18.)hue=vec3(.87,.97,1.);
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
      bool selectedFront=service.x>=128.;
    #endif
    bool readable=selectedFront;
    #ifdef CABIN
    readable=readable || row>=0.;
    #endif
    if(finish==12. && readable){
      vec2 uv=clamp(mapUV*1.07-.035,.0,1.);
      vec3 pixels;
      #ifdef CABIN
      if(!selectedFront){
        vec2 st=vec2(uv.x,(15.-row+clamp(uv.y,.042,.958))/16.);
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
 if(finish>=31. || (finish>=22.&&finish<=25.)){
   if(finish==22. && faceReady){
     vec3 neutral=identity.x<3.?vec3(.663,.48,.408):vec3(.758,.582,.531);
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
   bool baked=litCarriage&&((finish>=31.&&finish<=34.)||finish==37.||finish==39.||finish==40.||finish==44.||finish==45.);
   if(baked){
     vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
     vec3 skylight=energy.x*vec3(.89,1.04,1.27);
     vec3 lamp=energy.y*vec3(1.,.844,.677);
     lit=daylight?1.31*skylight+.47*lamp:1.55*lamp+.12*skylight;
     shadow=.95+.05*shadow;
   }
   vec3 surface=albedo;
   if(finish==32.){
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
   if(finish==33.||finish==34.){
     vec2 weave=vec2(p.x,h+p.z)*116.;
     float fade=1.-smoothstep(.2,.82,length(fwidth(weave)));
     float thread=sin(weave.x*6.28)*sin(weave.y*6.28);
     surface*=1.+.139*thread*fade;
     if(!baked)surface*=.65+.35*smoothstep(1.28,1.62,h);
     float centre=abs(fract((p.x+(p.x<.18?.29:-.755))/.47+.5)-.5);
     shadow*=1.-.29*smoothstep(.39,.5,centre);
     if(finish==33.)shadow*=1.-.44*exp(-15.*abs(h-1.809))*(1.-smoothstep(.28,.37,centre));
   }
   if(finish==44.){
     vec2 grid=p.xz*48.;
     float d=length(fract(grid)-.5);
     float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
     surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
   }
   if(finish==45.){
     vec2 q=vec2(x-1.189,h-2.32);
     float seam=max(abs(q.x)-.172,abs(q.y)-.281);
     surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
     float latch=length(vec2(q.x-.128,q.y));
     surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
     surface*=.7+.3*smoothstep(.637,.74,x);
   }
   if(finish==35.)lit*=.21+.84*abs(r.y)+.81*fres;
   if(finish==41.||finish==22.||finish==24.){
     shadow*=.76+.24*n.y+.13*abs(dot(n,v));
     shadow*=.6+.4*smoothstep(1.3,1.81,h);
   }
   if(finish==37.){
     float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
     surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
   }
   if(finish==39. && abs(n.y)>.3 && abs(fract(p.z*10.)-.5)<.303 && x<1.46)discard;
   if(finish==40.)surface*=.78+.22*cos(p.z*56.);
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
   if(finish==24.){
     float sweep=local.x+.18*local.y+.008*sin(19.*local.y);
     float lock=sin(367.*sweep+sin(595.*sweep))*(1.-smoothstep(.003,.011,fwidth(sweep)));
     c*=.53+.15*lock+.29*max(0.,n.y);
     c+=vec3(.034,.031,.028)*pow(max(0.,dot(n,normalize(vec3(.39,.75,.49)))),7.);
   }
   if(finish==34.||finish==35.){
     // The long centre lamp produces a line highlight on headrest vinyl
     // and a sharper reflection along the polished metal hand loops.
     vec2 axis=normalize(vec2(-p.x,2.947-h)+.0001);
     float alignment=dot(vec2(dot(r,carriageRight),r.y),axis);
     float band=pow(max(0.,alignment),finish==34.?13.:38.);
     c+=vec3(.53,.452,.347)*band*(finish==34.?.26:1.04)+vec3(.12,.109,.105)*fres;
     if(finish==34.){
       float top=1.-smoothstep(.0,.053,abs(h-2.059));
       c+=vec3(.039,.022,.018)*top;
     }
   }
   if(finish==36.){
     float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
     c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
   }
   if(finish==43.){
     vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
     vec3 screen=texture2D(instruments,q).rgb;
     c=service.x>=128. && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
     c+=.02*fres;
   }
   if(finish==42.)c=service.x>=128.?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);
 }
 #endif
 #ifndef PREVIEW
 // Blend distant silhouettes into the same marine haze as the streets.
 float airDistance=length(V.xz);
 float mist=(1.-exp2(-.00042*airDistance))*smoothstep(165.,550.,airDistance);
 vec3 horizon=daylight?vec3(.64,.77,.87):vec3(.122,.196,.321);
 c=mix(c,horizon,mist*(1.-.72*smoothstep(.45,.94,v.y)));
 #endif
 gl_FragColor=vec4(c,1.);
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 ${sunset ? `
 #ifndef PREVIEW
 if(daylight){
   float facing=max(0.,dot(-v,sun));
   float fog=1.-sunsetTransmission(facing,v.y,airDistance);
   gl_FragColor.rgb=mix(sunsetGrade(gl_FragColor.rgb),sunsetTint(facing),fog);
 }
 #endif` : ""}
 }`,
});
function destination(v) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  paintSign(canvas.getContext("2d"), v);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
function paintSign(c, v) {
  c.fillStyle = "#070d13";
  c.fillRect(0, 0, 512, 96);
  c.fillStyle = v.mode === "bus" ? "#effaff" : "#ffbd48";
  c.font = "bold 76px Arial";
  c.fillText(v.line, 8, 76, 145);
  c.font = "bold 52px Arial";
  if (v.mode === "train") {
    c.font = "bold 62px Arial";
    c.fillText((v.to || "").toUpperCase(), 94, 70, 410);
  } else c.fillText(v.to || "", 155, 66, 344);
}

// Nearby vehicles share a single small atlas. A row is never evicted during
// the frame that references it. Distant or overflow vehicles retain digits.
function nearbySigns() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 48 * 16;
  const ctx = canvas.getContext("2d");
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const slots = Array.from({ length: 16 }, () => ({ last: -1 }));
  let frame = 0;
  return {
    texture,
    begin() {
      frame++;
    },
    index(v) {
      const key = v.mode + " " + v.line + " " + v.to;
      let i = slots.findIndex((s) => s.key === key);
      if (i < 0) {
        let oldest = frame;
        slots.forEach((s, j) => {
          if (s.last < oldest) {
            oldest = s.last;
            i = j;
          }
        });
        if (i < 0) return -1;
        slots[i].key = key;
        ctx.setTransform(0.5, 0, 0, 0.5, 0, 48 * i);
        paintSign(ctx, v);
        texture.needsUpdate = true;
      }
      slots[i].last = frame;
      return i;
    },
  };
}

// Allow an initial empty draw to warm buffers and shaders before a zoom.
// Afterwards hide empty batches before Three sorts and binds materials.
function registerBatch(scene, mesh) {
  mesh.frustumCulled = false;
  mesh.count = 0;
  mesh.geometry.attributes.position.onUpload(() => {
    mesh.userData.resident = true;
  });
  scene.add(mesh);
}

function trainAttributes(geometry) {
  for (const key of ["offsets", "grades"])
    geometry.setAttribute(
      key,
      new T.InstancedBufferAttribute(new Float32Array(4096), 4),
    );
}
// One transparent draw for contact shadows, dipped beams and rear light spill.
function roadLight(scene) {
  const geometry = new T.PlaneGeometry(1, 1, 1, 6).rotateX(-Math.PI / 2);
  trainAttributes(geometry);
  const material = new T.ShaderMaterial({
    uniforms: { daylight },
    transparent: true,
    depthWrite: false,
    vertexShader: `
  ${railFit}
  varying vec2 offset;
  varying float halfLength, lightWeight;
  varying vec2 sunCast;
  void main(){
   float depth=length(instanceMatrix[2].xyz);
   halfLength=depth*.5-12.;
   lightWeight=1.-smoothstep(575.,845.,distance(cameraPosition,instanceMatrix[3].xyz));
   vec3 shadow=vec3(-.72,0.,-.54)*3.27;
   sunCast=vec2(dot(shadow,instanceMatrix[0].xyz)/12.,dot(shadow,instanceMatrix[2].xyz)/depth);
   vec3 p=position;
   if(depth>90.){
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
  varying vec2 sunCast;
  void main(){
   float x=abs(offset.x),z=offset.y;
   // The Sm5 body is 3.2 m wide and tapers at both cab ends.
   float rail=step(33.,halfLength);
   float width=1.25+rail*(.35-.26*smoothstep(halfLength-2.,halfLength,abs(z)));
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
     vec2 axis=vec2(-sunCast.y,sunCast.x)/2.943;
     float diagonal=abs(dot(q,axis))-dot(abs(axis),halfBody);
     float edge=max(diagonal,max(boxDist.x,boxDist.y));
     float shadeCoverage=1.-smoothstep(-.19,.25,edge);
     gl_FragColor=vec4(.055,.105,.17,lightWeight*(.48*shadeCoverage+ao*(.76-.38*shadeCoverage)));
     return;
   }
   vec3 color=mix(vec3(.008,.015,.037),vec3(.76,.87,1.),smoothstep(0.,.26,beam));
   color+=vec3(.95,.06,.012)*tail;
   gl_FragColor=vec4(color,lightWeight*(ao*.79+beam*.48+tail*.36));
  }`,
  });
  const mesh = new T.InstancedMesh(geometry, material, 1024);
  registerBatch(scene, mesh);
  return mesh;
}

export function fleet(scene, renderer, card, receiveCrowd, receiveCars, quality = () => 1) {
  const effects = roadLight(scene),
    lightTransform = new T.Object3D();
  // Three defines USE_INSTANCING only in the vertex program. A separate
  // fragment define keeps scene shadow and reflection maps out of previews.
  const previewPaint = paintShader.clone();
  previewPaint.uniforms = paintShader.uniforms;
  previewPaint.defines = { PREVIEW: 1 };
  const tramPaint = paintShader.clone();
  tramPaint.uniforms = paintShader.uniforms;
  tramPaint.defines = { ARTICULATED: 1, ROUTE_SIGN: 1 };
  const busPaint = paintShader.clone();
  busPaint.uniforms = paintShader.uniforms;
  busPaint.defines = { ROUTE_SIGN: 1, BUS_BODY: 1 };
  // Distant buses and trams share the program but have no movable leaves.
  tramPaint.defaultAttributeValues.doorSlide = [0];
  busPaint.defaultAttributeValues.doorSlide = [0];
  const trainPaint = paintShader.clone();
  trainPaint.uniforms = {
    ...paintShader.uniforms,
    trainDisplay: { value: null },
  };
  trainPaint.defines = { EMU: 1, ROUTE_SIGN: 1 };
  const vesselPaint = paintShader.clone();
  vesselPaint.uniforms = { ...paintShader.uniforms, ...promenade, ...deckLight };
  vesselPaint.defines = { DECK: 1 };
  const batches = new Map(),
    obj = new T.Object3D();
  // Build once off the animation thread. Until a pair is ready the
  // existing closed model keeps the whole fleet visible and selectable.
  const dashboard=cabDisplay();
  const signs = nearbySigns();
  paintShader.uniforms.nearbyDisplay = { value: signs.texture };
  const cabins = new Map(),
    wheels = new Map(),
    doorStates = new WeakMap(),
    ready = new Set();
  // Build curved body panels in parallel with terrain loading. Draw the
  // low-detail shell until the full model is ready, including on cold pans.
  const shells = new Map(), distant = new Map();
  let preparing = true;
  // Pages starts this fetch before the station survey fills the network queue.
  const worker = globalThis.__hslShell ?? cabinWorker();
  globalThis.__hslShell = null;
  // The worker can finish before this module runs. Use the existing
  // synchronous builder only if the camera beats a particular mesh.
  const batchKey = (mode, near, open) => mode + near + open;
  function receiveOpening({mode,parts}) {
    if (!batches.has(batchKey(mode,false,false))) distant.set(mode,unpackVehicle(parts[0]));
  }
  for(const item of worker.opening ?? []) receiveOpening(item);
  worker.opening = null;
  let shellFailed = false, finishLandmarks;
  worker.onmessage = ({ data }) => {
    if (Array.isArray(data)) {
      worker.terminate();
      finishLandmarks(data);
      finishLandmarks = undefined;
      return;
    }
    const {mode, parts, opening} = data;
    if(opening) return receiveOpening({mode,parts});
    if (mode === "cars") {
      receiveCars(parts.map(unpackVehicle));
      return;
    }
    if (mode === "pedestrians") {
      receiveCrowd(...parts.map(unpackVehicle));
      performance.mark("hsl-crowd");
      return;
    }
    shells.set(mode, unpackVehicle(parts[0]));
    if (shells.size === 4) preparing = false;
  };
  worker.onerror = worker.onmessageerror = () => {
    worker.terminate();
    shellFailed = true;
    finishLandmarks?.(null);
    finishLandmarks = undefined;
    preparing = false;
  };
  worker.postMessage("shells");
  const started = new Set();
  function prepareCabins(rail = false) {
    if (started.has(rail)) return;
    started.add(rail);
    const modes = rail ? ["train"] : ["bus","tram"];
    let pending = modes.length;
    const worker = cabinWorker();
    worker.onmessage = ({ data: { mode, parts, layout } }) => {
      const meshes = parts.map(unpackVehicle);
      if(layout)meshes[0].userData.layout=layout;
      cabins.set(mode, meshes);
      if (--pending === 0) worker.terminate();
      const mesh = batch(mode, true, true);
      if (parts[0].boxes) clipCarriage(mesh, parts[0].boxes);
      // Link both programs before replacing the opaque fallback. This
      // avoids synchronously waiting on the first frame of a tracking shot.
      // Empty draws also query shader diagnostics. Keep both layers out
      // of the render list until the city variants finish linking.
      mesh.userData.linking = true;
      mesh.visible = mesh.glazing.visible = false;
      const previous = renderer.getRenderTarget();
      const target = cityCompileTarget(renderer, quality());
      try {
        if (target) renderer.setRenderTarget(target);
        Promise.all([mesh, mesh.glazing].map(layer =>
          renderer.compileAsync(layer, camera, scene)
        )).then(() => {
          mesh.userData.linking = false;
          ready.add(mode);
        }).catch(() => console.warn("Cabin detail unavailable"));
      } finally {
        if (target) {
          renderer.setRenderTarget(previous);
          target.dispose();
        }
      }
    };
    worker.postMessage(modes);
    worker.onerror = () => {
      worker.terminate();
      console.warn("Cabin detail unavailable");
    };
  }
  function batch(mode, near, open = false) {
    if (surfaces.length) {
      for (const ensure of surfaces) ensure();
      surfaces.length = 0;
    }
    const id = batchKey(mode, near, open);
    if (!batches.has(id)) {
      if(mode==="ferry" && near)loadTimber();
      const pair = open ? cabins.get(mode) : null;
      const mesh = new T.InstancedMesh(
        pair ? pair[0] : (near ? shells : distant).get(mode) || indexVehicle(model(mode, near)),
        mode === "train"
          ? trainPaint
          : mode === "tram"
            ? tramPaint
            : mode === "bus"
              ? busPaint
              : mode === "ferry" && near
                ? vesselPaint
                : paintShader,
        1024,
      );
      if ((mode === "bus" || mode === "tram") && near)
        mesh.geometry.setAttribute("doorSlide",new T.InstancedBufferAttribute(new Float32Array(1024),1).setUsage(T.DynamicDrawUsage));
      if (mode === "tram")
        mesh.geometry.setAttribute(
          "hinges",
          new T.InstancedBufferAttribute(new Float32Array(2048), 2),
        );
      if (mode === "ferry") mesh.layers.enable(2);
      if (mode === "train") trainAttributes(mesh.geometry);
      if (mode === "tram" || mode === "bus" || mode === "train")
        mesh.geometry.setAttribute(
          "lineCode",
          new T.InstancedBufferAttribute(new Uint8Array(4096), 4),
        );
      if (open && mode !== "train") {
        mesh.geometry.setAttribute(
          "motion",
          new T.InstancedBufferAttribute(new Float32Array(4096), 4).setUsage(
            T.DynamicDrawUsage,
          ),
        );
        mesh.geometry.setAttribute(
          "fleetCode",
          new T.InstancedBufferAttribute(new Uint8Array(4096), 4),
        );
      }
      if (open) {
        const material = (flag) => {
          const { vertexShader, fragmentShader, uniforms, defines } =
            mesh.material;
          return new T.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms,
            defines: { ...defines, [flag]: 1 },
          });
        };
        const glassMat = material("GLAZING");
        glassMat.transparent = true;
        glassMat.depthWrite = false;
        glassMat.side = T.DoubleSide;
        glassMat.forceSinglePass = true;
        const transparent = new T.InstancedMesh(pair[1], glassMat, 1);
        transparent.instanceMatrix = mesh.instanceMatrix;
        for (const name of ["lineCode", "hinges","offsets","grades","doorSlide"]) {
          const attr = mesh.geometry.attributes[name];
          if (attr) transparent.geometry.setAttribute(name, attr);
        }
        transparent.frustumCulled = false;
        transparent.renderOrder = 3;
        transparent.count = 0;
        scene.add(transparent);
        mesh.glazing = transparent;
        if(mode==="train"){
          mesh.material=material("CARRIAGE");
          const lighting=carriageLighting(mesh.geometry.userData.layout);
          mesh.material.uniforms={...mesh.material.uniforms,...lighting.uniforms,...dashboard.uniforms};
          mesh.loadLight=lighting.load;
        }else{
        mesh.material = material("CABIN");
        const lighting=cabLighting(mode);
        mesh.material.uniforms={...mesh.material.uniforms,...lighting.uniforms,...dashboard.uniforms};
        mesh.loadLight=lighting.load;
        }
      }
      // Reflect the whole batch so Three flips face culling for both layers.
      if (mode === "bus" || mode === "tram") {
        mesh.scale.x = -1;
        if (mesh.glazing) mesh.glazing.scale.x = -1;
      }
      mesh.userData.mirrorRadius = mirrorRadius[mode];
      registerBatch(scene, mesh);
      batches.set(id, mesh);
    }
    return batches.get(id);
  }
  const preview = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  preview.background = new T.Color("#0d192b");
  // The unlit clear colour follows the renderer transfer function.
  if (renderer.outputColorSpace === T.LinearSRGBColorSpace)
    preview.background.convertLinearToSRGB();
  let shownId, shownLine, shownMode, shownTo, shownLight, copied, display, trainSign;

  function updateSign(v) {
    shownId = v?.id;
    shownLine = v?.line;
    shownMode = v?.mode;
    shownTo = v?.to;
    shownLight = daylight.value;
    copied = false;
    if (display) {
      if (trainSign) trainSign.material.map = null;
      display.dispose();
      trainPaint.uniforms.trainDisplay.value = null;
      paintShader.uniforms.frontDisplay.value = null;
      display = null;
    }
    preview.clear();
    if (!v) return;

    if (v.mode !== "ferry") {
      display = destination(v);
      if (v.mode === "train") {
        if (!trainSign) {
          trainSign = new T.Mesh(
            new T.PlaneGeometry(1.39, 0.269),
            displayMaterial({ map: display }),
          );
          trainSign.position.set(0, 3.535, -trainLength / 2 + 1.44);
          trainSign.rotation.set(0.59, Math.PI, 0);
        }
        trainSign.material.map = display;
        preview.add(trainSign);
        trainPaint.uniforms.trainDisplay.value = display;
      } else paintShader.uniforms.frontDisplay.value = display;
    }
  }
  function show(v, hidden) {
    if (v?.id !== shownId || v?.line !== shownLine || v?.to !== shownTo ||
        v?.mode !== shownMode || daylight.value !== shownLight) updateSign(v);
    // Keep the physical sign in sync even when the preview is folded.
    // Reopening the same selection can reuse the existing canvas pixels.
    if (!v || hidden || copied) return;
    copied = true;
    const road = v.mode === "bus" || v.mode === "tram";
    const subject = new T.Mesh(batch(v.mode, true).geometry, previewPaint);
    if (road) subject.scale.x = -1;
    preview.add(subject);
    const [l, w, n] = specs[v.mode];
    const target = l <= 34 ? 0 : -l / 2 + 10;
    const centerY = v.mode === "ferry" ? 4 : 1.75;
    camera.position.set(road ? 29 : -29, centerY + 9, target - 22);
    camera.lookAt(0, centerY, target);
    const span = (l <= 34 ? l : 21) * 0.87 + w * 0.76 + 1;
    const pw = Math.min(660, renderer.domElement.width),
      ph = Math.floor(pw * 0.43),
      ratio = renderer.getPixelRatio();
    camera.left = -span / 2;
    camera.right = span / 2;
    camera.top = span * 0.215;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    // Capture from the same GPU context once per selection, before drawing the city.
    renderer.setViewport(0, 0, pw / ratio, ph / ratio);
    renderPortrait(renderer, preview, camera, pw, ph);
    card.width = pw;
    card.height = ph;
    card
      .getContext("2d")
      .drawImage(
        renderer.domElement,
        0,
        renderer.domElement.height - ph,
        pw,
        ph,
        0,
        0,
        pw,
        ph,
      );
    const view = renderer.getSize(new T.Vector2());
    renderer.setViewport(0, 0, view.x, view.y);
  }
  const zero = [0, 0, 0, 0],
    grades = [0, 0, 0, 0],
    stations = [-2, -1, 1, 2];
  function fit(mesh, offsets) {
    mesh.geometry.attributes.offsets.setXYZW(mesh.count, ...offsets);
    mesh.geometry.attributes.grades.setXYZW(mesh.count, ...grades);
  }
  // The unsigned ferry is the only distant variant missing from the
  // opening street view. Link it before the first pan toward the harbour.
  if (renderer.extensions.has("KHR_parallel_shader_compile"))
    prepareOnce(() => {
      if (batches.has(batchKey("ferry", false, false))) return;
      const mesh = batch("ferry", false);
      mesh.visible = false;
      mesh.userData.linking = true;
      compileCity(renderer, mesh, camera, quality(), scene).finally(() => {
        mesh.userData.linking = false;
      });
    });
  // Link distant fleet variants separately before the first feed batch.
  // Empty batches upload once, then stay hidden until a vehicle is in view.
  if (compactDevice() && renderer.extensions.has("KHR_parallel_shader_compile")) {
    for (const mode of ["bus", "tram", "train"])
      prepareOnce(() => {
        const mesh = batch(mode, false);
        if (!renderer.properties.has(mesh.material))
          renderer.compileAsync(mesh, camera, scene).then(() => {
            if (renderer.properties.has(mesh.material))
              renderer.properties.get(mesh.material).currentProgram?.getUniforms();
          }).catch(() => {});
      });
  }
  const tiers = new WeakMap();
  const reach = new T.Sphere(), view = new T.Frustum(), vp = new T.Matrix4();
  const drawFleet=(vehicles, filter, selected, x, z, dist,seated=false, lens, regional=false, hidePreview=false) => {
    drawFleet.openBuses.length = 0;
    if (lens) view.setFromProjectionMatrix(vp.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse));
    if (dist < 105) loadPortraits();
    // Interiors are only drawn within roughly 100 m. Leave headroom for
    // an approach without building seats and cab shaders on the opening map.
    if (dist < 500 || selected || lens?.position.y < 130) prepareCabins();
    if(selected?.mode==="train")prepareCabins(true);
    const metro = selected?.mode === "metro";
    if (card.hidden !== metro) card.hidden = metro;
    show(metro ? undefined : selected, hidePreview);
    if (regional) return;
    signs.begin();
    const railDetail = detailedTrains(vehicles,selected,x,z,dist,seated);
    const eye = lens?.position;
    const lensScale = lens ? Math.tan(lens.fov * Math.PI / 360) / Math.tan(Math.PI / 8) : 1;
    const nearby = selectCoaches(vehicles, filter, selected, x, z, dist, eye);
    effects.count = 0;
    let trainEffects = 0;
    deckLight.shipCenter.value.set(0, -100, 0);
    for (const mesh of batches.values()) {
      mesh.count = 0;
    }
    for (const [id, wheel] of wheels)
      if (waveTime.value - wheel.last > 15) wheels.delete(id);
    for (const v of vehicles) {
      if (v.mode === "metro" || (filter && v.mode !== filter)) continue;
      if (dist > 5800) continue;
      const length = specs[v.mode][0];
      const dx = v.x - (eye?.x ?? x), dz = v.z - (eye?.z ?? z);
      const horizontal2 = dx * dx + dz * dz;
      // Beyond the local streets only the inexpensive exterior is needed.
      // Keep ferries along long open water sightlines and leave room for
      // articulated ends, rail curves, lamps and projected shadows.
      const horizon = Math.max(v.mode === "ferry" ? 8000 : 3600, dist * 2.7);
      if (horizontal2 > horizon * horizon && v !== selected) continue;
      const closeTrain = v.mode === "train" && railDetail.includes(v);
      const cull = lens && !closeTrain && v !== selected &&
        v.mode !== "ferry" && !nearby.includes(v);
      if (cull && horizontal2 > 85 * 85 &&
          outsideView(view.planes, v.x, v.z, 2, length * .5 + 21)) continue;
      const base = heightAt(v.x, v.z);
      const d = Math.sqrt(horizontal2 + ((eye?.y ?? base + dist) - base - 2) ** 2);
      if (cull && d > 85) {
        reach.center.set(v.x, base + 2, v.z);
        reach.radius = length * .5 + 21;
        if (!view.intersectsSphere(reach)) continue;
      }
      if (v.mode === "train" && d < 145 && !selected) prepareCabins(true);
      const apparent = Math.max(0, d - length * .25) * lensScale;
      const cabin = ready.has(v.mode) && (v.mode === "bus" || v.mode === "tram");
      const tier = closeTrain && ready.has("train") ? 2 :
        fleetTier(apparent, tiers.get(v), cabin, v === selected);
      tiers.set(v, tier);
      const open = tier === 2;
      const detailed = !preparing || shells.has(v.mode) || v === selected;
      const mesh = batch(v.mode, open || (detailed && tier > 0), open);
      if(open)mesh.loadLight?.();
      const yaw = (-v.angle * Math.PI) / 180;
      let level = base,
        slope = 0,
        bank = 0;
      const offsets = v.railOffsets ?? zero;
      if (v.mode === "train") {
        const dx = Math.sin(yaw),
          dz = Math.cos(yaw);
        for (let i = 0; i < 4; i++) {
          const along = (stations[i] * trainLength) / 4;
          grades[i] =
            heightAt(
              v.x + along * dx + offsets[i] * dz,
              v.z + along * dz - offsets[i] * dx,
            ) - level;
        }
      } else if (v.mode === "ferry") {
        ({ level, slope, bank } = ferryPose(v, waveTime.value));
      } else if (d < 1050) {
        ({ slope, bank, level } = coachGrade(
          v,
          yaw,
          specs[v.mode][0],
          heightAt,
          level,
        ));
      }
      obj.rotation.set(slope, yaw, bank, "YXZ");
      obj.position.set(v.x, level + 0.025, v.z);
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
        projectCoach(v, yaw, level, slope, bank, specs[v.mode][0], braking);
      else if (d < 850 && v.mode !== "ferry" && effects.count < 1024) {
        lightTransform.position.set(v.x, level + 0.12, v.z);
        lightTransform.rotation.copy(obj.rotation);
        lightTransform.scale.set(12, 1, 24 + specs[v.mode][0]);
        lightTransform.updateMatrix();
        if (v.mode === "train") {
          fit(effects, offsets);
          trainEffects = effects.count + 1;
        }
        effects.setMatrixAt(effects.count++, lightTransform.matrix);
      }
      if (mesh.count < 1024) {
        const slide=mesh.geometry.attributes.doorSlide;
        if (slide) {
          const value = aperture(doorStates, v, waveTime.value);
          slide.setX(mesh.count, value);
          if (open && v.mode === "bus" && value === 1 && d < 42) drawFleet.openBuses.push(v);
        }
        if (open && v.mode!=="train") {
          let state = wheels.get(v.id);
          if (!state) {
            let hash = 0;
            for (const char of v.id)
              hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
            hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
            const number = v.id.split("-").at(-1);
            state = {
              number: /^[0-9]{1,4}$/.test(number) ? number : "",
              seed: (hash >>> 0) / 4294967296,
              angle: 0,
            };
            wheels.set(v.id, state);
          }
          routeCode(
            mesh.geometry.attributes.fleetCode,
            mesh.count,
            state.number,
          );
          state.last = waveTime.value;
          const turn = v.mode === "bus"
            ? steering(state, yaw, waveTime.value, Math.hypot(v.x-state.x,v.z-state.z))
            : 0;
          const spin = updateWheel(state, v.x, v.z, yaw);
          mesh.geometry.attributes.motion.setXYZW(
            mesh.count,
            spin,
            state.seed,
            v === selected ? -1 : signs.index(v),
            -turn,
          );
        }
        if (v.mode === "tram")
          mesh.geometry.attributes.hinges.setXY(
            mesh.count,
            -(v.hinges?.[0] || 0),
            -(v.hinges?.[1] || 0),
          );
        if (v.mode === "train") fit(mesh, offsets);
        if (mesh.geometry.attributes.lineCode)
          routeCode(mesh.geometry.attributes.lineCode, mesh.count, v.line, braking);
        if (v === selected && mesh.geometry.attributes.lineCode) {
          const codes = mesh.geometry.attributes.lineCode;
          codes.setX(mesh.count, codes.getX(mesh.count) + 128);
        }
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
      }
    }
    effects.visible = effects.count > 0 || !effects.userData.resident;
    if (trainEffects) {
      uploadInstances(effects.geometry.attributes.offsets, trainEffects);
      uploadInstances(effects.geometry.attributes.grades, trainEffects);
    }
    if (effects.count) uploadInstances(effects.instanceMatrix, effects.count);
    for (const mesh of batches.values()) {
      const { count, glazing } = mesh;
      mesh.visible = count > 0 || (!mesh.userData.resident && !mesh.userData.linking);
      if (glazing) {
        glazing.visible = mesh.visible;
        glazing.count = count;
      }
      if (!count) continue;
      const a = mesh.geometry.attributes;
      if(a.doorSlide)uploadInstances(a.doorSlide,count);
      if (a.motion) {
        uploadInstances(a.motion, count);
        uploadInstances(a.fleetCode, count);
      }
      if (a.lineCode) uploadInstances(a.lineCode, count);
      if (a.offsets) {
        uploadInstances(a.offsets, count);
        uploadInstances(a.grades, count);
      }
      if (a.hinges) uploadInstances(a.hinges, count);
      uploadInstances(mesh.instanceMatrix, count);
    }
  };
  drawFleet.mirror = view => mirrorFleet(batches, view);
  // With the opening reports already in memory, prepare exterior batches
  // before the scene compile so they are linked alongside the skyline.
  drawFleet.prepareOpening = () => {
    for (const mode of ["bus","tram","train"]) batch(mode,false);
  };
  // Queue once behind the startup shells. Ride interiors have separate
  // workers, so they never have to wait for the station or cathedral.
  drawFleet.openingLandmarks = (grid) => {
    if (shellFailed) return null;
    return new Promise((resolve) => {
      finishLandmarks = resolve;
      worker.postMessage({ landmarks: grid });
    });
  };
  drawFleet.warmCabins=()=>{
    prepareCabins();
    prepareCabins(true);
  };
  drawFleet.instruments=dashboard.update;
  drawFleet.ready=(mode)=>ready.has(mode);
  drawFleet.openBuses = [];
  return drawFleet;
}
