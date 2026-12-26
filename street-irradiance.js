import * as T from "three";

// Light of the street lamps and shop fronts around the eye, on a two-metre
// lattice. lamp-field.js solves it, once the first lamps are lit.
const size = 192;
const map = new T.DataTexture(new Uint8Array(size * size * 4), size, size, T.RGBAFormat);
map.minFilter = map.magFilter = T.LinearFilter;
map.needsUpdate = true;
export const lampUniforms = {
  lampField: { value: map },
  lampCorner: { value: new T.Vector2(1e6, 1e6) },
};
// The lamps that the field was last solved for: x, height and z of each.
export const lampHeads = { points: null, count: 0, from: 0, to: 0, turn: 0 };
// Wall records of each mounted tile, for its lit shop fronts, and those of the
// suburbs with the corner of their tile, for the lamps beside their doors.
export const shops = { walls: new Map(), doors: new Map(), stale: false };

export const lampGLSL = `
uniform sampler2D lampField;
uniform vec2 lampCorner;
vec3 lampAt(vec3 p,vec3 n,vec3 viewDir,float gloss){
 float away=length(p.xz-cameraPosition.xz);
 if(away>96.)return vec3(0.);
 vec2 uv=(p.xz-lampCorner)/384.;
 if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return vec3(0.);
 vec4 sampleLight=textureLod(lampField,uv,0.);
 if(sampleLight.a<.014)return vec3(0.);
 vec3 source=sampleLight.rgb/sampleLight.a;
 vec2 delta=(source.xy-.5)*36.;
 float dy=source.z*128.-10.-p.y;
 float weight=sampleLight.a*smoothstep(-1.5,2.,dy)*(1.-smoothstep(8.,13.,dy));
 // The field stores the horizontal falloff. Add the vertical part, so a wall
 // is brightest beside the lamp and its light dies before the next one.
 weight*=1.75/(1.+.03*dy*dy);
 weight*=1.-smoothstep(59.,96.,away);
 vec3 l=normalize(vec3(delta.x,max(.2,dy),delta.y));
 float diffuse=max(0.,dot(n,l));
 float shine=max(0.,dot(reflect(-viewDir,n),l));
 return weight*vec3(1.,.726,.438)*(.13+1.15*diffuse+gloss*pow(shine,29.));
}
// And what comes back from the houses and the ground. Light adds up, the
// display shows its root: what is bright already hardly gains.
vec3 lightUp(vec3 c,vec3 more){return sqrt(c*c+more*more);}
vec3 localLamp(vec3 p,vec3 n,vec3 viewDir,float gloss){
 vec4 back=bounced(p,n);
 return lightUp(lampAt(p,n,viewDir,gloss),back.rgb*back.a);
}
`;
