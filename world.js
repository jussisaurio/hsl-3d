import { showCityLines } from "./presentation/city-lines.js";
import { groundPixel, wantsClasses } from "./domain/ground-pixel.js";
import { warmup } from "./presentation/warmup-state.js";
import { programReady } from "./presentation/program-ready.js";
import { kauppatori } from "./domain/kauppatori.js";
import { tileVertex, unpackSphere } from "./presentation/tile-vertex.js";
import { terminalPavingGLSL } from "./west-terminal.js";
import { groundDeclarations } from "./presentation/ground-surface.js";
import { groundToneGLSL } from "./presentation/ground-tone.js";
import { marketGround, marketDeclarations, marketPaving } from "./presentation/market-ground.js";
import { bookshopFrame } from "./presentation/bookshop-frame.js";
import { lighthouseHeight } from "./domain/island-church.js";
import { landmarkHeight } from "./domain/landmarks.js";
import { landmarksComing, landmarksFrom, landmarksOf } from "./landmarks.js";
import { roofCell, roofCells } from "./domain/roof-grid.js";
import { createTileScheduler } from "./infrastructure/tile-scheduler.js";
import { earlyWorker } from "./infrastructure/early-worker.js";
import { cardBytes, farthestBeyond } from "./domain/kept-tiles.js";
import { lateSignals } from "./application/late-signals.js";
import { createTileResidency } from "./infrastructure/tile-residency.js";
import { streetRequests, streetRadius, retirementRange } from "./domain/street-coverage.js";
import { tileSize as size, tileKey, keyAt, stationTile } from "./domain/grid.js";
import { regionEdge } from "./domain/region-grid.js";
import { walkingHeight } from "./walk-height.js";
import { passageCeiling } from "./domain/passage.js";
import { underPasila } from "./pasila.js";
import { publishTrunks } from "./trunks.js";
import { cutFloor, deepFloor, indoorFloor } from "./domain/indoors.js";
import { walkingProfile } from "./domain/street.js";
import { showLight, showMoment } from "./shown-moment.js";
import { facadeEngine, followRooms, rooms, wallVertex } from "./facade-engine.js";
import { signSheet } from "./shop-signs.js";
import { lampGLSL, lampUniforms, shops } from "./street-irradiance.js";
import { aerialSamples, prepareTerrainShader } from "./aerial-atlas.js";
import { boxCopies, clipCopies, clipSurvey } from "./survey-view.js";
import { openingStream as createOpeningStream } from "./opening-stream.js";
import { regionalBackdrop } from "./presentation/regional-backdrop.js";
import { bindLater, sendAhead, stopBinding } from "./presentation/tile-binding.js";
export { bindTile } from "./presentation/tile-binding.js";
import { terrainGeometry } from "./terrain-blocks.js";
import { cardOnly, pictureOnly } from "./presentation/card-only.js";
import {terrainLayer, lockTile, invalidateAerial} from "./aerial-cache.js";
import {openingBytes} from "./boot-assets.js";
import files from "./asset-index.js";
import {skylineTiles} from "./skyline-lod.js";
import { createNightGround } from "./presentation/night-ground.js";
import { byPlace } from "./presentation/crown-groups.js";
import { pixelTexture } from "./presentation/pixel-texture.js";
import { makeSmaller } from "./presentation/smaller-pictures.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { tileDistance } from "./visibility.js";
import { snowNear } from "./season.js";
import { groundAt } from "./domain/ground-runs.js";
import { compactDevice } from "./device.js";
import {reflectBank} from "./reflected-bank.js";
import { spanDeclarations, spanUniforms, spanWater } from "./island-spans.js";
import {palacePaving} from "./palace-paving.js";
import { coachGLSL, roadUniforms } from "./road-light.js";
import { lawn, turfGLSL } from "./turf.js";
import { decodePixels } from "./decode-map.js";
import { entryAt, entryLift, openAt } from "./domain/station-entrances.js";
import {
  coverSlot,
  requestPaving,
  showCover,
  pavingUniforms,
  pavingGLSL,
  forecourtGLSL,
  layerGLSL,
  groundStoneGLSL,
  dryLampGLSL,
} from "./paving.js";
import { deferDetail, uploadSlot, settlingZoom } from "./uploads.js";
import { tramTile, prepareRails } from "./tram.js";
import { clothGLSL } from "./roof-engine.js";
import { hues, shades } from "./roof-tones.js";
import { reflectionUniforms, invalidateReflection } from "./reflection.js";
import { drainTile, floodTile } from "./water-view.js";
import { displayMaterial, sceneSize, compileCity, linkReady } from "./optics.js";
import { walkers } from "./street-crowd.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { castersOf } from "./presentation/mesh-bounds.js";
import { concourse, emptyHall, hallMaterial } from "./concourse.js";
import { surveyVariant, portTile, kiosk } from "./domain/survey-landmarks.js";
import { compactStages, desktopStages } from "./domain/station-staging.js";
import { bringLattice, landmarkModels, mountLandmark, mountLandmarks } from "./survey-landmarks.js";
import { stageMunicipal, surveyMaterial, mountMunicipal, disposeMunicipal, chooseWalls, cityDetail, wallTexture } from "./municipal.js";
import { belowDecks, heightAt, surfaceAt, topAt, terrainReady, useDecks } from "./terrain.js";
import { sampleTile } from "./surface.js";
import { daylight, inTwilight, lampsLit, setFixedLight, setSkyTime, season, sky, sunCrossing } from "./lighting.js";
import {
  atmosphereGLSL,
  skyUniforms,
  waveTime,
  wakeUniforms,
} from "./look.js";
import { seaGLSL, waterGLSL } from "./sea-shader.js";
import { cut } from "./lit-shader.js";
import * as T from "three";
import { pylonNear } from "./domain/pylon.js";
import { setLamps, prepareStreet } from "./streets.js";
const vertexShader = tileVertex();
const common = `
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
// A tile is only moved, never turned.
uniform mat4 modelMatrix;
#define eyeVector (cameraPosition-modelMatrix[3].xyz-pos)
#define dist length(eyeVector)
${atmosphereGLSL}
${sunlightGLSL}
${lampGLSL}
// Lamps and shop windows on paving, over what the map tile already holds.
vec3 lampSpill(vec3 c){
 ${cut("spill") ? "return c;" : ""}
 if(daylight)return c;
 vec3 p=cameraPosition-eyeVector;
 // The night colour of the paving is dark already. What comes back from the
 // houses falls on the stone itself.
 vec4 back=bounced(p,vec3(0.,1.,0.));
 return lightUp(c+(.7*c+.075)*lampAt(p,vec3(0.,1.,0.),normalize(eyeVector),0.),min(.55,.05+3.1*dot(c,vec3(.3,.59,.11)))*back.a*back.rgb);
}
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
 // Inland the map fades into the haze before it ends.
 vec2 at=(cameraPosition-eyeVector).xz;
 float rim=max(max(${regionEdge.west}.-at.x,at.x-${regionEdge.east}.),${regionEdge.north}.-at.y);
 return vec4(mix(airlight(eyeVector,c),horizonColor(-normalize(eyeVector)),smoothstep(-3200.,-100.,rim)),1.);
}`;
const tint = (k) => `vec3(${hues[k].map((v) => v.toFixed(3))})`;
const buildings = new T.ShaderMaterial({
  vertexShader: tileVertex({
    declarations: "attribute float wall;flat varying float skin;flat varying vec3 face;" + wallVertex,
    attributes: "skin=wall;face=normal;placeWall(wall,position);",
    uv: "vec2(0.)",
    depth: "gl_Position.z-=fract(wall*.3719)*0.000001*gl_Position.w;",
  }),
  fragmentShader:
    common +
    `
uniform sampler2D grain,horizon;
uniform vec2 origin;
flat varying float skin;
flat varying vec3 face;
${clothGLSL}
${facadeEngine}
// The covering of a level roof, as a factor on its photographed tone. Brown
// and sand coloured ones are gravel, the others felt in rolls a metre wide.
// Rolls, patches and outlets are illustrative: the photograph is too coarse.
float levelRoof(vec2 at,float run,bool gravel,float blot){
 vec2 way=vec2(cos(run*3.14159),sin(run*3.14159));
 vec2 p=vec2(dot(at,way),dot(at,vec2(-way.y,way.x))),wide=fwidth(p);
 float foot=max(wide.x,wide.y),tone=1.,fine=1.-smoothstep(.10,.45,foot);
 if(gravel)tone+=fine*.5*cloth(p*9.,vec2(foot*9.,0.),vec2(0.,foot*9.))+.10*blot;
 else{
  float roll=floor(p.y),end=fract(p.x/9.4+wallHash(vec3(roll,run*61.,3.)))*9.4;
  tone+=fine*.10*(wallHash(vec3(roll,run*37.,7.))-.5)+.12*blot;
  tone*=1.-.32*fine*max(cover(fract(p.y)-.5,.016,wide.y),cover(end-.1,.016,wide.x));
  vec2 q=p/vec2(13.7,9.1),spot=fract(q)*vec2(13.7,9.1);
  float mended=wallHash(vec3(floor(q),run*83.));
  if(mended>.66){
   vec2 reach=vec2(1.+2.5*fract(mended*37.),.5+floor(2.9*fract(mended*71.)));
   tone*=1.+(fract(mended*13.)>.6?.12:-.12)*cover(spot.x-5.,reach.x,wide.x)*cover(spot.y-4.5,reach.y,wide.y);
  }
 }
 // An outlet in every field, in the damp ring where the water gathers.
 float drain=length((fract(p/vec2(17.,12.)+.31)-.5)*vec2(17.,12.));
 tone*=1.-.16*(1.-smoothstep(.3,1.7,drain));
 return tone*(1.-.6*cover(drain,.14,foot));
}
void main(){
 vec3 n=normalize(face),world=cameraPosition-eyeVector;
 vec3 col;
 float sunlight=max(0.,dot(n,sunVector));
 // The horizon stores the highest projected shadow at each point.
 vec2 field=textureLod(horizon,(pos.xz+n.xz*1.35)/${size}.,0.).rg;
 float blocker=field.r*255.;
 lampWash=field.g;
 if(daylight&&sunlight>0.)sunlight*=.07+.93*exposureAt(world,n,smoothstep(-1.5,1.5,pos.y+2.-blocker));
 if(skin>=0.){
   float ambient=1.-.19*smoothstep(0.,18.,blocker-pos.y);
   placeWall(skin,pos);
   gl_FragColor=atmosphere(facade(world,n,normalize(eyeVector),sunlight>0.?sunlight/max(.02,dot(n,sunVector)):0.,ambient));
   return;
 }
 float variant=-1.-skin;
 if(skin>-50.){
 // The covering seen in the aerial photograph of this building.
 float code=floor(variant),r=fract(variant)/.98,kin=floor(code/${shades}.);
 col=(kin<.5?${tint(0)}:kin<1.5?${tint(1)}:kin<2.5?${tint(2)}:${tint(3)})*(.105+.030*(code-kin*${shades}.));
 vec2 wide=fwidth(world.xz);
 float foot=max(wide.x,wide.y);
 float blot=.62*cloth(world.xz/9.,vec2(wide.x,0.)/9.,vec2(0.,wide.y)/9.)+.38*cloth(world.zx/3.1,vec2(wide.y,0.)/3.1,vec2(0.,wide.x)/3.1);
 if(n.y>.5&&n.y<.999){
   // Standing seams run down the slope and settle to their mean from afar.
   vec2 axis=normalize(vec2(-n.z,n.x));
   vec2 p=vec2(dot(world.xz,axis),dot(world.xz,vec2(-axis.y,axis.x)));
   float u=p.x*1.64,width=max(.004,fwidth(u)),seam=abs(fract(u)-.5);
   float band=1.-smoothstep(.03-width*.5,.03+width*.5,seam);
   col*=1.-.24*(band-.06)*(1.-smoothstep(.12,.6,width));
   if(width<2.)col*=1.+.14*(1.-smoothstep(.8,2.,width))*cloth(p*vec2(1.9,.055)+r*97.,vec2(foot*1.9,0.),vec2(0.,foot*.055));
 }
 col*=n.y<.999?1.+.24*blot:levelRoof(world.xz,r,kin>2.5,blot);
 if(daylight){
 col=1.2*col*(skyTone+sunTone*sunlight)+vec3(.028,.038,.05);
 vec3 halfway=normalize(normalize(eyeVector)+sunVector);
 float specular=max(0.,dot(n,halfway));
 col+=vec3(.365,.305,.237)*sunlight*pow(specular,17.+45.*r);
 }else{
 col*=vec3(.68,.754,.861);
 col+=vec3(.038,.054,.072)*pow(1.-abs(normalize(eyeVector).y),2.);
 }
 #ifdef SNOW
 col=snowOn(col,n,eyeVector);
 #endif
 if(n.y<0.)col*=.32;
 }else{
 // Chimneys: rendered stacks with a dark metal cap.
 col=vec3(skin<-100.5?.12:.33+.021*sin(dot(pos,vec3(13.71,17.1,7.23))))*(daylight?skyTone+sunTone*sunlight:vec3(.34,.41,.58));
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

function groundMaterial(key, market, tex, sun) {
  return new T.ShaderMaterial({
      defines: {
        ...(key === stationTile && { STATION: 1 }),
        ...market?.defines,
      },
      vertexShader: tileVertex({
        declarations: "varying vec3 terrainNormal;",
        attributes: "terrainNormal=normal;",
        // As terrainMesh lays it. The card need not read what it can tell from the place.
        uv: `vec2(position.x,${size}.-position.z)/${size}.`,
      }),
      uniforms: {
        daylight,
        season,
        grain,
        ...pavingUniforms,
        ...roadUniforms,
        waveTime,
        ...wakeUniforms,
        ...skyUniforms,
        ...reflectionUniforms,
        ...sunUniforms,
        ...lampUniforms,
        ...market?.uniforms,
        ...spanUniforms(key),
        cover: coverSlot(),
        portApron: { value: key === portTile },
        dayMap: { value: sun },
        base: { value: daylight.value ? sun : tex },
      },
      fragmentShader:
        common +
        `
 uniform sampler2D base,dayMap;
 uniform sampler2D grain;
 uniform bool portApron;
 ${spanDeclarations}
 ${turfGLSL}
 ${groundToneGLSL}
 ${pavingGLSL}
 ${groundStoneGLSL}
 #ifndef AERIAL_ATLAS
 ${dryLampGLSL}
 ${groundDeclarations}
 #endif
 ${coachGLSL}
 ${waterGLSL}
 ${marketDeclarations}
 varying vec3 terrainNormal;
 void main(){
 // The painted day holds the colour of the ground and, in alpha, the
 // shadows of the houses. The night map holds the lamps.
 vec4 drawn=texture2D(dayMap,st);
 vec3 c=daylight?drawn.rgb:texture2D(base,st).rgb;
 vec3 chart=c;
 #if defined(SNOW)&&!defined(AERIAL_ATLAS)
 bareStone=1.-snowPatch(pos.xz*.6);
 #endif
 vec2 p=pos.xz;
 vec2 dx=dFdx(p),dy=dFdy(p);
 float foot=max(length(dx),length(dy)),soil=0.,field=0.;
 #ifndef AERIAL_ATLAS
 // Both octaves are for the street.
 float street=1.-smoothstep(200.,330.,dist),grains=1.-smoothstep(.35,.8,foot);
 if(street>0.){
   field=(textureGrad(grain,p/608.,dx/608.,dy/608.).r-.5)*street;
   if(grains>0.)soil=(textureGrad(grain,p/32.,dx/32.,dy/32.).r-.5)*street*grains;
 }
 #endif
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${spanWater}
 // One broad octave keeps lawns and paving from looking printed.
 const mat2 turn=mat2(.8,.6,-.6,.8)/1700.;
 float broad=textureGrad(grain,turn*(cameraPosition-eyeVector).xz,turn*dx,turn*dy).r-.5+.25*field;
 // Carriageways are painted a shade bluer than other asphalt.
 // Only carriageways are, not the shore.
 float blue=drawn.b-drawn.r,lane=smoothstep(.02,.04,blue)*(1.-smoothstep(.09,.14,blue))*(1.-smoothstep(.45,.50,drawn.g));
 #ifdef SNOW
 // Beyond the street geometry the ploughed roads come from the map.
 float cleared=lane*smoothstep(170.,460.,dist);
 #endif
 vec3 plain=groundTone(drawn.rgb,p,foot);
 #if defined(STATION)&&!defined(AERIAL_ATLAS)
 plain*=senateTone(p,foot);
 #endif
 float park=smoothstep(.027,.083,plain.g-plain.r);
 plain*=1.+.07*broad;
 // Ballast is dark where trains stand and pale where it was renewed.
 #ifndef AERIAL_ATLAS
 if(min(classes.r,min(classes.g,classes.b))>.5)plain*=1.+.34*field+.22*soil;
 #endif
 #ifdef SNOW
 // Snow on a lawn returns the light of a lamp that the grass would swallow.
 if(!daylight)plain=max(plain,vec3(snowCover*(.30+.40*smoothstep(.25,.6,c.r))));
 #endif
 // Where the modelled streets end, the lamp map takes over with its amber roads.
 c=mix(daylight?plain:groundNight(c,plain),c,daylight?water:max(water,lane*smoothstep(300.,460.,dist)));
 sunCoarse=foot>sunParams.y;
 sunTrees=0.;
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,clamp((drawn.a-.4)/.6,0.,1.)):0.;
 #ifndef AERIAL_ATLAS
 bump=vec2(soil,field)*.045;
 if(dist<150.&&water<.01&&classes.a>.5){
   Ground close=groundSurface(c,p,dx,dy,soil,field,.25+.75*exposure,1.-smoothstep(95.,150.,dist));
   c=close.colour;
   bump=close.slope;
   mineral=close.stone;
   shine=close.gloss;
 }
 #endif
 float relief=dot(normalize(terrainNormal),sunVector)-sunVector.y;
 if(daylight)c*=vec3(.91,.922,.932)*clamp(1.+relief*1.14,.58,1.26);
 else c*=clamp(1.+relief*.46,.74,1.16);
 c=turf(c,p,dx,dy,park*(1.-water),broad);
 c=harbor(eyeVector,grain,c,water,chart,exposure);
 ${terminalPavingGLSL}
 #ifdef STATION
 c=shopLight(arcadeLight(c,pos.xz,soil),pos.xz,soil);
 #endif
 ${marketPaving}
 #ifdef STATION
 #ifndef AERIAL_ATLAS
 // Rautatientori pavement. The kerb turns inward below the bus bay.
 mat2 eastFrame=mat2(.99855,.05386,-.05386,.99855);
 vec2 walk=eastFrame*(p-vec2(194.27,361.61));
 float kerb=8.81-2.85*smoothstep(-9.,-5.,walk.y)-1.75*smoothstep(16.,19.,walk.y);
 float limit=max(max(walk.x-kerb,-walk.x-5.3),abs(walk.y+11.)-30.5);
 if(limit<1.&&dist<210.){
   float base=walk.y< -22.1? .20:walk.y< -4.55? -2.65:walk.y<4.6?.51:walk.y<7.15?.48:2.06;
   float gap=max(0.,walk.x-base);
   float stepEdge=length(max(abs(walk-vec2(.91,0.))-vec2(1.22,1.1),vec2(0.)));
   float contact=.29*exp(-gap*1.67)+.43*exp(-stepEdge*4.8);
   vec3 tint=daylight?vec3(.522,.528,.529):vec3(.121,.142,.185)+.38*groundLamps(chart);
   vec3 scan;
   mat2 tiles=eastFrame/.603;
   vec3 slab=flagstone(walk/.603,tiles*dx,tiles*dy,tint,sunVector.xz,scan);
   float strip=abs(walk.x-kerb+.26);
   slab*=1.+.117*(1.-smoothstep(.064,.12,strip))+.105*soil;
   if(!daylight){
     float bay=clamp(walk.y,-20.,-6.);
     vec3 toHall=vec3(-2.51-walk.x,5.9,bay-walk.y);
     vec3 toDoor=vec3(1.25-walk.x,2.52,-walk.y);
     vec3 ray=normalize(vec3(eastFrame*eyeVector.xz,eyeVector.y).xzy);
     vec3 n=normalize(vec3(scan.y,1.,scan.z));
     float door=exp(-.51*length(toDoor.xz))*(.34+.85*pow(max(0.,dot(n,normalize(ray+normalize(toDoor)))),26.));
     float light=exp(-.25*length(toHall.xz))*(.26+.43*pow(max(0.,dot(n,normalize(ray+normalize(toHall)))),32.));
     slab+=vec3(.91,.527,.236)*(door+light);
   }
   float laid=(1.-smoothstep(.25,.3,limit))*(1.-smoothstep(102.,210.,dist));
   c=mix(c,slab*(1.-contact),laid);
   paveOver(scan,laid);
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
   vec3 tint=daylight?vec3(.520,.524,.522):vec3(.137,.153,.18)+vec3(.511,.325,.174)*exp(-.51*spill)+.38*groundLamps(chart);
   vec3 scan;
   mat2 pavement=mat2(.99833,.05783,-.05783,.99833)/.59;
   vec3 slab=flagstone(booth/.59,pavement*dx,pavement*dy,tint,sunVector.xz,scan);
   vec2 drain=abs(abs(booth)-vec2(3.85,3.85));
   float grate=step(min(drain.x,drain.y),.075)*step(canopyEdge,3.85);
   slab*=1.-grate*.56;
   float laid=(1.-smoothstep(5.2,5.25,canopyEdge))*(1.-smoothstep(114.,180.,dist));
   c=mix(c,slab*(1.-shadow),laid);
   paveOver(scan,laid);
 }
 #endif
 vec2 q=pos.xz-vec2(140.5,395.5);
 q=mat2(.9985,.054,-.054,.9985)*q;
 vec2 qdx=dFdx(q),qdy=dFdy(q);
 if(q.x> -99. && q.x<66. && q.y> -22. && q.y<27.){
   float pattern=smoothstep(.03,.16,abs(fract(q.x*.094)-.5));
   float spill=exp(-abs(q.y-2.)*.16)*(.4+.16*cos(q.x*.34))*(1.-smoothstep(41.,60.,abs(q.x)));
   vec3 paving=daylight?vec3(.525,.531,.532):vec3(.115,.139,.184)+vec3(.49,.26,.097)*spill+.38*groundLamps(chart);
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
   #ifdef SNOW
   vec3 evenly=paving;
   #endif
   ${forecourtGLSL}
   #ifdef SNOW
   // Snow hides the joints that the light would show through it.
   if(!daylight)paving=mix(paving,evenly,snowCover);
   #endif
 #endif
   float fade=1.-smoothstep(1.35,1.4,max(max(-q.x-96.,q.x-63.),max(q.y-24.,-q.y-19.)));
   // The drives in front of the station keep their asphalt.
   if(classes.a>.5)fade*=clamp((max(classes.r,max(classes.g,classes.b))-.5)*3.4/max(foot,.02)+.5,0.,1.);
   c=mix(c,paving,fade);
 #ifndef AERIAL_ATLAS
   paveOver(slab,fade);
 #endif
 }
 #endif
 // Winter grass is less blue in shade than stone is. Snow is not.
 float straw=min(1.,2.*park)*(1.-season.x);
 #ifdef SNOW
 straw*=1.-snowPatch((cameraPosition-eyeVector).xz*.6);
 c=snowPlain(c,cameraPosition-eyeVector,eyeVector,park,terrainNormal.xz,water,cleared,groundLamps(chart).r);
 #endif
 if(daylight){c*=mix(mix(groundShade,vec3(.87,.86,.83),straw),vec3(1.),mix(exposure,1.,water));groundSun(exposure);}
 #ifndef AERIAL_ATLAS
 float gloss=.16;
 Wet wet=Wet(0.,0.,vec2(0.));
 bool rained=roadFilm>0.&&water<.01;
 if(rained)wet=damp(c,eyeVector,grain,bump,gloss,.3*soil+1.6*mineral.x,-.10,mix(.9,.25,min(1.,2.*park)));
 else if(!daylight&&shine>0.&&dist<110.&&water<.01)c+=dryLamps(eyeVector,mineral)*shine*(1.-smoothstep(70.,110.,dist));
 if(coachCount>0)c=roadResponse(c,eyeVector,bump,gloss);
 #endif
 #ifndef AERIAL_ATLAS
 c=mix(lampSpill(c),c,water);
 #endif
 gl_FragColor=atmosphere(c);
 #ifndef AERIAL_ATLAS
 if(rained)gl_FragColor.rgb=mirrored(gl_FragColor.rgb,eyeVector,wet);
 #endif
 }`,
    });
}

function groundMesh(entry, data, tex) {
  const { key, x, y, group } = entry;
  const market = data.marketLight && marketGround(data.marketLight);
  entry.marketLight = market?.light;
  entry.cover = data.cover;
  entry.footing = data.footing;
  entry.sun = pictureOnly(pixelTexture(data.sun));
  entry.sun.anisotropy = 4;
  tex.anisotropy = 4;
  const ground = new T.Mesh(terrainGeometry(data.terrain), groundMaterial(key, market, tex, entry.sun));
  clipSurvey(ground, data.terrain.boxes);
  ground.position.set(x * size, 0, y * size);
  // Let opaque roofs and walls fill depth before the terrain shader
  // samples paving and water. Road decals still follow at 1.
  ground.renderOrder = 0.5;
  // From a hall set into a slope the land comes first, see surface-platforms.js.
  ground.userData.places = [0.5, -3.3];
  ground.userData.high = data.terrain.high;
  entry.ground = ground;
  group.add(ground);
  if (data.road.length) mountStreets(entry, data);
}

function horizonMap(entry, data) {
  const map = pictureOnly(new T.DataTexture(data.horizon, roofCells, roofCells, T.RGFormat));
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
  entry.wireRuns = data.wires;
  overhead?.mountCatenary(entry, data.wires);
  entry.grove = grove;
  entry.groveBlocks = data.groveBlocks;
  entry.posts = data.posts;
  if (grove.length && !entry.updateGrove) plant(entry,data);
  if (!entry.ground) groundMesh(entry,data,tex);
  const ground = entry.ground;
  reflectBank(group,ground,entry.grid);
  entry.updateLawn ??= lawn(entry, data.lawn);
  if (!data.horizon) return;
  const map = entry.shadow ?? horizonMap(entry, data);
  entry.heights = data.heights;
  entry.openings = data.openings;
  if (data.parts.length) {
    if (!entry.city) mountMunicipal(entry, data, map);
    // Staging is optional. Complete the registry before publication,
    // including new landmarks without a dedicated upload slot.
    mountLandmarks(entry);
    fittings?.mountRoofs(entry);
    if (data.landmarks) {
      if (tracks && !entry.concourse) concourse(entry, tracks, data.station, data.extras);
    }
  }
  if (!entry.buildings) prepareBuildings(entry, data, map);
}

function prepareBuildings(entry, data, map) {
  const { xyz, wall, frames, vents } = data;
  const { group, ground } = entry;
  if (!xyz?.length) return;
  const geo = new T.BufferGeometry();
  geo.boundingSphere = unpackSphere(data.buildingBounds);
  geo.setIndex(new T.BufferAttribute(data.buildingIndex, 1));
  geo.setAttribute("position", new T.BufferAttribute(xyz, 3));
  geo.setAttribute("wall", new T.BufferAttribute(wall, 1));
  geo.setAttribute("normal", new T.BufferAttribute(data.normals, 3, true));
  cardOnly(geo);
  const material = buildings.clone();
  entry.frames = wallTexture(frames, data.shops);
  if (data.yard) {
    shops.doors.set(entry.key, { walls: entry.frames.userData.walls, x: ground.position.x, z: ground.position.z });
    shops.stale = true;
  }
  entry.signs ??= signSheet(data.signs);
  Object.assign(material.uniforms, sunUniforms, lampUniforms, {
    daylight, grain, rooms, shopSigns: { value: entry.signs }, horizon: { value: map },
    wallRecords: { value: entry.frames },
    origin: { value: new T.Vector2(ground.position.x, ground.position.z) },
  });
  const mesh = new T.Mesh(geo, material);
  mesh.position.copy(ground.position);
  // Put surveyed walls and opaque vehicle interiors in the depth buffer
  // before shading the fallback blocks behind them. Still precede terrain.
  mesh.renderOrder = 0.25;
  group.add(mesh);
  clipSurvey(mesh, data.buildingBoxes, undefined, true);
  entry.buildings = mesh;
  mesh.layers.enable(1);
  if (vents.length) {
    const details = new T.InstancedMesh(
      ventGeometry,
      ventMaterial,
      vents.length,
    );
    const obj = new T.Object3D();
    // Neighbours follow each other, eight are drawn or left out together.
    byPlace(vents.length, (i) => vents[i][0], (i) => vents[i][2]).forEach((i, k) => {
      const [a, y, b] = vents[i];
      obj.position.set(a, y + 0.75, b);
      obj.scale.set(i % 3 ? 1.18 : 2.55, 1.8, i % 2 ? 1.4 : 2.2);
      obj.updateMatrix();
      details.setMatrixAt(k, obj.matrix);
    });
    clipCopies(details, 8)(boxCopies(details, 8));
    details.name = "Roof vents";
    details.position.copy(mesh.position);
    group.add(details);
    entry.roofs = details;
    details.layers.enable(1);
  }
}
import { crownTop } from "./domain/foliage-atlas.js";
import { undergrowth, vegetation, checkSamples } from "./vegetation.js";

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
export const trafficSignals = lateSignals();
const { active, publish, evict } = createTileResidency({
  layer: terrainLayer, setLamps, walkers, tramTile, dispose: disposeTile,
  signalTile: trafficSignals.register,
});
publishTrunks(active, size);
let scene;
// Equipment on the roofs starts to show on the way down from the opening
// view, lights and wires over the streets further down. Their code follows the
// first tile, and the camera waits for it. Tiles that already stand get theirs
// one by one.
let fittings, overhead, fitting, fitted = true;
// Does nothing for a tile that has its equipment.
function fit(entry) {
  if (overhead && !entry.wires) overhead.mountCatenary(entry, entry.wireRuns);
  if (!fittings || !entry.city) return;
  mountLandmarks(entry);
  fittings.mountRoofs(entry);
}
function fitRoofs(renderer, camera) {
  fitting ??= Promise.all([import("./roofs.js"), import("./street-overhead.js")]).then(([roofs, street]) => warmup.follow(async () => {
    bringLattice(roofs.kaivokatu);
    fittings = roofs;
    overhead = street;
    trafficSignals.bring(street.signals(signalLayer));
    fitted = false;
    for (const entry of [...active.values()]) {
      await uploadSlot();
      if (active.get(entry.key) !== entry) continue;
      fit(entry);
      // All wires share one program. It is built here, before a street comes near.
      if (entry.wires) await linkTile(entry, renderer, camera);
    }
  })).finally(() => { fitted = true; }).catch((error) => {
    console.warn("Roof equipment unavailable", error);
    setTimeout(() => { fitting = undefined; fitRoofs(renderer, camera); }, 20000);
  });
}
// How large a point of the picture is, one metre away.
const pointSize = (camera, renderer) => 2 * Math.tan(camera.fov * Math.PI / 360) / renderer.domElement.height;
const nightGround = createNightGround({ decode: decodePixels, uploadSlot, shown: makeSmaller });
const opening=new Map();
const openingStream = createOpeningStream();
const tiles = createTileScheduler({
  active, opening: openingStream, settling: settlingZoom,
  report: (entry, error) => console.warn("Tile unavailable", entry.key, error),
  // Not under the feet of somebody in the great hall.
  replaceable: (entry) => !entry.visited?.(),
});
async function firstBlocks(){
  if(!files?.["/skyline.bin"])return;
  const bytes=await openingBytes("/skyline.bin");
  const material=new T.ShaderMaterial({
    uniforms:{daylight},vertexShader,
    fragmentShader:common+`
    void main(){
      vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
      float roof=step(.7,n.y);
      float paint=fract(pos.y*.173);
      vec3 c;
      if(daylight){
        vec3 wall=mix(vec3(.65,.55,.44),vec3(.85,.82,.75),paint);
        c=mix(wall,vec3(.21,.215,.225)+.15*paint,roof);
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
function prepareTile(entry, data, tex, renderer, camera) {
  if (!data.parts.length && (entry.compact || entry.range > 1600)) return;
  if (!entry.compact) {
    // Start the terrain, street and survey variants on the first upload.
    // Wait offscreen while the remaining atlases arrive. Otherwise the
    // first visible draw synchronously asks for every program's uniforms.
    if (!data.horizon) return;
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
          mountMunicipal(entry, data, map);
          mountLandmarks(entry);
        }
        prepareBuildings(entry, data, map);
      }
      if (data.station) {
        if (phase.concourse) concourse(entry,data.tracks,data.station,data.extras);
        if (phase.rails) data.graph = prepareRails(entry,data.rails,data.railway);
        if (phase.market && entry.marketLight) renderer.initTexture(entry.marketLight);
        if (phase.lawn) entry.updateLawn = lawn(entry,data.lawn);
        if (phase.trees && data.grove.length) plant(entry,data);
        if (phase.bind) {
          bindLater(entry, renderer, [...entry.concourse, entry.ground, ...entry.city.slice(0, step)]);
        }
        entry.bindings?.push(entry.city[step]);
      }
      if (!phase.compile) return;
      entry.linking = true;
      compileCity(renderer, entry.group, camera, entry.quality, scene)
        .then(() => warmup.rehearsed([entry.ground]))
        .then(() => { entry.linking = false; });
    }
    // A fallback tile has no survey uploads to trigger the callback.
    if (!data.parts.length) return stage(0);
    return stage;
  }
  function link(object) {
    if (!object) return;
    renderer.compile(object, camera, scene);
    if (entry.bindings && object.isMesh) entry.bindings.push(object);
  }
  const stages = compactStages(data.landmarks && data.horizon, data.parts.length);
  return (step) => {
    const phase = stages[step] ?? {};
    if (phase.start) {
      entry.group = new T.Group();
      if (phase.bind) bindLater(entry, renderer, []);
      groundMesh(entry,data,tex);
      renderer.initTexture(daylight.value ? entry.sun : tex);
      link(entry.ground);
      link(entry.street);
      entry.trims?.forEach((trim) => link(trim));
      link(entry.lines);
    } else if (data.landmarks) {
      if (phase.landmark) link(mountLandmark(entry, phase.landmark));
      if (phase.rails) data.graph = prepareRails(entry,data.rails,data.railway);
      if (phase.lawn) entry.updateLawn = lawn(entry,data.lawn);
    }
    if (data.station && phase.concourse) {
      concourse(entry,data.tracks,data.station,data.extras);
      for (const mesh of entry.concourse) link(mesh);
    }
    if (entry.bindings) {
      // Bind only sheets whose matching texture has reached the GPU.
      if (phase.start) {
        mountMunicipal(entry, data, horizonMap(entry, data));
        renderer.initTexture(entry.shadow);
      }
      link(entry.city[step]);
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
      mountMunicipal(entry, data, entry.shadow ?? horizonMap(entry, data));
      renderer.initTexture(entry.shadow);
      link(entry.city[0]);
    }
  };
}

// A worker packet owns its bitmaps until the corresponding texture
// takes over. Staged and resident tiles share one teardown.
function disposeTile(entry, packet) {
  drainTile(entry.x, entry.y, entry.wet);
  nightGround.release(entry);
  fittings?.disposeRoofs(entry);
  disposeMunicipal(entry);
  entry.retired = true;
  showCover(entry, false);
  // Trees seen from afar are a list of points of their own.
  entry.group?.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.isPoints) o.geometry.dispose(); });
  entry.blades?.material.dispose();
  entry.props?.dispose?.();
  entry.frames?.dispose();
  if (shops.doors.get(entry.key)?.walls === entry.frames?.userData.walls) shops.doors.delete(entry.key);
  entry.signs?.dispose();
  entry.wires?.geometry.dispose();
  entry.lines?.geometry.dispose();
  for (const mesh of [entry.ground, entry.street, ...(entry.trims ?? []), entry.buildings, ...(entry.concourse || [])]) {
    mesh?.geometry.dispose();
    mesh?.material.dispose();
  }
  entry.shadow?.dispose();
  entry.releaseConcourse?.();
  entry.marketLight?.dispose();
  entry.sun?.dispose();
  entry.tex?.dispose();
  (entry.sun?.image ?? packet?.sun)?.close?.();
  (entry.tex?.image ?? packet?.bitmap)?.close?.();
}

// The driver has nothing to do until the first tile is here. Hand it the large
// programs of that tile now, on stand-ins that are never drawn.
const openingKinds = new T.Group();
function linkAhead(renderer, camera) {
  const patches = { defines: { MARKET_PATCHES: kauppatori.apron.patches.length }, uniforms: { marketLight: { value: null } } };
  // The attributes are those of the real things, or Three makes other programs.
  const shape = (own) => {
    const geometry = new T.BufferGeometry();
    for (const [name, attribute] of Object.entries({ position: new T.Float32BufferAttribute(9, 3), ...own })) geometry.setAttribute(name, attribute);
    return geometry;
  };
  const three = (Kind, size, normalized) => new T.BufferAttribute(new Kind(3 * size), size, normalized);
  const uv = three(Float32Array, 2), normal = three(Float32Array, 3), surfaceId = three(Uint8Array, 1);
  const fine = three(Int16Array, 4, true), terrain = shape({ uv, normal: fine });
  const walls = shape({
    face: three(Int8Array, 4, true), wall: three(Float32Array, 1),
  });
  const hall = shape({ normal: fine, uv: three(Uint8Array, 2), surfaceId }), signs = shape({ normal: fine, uv, surfaceId });
  const solid = hallMaterial(false, emptyHall());
  const kinds = [
    [walls, surveyMaterial({
      daylight, ...lampUniforms, ...sunUniforms, rooms, grain, roofLimit: { value: 0 }, horizon: { value: null },
      shopSigns: { value: null }, wallRecords: { value: null }, roofRecords: { value: null }, origin: { value: new T.Vector2() },
    })],
    [terrain, groundMaterial(stationTile, stationTile === kauppatori.tile && patches)],
    [terrain, groundMaterial()],
    [hall, solid], [signs, solid], [hall, hallMaterial(true, emptyHall())],
  ];
  for (const [geometry, material] of kinds) {
    const mesh = new T.Mesh(geometry, material);
    mesh.frustumCulled = false;
    openingKinds.add(mesh);
  }
  compileCity(renderer, openingKinds, camera, 1, scene);
  warmup.follow(() => openingKinds.clear()).then(async () => {
    // Without a title that comes at once. A program let go before the tile uses
    // it would have to link again.
    for (const [, material] of kinds) await programReady(renderer, renderer.properties.get(material).currentProgram, 20000);
    while (!(active.size && tiles.ready(1300)) && performance.now() < 30000) await new Promise((resolve) => setTimeout(resolve, 500));
    for (const [geometry, material] of kinds) geometry.dispose(), material.dispose();
  });
}

export const samplesFromAbove = () => aerialSamples(active.values());

export function build(root, renderer, camera) {
  scene = root;
  linkAhead(renderer, camera);
  root.add(terrainLayer, signalLayer);
  // The first tile waits for these models. Fetch them beside its data.
  landmarkModels(stationTile);
  firstBlocks().catch(e=>console.warn("Opening skyline unavailable",e));
  bridges().catch(() => {});
  undergrowth();
  const concurrency = compactDevice() ? 2 : 3;
  loadStreets().catch(() => {});
  openingStream.begin(compactDevice() && files && !globalThis.hslPlace);
  const early = earlyWorker(globalThis.__hslTile, () => new Worker(new URL("./tile.worker.js", import.meta.url), { type: "module" }));
  const adapters = {
    spawn: early.spawn,
    sample: (entry, grid) => {
      // With snow about, the worker looks for the kerbs that it is ploughed against.
      entry.snowy = snowNear(Date.now());
      return sampleTile(entry.x, entry.y, heightAt, grid);
    },
    consume: (entry, data) => stageTile(entry, data, renderer, camera),
  };
  tiles.start(early.here ? 1 : concurrency, adapters);
  early.here?.then(() => tiles.start(concurrency - 1, adapters));
}

// The tile replaces a simpler picture of the same streets, so it cannot leave
// a gap for a program that is still linking. Markets, the port and late
// landmarks have programs that no resident tile brought along.
async function linkTile({ group, quality, signs }, renderer, camera) {
  const fresh = new Map();
  group.traverse((object) => {
    const { material } = object;
    if (material?.isMaterial && !renderer.properties.has(material)) fresh.set(material, object);
  });
  await linkReady(renderer, [...fresh.values()], camera, quality, scene);
  if (signs) renderer.initTexture(signs);
}

// Asked for at the start. When the first tile stands ready, a dozen files of
// its neighbours would be in the queue ahead of this one.
const bridges = () => import("./deck-height.js");
async function stageTile(entry, data, renderer, camera) {
  let tex;
  try {
    // The first tiles bring the bridges. Lamps and traffic follow them later.
    if (data.decks) useDecks((await bridges()).addDecks(data.decks));
    const stillWanted = () => tiles.wants(entry.key);
    if (!stillWanted()) return;
    if (data.error) throw Error(data.error);
    tex = entry.tex = pictureOnly(pixelTexture(data.bitmap));
    await landmarkModels(entry.key);
    await undergrowth();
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
    // Its trees take as long as all the rest, so they get a picture of their own.
    if (data.grove.length && !entry.updateGrove) {
      entry.group ??= new T.Group();
      plant(entry, data);
      await new Promise(requestAnimationFrame);
      if (!stillWanted()) return;
    }
    entry.weight = cardBytes(data);
    assembleTile(entry, data, tex);
    await linkTile(entry, renderer, camera);
    if (!stillWanted()) return;
    // Lighting can change during the staged uploads.
    nightGround.lighting(entry, daylight.value, inTwilight());
    lockTile(entry.group);
    entry.lacking = data.lacking?.length ? data.lacking : undefined;
    const old = active.get(entry.key), changed = castersOf(entry.group, castersOf(old?.group));
    takeOver(old, entry, renderer, camera);
    publish(entry, data);
    makeSmaller(tex);
    landmarksOf(entry.key, true);
    if (globalThis.hslFaults) hslFaults.tiles = (hslFaults.tiles ?? 0) + 1;
    // The equipment may have come while this tile waited for its programs,
    // between being put together and being one of the active ones.
    fit(entry);
    floodTile(entry.x, entry.y, entry.wet = data.wet, data.heights);
    if (entry.range < 1600) {
      invalidateSun(false, changed);
      invalidateReflection();
    }
    retireOpening(entry.key);
    fitRoofs(renderer, camera);
    if (entry.key === stationTile)
      performance.mark("hsl-station", { detail: data.parts.length });
  } finally {
    try {
      stopBinding(entry);
    } finally {
      if (active.get(entry.key) !== entry) disposeTile(entry, data);
    }
  }
}

function drop(entry, range = 0) {
  // Tiles leave far outside both light maps.
  if (range < 1600) invalidateSun(false, castersOf(entry.group));
  evict(entry);
  landmarksOf(entry.key, false);
}
// A block in the place of one that stood looks like it from the first picture on.
// Else its streets and wires would be missing until detail() runs again.
function takeOver(old, entry, renderer, camera) {
  if (!old) return;
  if (old.stripsSent && entry.street) entry.stripsSent = sendAhead(renderer, camera, [entry.street, ...entry.trims]);
  if (entry.stripsSent) for (const mesh of [entry.street, ...entry.trims]) mesh.visible = old.street.visible;
  if (entry.lines) showCityLines(entry.lines, camera.position.y);
  if (entry.wires && old.wires) entry.wires.visible = old.wires.visible;
}
const backdrop = regionalBackdrop({
  layer: terrainLayer, imagery: openingStream.imagery, invalidate: invalidateAerial,
  settled: () => warmup.complete && active.size > 0 && tilesReady(1300),
  material: map => new T.ShaderMaterial({
    vertexShader,
    uniforms: { daylight, base: { value: map }, ...skyUniforms, waveTime, waveField:wakeUniforms.waveField, skyMirror:wakeUniforms.skyMirror, seaWind:wakeUniforms.seaWind },
    fragmentShader:
      common +
      `
 uniform sampler2D base;
 ${seaGLSL}
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float sea=smoothstep(.115,.173,c.b-c.r)*(1.-smoothstep(.067,.10,c.r));
 vec3 world=cameraPosition-eyeVector;
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 vec3 water=c;
 vec2 wind=seaAlong(world.xz);
 vec2 dx=dFdx(wind),dy=dFdy(wind);
 if(sea>.001){
   Sea s=seaState(world.xz,dx,dy,eyeVector);
   float sun=daylight?cloudSun(world):1.;
   water=seaSurface(s,eyeVector,20.,1.,seaSky(s.ray),sun)+sun*seaGlitter(s,eyeVector);
   if(!daylight)water+=seaGlow(s,eyeVector,c);
 }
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
// `eye` is a walker's, who may go down where a room is.
export function entranceFloor(x, z, eye) {
  const lift = openAt(x, z) ? 1.2 : entryLift(x, z);
  if (lift && eye !== undefined && deepFloor(x, z, eye) > -Infinity) return -Infinity;
  return lift && active.get(stationTile)?.concourse
    ? heightAt(x, z) + lift + 1.4 : -Infinity;
}
const entrance = (x, z) => (active.get(stationTile)?.concourse ? entryLift(x, z) : 0);
// `from` is the height of the viewer. A bridge overhead is not the ground. From the
// sky it is Infinity, and -Infinity is the land or water below every bridge.
export function freeCameraGround(x, z, from) {
  if (from === undefined) throw Error("freeCameraGround needs the height of the viewer");
  const deep = Math.max(deepFloor(x, z, from), cutFloor(x, z, from));
  if (deep > -Infinity) return deep;
  const y = topAt(x, z);
  return Math.max(indoorFloor(x, z, from), (y <= from + 1 ? y : belowDecks(x, z)) + entrance(x, z));
}
// For a way on foot, which says itself whether it runs along a bridge or below it.
export function wayGround(x, z, dx, dz) {
  return surfaceAt(x, z, dx, dz) + entrance(x, z);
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
// For somebody on foot the open deck of Pasila and the arcades are no roof, but their pillars are.
export function walkRoof(x, z, centre) {
  return underPasila(x, z) ? -Infinity : roofAt(x, z, false, true, centre);
}
// How high it is free above whoever stands at `level`: Infinity under the sky, the
// lining of a gateway, the underside of a bridge, and -Infinity inside a house. The
// player walks by the same roofs, with a margin for the camera (roofFloor).
export function ceilingAt(x, z, level) {
  if (level === undefined) throw Error("ceilingAt needs the height somebody stands at");
  const passage = passageCeiling(x, z, level + walkingProfile.eyeHeight);
  // Stairs lead down there. Nobody stands about on them.
  if (entryAt(x, z) && active.get(stationTile)?.concourse) return -Infinity;
  if (passage === -Infinity && walkRoof(x, z, true) > level) return -Infinity;
  const deck = topAt(x, z);
  return Math.min(passage > -Infinity ? passage : Infinity, deck > level + 1 ? deck - 1 : Infinity);
}
// May nobody stand here? The tallest have 1.95 m and a hat.
export const closedAt = (x, z, level = topAt(x, z)) => ceilingAt(x, z, level) < level + 2.1;
// The painted ground class at a point, one of `cover`, for the sound of steps.
export function underfoot(x, z) {
  const a = Math.floor(x / size), b = Math.floor(z / size), map = active.get(tileKey(a, b))?.footing;
  return map && groundAt(map, x / size - a, z / size - b);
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
// The tiles whose houses are in the picture.
export const housesStand = () => active.keys();
export const tilesReady = (within) => tiles.ready(within);
// More houses are on their way into the light of the city and its sun map.
export const housesComing = () => !active.size || !tiles.ready(1600);
// So are parts that change its light only a little: equipment on the roofs, and the
// models of landmarks, whose outlines cast a shadow already.
export const partsComing = () => !fitted || landmarksComing();
// What the first picture shows, also blocks that still wait for their terrain. The
// scheduler does not know of those, so for it everything was there too early.
let inView;
export const blocksInView = () => inView && { here: inView.filter((key) => active.has(key)).length, all: inView.length };
export function atCentralStation() {
  return active.has(stationTile);
}
let overviewSince, around = false;
const streetGraceMs = () => compactDevice() ? 4000 : 8000;
// What the blocks round the camera may take on the card while the flat map is there.
const keptRoom = () => (compactDevice() ? 60e6 : 200e6);
export function suspendStreet(renderer, now, x, z) {
  // A brief pinch across the 2D boundary used to destroy the whole scene.
  // Stop queueing new work immediately. Keep resident blocks for the return
  // gesture, then retire one per update to bound disposal stalls. The nearest
  // ones stay for good: each takes a slow phone a second or more to build.
  const graceMs = streetGraceMs();
  openingStream.release();
  if (overviewSince == null) {
    overviewSince = now;
    tiles.plan([], graceMs);
  }
  if (now - overviewSince <= graceMs) return;
  const leaving = farthestBeyond(active.values(), { x, z }, keptRoom(), size, ({ weight = 0 }) => weight);
  if (leaving) drop(leaving);
}

// `ahead` is where a film goes next. Its streets come while the present ones stay.
export function detail(x, z, quality, dist, camera, renderer, ahead, underTitle = false) {
  const graceMs = streetGraceMs();
  overviewSince = undefined;
  const moving = deferDetail();
  requestPaving(dist);
  const compact = compactDevice();
  backdrop(camera.position, compact ? pointSize(camera, renderer) : 0);
  const { less } = globalThis.hslStart ?? {}, radius = streetRadius(quality, less);
  const retirement = retirementRange(quality, compact, less);
  let leaving = 2;
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  const footprint = new T.Sphere(new T.Vector3(), 960);
  // The relief of the whole region is as large as five blocks. It waits until
  // the blocks around the camera stand.
  around ||= (active.size > 0 && tiles.ready(1300)) || performance.now() > 20000;
  const view = {
    x, z, radius, quality, compact,
    visible(cx, cz) {
      footprint.center.set(cx, 25, cz);
      return frustum.intersectsSphere(footprint);
    },
  };
  const requests = streetRequests({ ...view, terrainReady: (column, row, range) => terrainReady(column, row, !around && range > 1300) });
  if (ahead) {
    const known = new Set(requests.map((r) => r.key));
    for (const r of streetRequests({ x: ahead.x, z: ahead.z, radius: ahead.radius, quality, compact, terrainReady, visible: ahead.sees }))
      if (!known.has(r.key)) requests.push(r);
  }
  if (!warmup.ready) {
    const all = (one) => streetRequests({ ...one, quality, compact, terrainReady: () => true }).map(({ key }) => key);
    inView = [...new Set([...all(view), ...ahead ? all({ x: ahead.x, z: ahead.z, radius: ahead.radius, visible: ahead.sees }) : []])];
  }
  tiles.plan(requests, graceMs);
  // On compact GPUs, leave compilation capacity for the requested base
  // tiles. Optional survey programs can wait until all are on screen.
  const baseReady = !moving && (!compact || tiles.ready());
  let sending = false;
  for (const s of active.values()) {
    const range = Math.hypot((s.x + 0.5) * size - x, (s.y + 0.5) * size - z);
    if (range > retirement && !(ahead && Math.hypot((s.x + 0.5) * size - ahead.x, (s.y + 0.5) * size - ahead.z) < ahead.radius + 300)) {
      // A block or two at a time. Freeing twenty takes a visible moment.
      if (leaving-- > 0) drop(s, range);
      continue;
    }
    s.updateGrove?.(camera);
    s.updateLawn(camera);
    fittings?.trimRoofs(s, camera);
    chooseWalls(s, camera.position, .5 * sceneSize(renderer).height * camera.projectionMatrix.elements[5]);
    // Continue streaming base tiles through intermediate pinch levels.
    if (!moving) {
      if (baseReady) prepareTerrainShader(s, renderer, camera);
      cityDetail(s, x, z, dist, camera, renderer, baseReady);
    }
    s.updateConcourse?.(camera.position, renderer, camera, scene);
    // Tile centres and the camera target are both poor proxies for the
    // foreground, especially looking down a road across a tile boundary.
    const edge = tileDistance(camera.position, s, size);
    const eyeRange = Math.hypot(edge, Math.max(0, camera.position.y - 35));
    if (eyeRange < 130) {
      // Balconies and window light load once a street comes near.
      if (!s.props) {
        s.props = {};
        import("./wall-props.js").then(async ({ wallProps }) => {
          if (active.get(s.key) !== s) return;
          const props = wallProps(s);
          await linkTile(s, renderer, camera);
          if (active.get(s.key) === s) s.props = props;
          else props.dispose();
        }).catch(() => { s.props = null; });
      }
      s.props.update?.(camera);
    } else s.props?.hide?.();
    if (s.wires) s.wires.visible = withinDetail(eyeRange, 340, s.wires.visible, 70);
    // Their pictures take 2.3 MB a tile, and at night up to 12.6. Most of what lies around a
    // street is seen too flat for them.
    const { y: eyeHeight } = camera.position, pixel = pointSize(camera, renderer);
    s.surveyed = withinDetail(eyeRange, 1250, s.surveyed, 150) && wantsClasses(groundPixel(eyeRange, eyeHeight, pixel), s.surveyed);
    showCover(s, s.surveyed);
    // From above only the city lines are drawn. The strips, about 9 MB in all, go to the
    // card a little before they are seen, those of one tile in a picture.
    // While the title covers the view, prepare the streets around the
    // point a pinch would approach. Visibility still follows the actual eye.
    if (s.street && !s.stripsSent && !sending &&
        (eyeRange < 650 || (underTitle && warmup.preparingScenery && tileDistance(view, s, size) < 650)))
      s.stripsSent = sending = sendAhead(renderer, camera, [s.street, ...s.trims]);
    if (s.street) s.street.visible = !!s.stripsSent && withinDetail(eyeRange, 520, s.street.visible, 90);
    for (const trim of s.trims ?? []) trim.visible = s.street.visible;
    if (s.lines) showCityLines(s.lines, camera.position.y);
    if (s.roofs) s.roofs.visible = withinDetail(eyeRange, 1050, s.roofs.visible, 180);
    if (s.local) nightGround.update(s, range, quality, !lampsLit(), renderer, compact ? groundPixel(eyeRange, eyeHeight, pixel, 4) : 0);
  }
  // Give the streets first call on the frame's upload slot.
  if (!sending && compact && underTitle && warmup.preparingScenery)
    fittings?.prepareRoofTexture(active.values(), renderer, view);
  landmarksFrom(camera.position);
  followRooms();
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
export function setDaylight(day, ms) {
  setFixedLight(day, ms);
  // No time means a picture that has to repeat.
  showLight(day, !ms);
  followRooms();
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
  showMoment(ms);
  followRooms();
  if (changed) relight();
  return changed;
}

// Calls back with x, z, radius of the crown and height of every tree within
// `range`, for a camera that has to stay out of the leaves.
export function treesNear(x, z, range, each) {
  for (const { x: column, y: row, grove } of active.values()) {
    const ox = column * size, oz = row * size;
    if (!grove || x < ox - range || x > ox + size + range || z < oz - range || z > oz + size + range) continue;
    for (let i = 0; i < grove.length; i += 5) {
      const a = grove[i] + ox, b = grove[i + 1] + oz;
      if (Math.abs(a - x) < range && Math.abs(b - z) < range) each(a, b, grove[i + 2], grove[i + 3] * crownTop(grove[i + 4]));
    }
  }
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
  return pylonNear(x, z, span, obstacles);
}
