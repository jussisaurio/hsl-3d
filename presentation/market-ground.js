import * as T from "three";

export function marketGround({ values, width, height, frame, apron, skew }) {
  const light = new T.DataTexture(values, width, height, T.RGFormat);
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
     vec2 size=marketFrame.zw;
     vec2 shade=textureGrad(marketLight,(p-marketFrame.xy)/size,dx/size,dy/size).rg;
     setts*=1.-shade.r;
     setts+=shade.g*vec3(.118,.038,-.014)*(1.-shade.r);
   }
   c=mix(c,setts,1.-smoothstep(-4.3,0.,apron));
 }
#endif`;
