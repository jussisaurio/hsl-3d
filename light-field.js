import { Vector4 } from "three";

// Light of the whole city, solved on the GPU from a height map drawn from
// above. city-light.js fills these; until then every lookup is neutral.
//
// cityShade: the height below which each square metre lies in the shadow of
// the city, for the sun as it stands.
// cityGlow: light that bounced off sunlit walls and paving, with the open
// share of the sky in alpha, on a 4 m lattice in twelve levels of 5 m.
export const fieldLevels = 12, fieldRise = 5, fieldColumns = 4;
export const fieldSize = 2048;
// Cells across the coarsest lattice, which phones use. Stay clear of its edge.
const fieldLeast = 512;
export const lightField = {
  cityShade: { value: null },
  cityGlow: { value: null },
  // West and north edge, height of the lowest level, strength.
  cityFrame: { value: new Vector4(0, 0, 0, 0) },
};
export const lightFieldGLSL = `
uniform sampler2D cityShade,cityGlow;
uniform vec4 cityFrame;
float cityEdge(vec2 uv){
 vec2 e=abs(uv-.5);
 return cityFrame.w*(1.-smoothstep(.42,.495,max(e.x,e.y)));
}
// Share of the sun that clears the roofs, at any height above the ground.
float citySun(vec3 p,vec3 n,float outside){
 vec2 uv=(p.xz+n.xz*1.2-cityFrame.xy)/${fieldSize}.;
 float inside=cityEdge(uv);
 if(inside<=0.)return outside;
 return mix(outside,smoothstep(-1.3,-.1,p.y+n.y-textureLod(cityShade,uv,0.).r),inside);
}
vec4 cityLevel(vec2 uv,float level){
 vec2 at=vec2(mod(level,${fieldColumns}.),floor(level/${fieldColumns}.));
 return textureLod(cityGlow,(at+uv)/vec2(${fieldColumns}.,${fieldLevels / fieldColumns}.),0.);
}
// Bounced light, and how open the sky is compared with an unobstructed
// surface facing the same way.
vec4 cityLight(vec3 p,vec3 n){
 vec2 uv=(p.xz+n.xz*2.6-cityFrame.xy)/${fieldSize}.;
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
 // What lies below lights walls and soffits, not the paving itself.
 return mix(far,vec4(near.rgb*mix(1.,.3,up),open),inside);
}
`;
