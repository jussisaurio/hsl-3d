import { pictureOnly } from "./presentation/card-only.js";
import { tileSize } from "./domain/grid.js";
import { layer, layers } from "./domain/paving-layers.js";
import { assetFetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";
import { coverOf, keepCover } from "./presentation/tile-cover.js";
import * as T from "three";

// Terrain, road strips and tram islands share one stack of materials.
// Neutral slopes and mid-grey reflectance until the first close-up.
const neutral = new T.DataArrayTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, 1);
neutral.needsUpdate = true;
export const pavingUniforms = { surfaceMap: { value: neutral } };
let requested = false;
export function requestPaving(dist) {
  if (requested || dist > 540) return;
  requested = true;
  load().catch((error) => console.warn("Street materials unavailable", error));
}
async function load() {
  const compact = compactDevice();
  const response = await assetFetch(`/paving/surfaces${compact ? "-256" : ""}.webp`);
  if (!response.ok) throw Error(response.status);
  const image = await decodeMap(await response.blob(), { premultiplyAlpha: "none" });
  const side = image.width, texels = 4 * side * side;
  const data = new Uint8Array(texels * layers.length);
  const c = new OffscreenCanvas(side, side).getContext("2d", { willReadFrequently: true });
  for (let i = 0; i < layers.length; i++) {
    await uploadSlot();
    c.drawImage(image, 0, -i * side);
    data.set(c.getImageData(0, 0, side, side).data, i * texels);
  }
  image.close();
  const map = pictureOnly(new T.DataArrayTexture(data, side, side, layers.length));
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = compact ? 2 : 8;
  map.needsUpdate = true;
  pavingUniforms.surfaceMap.value = map;
}

// Surface classes of one tile, painted in the worker. Only tiles around
// the camera hold the texture.
const bare = new T.DataTexture(new Uint8Array(4), 1, 1);
bare.needsUpdate = true;
export const coverSlot = () => ({ value: bare });
export function showCover(tile, near) {
  const slot = tile.ground?.material.uniforms.cover;
  if (!slot || !(tile.cover || tile.packedCover) || tile.coverPending) return;
  if (!tile.retired) keepCover(tile);
  if (near === (slot.value !== bare)) return;
  if (!near) {
    slot.value.dispose();
    slot.value = bare;
    return;
  }
  // Several tiles come into range at once. Send them one at a time.
  tile.coverPending = true;
  bring(tile, slot).catch((error) => console.warn("Ground map unavailable", error)).finally(() => { tile.coverPending = false; });
}

async function bring(tile, slot) {
  const cover = tile.cover ?? await coverOf(tile);
  await uploadSlot();
  if (tile.retired) return;
  const side = Math.sqrt(cover.length);
  const map = pictureOnly(new T.DataTexture(cover, side, side, T.RGBAFormat, T.UnsignedShort5551Type));
  map.magFilter = map.minFilter = T.LinearFilter;
  map.needsUpdate = true;
  slot.value = map;
}

const metres = (name) => layers[layer[name]].metres.toFixed(2);
export const layerGLSL = (name) => layer[name] + ".";
export const metresGLSL = metres;
export const pavingGLSL = `
uniform highp sampler2DArray surfaceMap;
// Reflectance around its mean, then the two components of the surface
// normal along +x and +z. All detail lives in the mip chain, so it leaves
// by itself where it would be smaller than a pixel.
vec3 material(float layer,vec2 uv,vec2 dx,vec2 dy){
 vec3 texel=textureGrad(surfaceMap,vec3(uv,layer),dx,dy).rgb;
 float luma=dot(texel,vec3(.299,.587,.114));
 return vec3(luma-.502,(texel.rb-luma)*2.7);
}
// The width of ground that one filtered lookup averages, in metres.
float reachOf(vec2 dx,vec2 dy){
 float a=length(dx),b=length(dy);
 return max(min(a,b),max(a,b)*.125);
}
// The same lookup, skipped once a pixel spans the stones of \`unit\` metres.
vec3 detail(float layer,float metres,float unit,vec2 p,vec2 dx,vec2 dy,float reach){
 float w=1.-smoothstep(.6*unit,unit,reach);
 return w>0.?material(layer,p/metres,dx/metres,dy/metres)*w:vec3(0.);
}
// Coverage of a line of half width w around d, over a pixel.
float scoreLine(float d,float w,float pixel){
 float f=max(.0001,pixel);
 return clamp((w+.5*f-abs(d))/f,0.,min(1.,2.*w/f));
}
// Every other row of slabs is shifted by half a stone, and each lane of
// six rows by its own amount, so no joint runs across a whole square.
vec2 bond(vec2 uv){
 float row=floor(uv.y);
 return uv+vec2(.5*mod(row,2.)+floor(4.*fract(sin(floor(row/6.)*12.9898)*4375.85)),0.);
}
// A tone for each stone keeps its four by four layout from repeating. Some
// have been replaced and are still pale.
float slabTone(vec2 uv,float reach){
 float near=1.-smoothstep(.2,.6,reach);
 if(near<=0.)return 0.;
 float own=textureLod(grain,(floor(bond(uv))+.5)/256.,0.).r;
 return near*(.10*(own-.5)+.10*step(.965,own)-.10*step(own,.03));
}
// Slabs with \`uv\` counted in stones. The joints and bevels are in the map.
vec3 flagstone(vec2 uv,vec2 dx,vec2 dy,vec3 base,vec2 sunXZ,out vec3 scan){
 scan=material(${layerGLSL("slabs")},bond(uv)*.25,dx*.25,dy*.25);
 float tone=slabTone(uv,.6*max(length(dx),length(dy)));
 float rake=daylight?dot(scan.yz,sunXZ):-.36*scan.z;
 vec3 colour=base*(1.+1.15*scan.x+.85*rake+tone);
 return colour;
}
`;

// What lies on top at a pixel of the ground. Lamps and rain are worked out last,
// from the stone that is seen: the slabs of a square may cover mapped setts.
export const groundStoneGLSL = `
vec3 mineral=vec3(0.);
vec2 bump=vec2(0.);
float shine=0.;
void paveOver(vec3 stone,float w){
 mineral=mix(mineral,stone,w);
 bump=mix(bump,stone.yz,w);
 shine=mix(shine,.3,w);
}
`;

// Dry ground under the same lamps. Rough stone scatters light forwards, so
// a pool stretches towards the viewer, and a few crystals catch it. Where no
// lamp shines they stay dark, or the whole street glitters like sequins.
export const dryLampGLSL = `
// Less where snow hides the stone.
float bareStone=1.;
vec3 dryLamps(vec3 eye,vec3 stone){
 vec3 view=normalize(eye);
 float graze=1.-view.y;
 vec2 q=(pos.xz-view.xz*(5.+30.*graze*graze))/${tileSize}.;
 vec3 pool=textureLod(base,vec2(q.x,1.-q.y),2.8+1.6*graze).rgb;
 float lamp=max(0.,dot(pool,vec3(.3,.59,.11))-.17);
 float crystal=smoothstep(.09,.17,stone.x-.55*dot(stone.yz,view.xz));
 return bareStone*(pool*vec3(1.1,1.,.84)*lamp*(.06+.85*graze*graze)*(1.+1.8*crystal)
   +vec3(.030,.037,.050)*graze*graze*graze);
}
`;

export const forecourtGLSL = `
 // Approximate the long canopy as a line emitter. Intersect the reflected
 // eye ray with the height of the strip, then integrate the nearest point.
 vec2 stationView=mat2(.99854,.05397,-.05397,.99854)*eyeVector.xz;
 vec3 viewer=normalize(vec3(stationView.x,eyeVector.y,stationView.y));
 vec2 tileSize=vec2(.665,.559);
 vec3 slab;
 vec3 stone=flagstone(q/tileSize,qdx/tileSize,qdy/tileSize,paving,sunVector.xz,slab);
 float fadeScan=1.-smoothstep(42.,130.,dist);
 paving=mix(paving,stone,fadeScan);
 vec3 face=normalize(vec3(slab.y,1.,slab.z));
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
