import { Vector4 } from "three";
import { waveTime } from "./sky-uniforms.js";

// Light of the whole city, solved on the GPU from a height map drawn from
// above. city-light.js fills these; until then every lookup is neutral.
//
// cityShade: the height below which each square metre lies in the shadow of
// the city, for the sun as it stands. Then the shadow of the trees: optical
// depth of the crowns that the sun ray above this spot crosses, and, weighted
// with it, the middle height and the half height of that shadow. Weighted
// values blend and filter correctly.
// cityGlow: light that bounced off sunlit walls and paving, with the open
// share of the sky in alpha, on a 4 m lattice in twelve levels of 5 m.
export const fieldLevels = 12, fieldRise = 5, fieldColumns = 4;
// Metres across, from the street and from the air. The maps keep their texels.
export const fieldSize = 2048, fieldSizes = [2048, 4096, 8192];
// Cells across the coarsest lattice, which phones use. Stay clear of its edge.
const fieldLeast = 512;
export const lightField = {
  cityShade: { value: null },
  cityGlow: { value: null },
  // West and north edge, height of the lowest level, one over the size. A
  // field that is not solved yet has a zero there.
  cityFrame: { value: new Vector4(0, 0, 0, 0) },
  // Light that bounced around the eye, see bounce-light.js: the lowest corner of
  // its cells and how many there are each way. They fill the last third of cityGlow.
  nearFrame: { value: new Vector4(0, 0, 0, 0) },
  // The clock that also moves the trees.
  leafClock: waveTime,
};
// Works with every finished picture and its depth. optics.js calls it.
export const afterCity = { bounce: null };
export const lightFieldGLSL = `
uniform sampler2D cityShade,cityGlow;
uniform vec4 cityFrame,nearFrame;
uniform float leafClock;
float cityEdge(vec2 uv){
 vec2 e=abs(uv-.5);
 return cityFrame.w>0.?1.-smoothstep(.42,.495,max(e.x,e.y)):0.;
}
// Share of the sun that crowns let through to the last point asked for.
float treeSun=1.;
// How far the surface last asked for looks up.
float skyward=0.;
// Share of the sun that clears the roofs, at any height above the ground.
float citySun(vec3 p,vec3 n,float outside){
 treeSun=1.;
 // Step off a wall by more than half a texel.
 vec2 uv=(p.xz-cityFrame.xy)*cityFrame.w+n.xz*max(1.2*cityFrame.w,${0.6 / 2048});
 float inside=cityEdge(uv);
 if(inside<=0.)return outside;
 vec4 shade=textureLod(cityShade,uv,0.);
 if(shade.g>.01){
  float off=abs(p.y*shade.g-shade.b)/(shade.a+.5*shade.g);
  // The map has one density for a whole wall. Break it up with the height.
  // The pattern gives way by a hand with the gust that bends the trees.
  float gust=sin(leafClock*1.25-dot(p.xz,vec2(.047,.031)));
  float spots=sin(p.y*2.1+.22*gust+2.4*sin(dot(p.xz,vec2(.83,.61))))*sin(p.y*.9-.16*gust-dot(p.xz,vec2(1.13,-1.37)));
  treeSun=exp(-shade.g*inside*(1.+.6*spots)*(1.-smoothstep(.55,1.3,off)));
 }
 return mix(outside,smoothstep(-1.3,-.1,p.y+n.y-shade.r),inside);
}
vec4 cityLevel(vec2 uv,float level){
 vec2 at=vec2(mod(level,${fieldColumns}.),floor(level/${fieldColumns}.));
 return textureLod(cityGlow,(at+uv)/vec2(${fieldColumns}.,${fieldLevels / fieldColumns * 1.5}),0.);
}
vec4 nearCell(vec2 at,float storey,float face){
 return textureLod(cityGlow,vec2((storey+at.x)/16.,${2 / 3}+(face+at.y)/18.),0.);
}
vec4 nearFace(vec2 at,float low,float up,float face){
 return mix(nearCell(at,low,face),nearCell(at,low+1.,face),up);
}
// Light from the houses, the street and the snow around, and how far to trust it.
vec4 bounced(vec3 p,vec3 n){
 float across=max(1.,nearFrame.w);
 vec3 q=p/1.5+n*.75-nearFrame.xyz,s=n*n;
 vec2 at=clamp(q.xz,vec2(.5),vec2(across-.5))/across,e=abs(q.xz/across-.5);
 float level=clamp(q.y-.5,0.,15.),low=min(floor(level),14.),up=level-low;
 vec4 sum=s.x*nearFace(at,low,up,n.x>0.?0.:1.)+s.y*nearFace(at,low,up,n.y>0.?2.:3.)+s.z*nearFace(at,low,up,n.z>0.?4.:5.);
 float sure=nearFrame.w>0.?smoothstep(0.,.12,sum.a)*(1.-smoothstep(.4,.48,max(e.x,e.y)))*(1.-smoothstep(13.,16.,q.y)):0.;
 return vec4(2.*sum.rgb/max(.02,sum.a),sure);
}
// Bounced light, and how open the sky is compared with an unobstructed
// surface facing the same way.
vec4 cityLight(vec3 p,vec3 n){
 skyward=max(0.,n.y);
 vec2 uv=(p.xz-cityFrame.xy)*cityFrame.w+n.xz*max(2.6*cityFrame.w,${0.65 / fieldLeast * 0.5});
 float inside=cityEdge(uv);
 // Beyond the field, assume an average street.
 vec4 far=vec4(.10,.095,.085,mix(.80,.97,max(0.,n.y)));
 if(inside<=0.)return cityFrame.w>0.?far:vec4(0.,0.,0.,1.);
 uv=clamp(uv,vec2(${1 / fieldLeast}),vec2(${1 - 1 / fieldLeast}));
 // A roof lies between the open level above it and a filled one below.
 float up=smoothstep(.3,.8,n.y);
 float level=clamp((p.y-cityFrame.z)/${fieldRise}.+up*.9,0.,${fieldLevels - 1}.);
 float low=min(floor(level),${fieldLevels - 2}.);
 vec4 near=mix(cityLevel(uv,low),cityLevel(uv,low+1.),level-low);
 float open=min(1.05,near.a/mix(.52,.96,max(0.,n.y)));
 vec4 close=bounced(p,n);
 // Colour counts more than strength: the eye takes the grey of a street for given.
 close.rgb=max(vec3(0.),mix(vec3(dot(close.rgb,vec3(.3,.59,.11))),close.rgb,1.35))*1.6;
 near.rgb=mix(near.rgb,close.rgb,close.a);
 // What lies below lights walls and soffits, not the paving itself.
 return mix(far,vec4(near.rgb*mix(1.,.3,up),open),inside);
}
`;
