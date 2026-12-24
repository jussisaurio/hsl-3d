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
const usual = { share: .32, sheet: 0, low: 1.25, high: 2.65, thick: 46, groups: .75, ice: .55, windX: 3.4, windZ: -1.6 };
export const deck = { asked: usual };
// The weather hands in what it knows, or null when it knows nothing.
export function setClouds(state, mist = 0) {
  deck.asked = state ?? usual;
  cloudSky.cloudBlend.value.w = mist;
}

// Kilometres. Clouds follow its curve down to the horizon.
export const earth = 6371;
// The map has most of its rows near the horizon, where clouds are small. It
// overlaps a little where the circle closes. Only the sky itself, with
// SKY_BLEND, fades from one state to the next. What mirrors it takes the next
// one at once: the step does not show there, and the ground has no texture to
// spare.
export const skyShare = 5 / 6, seam = .006;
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
 return vec2((.5+atan(ray.z,ray.x)*${(0.15915494 * (1 - 2 * seam)).toFixed(8)})*${skyShare.toFixed(8)},sqrt(asin(clamp(ray.y,0.,1.))*.63661977));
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
// Sunlight, skylight, light from the ground and cover in this direction.
vec4 cloudsAt(vec3 ray,float lod){
 if(cloudBlend.y<=0.||ray.y<=0.)return vec4(0.);
 vec2 at=cloudPlace(ray);
 vec4 c=textureLod(cloudNext,cloudUV(cloudRay(at+cloudDrift.zw)),lod);
 #ifdef SKY_BLEND
 if(cloudBlend.x<1.)c=mix(textureLod(cloudNow,cloudUV(cloudRay(at+cloudDrift.xy)),lod),c,cloudBlend.x);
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
