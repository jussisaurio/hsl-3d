import { DataTexture, Vector3, Vector4 } from "three";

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
export const clearAir = () => { airUniforms.air.value = still; airUniforms.airSun.value.setScalar(0); airUniforms.airLamp.value.setScalar(0); };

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
uniform float dayShare;
${glowGLSL}
// Four bilinear reads cover the 4x4 texels that share one set of phases.
// Start from a texel corner so every texel has the same weight; otherwise
// the interleaving shows through as a dotted screen.
vec4 nearby(sampler2D glow,vec2 uv,vec2 pixel){
 vec2 a=2.*pixel,b=vec2(a.x,-a.y);
 uv=floor(uv/a+.5)*a;
 return .25*(texture2D(glow,uv+a)+texture2D(glow,uv-a)+texture2D(glow,uv+b)+texture2D(glow,uv-b));
}
// The haze in front of a point. A sample may have ended nearer or further
// away than the point, at the edge of a wall for one. Haze grows with the way
// through it, so correct by the ratio.
vec3 airAt(vec2 uv,float away){
 if(airSun.r+airLamp.r==0.)return vec3(0.);
 vec4 s=texture2D(air,uv);
 vec2 light=s.rg*s.rg*min(2.5,away*exp2(-16.*s.a));
 return airSun*light.x+airLamp*light.y;
}
vec3 finish(vec3 c,vec4 near,vec4 far,vec3 haze){
 c+=clamp((c-near.rgb)*.18,-.03,.03);
 c*=1.-near.a*mix(vec3(.65,.66,.69),vec3(.92,.88,.80),dayShare);
 vec3 spill=mix(.21,.03,dayShare)*bright(near).rgb+mix(.62,.10,dayShare)*far.rgb;
 c+=(spill+sunTint*far.a+haze)*max(1.-c,0.);
 c=clamp(c,0.,1.);
 c=mix(c,c*c*(3.-2.*c),mix(.16,.26,dayShare));
 float light=dot(c,vec3(.3,.59,.11));
 float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 float muted=(1.-smoothstep(.0,.55,chroma))*(1.-.8*dayShare*smoothstep(.5,.85,light));
 c=mix(vec3(light),c,1.+mix(.10,.28,dayShare)*muted);
 float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 return c+(noise-.5)/255.;
}`;
