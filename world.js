import { walkingHeight } from "./walk-height.js";
import { facadeRelief } from "./facade-relief.js";
import { balconyBays } from "./balcony-bays.js";
import {facadeGLSL} from "./facade-shader.js";
import { updateCityDetail } from "./city-detail.js";
import { prepareTerrainShader } from "./aerial-atlas.js";
import { clipSurvey } from "./survey-view.js";
import { openingStream as createOpeningStream } from "./opening-stream.js";
import { flatRegion, flatSteps, mapRegion } from "./opening-region.js";
import { stageDraw } from "./stage-draw.js";
import { terrainMesh } from "./terrain-mesh.js";
import { clipRelief } from "./relief-view.js";
import { terrainGeometry } from "./terrain-blocks.js";
import {terrainLayer, lockTile} from "./aerial-cache.js";
import {takeBoot,openingBytes} from "./boot-assets.js";
import files from "./asset-index.js";
import {skylineTiles} from "./skyline-lod.js";
import { assetFetch as fetch } from "./asset-url.js";
import { withinDetail, tileDistance } from "./visibility.js";
import { compactDevice } from "./device.js";
import {reflectBank} from "./reflected-bank.js";
import {spanWater} from "./island-spans.js";
import {updateRoofSurvey} from "./roof-survey.js";
import {palacePaving} from "./palace.js";
import { coachGLSL, roadUniforms } from "./road-light.js";
import { lawn } from "./meadow.js";
import { decodeMap, decodeTexture } from "./decode-map.js";
import { entryAt, entryLift } from "./subway-entry.js";
import {
  requestPaving,
  pavingUniforms,
  pavingGLSL,
  forecourtGLSL,
} from "./paving.js";
import { deferDetail, uploadSlot, settlingZoom } from "./uploads.js";
import { tramTile, prepareRails } from "./tram.js";
import { mountRoofs, disposeRoofs } from "./roofs.js";
import { reflectionUniforms, invalidateReflection } from "./reflection.js";
import { displayMaterial, compileCity, cityCompileTarget } from "./optics.js";
import { walkers, prepareWalkers } from "./crowd.js";
import { mountCatenary } from "./catenary.js";
import { orthoGLSL, orthoUniforms, updateOrtho, disposeOrtho } from "./ortho.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { concourse } from "./concourse.js";
import { surveyVariant, prepareStationPart, stageMunicipal, mountMunicipal, disposeMunicipal, photoDetail } from "./municipal.js";
import { showFallbacks, prepareSupplements } from "./landmarks.js";
import { heightAt, regionSteps, regionGrid, terrainReady, terrainPending } from "./terrain.js";
import { sampleTile } from "./surface.js";
import { daylight } from "./lighting.js";
import {
  atmosphereGLSL,
  facadeTexture,
  waterGLSL,
  skyUniforms,
  waveTime,
  wakeUniforms,
} from "./look.js";
export let platforms = [];
import * as T from "three";
import { setLamps, prepareStreet } from "./streets.js";
export const size = 1216;
export const project = (lat, lon) => [
  ((lon / 360) * 16384 + 8192 - 9327) * size,
  (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) - 4742) *
    size,
];
const vertexShader = `
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;st=uv;
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
}`;
const common = `
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${atmosphereGLSL}
${sunlightGLSL}
#ifdef STATION
${palacePaving}
vec3 shopLight(vec3 c,vec2 at,float grit){
 if(at.x<232.||at.x>278.||at.y<721.||at.y>736.)return c;
 vec2 v=at-vec2(234.87806,727.2268);
 float x=dot(v,vec2(.99878245,-.04933181));
 float z=dot(v,vec2(.04933181,.99878245));
 float side=smoothstep(-1.,1.,x)*(1.-smoothstep(39.,41.,x));
 float d=max(.0,z);
 float reach=side*exp(-d*.65)*smoothstep(-3.6,-2.5,z);
 float pier=min(abs(x-22.47),abs(x-33.47));
 c*=1.-.52*reach*exp(-1.7*pier);
 if(!daylight){
   float col=.72+.28*cos((x-.86)*3.785);
   float pool=.73+.27*col-.42*exp(-1.37*pier);
   c+=vec3(.39,.267,.147)*pool*reach*(.93+.26*grit);
 }
 return c;
}
#endif
vec4 atmosphere(vec3 c){
 return vec4(airlight(eyeVector,c),1.);
}`;
const atlas = facadeTexture();
const buildings = new T.ShaderMaterial({
  uniforms: { daylight, facades: { value: atlas }, horizon: { value: null } },
  vertexShader:
    "attribute vec2 style; flat varying vec2 info;flat varying vec3 face;\n" +
    vertexShader
      .replace("pos=position;", "pos=position;info=style;face=normal;")
      .replace(
        "projectionMatrix*v;",
        "projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;",
      ),

  fragmentShader:
    common +
    `
uniform sampler2D facades,grain;
${facadeGLSL}
${facadeRelief}
uniform sampler2D horizon;
flat varying vec2 info;
flat varying vec3 face;
void main(){
 if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 vec3 n=normalize(face);
 vec3 col;
 float variant=info.x;
 float sunlight=max(0.,dot(n,sunVector));
 if(daylight && sunlight>0.){
 // The horizon stores the highest projected shadow at each point.
 vec2 p=pos.xz+n.xz*1.35;
 float shadowHeight=textureLod(horizon,p/1216.,0.).r*255.;
 sunlight*=.07+.93*exposureAt(cameraPosition-eyeVector,n,smoothstep(-1.5,1.5,pos.y+2.-shadowHeight));
 }
 if(st.y<-.5){
 float r=fract(variant*37.31);
 col=mix(vec3(.115,.145,.20),vec3(.35,.38,.43),r);
 if(r<.19)col=vec3(.115,.245,.238);
 if(r>.93)col=vec3(.32,.175,.15);
 // Filter narrow standing seams down to their average at distance.
 vec2 axis=normalize(vec2(cos(variant*15.),sin(variant*15.)));
 if(n.y>.5&&n.y<.999)axis=normalize(vec2(-n.z,n.x));
 float u=dot(pos.xz,axis)*1.48;
 float width=max(.004,fwidth(u));
 float seam=abs(fract(u)-.5);
 float band=1.-smoothstep(.032-width*.5,.032+width*.5,seam);
 col*=1.-.33*(band-.064)*(1.-smoothstep(.12,.75,width));
 col+=.014*sin(u*1.43)*(1.-smoothstep(.25,2.,width));
 col+=.022*sin(pos.x*.31+pos.z*.61)*sin(pos.z*.37);
 if(daylight){
 vec3 skyFill=vec3(.64,.72,.83);
 vec3 direct=vec3(1.04,.897,.746)*sunlight;
 col=col*(skyFill+direct)+vec3(.068,.095,.123);
 vec3 halfway=normalize(normalize(eyeVector)+sunVector);
 float specular=max(0.,dot(n,halfway));
 col+=vec3(.365,.305,.237)*sunlight*pow(specular,17.+45.*r);
 }else{
 col*=vec3(.68,.754,.861);
 col+=vec3(.038,.054,.072)*pow(1.-abs(normalize(eyeVector).y),2.);
 }
 if(n.y<0.)col*=.32;
 }else if(st.y<0.){
 float stone=.24+.021*sin(dot(pos,vec3(13.71,17.1,7.23)));
 if(st.y<-.25)stone=info.y-pos.y<-.79?.12:.35;
 col=vec3(stone)*(daylight?vec3(.69,.75,.82)+.48*sunlight:vec3(.34,.41,.58));
 }else{
 vec2 grad=st*vec2(1.,.25);
 vec4 a=elevation(st,variant,dFdx(grad),dFdy(grad));
 float groundFloor=1.-smoothstep(0.,.9,st.y);
 float ao=(1.-.32*groundFloor)*(.70+.30*smoothstep(0.,1.4,info.y-pos.y));
 vec2 room=floor(vec2(st.x*4.,st.y));
 float seed=fract(sin(dot(room,vec2(41.3,17.1))+variant*72.)*4375.);
 // At street scale let the same atlas serve as a distant reflected
 // street. Intersect a parallel plane so neighboring panes stay coherent.
 float closeWall=1.-smoothstep(42.,105.,dist);
 vec2 tangent=vec2(-n.z,n.x);
 vec2 wall=vec2(dot(tangent,pos.xz),pos.y);
 vec2 wx=dFdx(wall),wy=dFdy(wall);
 vec2 footprint=fwidth(grad)*508.;
 if(closeWall>0.){
   if(max(footprint.x,footprint.y)<2.46)facadeDetail(a,st,int(variant),footprint);
   float rough=textureGrad(grain,wall*.25,wx*.25,wy*.25).r-.5;
   a.rgb*=1.+.14*rough*(1.-a.a)*closeWall;
   float kind=floor(variant);
   if(kind==1.||kind==3.||kind==8.){
     float bay=abs(fract(st.x)-(kind==1.?.875:.375))*4.;
     float contact=1.-smoothstep(.38,.57,bay);
     float under=1.-smoothstep(.01,.24,mod(.15-st.y,1.));
     ao*=1.-closeWall*contact*under*step(.91,st.y)*(.24+.23*sunlight);
   }
 }
 if(daylight){
 vec3 light=vec3(.62,.71,.83)+sunlight*vec3(.55,.45,.32);
 if(a.a==0.){
   col=a.rgb*light*ao;
 }else{
   vec3 view=normalize(eyeVector);
   float cosine=dot(view,n);
   float fresnel=pow(1.-clamp(cosine,0.,1.),4.);
   vec3 ray=reflect(-view,n);
   vec3 skyColor=horizonColor(ray)*.73;
   vec3 reflection=skyColor;
   // Only the transition band needs both reflection models.
   if(closeWall<1.||a.a<=.01){
     float edge=textureLod(horizon,(pos.xz+ray.xz*32.)/1216.,0.).r*255.;
     float sky=smoothstep(-3.,8.,pos.y+32.*ray.y-edge);
     reflection=mix(vec3(.13,.176,.21),skyColor,sky);
   }
   if(closeWall>0.&&a.a>.01){
     // The reflected plane is parallel to this wall. Its UV gradients
     // scale by the ratio of plane distances, constant across the face.
     float scale=28./max(.4,dot(eyeVector,n));
     vec2 mirror=wall-scale*vec2(dot(tangent,eyeVector.xz),eyeVector.y);
     vec2 filterScale=.328*(1.+scale)/vec2(23.,20.);
     float skyline=textureLod(horizon,(pos.xz+28.*ray.xz/max(.22,cosine))/1216.,0.).r*255.;
     float above=smoothstep(-1.,2.,mirror.y-skyline);
     vec3 environment=skyColor;
     if(above<1.){
       vec2 uv=fract(mirror/vec2(23.,20.))*.328+vec2(.336,.669);
       vec3 opposite=textureGrad(facades,uv,wx*filterScale,wy*filterScale).rgb;
       environment=mix(opposite*vec3(.70,.78,.85),skyColor,above);
     }
     reflection=mix(reflection,environment,closeWall);
     a.rgb*=1.-.26*closeWall*a.a;
   }
   col=mix(a.rgb*light,a.rgb*(.64+.24*seed)+reflection*(.31+.35*fresnel),a.a)*ao;
 }
 }else{
 float sky=.52+.26*dot(n,vec3(.65,0.,-.7))+.13*fract(variant*3.);
 col=a.rgb*vec3(.68,.81,1.1)*sky*ao;
 vec3 warmth=mix(vec3(1.,.55,.238),vec3(1.,.84,.63),fract(seed*7.6));
 float lit=smoothstep(.43,.58,seed);
 float far=smoothstep(100.,520.,dist);
 col+=warmth*a.a*mix(lit*(.31+a.r*1.52),.61,far);
 col+=vec3(.165,.092,.046)*groundFloor*(.5+.5*cos(st.x*6.28));
 }
 // A continuous cornice stays attached at convex and courtyard corners.
 float depth=info.y-pos.y,aa=max(.008,fwidth(depth));
 float rim=1.-smoothstep(.23-aa,.23+aa,depth);
 float shade=1.-smoothstep(.18-aa,.18+aa,abs(depth-.38));
 col=mix(col*(1.-.32*shade),daylight?vec3(.38,.39,.395)*(.76+sunlight):vec3(.14,.16,.21),rim*(1.-smoothstep(.32,1.2,aa)));
 }
 gl_FragColor=atmosphere(col);
}`,
});
function regionalRelief(dx,dz) {
  const geo = terrainMesh(size*8, regionSteps, true);
  const values=regionGrid(dx,dz);
  const position=geo.getAttribute("position");
  gridSphere(geo, position, values, size*8);
  return { geo, trim: clipRelief(geo, values, regionSteps, size * 8) };
}


// A single filtered octave source shared by all tiles. Mipmaps integrate the
// grain over the pixel footprint so it stays stable during motion.
const grain = (() => {
  const values = new Uint8Array(256 * 256);
  let seed = 317;
  for (let i = 0; i < values.length; i++) {
    seed = (seed * 16807) % 2147483647;
    values[i] = seed >>> 23;
  }
  const map = new T.DataTexture(values, 256, 256, T.RedFormat);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return { value: map };
})();

function unpackSphere([x,y,z,radius]) {
  return new T.Sphere(new T.Vector3(x,y,z),radius);
}
function asphalt(entry, vertices, index, bounds, boxes) {
  const buffer = new T.InterleavedBuffer(vertices, 6),
    geometry = new T.BufferGeometry();
  geometry.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(buffer, 3, 0),
  );
  geometry.setIndex(new T.BufferAttribute(index, 1));
  geometry.boundingSphere = unpackSphere(bounds);
  geometry.setAttribute("lane", new T.InterleavedBufferAttribute(buffer, 3, 3));
  const material = new T.ShaderMaterial({
    defines: entry.key==="9327-4742"?{STATION:1}:{},
    uniforms: entry.ground.material.uniforms,
    // Draw after opaque objects, before contact shadows. Overlaps follow
    // worker surface order without competing for the same depth sample.
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetUnits: -2,
    side: T.DoubleSide,
    vertexShader:
      "attribute vec3 lane;varying float halfWidth;\n" +
      vertexShader.replace("st=uv;", "st=lane.xy;halfWidth=lane.z;"),
    fragmentShader:
      common +
      `
 varying float halfWidth;
 uniform sampler2D base;
 uniform sampler2D grain;
 ${pavingGLSL}
 ${coachGLSL}
 ${orthoGLSL}
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${spanWater(entry.key,true)}
 vec3 light=texture2D(base,vec2(pos.x,1216.-pos.z)/1216.).rgb;
 // The photographic mask is wider than every asphalt strip. Only the
 // other surface types (negative width per primitive) need a photo lookup.
 if(halfWidth<0.) light=survey(light,vec2(pos.x,1216.-pos.z)/1216.,1.);
 float x=abs(st.x),edge=halfWidth-x;
 vec2 aa=fwidth(st);
 vec2 laneDx=dFdx(st),laneDy=dFdy(st);
 vec2 mapDx=dFdx(pos.xz),mapDy=dFdy(pos.xz);
 float grit=texture2D(grain,pos.xz/16.).r-.5;
 float patches=texture2D(grain,pos.xz/240.).r-.5;
 float wear=texture2D(grain,pos.xz/56.).r-.5;
 float chips=texture2D(grain,pos.xz/4.5).r-.5;
 float surface=grit*.085+patches*.047+wear*.04+chips*.128;
 float polish=max(0.,dot(normalize(eyeVector),reflect(-sunVector,vec3(0.,1.,0.))));
 float lowSun=daylight?pow(polish,24.):0.;
 vec2 ripple=vec2(grit,chips)*.066;
 float gloss=.21;
 vec3 c;
 if(halfWidth< -20. && halfWidth> -45.){
   if(dist>158.)discard;
   float coverage=band(fract(st.x+.5)-.5,.245,aa.x);
   bool yellow=false;
   #ifdef STATION
   if(halfWidth<=-39.){
     yellow=halfWidth==-41.||halfWidth==-42.;
     coverage=band(st.x,st.y,aa.x);
     if(halfWidth==-41.){
       vec2 grid=mat2(.7071,.7071,-.7071,.7071)*st;
       vec2 d=fract(grid/1.26+.5)*1.26-.63;
       float w=.7071*(aa.x+aa.y);
       coverage=max(band(d.x,.073,w),band(d.y,.073,w));
     }
     if(halfWidth==-43.){
       vec2 p=st*vec2(1.,.72);
       float w=max(aa.x,aa.y*.72);
       float ring=band(length(p)-1.21,.087,w);
       vec2 q=p-vec2(.385,0.);
       float zero=band(length(vec2(q.x,max(abs(q.y)-.412,0.)))-.26,.083,w);
       q=p-vec2(-.406,0.);
       q.y=abs(q.y)-.335;
       float three=band(length(q)-.328,.089,w);
       three*=smoothstep(-.05,.05,max(q.x,abs(q.y)-.15));
       coverage=max(ring,max(zero,three));
     }
   }
   #endif
   if(coverage<.04)discard;
   vec3 mineral=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
   float craters=smoothstep(.12,.31,-mineral.x-chips*.107-grit*.107);
   float fade=1.-smoothstep(80.,158.,dist);
   float pigment=clamp(.895+grit*.17+chips*.19+wear*.28-craters*.8,.075,1.);
   vec3 binder=yellow?vec3(.895,.685,.282):vec3(.852,.844,.793);
   vec3 road=daylight?light*.75+vec3(.059,.057,.055):vec3(.116,.134,.159)+light*vec3(.43,.39,.33);
   float bead=daylight?.93+.12*lowSun:.28+.69*light.r;
   ripple=mineral.yz*.82;
   gloss=.74;
   c=mix(road,binder*bead,coverage*fade*pigment)*(1.+mineral.x*.65+surface*.6);
 }else if(halfWidth<0. && halfWidth> -45.){
   // Cut granite kerbs and concrete paving slabs.
   float u=x+halfWidth;
   vec2 slope;
   vec2 unit=vec2(.565,.62);
   vec2 start=vec2(st.x-sign(st.x)*(.245-halfWidth),st.y);
   float det=laneDx.x*laneDy.y-laneDy.x*laneDx.y;
   vec2 along=mapDy*laneDx.x-mapDx*laneDy.x;
   along*=sign(det)/max(length(along),.0000001);
   vec2 normal=vec2(-along.y,along.x);
   vec2 key=vec2(dot(normal,sunVector.xz),dot(along,sunVector.xz));
   c=flagstone(start/unit,laneDx/unit,laneDy/unit,light*.969,key,slope);
   ripple=normal*slope.x+along*slope.y;
   float curb=band(u-.12,.12,aa.x);
   float course=band((fract(st.y/1.26)-.5)*1.26,.009,aa.y);
   float side=band(u-.035,.035,aa.x);
   float highlight=band(u-.085,.012,aa.x);
   vec3 granite=light*(1.12-.33*course-.42*side+.26*highlight)+surface*.76;
   c=mix(c,granite,curb);
   c*=1.-.39*band(u-.237,.016,aa.x);
   c=mix(c,light,smoothstep(1.65,1.95,u));
 }else if(halfWidth<2.){
   // Embedded tram rails and ballasted railway ties. Distances in metres.
   bool tram=halfWidth<1.;
   float gauge=tram?.5:.762;
   float sleeper=band((fract(st.y/.62)-.5)*.62,.105,aa.y);
   c=light*.44+vec3(.17,.17,.18)*(daylight?1.:.48)+surface;
   if(tram){
     // Embedded grooved rail. An asymmetric flange channel faces the
     // centreline of each track. Preserve its coverage in distant views.
     float u=x-gauge;
     // Keep the flange channel and polished rail head open through paint.
     if(halfWidth< -44. && (abs(u+.013)>.105||dist>158.))discard;
     vec3 mixStone=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
     float joint=band((fract(st.y/4.5)-.5)*4.5,.012,aa.y);
     c*=1.+mixStone.x*1.17-.27*joint-.29*band(u,.154,aa.x);
     float scale=daylight?1.:.53;
     c=mix(c,vec3(.103,.082,.062)*scale,.85*band(u+.013,.105,aa.x));
     c*=1.-.74*band(u+.024,.022,aa.x);
     vec3 steel=mix(vec3(.39,.412,.448),vec3(.825,.858,.877),.59+.37*lowSun+.26*wear);
     gloss=mix(.19,1.,band(u-.034,.034,aa.x));
     ripple=mix(mixStone.yz,ripple*.16,gloss);
     c+=scale*(steel*band(u-.034,.034,aa.x)+vec3(.285,.266,.241)*band(u+.065,.013,aa.x));
     c+=vec3(.245)*band(u-.013,.008,aa.x)*scale;
   }else{
     float scale=daylight?1.:.47;
     float y=(fract(st.y/.62)-.5)*.62;
     float u=x-gauge;
     // Crushed stone, stained concrete ties and oxide around the chairs.
     float stone=texture2D(grain,(pos.xz+vec2(.032,.026))/16.).r-.5;
     float speck=clamp(.24*(grit-stone)+.28*chips+.11*wear,-.23,.23);
     c=light*.28+vec3(.225,.216,.204)*scale+scale*(speck+patches*.085);
     c*=1.-.22*band(y+.032,.163,aa.y)*band(x,1.31,aa.x);
     float tie=sleeper*band(x,1.29,aa.x);
     vec3 concrete=(vec3(.415,.39,.353)+patches*.14+wear*.094+grit*.067)*scale;
     c=mix(c,concrete,tie);
     c+=.102*scale*band(y-.094,.012,aa.y)*tie;
     c*=1.-.38*band(u,.255,aa.x);
     float chair=band(u,.184,aa.x)*band(y,.106,aa.y);
     c=mix(c,vec3(.184,.117,.088)*scale,chair);
     float clip=band(abs(u)-.117,.027,aa.x)*band(y,.058,aa.y);
     c+=vec3(.217,.179,.149)*clip*scale;
     c*=1.-.72*band(u+.036,.09,aa.x);
     c+=vec3(.23,.144,.086)*band(u,.071,aa.x)*scale;
     c+=vec3(.54,.6,.678)*band(u,.037,aa.x)*(scale+.34*lowSun);
     #ifdef STATION
     // Rail deck contact and the four rows of mapped stops. In this
     // rotated frame each row is level to within six centimetres.
     vec2 rail=vec2(pos.x-.054*pos.z,pos.z+.054*pos.x);
     if(rail.x>26.&&rail.x<175.&&rail.y>103.&&rail.y<332.){
       float head=rail.x<87.?174.43:rail.x<151.?304.02:rail.x<167.?128.65:116.68;
       float t=rail.y-head;
       float contact=exp(-4.3*max(0.,abs(u)-.096)-2.4*max(0.,abs(t-2.25)-2.15));
       float beam=exp(-.85*abs(t-.57)-1.2*max(0.,x-1.1));
       c*=1.-.56*contact-.218*beam;
       if(rail.x<87.){
          float covered=smoothstep(-5.,2.,t);
          float lamp=.5+.5*cos((t-1.1)*1.04);
          c=mix(c,c*(daylight?.55:.76)+vec3(.133,.102,.069)*(.48+.52*lamp),covered);
       }
     }
     #endif
   }
 }else{
   float rut=abs(x-halfWidth*.5);
   c=vec3(.116,.134,.159)+light*vec3(.43,.39,.33);
   if(daylight)c=light*.75+vec3(.059,.057,.055);
   // Keep the aggregate fixed across joins and the 1216 m tile boundary.
   vec3 mineral=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
   float micro=1.-smoothstep(48.,140.,dist);
   float glint=dot(mineral.yz,sunVector.xz);
   c*=1.+micro*(mineral.x*1.67+glint*(daylight?.69:.36));
   c+=surface*(1.-.63*micro);
   ripple=mineral.yz;
   float track=1.-smoothstep(.07,.37,abs(rut-.78)+wear*.12);
   gloss=.21+.44*track;
   c*=1.-.094*track;
   vec3 face=normalize(vec3(mineral.y,1.,mineral.z));
   float sparkle=pow(max(0.,dot(normalize(eyeVector),reflect(-sunVector,face))),26.);
   c+=vec3(.24,.23,.197)*mix(lowSun,daylight?sparkle:0.,micro)*(.28+track*.44+grit*.18);
   // Service cuts, tar strips and gravel trapped beside the gutter.
   float repair=band(x-halfWidth*.38+.039*wear,.022,aa.x);
   float resurfaced=1.-smoothstep(.73,.79,abs(x-halfWidth*.38));
   float section=1.-smoothstep(1.3,1.34,abs(fract(st.y/21.7)*21.7-8.));
   c*=1.-.28*repair*(.42+.5*patches)-resurfaced*section*.097;
   float gutter=1.-smoothstep(.075,.32,edge);
   c+=gutter*vec3(.074,.068,.056)*(1.+wear*.86);
   // Utility fittings are illustrative. Offset them from one another
   // along each street instead of mirroring hardware across both lanes.
   float span=39.7+halfWidth*.78;
   float sectionID=floor((st.y+3.1)/span);
   float hand=1.-2.*mod(sectionID+floor(halfWidth),2.);
   vec2 lid=vec2(st.x-hand*halfWidth*.68,mod(st.y+3.1,span)-span*.5);
   float cover=length(lid);
   float cap=band(cover,.312,max(aa.x,aa.y));
   c=mix(c,c*.54+.028,cap*(1.-smoothstep(.08,.27,aa.y)));
   float lidAA=max(aa.x,aa.y);
   float groove=band(cover-.259,.011,lidAA);
   vec2 diamond=fract(mat2(.707,.707,-.707,.707)*lid*19.)-.5;
   float tread=band(min(abs(diamond.x),abs(diamond.y)),.087,lidAA*19.);
   float keyhole=length(vec2(abs(lid.x)-.193,lid.y));
   float metal=band(cover-.284,.015,lidAA)-.89*groove+.42*tread*cap;
   c+=vec3(.148,.139,.118)*metal*(1.-smoothstep(.03,.16,lidAA));
   c*=1.-.82*band(keyhole,.023,lidAA);
   if(edge<.4 && halfWidth>=3.5 && halfWidth<=6.){
     float longitudinal=mod(st.y+sign(st.x)*7.24,28.6)-14.3;
     float drain=band(edge-.17,.13,aa.x)*band(longitudinal,.272,aa.y);
     float slot=band(edge-.17,.099,aa.x)*band((fract(longitudinal/.052)-.5)*.052,.014,aa.y);
     float seam=band(edge-.17,.011,aa.x);
     c=mix(c,c*(.6-.42*slot*(1.-seam))+.02,drain*micro);
   }
   float line=band(x,.063,aa.x);
   float stripe=band((fract(st.y/7.5)-.5)*7.5,1.55,aa.y)*line*step(4.,halfWidth);
   float margin=band(edge-.36,.053,aa.x)*step(3.,halfWidth);
   float paint=clamp(.79+wear*.35+grit*.28+min(0.,mineral.x*1.92),0.,1.);
   #ifdef STATION
   if((pos.x>45.&&pos.x<318.&&abs(pos.z+.046*pos.x-438.)<19.)||
      (pos.x>236.&&pos.x<266.&&pos.z>396.&&pos.z<416.)||
      (pos.x>319.&&pos.x<345.&&pos.z>305.&&pos.z<391.))paint=0.;
   #endif
   c+=vec3(.51,.49,.43)*max(margin*.68,stripe)*paint;
   c*=.62+.38*smoothstep(.0,.32,edge);
 }
 c=mix(c,light,smoothstep(165.,460.,dist));
 #ifdef STATION
 c=shopLight(arcadeLight(c,pos.xz,grit),pos.xz,grit);
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,vec3(0.,1.,0.),1.):0.;
 if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
 if(roadFilm>0. && dist<160. && (halfWidth>=2. || halfWidth<1.)){
   bool road=halfWidth>=2.;
   float pool=road?.16*(1.-smoothstep(.15,.74,edge))+.12*gloss:0.;
   float amount=road?1.:(halfWidth< -20.?.45:.64);
   damp(c,eyeVector,ripple,gloss,wear+.48*patches+.21*grit,pool,exposure,amount);
 }
 if(coachCount>0)c=roadResponse(c,eyeVector,ripple,gloss,exposure);
 gl_FragColor=atmosphere(c);
 }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.renderOrder = 1;
  mesh.position.copy(entry.ground.position);
  entry.group.add(mesh);
  clipSurvey(mesh, boxes, undefined, true);
  entry.street = mesh;
}

// Enclose the rectangular terrain prism during the height write itself.
function gridSphere(geometry, position, grid, span) {
  let min = Infinity, max = -Infinity;
  for (let i = 0; i < grid.length; i++) {
    const y = grid[i];
    position.setY(i, y);
    min = Math.min(min, y);
    max = Math.max(max, y);
  }
  geometry.boundingSphere = new T.Sphere(
    new T.Vector3(span/2, (min+max)/2, span/2),
    Math.hypot(span,span,max-min)/2 + .001,
  );
}
function groundMesh(entry, data, tex) {
  const { key, x, y, group } = entry;
  entry.tex = tex;
  if (data.marketLight) {
    const light = new T.DataTexture(data.marketLight, 1280, 512, T.RGFormat);
    light.generateMipmaps = true;
    light.minFilter = T.LinearMipmapLinearFilter;
    light.magFilter = T.LinearFilter;
    light.needsUpdate = true;
    entry.marketLight = light;
  }
  entry.sun = new T.Texture(data.sun);
  entry.sun.anisotropy = 4;
  entry.sun.needsUpdate = true;
  tex.anisotropy = 4;
  const ground = new T.Mesh(
    terrainGeometry(data.terrain),
    new T.ShaderMaterial({
      defines: key === "9327-4742" ? { STATION: 1 }
          : key==="9325-4744"?{PORT_APRON:1}:{},
      vertexShader:
        "varying vec3 terrainNormal;\n" +
        vertexShader.replace(
          "pos=position;",
          "pos=position;terrainNormal=normal;",
        ),
      uniforms: {
        daylight,
        grain,
        ...pavingUniforms,
        ...roadUniforms,
        waveTime,
        ...wakeUniforms,
        ...skyUniforms,
        ...reflectionUniforms,
        ...sunUniforms,
        marketLight: { value: entry.marketLight ?? null },
        ...orthoUniforms(),
        base: { value: daylight.value ? entry.sun : tex },
      },
      fragmentShader:
        common +
        `
 uniform sampler2D base;
 uniform sampler2D grain;
 ${pavingGLSL}
 ${coachGLSL}
 ${waterGLSL}
 ${orthoGLSL}
 #ifdef STATION
 uniform sampler2D marketLight;
 #endif
 varying vec3 terrainNormal;
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float soil=texture2D(grain,pos.xz/32.).r-.5;
 float field=texture2D(grain,pos.xz/608.).r-.5;
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${spanWater(key)}
 // Land cover comes from the tile before the aerial survey is blended.
 // The aerial view supplies larger variations in grass and gravel.
 float park=smoothstep(.027,.083,c.g-c.r)*(1.-smoothstep(.0,.04,c.b-c.g));
 c=survey(c,st,1.-water);
 vec2 p=pos.xz;
 vec2 dx=dFdx(p),dy=dFdy(p);
 #ifndef AERIAL_ATLAS
 if(dist<150.&&water<.01){
   float green=max(park,smoothstep(.012,.065,c.g-max(c.r,c.b)));
   float grit=textureGrad(grain,p/6.,dx/6.,dy/6.).r-.5;
   vec2 cut=vec2(12.,4.);
   float blades=textureGrad(grain,p/cut,dx/cut,dy/cut).r-.5;
   float tufts=textureGrad(grain,p/72.,dx/72.,dy/72.).r-.5;
   float edge=1.-smoothstep(50.,150.,dist);
   float cover=smoothstep(.0,.88,green+.35*soil+.15*tufts);
   vec3 moss=mix(vec3(.76,.87,.61),vec3(1.11,1.05,.95),.58+tufts);
   c*=mix(vec3(1.),moss,cover*edge);
   c*=1.+edge*(grit*.27+cover*(.18*soil+.39*blades+.12*tufts));
 }
 #endif
 float relief=dot(normalize(terrainNormal),sunVector)-sunVector.y;
 if(daylight)c*=vec3(.91,.922,.932)*clamp(1.+relief*1.14,.58,1.26);
 else c*=clamp(1.+relief*.46,.74,1.16);
 c+=soil*.066+field*.035;
 c=harbor(eyeVector,grain,c,water);
 #ifdef PORT_APRON
 // The survey sees the top of the elevated departure lounge. Keep the
 // photographed roof off the vehicle lanes and the covered entrance.
 vec2 hall=mat2(.883,-.469,.469,.883)*(pos.xz-vec2(1075.,298.))-vec2(10.4,0.);
 float lateral=abs(hall.x);
 float lobby=max(lateral-17.,abs(hall.y+72.)-12.);
 float wings=max(lateral-50.,max(hall.y-53.-.35*lateral,1.+lateral*.69-hall.y));
 float pavement=min(lobby,wings);
 if(pavement<5.&&water<.01){
    vec2 course=hall/(lobby<wings?vec2(.8,.4):vec2(4.,6.));
    vec2 pixel=max(fwidth(course),vec2(.0001));
    vec2 gap=smoothstep(.486-.5*pixel,.486+.5*pixel,abs(fract(course)-.5));
    float joints=max(gap.x,gap.y)*(1.-smoothstep(.15,.85,max(pixel.x,pixel.y)));
    float fleck=textureGrad(grain,p/5.,dx/5.,dy/5.).r-.5;
    float shade=1.-smoothstep(-6.,4.,pavement);
    vec3 tint=daylight?vec3(.46,.463,.47):vec3(.115,.145,.20);
    tint*=1.+.23*fleck+.14*soil-.23*joints-.34*shade;
    if(lobby<wings){
      float glow=exp(-abs(hall.y+66.)*.18)*(.73-.26*cos(hall.x*1.0134));
      tint+=daylight?vec3(.045):vec3(.45,.32,.18)*glow;
    }
    c=mix(c,tint,1.-smoothstep(.3,5.,pavement));
 }
 #endif
 #ifdef STATION
 c=shopLight(arcadeLight(c,pos.xz,soil),pos.xz,soil);
 // Mask the photographed canopies and their baked shadows, including after closing.
 vec2 mp=pos.xz-vec2(825.,749.);
 mp.y+=mp.x*.046;
 float apron=min(max(abs(mp.x)-75.,abs(mp.y+2.)-18.),max(abs(mp.x-48.)-41.,abs(mp.y-21.)-23.));
 if(apron<0. && water<.01){
   vec2 st=mp*vec2(4.5,6.6);
   vec2 fw=max(fwidth(st),vec2(.001));
   st.x+=mod(floor(st.y),2.)*.5;
   vec2 line=smoothstep(.467-fw*.5,.467+fw*.5,abs(fract(st)-.5));
   float stoneColor=textureLod(grain,(floor(st)+.5)/256.,0.).r-.5;
   float fade=1.-smoothstep(.21,.98,max(fw.x,fw.y));
   vec3 setts=daylight?vec3(.612,.58,.539):vec3(.164,.177,.212);
   if(!daylight){
     float wash=exp(-abs(mp.y+18.)*.108)*(.68+.32*cos(mp.x*.32));
     float lamp=exp(-.094*length(mp-vec2(-34.,28.)))+exp(-.131*length(mp-vec2(31.,-8.)));
     setts+=vec3(.417,.258,.115)*(wash+.72*lamp);
   }
   setts*=1.+soil*.33+field*.18+(textureGrad(grain,p/6.,dx/6.,dy/6.).r-.5)*.17+fade*(stoneColor*.28-.31*max(line.x,line.y));
   if(daylight){
     vec2 size=vec2(160.,64.);
     vec2 shade=textureGrad(marketLight,(p-vec2(750.,726.))/size,dx/size,dy/size).rg;
     setts*=1.-shade.r;
     setts+=shade.g*vec3(.118,.038,-.014)*(1.-shade.r);
   }
   c=mix(c,setts,1.-smoothstep(-4.3,0.,apron));
 }
 #ifndef AERIAL_ATLAS
 // Railway Square granite setts, with a larger perimeter paving course.
 vec2 square=mat2(.9985,.054,-.054,.9985)*(pos.xz-vec2(274.,350.));
 float edge=max(abs(square.x)-54.,abs(square.y)-67.);
 if(edge<0.&&dist<245.){
   vec2 stone=square*vec2(3.84,5.86);
   vec2 fw=max(fwidth(stone),vec2(.002));
   stone.x+=mod(floor(stone.y),2.)*.5;
   vec2 border=abs(fract(stone)-.5);
   vec2 joint=smoothstep(.475-fw*.5,.475+fw*.5,border);
   float shade=textureLod(grain,(floor(stone)+.5)/256.,0.).r-.5;
   float focus=1.-smoothstep(.16,.88,max(fw.x,fw.y));
   float setts=(1.-.26*max(joint.x,joint.y)+shade*.25);
   float lane=1.-smoothstep(.15,.24,abs(mod(square.x,10.)-5.));
   vec3 tint=daylight?vec3(.555,.537,.501):vec3(.13,.144,.172);
   vec3 paving=mix(c,tint,daylight?.53:.23);
   paving*=mix(1.,setts,focus)+soil*.19+.095*lane;
   c=mix(c,paving,(1.-smoothstep(-6.,0.,edge))*(1.-smoothstep(86.,245.,dist)));
 }
 // Rautatientori pavement. The kerb turns inward below the bus bay.
 // Keep the shadows of photographed vehicles out of the simulated light.
 mat2 eastFrame=mat2(.99855,.05386,-.05386,.99855);
 vec2 walk=eastFrame*(p-vec2(194.27,361.61));
 float kerb=8.81-2.85*smoothstep(-9.,-5.,walk.y)-1.75*smoothstep(16.,19.,walk.y);
 float limit=max(max(walk.x-kerb,-walk.x-5.3),abs(walk.y+11.)-30.5);
 if(limit<1.&&dist<210.){
   float base=walk.y< -22.1? .20:walk.y< -4.55? -2.65:walk.y<4.6?.51:walk.y<7.15?.48:2.06;
   float gap=max(0.,walk.x-base);
   float stepEdge=length(max(abs(walk-vec2(.91,0.))-vec2(1.22,1.1),vec2(0.)));
   float contact=.29*exp(-gap*1.67)+.43*exp(-stepEdge*4.8);
   vec3 tint=daylight?vec3(.554,.527,.495):vec3(.121,.142,.185);
   vec2 slope;
   mat2 tiles=eastFrame/.603;
   vec3 slab=flagstone(walk/.603,tiles*dx,tiles*dy,tint,sunVector.xz,slope);
   float strip=abs(walk.x-kerb+.26);
   slab*=1.+.117*(1.-smoothstep(.064,.12,strip))+.105*soil;
   if(!daylight){
     float bay=clamp(walk.y,-20.,-6.);
     vec3 toHall=vec3(-2.51-walk.x,5.9,bay-walk.y);
     vec3 toDoor=vec3(1.25-walk.x,2.52,-walk.y);
     vec3 ray=normalize(vec3(eastFrame*eyeVector.xz,eyeVector.y).xzy);
     vec3 n=normalize(vec3(slope.x,1.,slope.y));
     float door=exp(-.51*length(toDoor.xz))*(.34+.85*pow(max(0.,dot(n,normalize(ray+normalize(toDoor)))),26.));
     float light=exp(-.25*length(toHall.xz))*(.26+.43*pow(max(0.,dot(n,normalize(ray+normalize(toHall)))),32.));
     slab+=vec3(.91,.527,.236)*(door+light);
   }
   c=mix(c,slab*(1.-contact),(1.-smoothstep(-.4,.95,limit))*(1.-smoothstep(102.,210.,dist)));
 }
 // Paving under the former flower stand. The diagonal hot counter
 // casts light past the roof, with contact at each measured support.
 vec2 booth=mat2(.99833,.05783,-.05783,.99833)*(p-vec2(219.56,399.54));
 float canopyEdge=max(abs(booth.x),abs(booth.y));
 if(canopyEdge<7. && dist<180.){
   vec2 grill=mat2(.7071,.7071,-.7071,.7071)*booth;
   float gap=length(max(abs(grill)-vec2(1.32,1.10),vec2(0.)));
   float foot=length(max(abs(abs(booth)-3.84)-.126,vec2(0.)));
   float barrel=max(0.,length(booth-vec2(3.172,3.657))-.273);
   float shadow=.48*exp(-5.*gap)+.65*exp(-8.*min(foot,barrel));
   float spill=length(vec2(max(0.,abs(grill.x)-1.12),grill.y-1.6));
   vec3 tint=daylight?vec3(.542,.524,.479):vec3(.137,.153,.18)+vec3(.511,.325,.174)*exp(-.51*spill);
   vec2 slope;
   mat2 pavement=mat2(.99833,.05783,-.05783,.99833)/.59;
   vec3 slab=flagstone(booth/.59,pavement*dx,pavement*dy,tint,sunVector.xz,slope);
   vec2 drain=abs(abs(booth)-vec2(3.85,3.85));
   float grate=step(min(drain.x,drain.y),.075)*step(canopyEdge,3.85);
   slab*=1.-grate*.56;
   c=mix(c,slab*(1.-shadow),(1.-smoothstep(4.05,6.6,canopyEdge))*(1.-smoothstep(114.,180.,dist)));
 }
 #endif
 vec2 q=pos.xz-vec2(140.5,395.5);
 q=mat2(.9985,.054,-.054,.9985)*q;
 vec2 qdx=dFdx(q),qdy=dFdy(q);
 if(q.x> -99. && q.x<66. && q.y> -22. && q.y<22.){
   float pattern=smoothstep(.03,.16,abs(fract(q.x*.094)-.5));
   float spill=exp(-abs(q.y-2.)*.16)*(.4+.16*cos(q.x*.34))*(1.-smoothstep(41.,60.,abs(q.x)));
   vec3 paving=daylight?vec3(.564,.538,.502):vec3(.115,.139,.184)+vec3(.49,.26,.097)*spill;
   paving*=.94+.06*pattern+.085*soil;
   vec2 canopy=vec2(min(abs(q.x)-10.5,abs(abs(q.x)-29.5)-5.),abs(q.y-1.8)-mix(2.41,3.28,step(15.,q.x)));
   paving*=.57+.43*smoothstep(-.4,1.3,max(canopy.x,canopy.y));
   if(!daylight){
     float light=exp(-.47*max(0.,canopy.x)-.27*abs(q.y-4.));
     light+=.8*exp(-abs(abs(q.x)-34.5)*.33-.56*max(0.,canopy.y));
     float streak=pow(.5+.5*cos(q.x*2.91+soil*.32),3.);
     paving+=vec3(.48,.263,.102)*light*(.72+.35*streak+soil*.32);
   }
 #ifndef AERIAL_ATLAS
   ${forecourtGLSL}
 #endif
   float fade=1.-smoothstep(0.,2.8,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
   c=mix(c,paving,fade);
 }
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
 if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
 #ifndef AERIAL_ATLAS
 if(coachCount>0)c=roadResponse(c,eyeVector,vec2(soil,field)*.045,.14,exposure);
 #endif
 gl_FragColor=atmosphere(c);
 }`,
    }),
  );
  clipSurvey(ground, data.terrain.boxes);
  ground.position.set(x * size, 0, y * size);
  // Let opaque roofs and walls fill depth before the terrain shader
  // samples paving, orthophotos and water. Road decals still follow at 1.
  ground.renderOrder = 0.5;
  ground.userData.high = data.terrain.high;
  entry.ground = ground;
  group.add(ground);
  if (data.road.length) asphalt(entry, data.road, data.roadIndex, data.roadBounds, data.roadBoxes);
}

function horizonMap(entry, data) {
  const map = new T.DataTexture(data.horizon, 608, 608, T.RedFormat);
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  entry.shadow = map;
  return map;
}

function plant(entry,data,link) {
  entry.updateGrove = vegetation(entry.group,entry.key,data.grove,
    data.streetMask,data.irradiance,data.lightCells,link);
}

function mount(scene, entry, data, tex) {
  const { key, x, y } = entry;
  if (entry.range < 1600) {
    invalidateSun();
    invalidateReflection();
  }
  const { tracks, grove, lamps } = data;
  if (tracks) platforms = tracks;
  if (data.poles) signalPoles ??= data.poles;
  const group = entry.group ??= new T.Group();
  scene.add(group);
  setLamps(key, x, y, lamps);
  walkers(entry, data.walks, data.people);
  tramTile(entry, data.rails, data.railway, data.graph);
  mountCatenary(entry, data.wires);
  entry.grove = grove;
  entry.posts = data.posts;
  if (grove.length && !entry.updateGrove) plant(entry,data);
  if (!entry.ground) groundMesh(entry,data,tex);
  const ground = entry.ground;
  // Lighting can change during the staged uploads.
  ground.material.uniforms.base.value = daylight.value ? entry.sun : tex;
  reflectBank(group,ground,entry.grid);
  entry.updateLawn ??= lawn(entry, data.lawn);
  if (!data.horizon) return;
  const map = entry.shadow ?? horizonMap(entry, data);
  entry.heights = data.heights;
  entry.openings = data.openings;
  if (data.parts.length) {
    if (!entry.city) mountMunicipal(entry, data.parts, map, atlas);
    mountRoofs(entry);
    if (data.landmarks) {
      showFallbacks(data.landmarks, ground.material.uniforms.aerial);
      if (tracks && !entry.concourse) concourse(entry, tracks, data.station, data.extras);
    }
  }
  if (!entry.buildings) prepareBuildings(entry, data, map);
}

function prepareBuildings(entry, data, map) {
  const { xyz, uv, styles, vents } = data;
  const { group, ground } = entry;
  if (!xyz?.length) return;
  const geo = new T.BufferGeometry();
  geo.boundingSphere = unpackSphere(data.buildingBounds);
  geo.setIndex(new T.BufferAttribute(data.buildingIndex, 1));
  geo.setAttribute("position", new T.BufferAttribute(xyz, 3));
  geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
  geo.setAttribute("style", new T.BufferAttribute(styles, 2));
  geo.setAttribute("normal", new T.BufferAttribute(data.normals, 3, true));
  const material = buildings.clone();
  Object.assign(material.uniforms, sunUniforms);
  material.uniforms.daylight = daylight;
  material.uniforms.facades.value = atlas;
  material.uniforms.grain = grain;
  material.uniforms.horizon.value = map;
  const mesh = new T.Mesh(geo, material);
  mesh.position.copy(ground.position);
  // Put surveyed walls and opaque vehicle interiors in the depth buffer
  // before shading the fallback blocks behind them. Still precede terrain.
  mesh.renderOrder = 0.25;
  group.add(mesh);
  clipSurvey(mesh, data.buildingBoxes, undefined, true);
  entry.buildings = mesh;
  if (data.decks?.length) entry.updateDecks = balconyBays(entry, data.decks);
  mesh.layers.enable(1);
  if (vents.length) {
    const details = new T.InstancedMesh(
      ventGeometry,
      ventMaterial,
      vents.length,
    );
    const obj = new T.Object3D();
    vents.forEach(([a, y, b], i) => {
      obj.position.set(a, y + 0.75, b);
      obj.scale.set(i % 3 ? 1.18 : 2.55, 1.8, i % 2 ? 1.4 : 2.2);
      obj.updateMatrix();
      details.setMatrixAt(i, obj.matrix);
    });
    details.position.copy(mesh.position);
    group.add(details);
    entry.roofs = details;
    details.layers.enable(1);
  }
}
import { vegetation, checkSamples } from "./vegetation.js";

// Keep the full-detail street texture only around the camera target.
const ventGeometry = new T.BoxGeometry();
const ventMaterial = displayMaterial({ vertexColors: true });
const values = [];
for (let i = 0; i < 24; i++) {
  const normal = ventGeometry.attributes.normal;
  const tone = 0.048 + 0.135 * normal.getY(i) + 0.026 * normal.getX(i);
  values.push(tone, tone * 1.1, tone * 1.28);
}
ventGeometry.setAttribute("color", new T.Float32BufferAttribute(values, 3));
const active = new Map(),
  overview = new Map(),
  failures = new Map();
const workers = [];
let firstTile = true;
let scene,
  queue = [],
  wanted = new Set(),
  pending = 0;
const bounds = { west: -23, east: 17, north: -22, south: 10 };
export const limits = [
  bounds.west * size,
  bounds.east * size,
  bounds.north * size,
  bounds.south * size,
];
const opening=new Map();
const openingStream = createOpeningStream();
async function firstBlocks(){
  if(!files?.["/skyline.bin"])return;
  const bytes=await openingBytes("/skyline.bin");
  const material=new T.ShaderMaterial({
    uniforms:{daylight},vertexShader,
    fragmentShader:common+`
    void main(){
      if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
      vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
      float roof=step(.7,n.y);
      float paint=fract(pos.y*.173);
      vec3 c;
      if(daylight){
        vec3 wall=mix(vec3(.65,.55,.44),vec3(.85,.82,.75),paint);
        c=mix(wall,vec3(.25,.30,.34)+.11*paint,roof);
        c*=.64+.57*max(0.,dot(n,sunVector));
      }else{
        c=mix(vec3(.091,.123,.19),vec3(.14,.18,.243)+paint*.046,roof);
        vec2 uv=vec2(dot(pos.xz,vec2(n.z,-n.x))*.29,pos.y*.28);
        vec2 cell=abs(fract(uv)-.5);
        float lit=step(.81,fract(dot(floor(uv),vec2(.391,.739))));
        c+=vec3(.55,.35,.15)*lit*(1.-roof)*(1.-smoothstep(.17,.33,max(cell.x,cell.y)));
      }
      gl_FragColor=atmosphere(c);
    }`
  });
  for(const {x,z,positions,indices} of skylineTiles(bytes)){
    const key=(9327+x)+"-"+(4742+z);
    if(active.has(key))continue;
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.BufferAttribute(positions,3));
    geometry.setIndex(new T.BufferAttribute(indices,1));
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x*size,0,z*size);
    scene.add(mesh);
    opening.set(key,mesh);
  }
  performance.mark("hsl-skyline");
}
function retireOpening(key){
  const mesh=opening.get(key);
  if(!mesh)return;
  opening.delete(key);
  scene.remove(mesh);
  mesh.geometry.dispose();
  if(!opening.size)mesh.material.dispose();
}
// Keep the opening mesh until all the incoming tile's pieces are ready.
// Link the exact production materials between texture uploads. On compact
// devices Three draws directly to the canvas, so the program keys match.
let pendingTile;
export function bindTile(renderer,camera,betweenFrames = false) {
  if (!pendingTile || renderer.getRenderTarget()) return;
  const { bindings } = pendingTile;
  const start = performance.now();
  // A single shader still linking must not hold up unrelated ready meshes.
  // Inspect each candidate at most once in this frame.
  for (let remaining = bindings.length; remaining > 0; remaining--) {
    const mesh = bindings.shift();
    const program = renderer.properties.get(mesh.material).currentProgram;
    if (program && !program.isReady()) {
      bindings.push(mesh);
      if (performance.now() - start > 2) break;
      continue;
    }
    if (betweenFrames || pendingTile.linear) {
      // The visible canvas must remain untouched until the next real draw.
      const target = pendingTile.staging ??= new T.WebGLRenderTarget(1,1);
      renderer.setRenderTarget(target);
      try {
        stageDraw(renderer,camera,mesh,target);
      } finally {
        renderer.setRenderTarget(null);
      }
    } else stageDraw(renderer,camera,mesh);
    if (performance.now()-start>2) break;
  }
}

function prepareTile(entry, data, tex, renderer, camera) {
  if (!data.parts.length && (entry.compact || entry.range > 1600)) return;
  const parallel = renderer.extensions.has("KHR_parallel_shader_compile");
  if (!entry.compact) {
    // Start the terrain, street and survey variants on the first upload.
    // Wait offscreen while the remaining atlases arrive. Otherwise the
    // first visible draw synchronously asks for every program's uniforms.
    if (!parallel || !data.horizon) return;
    // Resident materials retain Three's shared programs. Reuse them without
    // starting another compile pass. Once evicted, the next tile warms again.
    const variant = entry.key === "9325-4744" ? "port" :
      data.parts.length ? surveyVariant(entry.key) : "fallback";
    entry.tileProgram = variant;
    for (const tile of active.values())
      if (tile.tileProgram === variant && tile.quality === entry.quality) return;
    function stage(step) {
      // Spread the station setup over its eight transfers. Keep the scene
      // and the live street indexes unchanged until the tile is complete.
      const split = data.station && entry.first && data.parts.length === 8;
      if (!step) {
        entry.group = new T.Group();
        groundMesh(entry, data, tex);
        const map = horizonMap(entry, data);
        if (data.parts.length) mountMunicipal(entry, data.parts, map, atlas);
        prepareBuildings(entry, data, map);
      }
      if (data.station) {
        if (step === (split ? 1 : 0)) concourse(entry,data.tracks,data.station,data.extras);
        if (step === 2) data.graph = prepareRails(entry,data.rails,data.railway);
        if (step === 3) data.people = prepareWalkers(entry,data.walks);
        if (step === 4 && entry.marketLight) renderer.initTexture(entry.marketLight);
        if (step === 5) entry.updateLawn = lawn(entry,data.lawn);
        if (step === 6 && data.grove.length) plant(entry,data);
        if (split && step === 2) {
          pendingTile = entry;
          entry.staging = cityCompileTarget(renderer, entry.quality);
          entry.linear = !!entry.staging;
          entry.bindings = [...entry.concourse, entry.ground, entry.city[0], entry.city[1]];
        }
        entry.bindings?.push(entry.city[step]);
      }
      if (step !== (split ? 2 : 0)) return;
      entry.linking = true;
      compileCity(renderer, entry.group, camera, entry.quality, scene)
        .then(() => { entry.linking = false; });
    }
    // A fallback tile has no survey uploads to trigger the callback.
    if (!data.parts.length) return stage(0);
    return stage;
  }
  function link(object) {
    if (!parallel || !object) return;
    renderer.compile(object, camera, scene);
    if (entry.bindings && object.isMesh) entry.bindings.push(object);
  }
  return (step) => {
    if (!step) {
      entry.group = new T.Group();
      if (parallel && data.landmarks && data.horizon && data.parts.length === 8) {
        pendingTile = entry;
        entry.bindings = [];
      }
      groundMesh(entry,data,tex);
      renderer.initTexture(daylight.value ? entry.sun : tex);
      link(entry.ground);
      link(entry.street);
    } else if (data.landmarks) {
      // Keep façade construction separate from the station interior.
      if (step <= 4 && !(entry.bindings && step === 3))
        link(prepareStationPart(entry, step-1));
      if (entry.bindings && step === 5) link(prepareStationPart(entry, 2));
      if (step === 1) data.graph = prepareRails(entry,data.rails,data.railway);
      // On the eight-sheet station path the early slots are occupied by
      // building and concourse programs. Use the last two for CPU setup.
      if (step === (entry.bindings ? 6 : 2)) data.people = prepareWalkers(entry,data.walks);
      if (step === (entry.bindings ? 7 : 3)) entry.updateLawn = lawn(entry,data.lawn);
    }
    if (data.station && step === (entry.bindings ? 3 : 5)) {
      concourse(entry,data.tracks,data.station,data.extras);
      for (const mesh of entry.concourse) link(mesh);
    }
    if (entry.bindings) {
      // Bind only sheets whose matching texture has reached the GPU.
      if (step === 0) {
        mountMunicipal(entry, data.parts, horizonMap(entry, data), atlas);
        renderer.initTexture(entry.shadow);
      }
      link(entry.city[step]);
      if (step === 1) prepareSupplements(data.landmarks, link);
      if (step === 5 && data.lamps?.length) prepareStreet(link);
      if (step === 2) {
        prepareBuildings(entry,data,entry.shadow);
        link(entry.buildings);
        link(entry.roofs);
      }
      if (step === 4 && data.grove.length) {
        // Select the real coverage variant before compilation. Staging skips draw hooks.
        checkSamples(renderer);
        plant(entry,data,link);
      }
    } else if (step === data.parts.length - 1 && data.horizon) {
      mountMunicipal(entry, data.parts, entry.shadow ?? horizonMap(entry, data), atlas);
      renderer.initTexture(entry.shadow);
      link(entry.city[0]);
    }
  };
}

function discardStaged(entry) {
  entry.group.traverse(o=>{ if(o.isInstancedMesh)o.dispose(); });
  entry.blades?.material.dispose();
  entry.buildings?.geometry.dispose();
  entry.buildings?.material.dispose();
  for(const mesh of [entry.ground,entry.street,...(entry.concourse || [])]) {
    mesh?.geometry.dispose();
    mesh?.material.dispose();
  }
  entry.shadow?.dispose();
  entry.sun?.dispose();
  entry.marketLight?.dispose();
  disposeMunicipal(entry);
}

export function build(root, renderer, camera) {
  scene = root;
  root.add(terrainLayer);
  firstBlocks().catch(e=>console.warn("Opening skyline unavailable",e));
  const concurrency = compactDevice() ? 2 : 3;
  openingStream.begin(compactDevice() && files && !location.search);
  openingStream.ready.then(pump);
  for (let i = 0; i < concurrency; i++) {
    const worker = new Worker(new URL("./tile.worker.js", import.meta.url), {
      type: "module",
    });
    workers.push(worker);
    worker.onmessage = async ({ data }) => {
      const entry = worker.entry;
      if (data.openingProgress) return openingStream.progress();
      if (data.openingDownloaded) return openingStream.downloaded();
      // Each worker owns a single height grid. Keep it through the last
      // reflection read, including async uploads, then reuse it on dispatch.
      entry.grid = data.grid;
      openingStream.release();
      let tex;
      try {
        if (data.error) throw Error(data.error);
        const stillWanted = () => wanted.has(entry.key);
        if (!stillWanted()) return;
        tex = new T.Texture(data.bitmap);
        tex.needsUpdate = true;
        await stageMunicipal(data.parts, renderer, stillWanted, prepareTile(entry,data,tex,renderer,camera), entry.first);
        if (!stillWanted()) return;
        // A single-sheet tile has no other uploads to hide a cold shader
        // link behind. Avoid forcing the driver's result on the first pan.
        for (let i=0; entry.linking && i<24 && stillWanted(); i++)
          await new Promise(requestAnimationFrame);
        await uploadSlot(125, entry.first);
        // Keep the opening mesh until the frame loop has staged the last
        // VAOs. Bound the wait if a browser never reports shader readiness.
        for (let i = 0; i < 8 && entry.bindings?.length && stillWanted(); i++)
          await new Promise(requestAnimationFrame);
        if (!stillWanted()) return;
        mount(terrainLayer, entry, data, tex);
        lockTile(entry.group);
        retireOpening(entry.key);
        active.set(entry.key, entry);
        if (entry.key === "9327-4742")
          performance.mark("hsl-station", { detail: data.parts.length });
      } catch (e) {
        failures.set(entry.key, performance.now() + 30000);
        console.warn("Tile unavailable", entry.key, e);
      } finally {
        if (pendingTile === entry) {
          pendingTile = undefined;
          entry.staging?.dispose();
          entry.staging = undefined;
          entry.bindings = undefined;
        }
        if (active.get(entry.key) !== entry) {
          if (entry.group && !entry.group.parent) discardStaged(entry);
          tex?.dispose();
          data.bitmap?.close();
          data.sun?.close();
          if (!entry.city) for (const p of data.parts || []) {
            p.photo?.dispose();
            p.bitmap.close();
          }
        }
        worker.grid = entry.grid;
        entry.grid = undefined;
        worker.entry = null;
        pump();
      }
    };
  }
}
function pump() {
  for (const worker of workers) {
    if (worker.entry) continue;
    while (queue.length) {
      const entry = queue.shift();
      if (
        active.has(entry.key) ||
        workers.some((w) => w.entry?.key === entry.key) ||
        failures.get(entry.key) > performance.now()
      )
        continue;
      // A reversal often drops the horizon before the worker can finish.
      // Keep visible resident tiles and complete foreground requests, but
      // don't start speculative distant city builds until scale settles.
      if (entry.range > 1800 && settlingZoom()) continue;
      if (!openingStream.allow(entry.key)) {
        queue.unshift(entry);
        return;
      }
      entry.grid = sampleTile(entry.x, entry.y, heightAt, worker.grid);
      worker.entry = entry;
      entry.opening = openingStream.pending;
      worker.postMessage(entry, [entry.grid.buffer]);
      entry.first = firstTile && !entry.compact;
      firstTile = false;
      break;
    }
  }
}
function drop(s) {
  invalidateSun();
  terrainLayer.remove(s.group);
  s.group.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
  });
  s.street?.geometry.dispose();
  s.street?.material.dispose();
  s.buildings?.geometry.dispose();
  s.decks?.geometry.dispose();
  for (const mesh of s.concourse || []) {
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
  disposeRoofs(s);
  disposeMunicipal(s);
  disposeOrtho(s);
  s.shadow?.dispose();
  if (s.key === "9327-4742") showFallbacks();
  s.buildings?.material.dispose();
  s.blades.material.dispose();
  s.ground.geometry.dispose();
  s.ground.material.dispose();
  s.marketLight?.dispose();
  s.sun.dispose();
  s.sun.image.close();
  s.tex.dispose();
  s.tex.image?.close?.();
  s.hi?.image.close();
  s.hi?.dispose();
  setLamps(s.key);
  walkers(s);
  tramTile(s);
  s.wires?.geometry.dispose();
  active.delete(s.key);
}
function backdrop(x, z, dist) {
  for (let a = 1163; a <= 1167; a++)
    for (let b = 590; b <= 593; b++) {
      const key = a + "-" + b,
        dx = a * 8 - 9327,
        dz = b * 8 - 4742;
      const region = overview.get(key);
      const range = Math.hypot((dx + 4) * size - x, (dz + 4) * size - z);
      if (range < 9000 + dist * 1.6 && !region) {
        const map = new T.Texture();
        const controller = new AbortController();
        const { signal } = controller;
        const path="/region/"+key+".webp";
        const partial = terrainPending();
        const {geo, trim} = partial ? {geo: flatRegion(size*8)} : regionalRelief(dx,dz);
        const preview=takeBoot("/opening/"+key+".webp");
        const boot=preview ?? takeBoot(path);
        function install(image,small) {
          if (signal.aborted) return image.close();
          if (map.image) {
            map.dispose();
            map.image.close();
          }
          if (small || ground.userData.preview) {
            ground.userData.preview = small ? key : undefined;
            mapRegion(ground.geometry, ground.userData.partial ? flatSteps : regionSteps, ground.userData.preview);
          }
          map.image=image;
          map.needsUpdate=true;
        }
        // Already decoded boot images must be bound synchronously. A
        // promise continuation here would leave a blank first frame.
        async function streamRegion() {
          const image=boot?.image ?? (boot && await boot);
          if(image) {
            install(image,!!preview);
            if(!preview || signal.aborted) return;
            await openingStream.imagery;
            if (signal.aborted) return;
          }
          const full=await decodeTexture(path,signal);
          await uploadSlot();
          install(full,false);
        }
        const ground = new T.Mesh(
          geo,
          new T.ShaderMaterial({
            vertexShader,
            uniforms: { daylight, base: { value: map },waveTime, waveField:wakeUniforms.waveField },
            fragmentShader:
              common +
              `
 uniform sampler2D base,waveField;
 uniform float waveTime;
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float sea=smoothstep(.115,.173,c.b-c.r)*(1.-smoothstep(.067,.10,c.r));
 vec3 world=cameraPosition-eyeVector;
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 vec3 ray=-normalize(eyeVector);
 vec2 wind=vec2(dot(world.xz,vec2(.8,.6)),dot(world.xz,vec2(-.6,.8)));
 float gust=texture2D(waveField,(wind-vec2(4.6,.552)*waveTime)/vec2(840.,362.)).b-.5;
 float breeze=clamp(.5+gust*1.52,0.,1.);
 vec3 sky=mix(horizonColor(ray),daylight?vec3(.29,.50,.75):vec3(.045,.065,.132),smoothstep(.0,.77,-ray.y));
 vec3 water=daylight?vec3(.047,.227,.268):vec3(.032,.077,.124);
 float fresnel=pow(1.-clamp(-ray.y,0.,1.),4.)*(.906-.19*breeze);
 water=mix(water,sky,.106+.79*fresnel);
 if(daylight){
   float trees=smoothstep(.0,.065,c.g-c.b+.022);
   float road=smoothstep(.22,.54,c.r);
   c=mix(vec3(.425,.426,.397),vec3(.225,.318,.225),trees);
   c=mix(c,vec3(.54,.515,.476),road);
   c*=clamp(.93+dot(n,sunVector)-sunVector.y,.60,1.24);
 }else c*=.77;
 gl_FragColor=atmosphere(mix(c,water,sea));
 }
 `,
          }),
        );
        ground.position.set(dx * size, 0, dz * size);
        if (trim) ground.onBeforeRender = trim;
        ground.userData.partial=partial;
        ground.userData.request = controller;
        ground.renderOrder=2;
        terrainLayer.add(ground);
        overview.set(key, ground);
        streamRegion().catch(error => {
          if (!signal.aborted) console.warn("Regional photo unavailable", key, error);
        });
      } else if (region?.userData.partial && !terrainPending()) {
        const {geo, trim} = regionalRelief(dx,dz);
        if (region.userData.preview) mapRegion(geo,regionSteps,region.userData.preview);
        region.geometry.dispose();
        region.geometry = geo;
        region.onBeforeRender = trim;
        region.userData.partial=false;
      } else if (range > 12000 + dist * 1.6 && region) {
        terrainLayer.remove(region);
        region.userData.request.abort();
        region.material.uniforms.base.value.image?.close();
        region.material.uniforms.base.value.dispose();
        region.material.dispose();
        region.geometry.dispose();
        overview.delete(key);
      }
    }
}
// Include entrance canopies in horizontal collision checks without treating
// ordinary sloped terrain as a wall.
export function entranceFloor(x, z) {
  const lift = entryLift(x, z);
  return lift && active.get("9327-4742")?.concourse
    ? heightAt(x, z) + lift + 1.4 : -Infinity;
}
export function freeCameraGround(x, z) {
  return (
    heightAt(x, z) + (active.get("9327-4742")?.concourse ? entryLift(x, z) : 0)
  );
}
// Camera and label rays advance in small steps within a 1,216 m tile.
// Reuse only the key so tile replacement and eviction take effect immediately.
let roofColumn = 0, roofRow = 0, roofKey = "9327-4742";
export function roofAt(x, z, includeEntries = true, pedestrian = false, centre = false) {
  if (includeEntries && entryAt(x, z) && active.get("9327-4742")?.concourse)
    return heightAt(x, z) + 3.94;
  const a = Math.floor(x / size),
    b = Math.floor(z / size);
  if (a !== roofColumn || b !== roofRow) {
    roofColumn = a;
    roofRow = b;
    roofKey = 9327 + a + "-" + (4742 + b);
  }
  const tile = active.get(roofKey);
  const u = x - a * size, v = z - b * size;
  const cell = Math.floor(v / 2) * 608 + Math.floor(u / 2);
  const height = pedestrian ? walkingHeight(tile, cell, u, v, centre) : tile?.heights?.[cell] || -Infinity;
  const church = Math.max(Math.abs(x - 731), Math.abs(z - 437));
  const landmark =
    church < 9
      ? 60
      : church < 18
        ? 37
        : church < 30
          ? 26
          : Math.max(Math.abs(x - 190), Math.abs(z - 362)) < 6
            ? 53
            : 0;
  return Math.max(
    landmark ? heightAt(x, z) + landmark : -Infinity,
    Math.abs(x - 2622.58) < 1.8 && Math.hypot(x - 2622.58, z - 2941.96) < 1.8 ? 56.15 : -Infinity,
    height,
  );
}
export let signalPoles;
// Do not cut into a blank street while its base sheet is already in
// flight. A distant ride outside this queue still needs the cut to load.
function streetKey(x, z) {
  return 9327 + Math.floor(x / size) + "-" + (4742 + Math.floor(z / size));
}
export function raceStreetReady(x, z) {
  return active.has(streetKey(x, z));
}
export function streetPending(x, z) {
  const key = streetKey(x, z);
  return wanted.has(key) && !active.has(key);
}
export function atCentralStation() {
  return active.has("9327-4742");
}
let overviewSince;
let closeSheet, closeRequest, retryClose = 0, lastClose = 0;
function facadeRange(renderer, near) {
  const now = performance.now();
  if (near) {
    lastClose = now;
    if (closeRequest || now < retryClose) return;
    const request = closeRequest = new AbortController();
    import("./facade-close.js")
      .then(m => m.closeSheet(renderer, request.signal))
      .then(sheet => {
        if (sheet && request.signal.aborted) {
          sheet.dispose();
          sheet.image.close();
        } else if (sheet) closeSheet = sheet;
      })
      .catch(() => {
        if (request === closeRequest) {
          closeRequest = null;
          retryClose = performance.now() + 60000;
        }
      });
  } else if (closeRequest && now - lastClose > 12000) {
    closeRequest.abort();
    closeRequest = null;
    if (closeSheet) {
      for (const tile of active.values())
        if (tile.buildings) tile.buildings.material.uniforms.facades.value = atlas;
      closeSheet.dispose();
      closeSheet.image.close();
      closeSheet = null;
    }
  }
}
export function detail(x, z, quality, dist, camera, renderer, fastFly) {
  // A brief pinch across the 2D boundary used to destroy the whole scene.
  // Stop queueing new work immediately. Keep resident blocks for the return
  // gesture, then retire one per update to bound disposal stalls.
  if (dist >= 3900) {
    if (closeRequest) facadeRange(renderer, false);
    openingStream.release();
    if (overviewSince == null) {
      overviewSince = performance.now();
      queue.length = 0;
      wanted.clear();
    }
    if (performance.now() - overviewSince > (compactDevice() ? 4000 : 8000) && active.size)
      drop(active.values().next().value);
    return;
  }
  overviewSince = undefined;
  const moving = deferDetail();
  if (!moving) updateRoofSurvey(camera,dist);
  if (dist < 850) atlas.userData.upgrade();
  requestPaving(dist);
  if (dist < 3900) backdrop(x, z, dist);
  const radius = quality < 0.8 ? 2450 : 3650;
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  queue = [];
  if (dist < 3900) {
    for (let a = Math.floor(x / size) - 4; a <= Math.floor(x / size) + 4; a++)
      for (
        let b = Math.floor(z / size) - 4;
        b <= Math.floor(z / size) + 4;
        b++
      ) {
        if (
          a < bounds.west ||
          a >= bounds.east ||
          b < bounds.north ||
          b >= bounds.south
        )
          continue;
        const cx = (a + 0.5) * size,
          cz = (b + 0.5) * size;
        const range = Math.hypot(cx - x, cz - z);
        if (
          range > radius ||
          (range > 1300 &&
            !frustum.intersectsSphere(
              new T.Sphere(new T.Vector3(cx, 25, cz), 960),
            ))
        )
          continue;
        if (!terrainReady(a,b)) continue;
        const key = 9327 + a + "-" + (4742 + b);
        const local = a >= -4 && a < 4 && b >= -3 && b < 4;
        queue.push({
          key,
          x: a,
          y: b,
          range,
          quality,
          local,
          compact:
            compactDevice(),
          url: local
            ? "/tiles/" + key + ".pbf"
            : "https://tiles.openfreemap.org/planet/20261122_124456_pt/14/" +
              (9327 + a) +
              "/" +
              (4742 + b) +
              ".pbf",
        });
      }
  }
  queue.sort((a, b) => a.range - b.range);
  openingStream.focus(queue[0]?.key);
  wanted = new Set(queue.map((s) => s.key));
  // On compact GPUs, leave compilation capacity for the requested base
  // tiles. Optional survey programs can wait until all are on screen.
  const baseReady = !moving && (!compactDevice() || queue.every(s => active.has(s.key)));
  let nearBlocks = false;
  for (const s of active.values()) {
    const range = Math.hypot((s.x + 0.5) * size - x, (s.y + 0.5) * size - z);
    if (range > radius + 950) {
      drop(s);
      continue;
    }
    s.updateGrove?.(camera);
    s.updateLawn(camera);
    // Continue streaming base tiles. Avoid decoding and throwing away
    // high-resolution replacements for intermediate pinch levels.
    if (!moving) {
      if (baseReady) prepareTerrainShader(s, renderer, camera);
      photoDetail(s, x, z, dist, camera, frustum, renderer, baseReady);
      updateOrtho(s, x, z, dist, renderer);
    } else if (fastFly) updateCityDetail(s, x, z, dist, camera, frustum, renderer);
    if(s.trackEnds)s.trackEnds.visible = camera.position.distanceToSquared(s.trackEnds.geometry.boundingSphere.center)<900*900;
    if (s.entrance) {
      const eye = camera.position;
      s.entrance.visible =
        Math.hypot(eye.x - 140, eye.y - 12, eye.z - 396) < 950;
    }
    // Tile centres and the camera target are both poor proxies for the
    // foreground, especially looking down a road across a tile boundary.
    const edge = tileDistance(camera.position, s, size);
    const eyeRange = Math.hypot(edge, Math.max(0, camera.position.y - 35));
    if (!s.city && s.buildings && eyeRange < 95 && dist < 120) {
      nearBlocks = true;
      if (closeSheet) s.buildings.material.uniforms.facades.value = closeSheet;
    }
    if (s.updateDecks) {
      if (eyeRange < 150) s.updateDecks(camera);
      else if (s.decks) s.decks.visible = false;
    }
    if (s.wires) s.wires.visible = withinDetail(eyeRange, 340, s.wires.visible, 70);
    if (s.street) s.street.visible = withinDetail(eyeRange, 520, s.street.visible, 90);
    if (s.roofs) s.roofs.visible = withinDetail(eyeRange, 1050, s.roofs.visible, 180);
    if (!s.local) continue;
    if (range > 1850 && s.hi) {
      if (!daylight.value) s.ground.material.uniforms.base.value = s.tex;
      s.hi.image.close();
      s.hi.dispose();
      s.hi = null;
    }
    if (
      range < (quality < 0.8 ? 950 : 1520) &&
      !daylight.value &&
      !s.hi &&
      !(s.retryNight > performance.now()) &&
      !s.loading &&
      pending < 2
    ) {
      pending++;
      s.loading = true;
      // Decode the night map before its first draw. Use the same admission
      // queue as the orthophotos so changing light cannot upload a pair
      // of full-resolution maps together with arriving facade textures.
      fetch("/ground/" + s.key + ".webp")
        .then((response) => {
          if (!response.ok) throw Error("Ground HTTP " + response.status);
          return response.blob();
        })
        .then((blob) => decodeMap(blob, { imageOrientation: "flipY" }))
        .then(async (bitmap) => {
          await uploadSlot();
          if (active.get(s.key) !== s || daylight.value) {
            bitmap.close();
            return;
          }
          const tex = new T.Texture(bitmap);
          tex.anisotropy = 4;
          tex.needsUpdate = true;
          // An idle frame can skip the scene. Bind upgrades for already
          // drawn tiles now, before the next gesture wakes them together.
          if (renderer.properties.has(s.ground.material.uniforms.base.value)) renderer.initTexture(tex);
          s.hi = tex;
          s.ground.material.uniforms.base.value = tex;
        })
        .catch((e) => {
          s.retryNight = performance.now() + 30000;
          console.warn("Night ground detail unavailable", s.key, e);
        })
        .finally(() => {
          pending--;
          s.loading = false;
        });
    }
  }
  if (closeRequest || (nearBlocks && !moving && !compactDevice() && !navigator.connection?.saveData))
    facadeRange(renderer, nearBlocks);
  pump();
}

export function setDaylight(day) {
  daylight.value = day;
  scene.background.set(day ? "#c2daea" : "#314b70");
  ventMaterial.color.setScalar(day ? 2.45 : 1);
  for (const s of active.values())
    s.ground.material.uniforms.base.value = day ? s.sun : s.hi || s.tex;
}

const obstacles = [];
export function nearbyObstacles(x, z, range, includePosts) {
  obstacles.length = 0;
  const span = range + 9;
  // Camera queries need a ring, short pedestrian sweeps need a disk.
  const inner2 = Math.max(0, range - 8) ** 2;
  for (const entry of active.values()) {
    const p = entry.grove,
      ox = entry.x * size - x,
      oz = entry.y * size - z;
    if (ox > span || oz > span || ox + size < -span || oz + size < -span)
      continue;
    if (includePosts) {
      const posts = entry.posts;
      for (let i = 0; i < posts?.length; i += 2) {
        const dx = posts[i] + ox,
          dz = posts[i + 1] + oz;
        const distance2 = dx * dx + dz * dz;
        if (distance2 < (range + 1) ** 2 && distance2 >= inner2)
          obstacles.push(dx, dz, 0.09);
      }
    }
    if (!p) continue;
    for (let i = 0; i < p.length; i += 5) {
      const dx = p[i] + ox,
        dz = p[i + 1] + oz;
      if (Math.abs(dx) < span && Math.abs(dz) < span)
        obstacles.push(dx, dz, p[i + 2]);
    }
  }
  return obstacles;
}
