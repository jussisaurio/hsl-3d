import { Data3DTexture, DataTexture, Matrix3, Vector3, Vector4 } from "three";

export const shaftUniforms = {
  sunSpot: { value: new Vector4() },
  sunTint: { value: new Vector3() },
};

// Scattered light and its depth, from air.js once that has loaded.
const still = new DataTexture(new Uint8Array(4), 1, 1);
still.needsUpdate = true;
export const airUniforms = {
  air: { value: still },
  airSun: { value: new Vector3() },
  airLamp: { value: new Vector3() },
};
// Light of lamps in the air around the eye, from lamp-air.js while something falls.
const dark = new Data3DTexture(new Uint8Array(4), 1, 1, 1);
dark.needsUpdate = true;
export const lampAir = {
  airLight: { value: dark },
  airSum: { value: dark },
  // First slice, one over the logarithm of the last one, whether the light is known
  // and whether the last pass lays over what has gathered.
  airSpan: { value: new Vector4(1, 1, 0, 0) },
};
export const lampAirGLSL = `
uniform vec4 airSpan;
float airSlice(float away){return log(max(away,airSpan.x)/airSpan.x)*airSpan.y;}`;
// For whoever marches through fog or a shower: the light of lamps, windows and cars
// at a distance along the sight through that place of the picture, 0 out of reach.
export const lampLightGLSL = `
uniform highp sampler3D airLight;
${lampAirGLSL}
vec3 lampLight(vec2 uv,float away){
 float k=airSlice(away);
 return airSpan.z>0.&&k<1.?textureLod(airLight,vec3(uv,k),0.).rgb*(1.-smoothstep(.85,1.,k)):vec3(0.);
}`;
export const clearAir = () => { airUniforms.air.value = still; airUniforms.airSun.value.setScalar(0); airUniforms.airLamp.value.setScalar(0); };

// Fog and showers, from fog-air.js while there are any.
export const veilUniforms = {
  veiled: { value: false },
  veil: { value: still },
  veilFar: { value: still },
  // The fog's density, top and softness, and the height of the eye.
  veilBank: { value: new Vector4() },
  veilWorld: { value: new Matrix3() },
};
// How much fog lies on a way of `far` metres that rises by `rise` for each: the
// bank is even up to its top and ends within a few metres there.
export const fogAlongGLSL = `
float fogBelow(float y,vec4 bank){return bank.z*log(1.+exp(min(40.,(bank.y-y)/bank.z)));}
float fogAlong(float from,float rise,float far,vec4 bank){
 float up=rise*far;
 if(abs(up)<.4)up=up<0.?-.4:.4;
 return bank.x*far*max(0.,(fogBelow(from,bank)-fogBelow(from+up,bank))/up);
}`;
// Its light, and the share that is left of what lies behind it at `to`, a point in
// view space. The image has a quarter of the resolution, so at an edge take what
// ended where this point is, and make up for the rest by the fog in between.
export const veilGLSL = fogAlongGLSL + `
uniform bool veiled;
uniform highp sampler2D veil,veilFar;
uniform vec4 veilBank;
uniform mat3 veilWorld;
vec4 veilAt(vec2 uv,vec3 to){
 if(!veiled)return vec4(0.,0.,0.,1.);
 float away=length(to),rise=(veilWorld*to).y/away;
 away=min(away,3e4);
 float here=log2(max(1.,away));
 ivec2 most=textureSize(veil,0)-1;
 vec2 at=uv*vec2(most+1)-.5,f=fract(at),g=1.-f;
 ivec2 o=ivec2(floor(at)),p0=clamp(o,ivec2(0),most),p1=clamp(o+1,ivec2(0),most);
 vec4 ends=vec4(texelFetch(veilFar,p0,0).r,texelFetch(veilFar,ivec2(p1.x,p0.y),0).r,texelFetch(veilFar,ivec2(p0.x,p1.y),0).r,texelFetch(veilFar,p1,0).r);
 vec4 off=abs(ends-here);
 if(max(max(off.x,off.y),max(off.z,off.w))<.02)return textureLod(veil,uv,0.);
 vec4 w=(vec4(g.x*g.y,f.x*g.y,g.x*f.y,f.x*f.y)+.02)/(.01+off*off);
 w/=dot(w,vec4(1.));
 vec4 s=texelFetch(veil,p0,0)*w.x+texelFetch(veil,ivec2(p1.x,p0.y),0)*w.y+texelFetch(veil,ivec2(p0.x,p1.y),0)*w.z+texelFetch(veil,p1,0)*w.w;
 if(veilBank.x<=0.||s.a>.998)return s;
 float mine=fogAlong(veilBank.w,rise,away,veilBank),its=fogAlong(veilBank.w,rise,exp2(dot(ends,w)),veilBank);
 float left=pow(max(s.a,1e-4),clamp(mine/max(its,1e-3),0.,6.));
 return vec4(s.rgb*((1.-left)/(1.-s.a)),left);
}
// Lamps and lit walls show through for longer than anything dark.
vec3 through(vec3 c,vec4 fog){
 float left=mix(fog.a,sqrt(fog.a),.5*(1.-dayShare)*smoothstep(.30,1.1,max(c.r,max(c.g,c.b))));
 return c*left+fog.rgb;
}`;

// Only light sources and glints spill over their edges.
export const glowGLSL = `
vec4 bright(vec4 c){
 float peak=max(c.r,max(c.g,c.b));
 return c*mix(smoothstep(.34,.91,peak),smoothstep(.80,.99,peak),dayShare);
}`;
// Everything after the scene, shared by the native and the reconstructed
// composites: local contrast, contact shade, glow, then one grade. Deepen
// midtones, lift muted colour more than strong colour and leave pale
// highlights neutral. Last, break up 8-bit banding.
export const finishGLSL = `
uniform vec3 sunTint,airSun,airLamp;
uniform sampler2D air;
uniform highp sampler3D airSum;
uniform float dayShare;
${veilGLSL}
${glowGLSL}
${lampAirGLSL}
// Four bilinear reads cover the 4x4 texels that share one set of phases.
// Start from a texel corner so every texel has the same weight; otherwise
// the interleaving shows through as a dotted screen.
vec4 nearby(sampler2D glow,vec2 uv,vec2 pixel){
 vec2 a=2.*pixel,b=vec2(a.x,-a.y);
 uv=floor(uv/a+.5)*a;
 return .25*(texture2D(glow,uv+a)+texture2D(glow,uv-a)+texture2D(glow,uv+b)+texture2D(glow,uv-b));
}
// The sky is painted with the light that the air scatters, down to the glow
// around a low sun. Haze in the sun and beams on top of it would drown its
// clouds. They leave the far city early, or it would stand paler than the sky
// behind it. The glow of the lamps is in the haze alone and stays.
float beforeSky(float away){return 1.-smoothstep(500.,2800.,away);}
vec4 farGlow(sampler2D wide,vec2 uv,float away){
 vec4 far=texture2D(wide,uv);
 far.a*=beforeSky(away);
 return far;
}
// The haze in front of a point. A sample may have ended nearer or further
// away than the point, on a thin post for one. Haze grows with the way
// through it, so correct by the ratio.
vec3 airAt(vec2 uv,float away){
 if(airSun.r+airLamp.r==0.)return vec3(0.);
 vec4 s=texture2D(air,uv);
 float here=log2(max(1.,away))/16.;
 // At an edge take the neighbours that ended where this point is.
 if(abs(s.a-here)>.012){
  ivec2 most=textureSize(air,0)-1;
  vec2 at=uv*vec2(most+1)-.5,f=fract(at),g=1.-f;
  ivec2 o=ivec2(floor(at));
  vec4 a=texelFetch(air,clamp(o,ivec2(0),most),0),b=texelFetch(air,clamp(o+ivec2(1,0),ivec2(0),most),0),
   c=texelFetch(air,clamp(o+ivec2(0,1),ivec2(0),most),0),d=texelFetch(air,clamp(o+1,ivec2(0),most),0);
  vec4 w=(vec4(g.x*g.y,f.x*g.y,g.x*f.y,f.x*f.y)+.02)/(.002+abs(vec4(a.a,b.a,c.a,d.a)-here));
  s=(a*w.x+b*w.y+c*w.z+d*w.w)/dot(w,vec4(1.));
 }
 vec2 light=s.rg*s.rg*min(2.5,away*exp2(-16.*s.a));
 return airSun*light.x*beforeSky(away)+airLamp*light.y;
}
// Beams move while the street behind them stands still, so whoever collects
// pictures adds this to the finished one.
// Close to a lamp the light levels off, so that no channel ends in a hard ring.
vec3 lampsInAir(vec2 uv,float away){
 if(airSpan.w<=0.)return vec3(0.);
 vec3 light=textureLod(airSum,vec3(uv,airSlice(away)),0.).rgb;
 return light/(1.+1.3*max(light.r,max(light.g,light.b)));
}
// Belongs to the place: local contrast and contact shade.
vec3 shade(vec3 c,vec4 near){
 c+=clamp((c-near.rgb)*.18,-.03,.03);
 c*=1.-near.a*mix(vec3(.65,.66,.69),vec3(.92,.88,.80),dayShare);
 return c;
}
vec3 lifted(vec3 c,vec3 more){
 // Sharpening takes black below zero, and the last line would turn it white.
 c=max(c,0.);
 // The brightest channel rises as light on a screen does and takes the others
 // along. Each for itself, an orange evening sky would turn lemon.
 float top=max(c.r,max(c.g,c.b));
 vec3 sum=c+more;
 float rise=max(more.r,max(more.g,more.b));
 c=sum*((1.-max(1.-top,0.)*max(1.-rise,0.))/max(.001,max(sum.r,max(sum.g,sum.b))));
 // Far beyond white even a coloured light burns out.
 c=mix(c,vec3(1.),.5*smoothstep(1.2,2.4,top+rise));
 return c;
}
// Belongs to the picture as shown.
vec3 grade(vec3 c,vec4 near,vec4 far,vec3 haze){
 vec3 spill=mix(.21,.03,dayShare)*bright(near).rgb+mix(.62,.10,dayShare)*far.rgb;
 c=lifted(c,spill+sunTint*far.a+haze);
 c=clamp(c,0.,1.);
 c=mix(c,c*c*(3.-2.*c),mix(.16,.17,dayShare));
 float light=dot(c,vec3(.3,.59,.11));
 float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 float muted=(1.-smoothstep(.0,.55,chroma))*(1.-.8*dayShare*smoothstep(.5,.85,light));
 c=mix(vec3(light),c,1.+mix(.10,.28,dayShare)*muted);
 float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 return c+(noise-.5)/255.;
}
vec3 finish(vec3 c,vec4 near,vec4 far,vec3 haze){return grade(shade(c,near),near,far,haze);}`;
