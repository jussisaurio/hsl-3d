import { pictureOnly } from "./card-only.js";
import { layerGLSL } from "../paving.js";
import * as T from "three";

export function marketGround({ values, width, height, frame, apron, skew }) {
  const light = pictureOnly(new T.DataTexture(values, width, height, T.RGFormat));
  light.generateMipmaps = true;
  light.minFilter = T.LinearMipmapLinearFilter;
  light.magFilter = T.LinearFilter;
  light.needsUpdate = true;
  return {
    light,
    defines: { MARKET_PATCHES: apron.patches.length },
    uniforms: {
      marketLight: { value: light },
      marketFrame: { value: [frame.x, frame.z, frame.width, frame.depth] },
      marketOrigin: { value: [apron.x, apron.z, skew] },
      marketPatches: { value: new Float32Array(apron.patches.flat()) },
    },
  };
}

export const marketDeclarations = `
#ifdef MARKET_PATCHES
 uniform sampler2D marketLight;
 uniform vec4 marketFrame,marketPatches[MARKET_PATCHES];
 uniform vec3 marketOrigin;
#endif`;

export const marketPaving = `
#ifdef MARKET_PATCHES
 // Mask the photographed canopies and their baked shadows, including after closing.
 vec2 mp=pos.xz-marketOrigin.xy;
 mp.y+=mp.x*marketOrigin.z;
 float apron=1e5;
 for(int i=0;i<MARKET_PATCHES;i++){
   vec2 delta=abs(mp-marketPatches[i].xy)-marketPatches[i].zw;
   apron=min(apron,max(delta.x,delta.y));
 }
 if(apron<0. && water<.01){
   vec3 stone=material(${layerGLSL("fan")},mp/2.4,dx/2.4,dy/2.4);
   vec3 setts=daylight?vec3(.545,.525,.495):vec3(.164,.177,.212);
   if(!daylight){
     float wash=exp(-abs(mp.y+18.)*.108)*(.68+.32*cos(mp.x*.32));
     float lamp=exp(-.094*length(mp-vec2(-34.,28.)))+exp(-.131*length(mp-vec2(31.,-8.)));
     setts+=vec3(.417,.258,.115)*(wash+.72*lamp)+.53*groundLamps(chart);
   }
   setts*=1.+soil*.33+field*.18+1.3*stone.x+(daylight?.8*dot(stone.yz,sunVector.xz):0.);
   if(daylight){
     vec2 size=marketFrame.zw;
     vec2 shade=textureGrad(marketLight,(p-marketFrame.xy)/size,dx/size,dy/size).rg;
     setts*=1.-shade.r;
     setts+=shade.g*vec3(.118,.038,-.014)*(1.-shade.r);
   }
   float laid=1.-smoothstep(-.8,0.,apron);
   c=mix(c,setts,laid);
   paveOver(stone,laid);
 }
#endif`;
