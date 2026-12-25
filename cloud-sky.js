import { Vector2, Vector4 } from "three";

// What the city knows about its clouds. clouds.js fills these in, a while
// after the start; until then every lookup finds a clear sky.
//
// cloudNow, cloudNext: the whole sky seen from the ground, two states of it a
// few seconds apart. Red is sunlight (at night moonlight) that a cloud passes
// on, green light of the sky, blue light from the ground, all of them already
// multiplied by alpha, the share of the sky behind that is hidden. They hold
// no colours, so a cloud follows the hour at once.
// A strip at the right of cloudNext is a map of the ground instead: red and
// green are the share of the sun that reaches it, now and next. One texture
// for all, because some materials of the city already use every one they may.
export const cloudSky = {
  cloudNow: { value: null },
  cloudNext: { value: null },
  // How far the clouds have moved since each of the two, in cloud heights.
  cloudDrift: { value: new Vector4() },
  // The way over the clouds from where the wind began, in the same measure.
  cloudWind: { value: new Vector2() },
  // Share of the next one, strength of both, twice their height over the
  // radius of the Earth, and how much mist hides near the horizon.
  cloudBlend: { value: new Vector4(0, 0, 4e-4, 0) },
};
// The block of noise that clouds are made of (cloud-noise.js), once it is there.
export const cloudMatter = { value: null };
export const cloudGround = {
  cloudNext: cloudSky.cloudNext,
  // From metres to the map of the ground: offset, scale, strength.
  cloudFrame: { value: new Vector4(0, 0, 0, 0) },
  // Share of the next one there.
  cloudTurn: { value: 0 },
};

// Clouds of a quiet day, for when nobody has asked for the weather. `share` of
// the sky, from single heaps (0) to one `sheet` (1), from `low` to `high`
// kilometres, `thick` for the light, in `groups` rather than evenly, a veil
// of `ice` far above, and the wind in metres a second.
const usual = { share: .25, sheet: 0, low: 1.25, high: 2.15, thick: 46, groups: .7, ice: .55, windX: 3.4, windZ: -1.6 };
export const deck = { asked: usual };
// The weather hands in what it knows, or null when it knows nothing.
export function setClouds(state, mist = 0) {
  deck.asked = state ?? usual;
  cloudSky.cloudBlend.value.w = mist;
}

// Kilometres. Clouds follow its curve down to the horizon.
export const earth = 6371;
// Clouds are small near the horizon, and everybody looks there. So the lowest
// fifteen degrees have two rows of the map to themselves, half the circle in
// each, and twice the detail of the sky above them. Every part goes on a little
// past its edge, for the filters. Only the sky itself, with
// SKY_BLEND, fades from one state to the next. What mirrors it takes the next
// one at once: the step does not show there, and the ground has no texture to
// spare.
export const skyShare = 5 / 6;
const seam = .006, low = .3125, edge = .05, split = .2618;
const f = (x) => x.toFixed(7);
// From the sky's part of the map, 0 to 1 both ways, to a direction.
export const skyRayGLSL = `
vec3 rayAt(vec2 at){
 float side=(at.x-${f(seam)})/${f(1 - 2 * seam)},up;
 if(at.y<${f(2 * low)}){
  float half_=step(${f(low)},at.y),y=((at.y-half_*${f(low)})/${f(low)}-${f(edge)})/${f(1 - 2 * edge)};
  side=.5*(side+half_);
  up=max(0.,${f(split)}*y*(.6+.4*y));
 }else{
  float y=((at.y-${f(2 * low)})/${f(1 - 2 * low)}-${f(edge)})/${f(1 - edge)};
  up=${f(split)}+${f(Math.PI / 2 - split)}*.5*y*(1.+y);
 }
 side=(side-.5)*6.2831853;
 return vec3(cos(side)*cos(up),sin(up),sin(side)*cos(up));
}`;
export const cloudMapGLSL = `
#ifndef CLOUD_NEXT
#define CLOUD_NEXT
uniform sampler2D cloudNext;
#endif
#ifdef SKY_BLEND
uniform sampler2D cloudNow;
#endif
uniform vec4 cloudDrift,cloudBlend;
vec2 cloudUV(vec3 ray){
 float side=.5+atan(ray.z,ray.x)*.15915494,up=asin(clamp(ray.y,0.,1.));
 vec2 at;
 if(up<${f(split)}){
  float half_=step(.5,side),y=(sqrt(.36+1.6*up*${f(1 / split)})-.6)*1.25;
  at=vec2(2.*side-half_,${f(low)}*(half_+${f(edge)}+${f(1 - 2 * edge)}*y));
 }else{
  float y=.5*(sqrt(1.+8.*(up-${f(split)})*${f(1 / (Math.PI / 2 - split))})-1.);
  at=vec2(side,${f(2 * low)}+${f(1 - 2 * low)}*(${f(edge)}+${f(1 - edge)}*y));
 }
 return vec2((${f(seam)}+${f(1 - 2 * seam)}*at.x)*${f(skyShare)},at.y);
}
// Where a ray meets the clouds, in cloud heights from the eye.
vec2 cloudPlace(vec3 ray){
 float y=max(ray.y,0.);
 return ray.xz*(sqrt(y*y+cloudBlend.z)-y)*2./cloudBlend.z;
}
vec3 cloudRay(vec2 at){
 return normalize(vec3(at.x,max(0.,1.-dot(at,at)*.25*cloudBlend.z),at.y));
}
float mistAt(vec3 ray){return min(.988,cloudBlend.w*exp2((6.*cloudBlend.w-11.)*max(0.,ray.y)));}
#ifdef SKY_BLEND
// A cubic filter. The map is coarser than the screen, and a linear one draws
// its texels as the teeth of a comb.
vec4 cloudTexel(sampler2D map,vec2 uv,float lod){
 vec2 size=vec2(textureSize(map,0)),at=uv*size-.5,f=fract(at),g=1.-f;
 at-=f;
 vec2 a=g*g*g/6.,b=(4.-3.*f*f*(2.-f))/6.,d=f*f*f/6.,c=1.-a-b-d,s0=a+b,s1=c+d;
 vec2 p0=(at-.5+b/s0)/size,p1=(at+1.5+d/s1)/size;
 return s0.y*(s0.x*textureLod(map,p0,0.)+s1.x*textureLod(map,vec2(p1.x,p0.y),0.))
  +s1.y*(s0.x*textureLod(map,vec2(p0.x,p1.y),0.)+s1.x*textureLod(map,p1,0.));
}
#else
#define cloudTexel textureLod
#endif
// Sunlight, skylight, light from the ground and cover in this direction.
vec4 cloudsAt(vec3 ray,float lod){
 if(cloudBlend.y<=0.||ray.y<=0.)return vec4(0.);
 vec2 at=cloudPlace(ray);
 // The rows at the horizon are finer: the same blur is a step further there.
 if(lod>0.&&ray.y<.26)lod+=1.;
 vec4 c=cloudTexel(cloudNext,cloudUV(cloudRay(at+cloudDrift.zw)),lod);
 #ifdef SKY_BLEND
 if(cloudBlend.x<1.)c=mix(cloudTexel(cloudNow,cloudUV(cloudRay(at+cloudDrift.xy)),lod),c,cloudBlend.x);
 #endif
 return c*cloudBlend.y;
}`;

// Share of the sun that gets through the clouds to any point, on the ground or
// in the air. streetLight() in look.js applies it to everything that is lit
// there. Only light that goes round it asks for itself.
//
// A material without a texture to spare defines CLOUD_ABOVE and asks in its
// vertex program, for a varying of that name.
export const cloudSunGLSL = (stage) => `
${stage === "fragment" ? `#ifdef CLOUD_ABOVE
varying float cloudAbove;
float cloudSun(vec3 p){return cloudAbove;}
#else` : "#if 1"}
#ifndef CLOUD_NEXT
#define CLOUD_NEXT
uniform sampler2D cloudNext;
#endif
uniform vec4 cloudFrame;
uniform float cloudTurn;
float cloudSun(vec3 p){
 if(cloudFrame.w<=0.)return 1.;
 vec2 at=p.xz-sunRay.xz*(p.y/max(.1,sunRay.y));
 at=clamp(at*cloudFrame.z+cloudFrame.xy,.003,.997);
 vec2 share=textureLod(cloudNext,vec2(mix(${skyShare.toFixed(8)},1.,at.x),at.y),0.).rg;
 return mix(1.,mix(share.r,share.g,cloudTurn),cloudFrame.w);
}
#endif
`;
