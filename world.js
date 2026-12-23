import { tileVertex, unpackSphere } from "./presentation/tile-vertex.js";
import { terminalPavingGLSL } from "./west-terminal.js";
import { groundDeclarations } from "./presentation/ground-surface.js";
import { marketGround, marketDeclarations, marketPaving } from "./presentation/market-ground.js";
import { bookshopFrame } from "./presentation/bookshop-frame.js";
import { lighthouseHeight } from "./domain/island-church.js";
import { landmarkHeight } from "./domain/landmarks.js";
import { roofCell, roofCells } from "./domain/roof-grid.js";
import { createTileScheduler } from "./infrastructure/tile-scheduler.js";
import { signals } from "./signals.js";
import { createTileResidency } from "./infrastructure/tile-residency.js";
import { streetRequests, streetRadius, retirementMargin } from "./domain/street-coverage.js";
import { tileSize as size, tileKey, keyAt, stationTile } from "./domain/grid.js";
import { walkingHeight } from "./walk-height.js";
import { facadeRelief } from "./facade-relief.js";
import { balconyBays } from "./balcony-bays.js";
import {facadeGLSL} from "./facade-shader.js";
import { prepareTerrainShader } from "./aerial-atlas.js";
import { clipSurvey } from "./survey-view.js";
import { openingStream as createOpeningStream } from "./opening-stream.js";
import { regionalBackdrop } from "./presentation/regional-backdrop.js";
import { stageDraw } from "./stage-draw.js";
import { terrainGeometry } from "./terrain-blocks.js";
import {terrainLayer, lockTile, invalidateAerial} from "./aerial-cache.js";
import {openingBytes} from "./boot-assets.js";
import files from "./asset-index.js";
import {skylineTiles} from "./skyline-lod.js";
import { createNightGround } from "./presentation/night-ground.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { tileDistance } from "./visibility.js";
import { compactDevice } from "./device.js";
import {reflectBank} from "./reflected-bank.js";
import {spanWater} from "./island-spans.js";
import {updateRoofSurvey} from "./roof-survey.js";
import {palacePaving} from "./palace.js";
import { coachGLSL, roadUniforms } from "./road-light.js";
import { lawn } from "./meadow.js";
import { decodeTexture } from "./decode-map.js";
import { entryAt, entryLift } from "./domain/station-entrances.js";
import {
  coverSlot,
  requestPaving,
  showCover,
  pavingUniforms,
  pavingGLSL,
  forecourtGLSL,
  layerGLSL,
  wetLampGLSL,
  dryLampGLSL,
} from "./paving.js";
import { deferDetail, uploadSlot, settlingZoom } from "./uploads.js";
import { tramTile, prepareRails } from "./tram.js";
import { mountRoofs, disposeRoofs } from "./roofs.js";
import { reflectionUniforms, invalidateReflection } from "./reflection.js";
import { displayMaterial, compileCity, cityCompileTarget } from "./optics.js";
import { walkers } from "./street-population.js";
import { prepareWalkers } from "./simulation/foot-traffic.js";
import { mountCatenary } from "./catenary.js";
import { orthoGLSL, orthoUniforms, updateOrtho, disposeOrtho } from "./ortho.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { concourse } from "./concourse.js";
import { surveyVariant, portTile, kiosk } from "./domain/survey-landmarks.js";
import { compactStages, desktopStages } from "./domain/station-staging.js";
import { mountLandmark, mountLandmarks } from "./survey-landmarks.js";
import { stageMunicipal, mountMunicipal, disposeMunicipal, photoDetail } from "./municipal.js";
import { showFallbacks, prepareSupplements } from "./landmarks.js";
import { heightAt, terrainReady } from "./terrain.js";
import { sampleTile } from "./surface.js";
import { daylight, inTwilight, lampsLit, setFixedLight, setSkyTime, sky, sunCrossing } from "./lighting.js";
import {
  atmosphereGLSL,
  facadeTexture,
  waterGLSL,
  skyUniforms,
  waveTime,
  wakeUniforms,
} from "./look.js";
import { snowGLSL } from "./snow.js";
import * as T from "three";
import { setLamps, prepareStreet } from "./streets.js";
const vertexShader = tileVertex();
const common = `
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${atmosphereGLSL}
${snowGLSL}
${sunlightGLSL}
#ifdef STATION
${palacePaving}
${bookshopFrame}
vec3 shopLight(vec3 c,vec2 at,float grit){
 if(at.x<232.||at.x>278.||at.y<721.||at.y>736.)return c;
 vec2 localShop=shopCoords(at);
 float x=localShop.x,z=localShop.y;
 float side=smoothstep(-1.,1.,x)*(1.-smoothstep(39.,41.,x));
 float d=max(.0,z);
 float reach=side*exp(-d*.65)*smoothstep(-3.6,-2.5,z);
 float pier=shopPierDistance(x);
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
  vertexShader: tileVertex({
    declarations: "attribute vec2 style; flat varying vec2 info;flat varying vec3 face;",
    attributes: "info=style;face=normal;",
    depth: "gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;",
  }),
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
 if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>${size}.)discard;
 vec3 n=normalize(face);
 vec3 col;
 float variant=info.x;
 float sunlight=max(0.,dot(n,sunVector));
 if(daylight && sunlight>0.){
 // The horizon stores the highest projected shadow at each point.
 vec2 p=pos.xz+n.xz*1.35;
 float shadowHeight=textureLod(horizon,p/${size}.,0.).r*255.;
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
 #ifdef SNOW
 col=snowOn(col,n,sunlight/max(.3,sunVector.y),pos.xz);
 #endif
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
     float edge=textureLod(horizon,(pos.xz+ray.xz*32.)/${size}.,0.).r*255.;
     float sky=smoothstep(-3.,8.,pos.y+32.*ray.y-edge);
     reflection=mix(vec3(.13,.176,.21),skyColor,sky);
   }
   if(closeWall>0.&&a.a>.01){
     // The reflected plane is parallel to this wall. Its UV gradients
     // scale by the ratio of plane distances, constant across the face.
     float scale=28./max(.4,dot(eyeVector,n));
     vec2 mirror=wall-scale*vec2(dot(tangent,eyeVector.xz),eyeVector.y);
     vec2 filterScale=.328*(1.+scale)/vec2(23.,20.);
     float skyline=textureLod(horizon,(pos.xz+28.*ray.xz/max(.22,cosine))/${size}.,0.).r*255.;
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
 #ifdef SNOW
 col=mix(col,snowTone(col,sunlight),rim*.8*snowCover*(1.-smoothstep(.32,1.2,aa)));
 #endif
 }
 gl_FragColor=atmosphere(col);
}`,
});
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

// Road strips are only drawn near the street. Their shader travels beside
// the first tile instead of ahead of it, and normally wins that race.
let mountStreetSurface;
const loadStreets = () => import("./presentation/street-surface.js")
  .then((module) => { ({ mountStreetSurface } = module); });
function mountStreets(entry, data) {
  if (mountStreetSurface) return mountStreetSurface(entry, data, common);
  loadStreets().then(() => {
    if (!entry.retired) mountStreetSurface(entry, data, common);
  }).catch((error) => console.warn("Street surface unavailable", error));
}

function groundMesh(entry, data, tex) {
  const { key, x, y, group } = entry;
  const market = data.marketLight && marketGround(data.marketLight);
  entry.marketLight = market?.light;
  entry.cover = data.cover;
  entry.sun = new T.Texture(data.sun);
  entry.sun.anisotropy = 4;
  entry.sun.needsUpdate = true;
  tex.anisotropy = 4;
  const ground = new T.Mesh(
    terrainGeometry(data.terrain),
    new T.ShaderMaterial({
      defines: {
        ...(key === stationTile && { STATION: 1 }),
        ...(key === portTile && { PORT_APRON: 1 }),
        ...market?.defines,
      },
      vertexShader: tileVertex({
        declarations: "varying vec3 terrainNormal;",
        attributes: "terrainNormal=normal;",
      }),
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
        ...market?.uniforms,
        ...orthoUniforms(),
        cover: coverSlot(),
        base: { value: daylight.value ? entry.sun : tex },
        duskBase: { value: daylight.value ? entry.sun : tex },
      },
      fragmentShader:
        common +
        `
 uniform sampler2D base,duskBase;
 uniform sampler2D grain;
 ${pavingGLSL}
 #ifndef AERIAL_ATLAS
 ${wetLampGLSL}
 ${dryLampGLSL}
 ${groundDeclarations}
 #endif
 ${coachGLSL}
 ${waterGLSL}
 ${orthoGLSL}
 ${marketDeclarations}
 varying vec3 terrainNormal;
 void main(){
 bool sunBase=daylight==(dayMix>.5);
 vec3 c=sunBase?texture2D(base,st).rgb:texture2D(duskBase,st).rgb;
 vec2 p=pos.xz;
 vec2 dx=dFdx(p),dy=dFdy(p);
 float foot=max(length(dx),length(dy)),soil=0.,field=0.;
 #ifndef AERIAL_ATLAS
 // Both octaves are for the street. Far away the survey varies enough.
 float street=1.-smoothstep(200.,330.,dist),grains=1.-smoothstep(.35,.8,foot);
 if(street>0.){
   field=(textureGrad(grain,p/608.,dx/608.,dy/608.).r-.5)*street;
   if(grains>0.)soil=(textureGrad(grain,p/32.,dx/32.,dy/32.).r-.5)*street*grains;
 }
 #endif
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${spanWater(key)}
 // Land cover comes from the tile before the aerial survey is blended.
 // The aerial view supplies larger variations in grass and gravel.
 float park=smoothstep(.027,.083,c.g-c.r)*(1.-smoothstep(.0,.04,c.b-c.g));
 #ifdef SNOW
 // Beyond the street geometry, cleared roads come from the map colours.
 float cleared=daylight?smoothstep(-.015,.01,c.b-c.r)*(1.-smoothstep(.56,.64,c.g)):smoothstep(.03,.10,c.r-c.b);
 cleared*=smoothstep(170.,460.,dist);
 #endif
 c=survey(c,st,1.-water);
 sunCoarse=foot>sunParams.y;
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
 #ifndef AERIAL_ATLAS
 vec2 bump=vec2(soil,field)*.045;
 float pores=.9*field;
 vec3 lamplight=vec3(0.);
 if(dist<150.&&water<.01){
   Ground close=groundSurface(c,p,dx,dy,soil,field,.25+.75*exposure,1.-smoothstep(95.,150.,dist));
   c=close.colour;
   bump=close.slope;
   pores=close.pores;
   if(!daylight&&dist<110.&&roadFilm<=0.)
     lamplight=(sunBase?dryLamps(base,eyeVector,close.stone):dryLamps(duskBase,eyeVector,close.stone))*close.gloss*(1.-smoothstep(70.,110.,dist));
 }
 #endif
 // Past the close surface keep the grey of its stone, or a square would
 // turn to sand as the camera leaves.
 if(daylight&&dist>95.){
   float sealed=(1.-water)*(1.-smoothstep(0.,.05,c.g-max(c.r,c.b)))*smoothstep(95.,150.,dist);
   c=mix(c,vec3(.503,.508,.508)*(.44+1.02*dot(c,vec3(.3,.59,.11))),.85*sealed);
 }
 float relief=dot(normalize(terrainNormal),sunVector)-sunVector.y;
 if(daylight)c*=vec3(.91,.922,.932)*clamp(1.+relief*1.14,.58,1.26);
 else c*=clamp(1.+relief*.46,.74,1.16);
 c+=(soil*.066+field*.035)*smoothstep(80.,150.,dist);
 c=harbor(eyeVector,grain,c,water);
 ${terminalPavingGLSL}
 #ifdef STATION
 c=shopLight(arcadeLight(c,pos.xz,soil),pos.xz,soil);
 #endif
 ${marketPaving}
 #ifdef STATION
 #ifndef AERIAL_ATLAS
 // Railway Square granite setts, with a larger perimeter paving course.
 vec2 square=mat2(.9985,.054,-.054,.9985)*(pos.xz-vec2(274.,350.));
 float edge=max(abs(square.x)-54.,abs(square.y)-67.);
 if(edge<0.&&dist<245.){
   mat2 lay=mat2(.9985,.054,-.054,.9985);
   vec3 stone=detail(${layerGLSL("fan")},2.4,.16,square,lay*dx,lay*dy,reachOf(dx,dy));
   float setts=1.+1.3*stone.x+(daylight?.8*dot(stone.yz,sunVector.xz):0.);
   float lane=1.-smoothstep(.15,.24,abs(mod(square.x,10.)-5.));
   vec3 tint=daylight?vec3(.503,.508,.508):vec3(.13,.144,.172);
   vec3 paving=mix(c,tint,daylight?.8:.35);
   paving*=setts+soil*.14+.095*lane;
   c=mix(c,paving,(1.-smoothstep(-.1,0.,edge))*(1.-smoothstep(86.,245.,dist)));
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
   vec3 tint=daylight?vec3(.522,.528,.529):vec3(.121,.142,.185);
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
   c=mix(c,slab*(1.-contact),(1.-smoothstep(.25,.3,limit))*(1.-smoothstep(102.,210.,dist)));
 }
 // Paving under the former flower stand. The diagonal hot counter
 // casts light past the roof, with contact at each measured support.
 vec2 booth=mat2(${Math.cos(kiosk.yaw)},${Math.sin(kiosk.yaw)},-${Math.sin(kiosk.yaw)},${Math.cos(kiosk.yaw)})*(p-vec2(${kiosk.x},${kiosk.z}));
 float canopyEdge=max(abs(booth.x),abs(booth.y));
 if(canopyEdge<7. && dist<180.){
   vec2 grill=mat2(.7071,.7071,-.7071,.7071)*booth;
   float gap=length(max(abs(grill)-vec2(1.32,1.10),vec2(0.)));
   float foot=length(max(abs(abs(booth)-3.84)-.126,vec2(0.)));
   float barrel=max(0.,length(booth-vec2(3.172,3.657))-.273);
   float shadow=.48*exp(-5.*gap)+.65*exp(-8.*min(foot,barrel));
   float spill=length(vec2(max(0.,abs(grill.x)-1.12),grill.y-1.6));
   vec3 tint=daylight?vec3(.520,.524,.522):vec3(.137,.153,.18)+vec3(.511,.325,.174)*exp(-.51*spill);
   vec2 slope;
   mat2 pavement=mat2(.99833,.05783,-.05783,.99833)/.59;
   vec3 slab=flagstone(booth/.59,pavement*dx,pavement*dy,tint,sunVector.xz,slope);
   vec2 drain=abs(abs(booth)-vec2(3.85,3.85));
   float grate=step(min(drain.x,drain.y),.075)*step(canopyEdge,3.85);
   slab*=1.-grate*.56;
   c=mix(c,slab*(1.-shadow),(1.-smoothstep(5.2,5.25,canopyEdge))*(1.-smoothstep(114.,180.,dist)));
 }
 #endif
 vec2 q=pos.xz-vec2(140.5,395.5);
 q=mat2(.9985,.054,-.054,.9985)*q;
 vec2 qdx=dFdx(q),qdy=dFdy(q);
 if(q.x> -99. && q.x<66. && q.y> -22. && q.y<22.){
   float pattern=smoothstep(.03,.16,abs(fract(q.x*.094)-.5));
   float spill=exp(-abs(q.y-2.)*.16)*(.4+.16*cos(q.x*.34))*(1.-smoothstep(41.,60.,abs(q.x)));
   vec3 paving=daylight?vec3(.525,.531,.532):vec3(.115,.139,.184)+vec3(.49,.26,.097)*spill;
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
   float fade=1.-smoothstep(1.35,1.4,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
   c=mix(c,paving,fade);
 }
 #endif
 #ifdef SNOW
 float trodden=1.-.55*smoothstep(-.1,.25,field+.6*soil)*(1.-park);
 float white=snowPatch(pos.xz*.6)*(1.-water)*mix(1.,.16,cleared)*mix(.80*trodden,.96,park);
 vec3 powder=daylight?vec3(.865,.885,.915):vec3(.115,.155,.245)+c*vec3(1.25,1.12,1.);
 powder*=clamp(1.+relief*(daylight?.55:.3),.75,1.12)*(1.+.10*soil+.07*field);
 c=mix(c,powder,white);
 #endif
 if(daylight){c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);groundSun(exposure);}
 #ifndef AERIAL_ATLAS
 float gloss=.16;
 if(roadFilm>0.&&water<.01&&dist<160.){
   float skin=damp(c,eyeVector,bump,gloss,pores,.05,exposure,.85);
   if(!daylight&&skin>.01){
     vec3 lamps=sunBase?wetLamps(base,eyeVector,bump):wetLamps(duskBase,eyeVector,bump);
     c+=lamps*skin;
   }
 }
 c+=lamplight;
 if(coachCount>0)c=roadResponse(c,eyeVector,bump,gloss,exposure);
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
  if (data.road.length) mountStreets(entry, data);
}

function horizonMap(entry, data) {
  const map = new T.DataTexture(data.horizon, roofCells, roofCells, T.RedFormat);
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  entry.shadow = map;
  return map;
}

function plant(entry,data,link) {
  entry.updateGrove = vegetation(entry.group,entry.key,data.grove,
    data.streetMask,data.irradiance,data.lightCells,link);
}

function assembleTile(entry, data, tex) {
  const { tracks, grove } = data;
  const group = entry.group ??= new T.Group();
  mountCatenary(entry, data.wires);
  entry.grove = grove;
  entry.posts = data.posts;
  if (grove.length && !entry.updateGrove) plant(entry,data);
  if (!entry.ground) groundMesh(entry,data,tex);
  const ground = entry.ground;
  // Lighting can change during the staged uploads.
  nightGround.lighting(entry, daylight.value, inTwilight());
  reflectBank(group,ground,entry.grid);
  entry.updateLawn ??= lawn(entry, data.lawn);
  if (!data.horizon) return;
  const map = entry.shadow ?? horizonMap(entry, data);
  entry.heights = data.heights;
  entry.openings = data.openings;
  if (data.parts.length) {
    if (!entry.city) mountMunicipal(entry, data.parts, map, atlas);
    // Staging is optional. Complete the registry before publication,
    // including new landmarks without a dedicated upload slot.
    mountLandmarks(entry);
    mountRoofs(entry);
    if (data.landmarks) {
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
const signalLayer = new T.Group();
export const trafficSignals = signals(signalLayer);
const { active, publish, evict } = createTileResidency({
  layer: terrainLayer, setLamps, walkers, tramTile, showFallbacks, dispose: disposeTile,
  signalTile: trafficSignals.register,
});
let scene;
const nightGround = createNightGround({ decode: decodeTexture, uploadSlot });
const opening=new Map();
const openingStream = createOpeningStream();
const tiles = createTileScheduler({
  active, opening: openingStream, settling: settlingZoom,
  report: (entry, error) => console.warn("Tile unavailable", entry.key, error),
});
async function firstBlocks(){
  if(!files?.["/skyline.bin"])return;
  const bytes=await openingBytes("/skyline.bin");
  const material=new T.ShaderMaterial({
    uniforms:{daylight},vertexShader,
    fragmentShader:common+`
    void main(){
      if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>${size}.)discard;
      vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
      float roof=step(.7,n.y);
      float paint=fract(pos.y*.173);
      vec3 c;
      if(daylight){
        vec3 wall=mix(vec3(.65,.55,.44),vec3(.85,.82,.75),paint);
        c=mix(wall,vec3(.25,.30,.34)+.11*paint,roof);
        c*=.64+.57*max(0.,dot(n,sunVector));
        #ifdef SNOW
        c=mix(c,snowTone(c,dot(n,sunVector)),roof*.9*snowCover);
        #endif
      }else{
        c=mix(vec3(.091,.123,.19),vec3(.14,.18,.243)+paint*.046,roof);
        vec2 uv=vec2(dot(pos.xz,vec2(n.z,-n.x))*.29,pos.y*.28);
        vec2 cell=abs(fract(uv)-.5);
        float lit=step(.81,fract(dot(floor(uv),vec2(.391,.739))));
        #ifdef SNOW
        c=mix(c,snowTone(c,0.),roof*.9*snowCover);
        #endif
        c+=vec3(.55,.35,.15)*lit*(1.-roof)*(1.-smoothstep(.17,.33,max(cell.x,cell.y)));
      }
      gl_FragColor=atmosphere(c);
    }`
  });
  for(const {x,z,positions,indices} of skylineTiles(bytes)){
    const key=tileKey(x, z);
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
    const variant = entry.key === portTile ? "port" :
      data.parts.length ? surveyVariant(entry.key) : "fallback";
    entry.tileProgram = variant;
    for (const tile of active.values())
      if (tile.tileProgram === variant && tile.quality === entry.quality) return;
    const stages = desktopStages(data.station && entry.first, data.parts.length);
    function stage(step) {
      const phase = stages[step] ?? {};
      if (phase.start) {
        entry.group = new T.Group();
        groundMesh(entry, data, tex);
        const map = horizonMap(entry, data);
        if (data.parts.length) {
          mountMunicipal(entry, data.parts, map, atlas);
          mountLandmarks(entry);
        }
        prepareBuildings(entry, data, map);
      }
      if (data.station) {
        if (phase.concourse) concourse(entry,data.tracks,data.station,data.extras);
        if (phase.rails) data.graph = prepareRails(entry,data.rails,data.railway);
        if (phase.walkers) data.people = prepareWalkers(entry,data.walks);
        if (phase.market && entry.marketLight) renderer.initTexture(entry.marketLight);
        if (phase.lawn) entry.updateLawn = lawn(entry,data.lawn);
        if (phase.trees && data.grove.length) plant(entry,data);
        if (phase.bind) {
          pendingTile = entry;
          entry.staging = cityCompileTarget(renderer, entry.quality);
          entry.linear = !!entry.staging;
          entry.bindings = [...entry.concourse, entry.ground, ...entry.city.slice(0, step)];
        }
        entry.bindings?.push(entry.city[step]);
      }
      if (!phase.compile) return;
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
  const stages = compactStages(parallel && data.landmarks && data.horizon, data.parts.length);
  return (step) => {
    const phase = stages[step] ?? {};
    if (phase.start) {
      entry.group = new T.Group();
      if (phase.bind) {
        pendingTile = entry;
        entry.bindings = [];
      }
      groundMesh(entry,data,tex);
      renderer.initTexture(daylight.value ? entry.sun : tex);
      link(entry.ground);
      link(entry.street);
    } else if (data.landmarks) {
      if (phase.landmark) link(mountLandmark(entry, phase.landmark));
      if (phase.rails) data.graph = prepareRails(entry,data.rails,data.railway);
      if (phase.walkers) data.people = prepareWalkers(entry,data.walks);
      if (phase.lawn) entry.updateLawn = lawn(entry,data.lawn);
    }
    if (data.station && phase.concourse) {
      concourse(entry,data.tracks,data.station,data.extras);
      for (const mesh of entry.concourse) link(mesh);
    }
    if (entry.bindings) {
      // Bind only sheets whose matching texture has reached the GPU.
      if (phase.start) {
        mountMunicipal(entry, data.parts, horizonMap(entry, data), atlas);
        renderer.initTexture(entry.shadow);
      }
      link(entry.city[step]);
      if (phase.supplements) prepareSupplements(data.landmarks, link);
      if (phase.street && data.lamps?.length) prepareStreet(link);
      if (phase.buildings) {
        prepareBuildings(entry,data,entry.shadow);
        link(entry.buildings);
        link(entry.roofs);
      }
      if (phase.trees && data.grove.length) {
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

// A worker packet owns its bitmaps until the corresponding texture or
// survey mesh takes over. Staged and resident tiles share one teardown.
function disposeTile(entry, packet) {
  nightGround.release(entry);
  disposeRoofs(entry);
  disposeMunicipal(entry);
  entry.retired = true;
  if (entry.ground) disposeOrtho(entry);
  showCover(entry, false);
  entry.group?.traverse(o => { if (o.isInstancedMesh) o.dispose(); });
  entry.blades?.material.dispose();
  entry.decks?.geometry.dispose();
  entry.wires?.geometry.dispose();
  for (const mesh of [entry.ground, entry.street, entry.buildings, ...(entry.concourse || [])]) {
    mesh?.geometry.dispose();
    mesh?.material.dispose();
  }
  entry.shadow?.dispose();
  entry.releaseConcourse?.();
  entry.marketLight?.dispose();
  entry.sun?.dispose();
  entry.tex?.dispose();
  (entry.sun?.image ?? packet?.sun)?.close();
  (entry.tex?.image ?? packet?.bitmap)?.close?.();
  // Municipal meshes take ownership in packet order, including when a
  // later sheet fails during construction.
  const parts = packet?.parts;
  if (parts) for (let i = entry.city?.length ?? 0; i < parts.length; i++) {
    parts[i].photo?.dispose();
    parts[i].bitmap.close();
  }
}

export function build(root, renderer, camera) {
  scene = root;
  root.add(terrainLayer, signalLayer);
  firstBlocks().catch(e=>console.warn("Opening skyline unavailable",e));
  const concurrency = compactDevice() ? 2 : 3;
  loadStreets().catch(() => {});
  openingStream.begin(compactDevice() && files && !location.search);
  tiles.start(concurrency, {
    spawn: () => new Worker(new URL("./tile.worker.js", import.meta.url), { type: "module" }),
    sample: (entry, grid) => sampleTile(entry.x, entry.y, heightAt, grid),
    consume: (entry, data) => stageTile(entry, data, renderer, camera),
  });
}

async function stageTile(entry, data, renderer, camera) {
  let tex;
  try {
    const stillWanted = () => tiles.wants(entry.key);
    if (!stillWanted()) return;
    if (data.error) throw Error(data.error);
    tex = entry.tex = new T.Texture(data.bitmap);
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
    assembleTile(entry, data, tex);
    lockTile(entry.group);
    publish(entry, data);
    if (entry.range < 1600) {
      invalidateSun();
      invalidateReflection();
    }
    retireOpening(entry.key);
    if (entry.key === stationTile)
      performance.mark("hsl-station", { detail: data.parts.length });
  } finally {
    if (pendingTile === entry) pendingTile = undefined;
    try {
      entry.staging?.dispose();
    } finally {
      entry.staging = entry.bindings = undefined;
      if (active.get(entry.key) !== entry) disposeTile(entry, data);
    }
  }
}

function drop(entry) {
  invalidateSun();
  evict(entry);
}
const backdrop = regionalBackdrop({
  layer: terrainLayer, imagery: openingStream.imagery, invalidate: invalidateAerial,
  material: map => new T.ShaderMaterial({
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
 vec3 sky=mix(horizonColor(ray),daylight?mix(skyZenith,skyZenith*.7+vec3(.167,.184,.245),skyParams.x):vec3(.045,.065,.132),smoothstep(.0,.77,-ray.y));
 vec3 water=daylight?vec3(.047,.227,.268)*skyLight:vec3(.032,.077,.124);
 float fresnel=pow(1.-clamp(-ray.y,0.,1.),4.)*(.906-.19*breeze);
 water=mix(water,sky,.106+.79*fresnel);
 if(daylight){
   float trees=smoothstep(.0,.065,c.g-c.b+.022);
   float road=smoothstep(.22,.54,c.r);
   c=mix(vec3(.425,.426,.397),vec3(.225,.318,.225),trees);
   c=mix(c,vec3(.54,.515,.476),road);
   c*=clamp(.93+dot(n,sunVector)-sunVector.y,.60,1.24);
 }else c*=.77;
 #ifdef SNOW
 c=mix(c,snowTone(c,.9),.86*snowCover);
 #endif
 groundSun(1.);
 selfLit=sea;
 gl_FragColor=atmosphere(mix(c,water,sea));
 }
 `,
  }),
});
// Include entrance canopies in horizontal collision checks without treating
// ordinary sloped terrain as a wall.
export function entranceFloor(x, z) {
  const lift = entryLift(x, z);
  return lift && active.get(stationTile)?.concourse
    ? heightAt(x, z) + lift + 1.4 : -Infinity;
}
export function freeCameraGround(x, z) {
  return (
    heightAt(x, z) + (active.get(stationTile)?.concourse ? entryLift(x, z) : 0)
  );
}
// Camera and label rays advance in small steps within a 1,216 m tile.
// Reuse only the key so tile replacement and eviction take effect immediately.
let roofColumn = 0, roofRow = 0, roofKey = stationTile;
export function roofAt(x, z, includeEntries = true, pedestrian = false, centre = false) {
  if (includeEntries && entryAt(x, z) && active.get(stationTile)?.concourse)
    return heightAt(x, z) + 3.94;
  const a = Math.floor(x / size),
    b = Math.floor(z / size);
  if (a !== roofColumn || b !== roofRow) {
    roofColumn = a;
    roofRow = b;
    roofKey = tileKey(a, b);
  }
  const tile = active.get(roofKey);
  const u = x - a * size, v = z - b * size;
  const cell = roofCell(u, v);
  const height = pedestrian ? walkingHeight(tile, cell, u, v, centre) : tile?.heights?.[cell] || -Infinity;
  const landmark = landmarkHeight(x, z);
  return Math.max(
    landmark ? heightAt(x, z) + landmark : -Infinity,
    lighthouseHeight(x, z),
    height,
  );
}
// Do not cut into a blank street while its base sheet is already in
// flight. A distant ride outside this queue still needs the cut to load.
export function raceStreetReady(x, z) {
  return active.has(keyAt(x, z));
}
export function streetPending(x, z) {
  const key = keyAt(x, z);
  return tiles.pending(key);
}
export function atCentralStation() {
  return active.has(stationTile);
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
const streetGraceMs = () => compactDevice() ? 4000 : 8000;
export function suspendStreet(renderer, now) {
  // A brief pinch across the 2D boundary used to destroy the whole scene.
  // Stop queueing new work immediately. Keep resident blocks for the return
  // gesture, then retire one per update to bound disposal stalls.
  const graceMs = streetGraceMs();
  if (closeRequest) facadeRange(renderer, false);
  openingStream.release();
  if (overviewSince == null) {
    overviewSince = now;
    tiles.plan([], graceMs);
  }
  if (now - overviewSince > graceMs && active.size)
    drop(active.values().next().value);
}

export function detail(x, z, quality, dist, camera, renderer) {
  const graceMs = streetGraceMs();
  overviewSince = undefined;
  const moving = deferDetail();
  if (!moving) updateRoofSurvey(camera,dist);
  if (dist < 850) atlas.userData.upgrade();
  requestPaving(dist);
  backdrop(x, z, dist);
  const radius = streetRadius(quality);
  const compact = compactDevice();
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  const footprint = new T.Sphere(new T.Vector3(), 960);
  tiles.plan(streetRequests({
    x, z, radius, quality, compact, terrainReady,
    visible(cx, cz) {
      footprint.center.set(cx, 25, cz);
      return frustum.intersectsSphere(footprint);
    },
  }), graceMs);
  // On compact GPUs, leave compilation capacity for the requested base
  // tiles. Optional survey programs can wait until all are on screen.
  const baseReady = !moving && (!compact || tiles.ready());
  let nearBlocks = false;
  for (const s of active.values()) {
    const range = Math.hypot((s.x + 0.5) * size - x, (s.y + 0.5) * size - z);
    if (range > radius + retirementMargin) {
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
    }
    s.updateConcourse?.(camera.position);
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
    showCover(s, eyeRange < 155);
    if (s.street) s.street.visible = withinDetail(eyeRange, 520, s.street.visible, 90);
    if (s.roofs) s.roofs.visible = withinDetail(eyeRange, 1050, s.roofs.visible, 180);
    if (s.local) nightGround.update(s, range, quality, !lampsLit(), renderer);
  }
  if (closeRequest || (nearBlocks && !moving && !compactDevice() && !navigator.connection?.saveData))
    facadeRange(renderer, nearBlocks);
  tiles.pump();
}

const nightBackground = new T.Color("#314b70");
let phase;
function relight() {
  const mix = sky.dayMix.value;
  scene.background.setRGB(...sky.skyAway.value, T.SRGBColorSpace).lerp(nightBackground, 1 - mix);
  ventMaterial.color.setScalar(1 + 1.45 * mix * sky.skyLight.value[1]);
  const next = daylight.value + "," + inTwilight();
  if (next === phase) return;
  phase = next;
  for (const s of active.values())
    if (s.ground) nightGround.lighting(s, daylight.value, inTwilight());
}
export function setDaylight(day) {
  setFixedLight(day);
  relight();
}
export function crossCity(day) {
  const step = sunCrossing(day);
  return (t) => {
    const changed = step(t);
    if (changed) relight();
    return changed;
  };
}
// Returns whether anything cached from the previous sky is now stale.
export function setCityTime(ms) {
  const changed = setSkyTime(ms);
  if (changed) relight();
  return changed;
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
