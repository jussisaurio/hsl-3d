import {streetPhoto} from "./street-photo.js";
import { compactDevice } from "./device.js";
import * as T from "three";

// Keep the ground and all road strips on the same pair of shared maps.
// Neutral slopes and mid-grey reflectance until the first close-up.
const neutral = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
neutral.needsUpdate = true;
export const pavingUniforms = {
  slabMap: { value: neutral },
  asphaltMap: { value: neutral },
};
let requested = false;
export function requestPaving(dist) {
  if (requested || dist > 540) return;
  requested = true;
  const compact = compactDevice();
  for (const [name, slot] of Object.entries(pavingUniforms)) {
    const url = "/paving/" + name.replace("Map", compact ? "-512" : "") + ".webp";
    streetPhoto(url,true,map=>{
      map.wrapS = map.wrapT = T.RepeatWrapping;
      slot.value=map;
    },compact?2:8);
  }
}
export const pavingGLSL = `
uniform sampler2D slabMap,asphaltMap;
// Decode a calibrated deviation from the mean and two signed tangential slopes.
// UV increases towards south, i.e. opposite the vertical axis of the GL map.
vec3 aggregate(sampler2D source,vec2 uv,vec2 dx,vec2 dy) {
 vec3 packRGB=textureGrad(source,uv,dx,dy).rgb;
 float luma=dot(packRGB,vec3(.299,.587,.114));
 return vec3(luma-.502,(packRGB.rb-luma)*vec2(1.34,-1.34));
}
// Approximate integrated coverage of a narrow line, even at grazing angles.
float scoreLine(float d,float w,float pixel) {
 float f=max(.0001,pixel);
 return clamp((w+.5*f-abs(d))/f,0.,min(1.,2.*w/f));
}
vec3 flagstone(vec2 uv,vec2 dx,vec2 dy,vec3 base,vec2 sunXZ,out vec2 slope){
 // Pick one of the 36 captured faces per slab. The shuffle is discrete,
 // so only use derivatives of the continuous, unshuffled coordinate.
 float sampleID=floor(textureLod(grain,(floor(uv)+.5)/256.,0.).r*35.999);
 vec2 slab=vec2(mod(sampleID,6.),floor(sampleID/6.));
 vec3 scan=aggregate(slabMap,(slab+fract(uv))/6.,dx/6.,dy/6.);
 vec2 footprint=max(abs(dx)+abs(dy),vec2(.0001));
 vec2 joint=fract(uv+.5)-.5;
 float near=1.-smoothstep(.15,.83,max(footprint.x,footprint.y));
 float grout=max(scoreLine(joint.x,.006,footprint.x),scoreLine(joint.y,.006,footprint.y));
 vec2 bevel=vec2(scoreLine(abs(joint.x)-.011,.005,footprint.x),scoreLine(abs(joint.y)-.011,.005,footprint.y));
 float block=sampleID/35.-.5;
 slope=scan.yz-.38*sign(joint)*bevel*near;
 float rake=daylight?dot(slope,sunXZ):-.36*slope.y;
 float shade=1.+scan.x*(.34+.53*near)+.67*rake+near*(.065*block-.39*grout);
 vec3 colour=base*shade;
 colour+=vec3(.028,.009,-.014)*block*near;
 return colour;
}
`;

export const forecourtGLSL = `
 // Approximate the long canopy as a line emitter. Intersect the reflected
 // eye ray with the height of the strip, then integrate the nearest point.
 vec2 stationView=mat2(.99854,.05397,-.05397,.99854)*eyeVector.xz;
 vec3 viewer=normalize(vec3(stationView.x,eyeVector.y,stationView.y));
 vec2 tileSize=vec2(.665,.559);
 vec2 slope;
 vec3 stone=flagstone(q/tileSize,qdx/tileSize,qdy/tileSize,paving,vec2(.513,.43),slope);
 float fadeScan=1.-smoothstep(42.,130.,dist);
 paving=mix(paving,stone,fadeScan);
 vec3 face=normalize(vec3(slope.x,1.,slope.y));
 if(!daylight && abs(q.x)<36.){
   float emitter=clamp(q.x-stationView.x*3.48/max(.45,eyeVector.y),-10.5,10.5);
   vec3 path=vec3(emitter-q.x,3.48,6.35-q.y);
   vec3 halfRay=normalize(viewer+normalize(path));
   float reflection=pow(max(0.,dot(halfRay,face)),52.);
   float attenuation=1./(1.+.014*dot(path,path));
   float sheen=reflection*attenuation;
   for(int i=0;i<2;i++){
     vec3 toLamp=vec3((i==0?-15.28:14.8)-q.x,7.7,5.98-q.y);
     float lobe=pow(max(0.,dot(normalize(viewer+normalize(toLamp)),face)),68.);
     sheen+=lobe/(1.+.012*dot(toLamp,toLamp));
   }
   paving+=vec3(.39,.223,.111)*sheen*fadeScan;
 }
`;
