import { coaches } from "./domain/coach.js";
import { assetFetch as fetch } from "./asset-url.js";
import * as T from "three";
export function lightVolume(data) {
  const length = 88 * 56 * 72;
  if (data.length !== length * 2) throw Error("Incorrect coach light volume");
  const rgb = new Uint8Array(length * 4);
  for (let i = 0; i < length; i++) {
    rgb[4 * i + 3] = 255;
    const packed = data[2 * i] * 256 + data[2 * i + 1];
    rgb[4 * i] = Math.round((255 * (packed >> 10)) / 63);
    rgb[4 * i + 1] = Math.round((255 * ((packed >> 5) & 31)) / 31);
    rgb[4 * i + 2] = Math.round((255 * (packed & 31)) / 31);
  }
  const texture = new T.Data3DTexture(rgb, 88, 56, 72);
  texture.format = T.RGBAFormat;
  texture.magFilter = texture.minFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
export function cabLighting(mode) {
  const uniforms = { cabLight: { value: null }, litCab: { value: false } };
  let started = false;
  async function load() {
    if (started) return;
    started = true;
    try {
      const response = await fetch("/" + mode + "-irradiance.bin");
      if (!response.ok) throw Error("Missing coach light volume");
      const bytes = await new Response(
        response.body.pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
      uniforms.cabLight.value = lightVolume(new Uint8Array(bytes));
      uniforms.litCab.value = true;
    } catch {
      console.warn("Using ambient cab lighting", mode);
    }
  }
  return { uniforms, load };
}
export const cabLightingGLSL = `
 uniform highp sampler3D cabLight;
 uniform bool litCab;
 varying vec3 coachNormal;
 vec3 insideLight(vec3 c,vec3 albedo,vec3 pos,vec3 normal,vec3 v,float key,float kind){
   #ifdef ARTICULATED
   float depth=pos.z+${(-coaches.tram.nose).toFixed(3)};
   float seat=${coaches.tram.driver.x.toFixed(3)};
   #else
   float depth=pos.z+${(-coaches.bus.nose).toFixed(3)};
   float seat=${coaches.bus.driver.x.toFixed(3)};
   #endif
   if(!litCab||depth>=1.875||kind==16.)return c;
   vec3 N=normalize(coachNormal);
   vec3 cell=vec3(pos.x+1.375,pos.y-1.125,depth+.375);
   vec3 sampleAt=(cell+N*.048)*32./vec3(88.,56.,72.);
   vec3 light=texture(cabLight,sampleAt).rgb;
   float ao=smoothstep(.15,.94,light.r);
   float openLight=light.g;
   float strip=light.b;
   float facing=max(0.,dot(N,normalize(vec3(-.32*pos.x,.36,-1.))));
   float lateral=smoothstep(.28,1.3,abs(pos.x))*max(0.,N.x*sign(pos.x));
   vec3 sky=vec3(.69,.85,1.09)*(.38+1.17*facing)*openLight;
   vec3 ceiling=vec3(1.,.928,.81)*strip*(.43+.75*max(N.y,0.));
   vec3 base=daylight?vec3(.346,.395,.469):vec3(.236,.224,.211);
   vec3 lighting=base*(.34+.87*ao);
   if(daylight){
     lighting+=sky+vec3(.54,.677,.815)*lateral+.21*ceiling;
     lighting+=key*vec3(.98,.85,.67)*min(1.,openLight*1.52+lateral);
   }else{
     lighting+=ceiling*1.42+openLight*vec3(.192,.273,.466);
     float hand=length(vec3(abs(pos.x-seat)-.35,pos.y-1.69,depth-.37));
     lighting+=vec3(.084,.282,.541)*exp(-hand*3.48)*(.65+.4*facing);
   }
   vec3 result=albedo*lighting;
   float mask=1.-smoothstep(1.38,1.87,depth);
   float rim=pow(1.-clamp(dot(normal,v),0.,1.),3.);
   if(kind==22.||kind==25.||kind==26.){
     // Soft bounce under the brow and the chin from the dash.
     result*=daylight?vec3(1.04,.89,.79):vec3(1.29,1.24,1.21);
     result+=albedo*vec3(.094,.133,.188)*(.44+.56*facing)*(1.-openLight);
     result+=vec3(.036,.024,.021)*pow(facing,12.)*openLight;
   }else{
     float edge=pow(max(0.,dot(reflect(-v,normal),vec3(.37,.891,.26))),18.);
     result+=vec3(.079,.091,.111)*(rim*.44+edge)*(.11+openLight+strip);
     if(kind==17.||kind==24.)result+=.19*c;
     if(kind==15. || kind==28.){
       // Soft creases and a broad textile highlight on the jacket.
       vec2 centre=vec2(pos.x-seat, depth-.91);
       bool uniformCoat=abs(centre.x)<.26 && centre.y<.13 && centre.y>-.36 && pos.y<1.92;
       if(uniformCoat){
         float phase=163.*pos.y+28.*abs(centre.x)+84.*depth;
         result*=.93+.065*sin(phase)*(1.-smoothstep(1.,3.,fwidth(phase)));
         if(albedo.r>.28)result*=daylight?.78:.54;
         result+=vec3(.015,.021,.029)*rim;
       }
     }
   }
   return mix(c,result,mask);
 }`;
