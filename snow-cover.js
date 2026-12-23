import { lampUniforms } from "./street-irradiance.js";
import { aurora, auroraNight } from "./aurora.js";
import { sky } from "./lighting.js";
import { snowBanks } from "./snow-banks.js";
import { strip, tracks } from "./domain/street-strips.js";

// Everything a surface needs to carry snow. Loaded with the first snow and
// spliced into fragment programs of the winter variant, so other days
// neither download nor compile it. Materials call in from #ifdef SNOW.
export const snowUniforms = {
  snowLamps: lampUniforms.lampField,
  snowLampCorner: lampUniforms.lampCorner,
};

export const snowLibrary = `
uniform sampler2D snowLamps;
uniform vec2 snowLampCorner;
float snowHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
// Value noise with its slope: (height, d/dx, d/dy).
vec3 snowDrift(vec2 p){
 vec2 i=floor(p),f=p-i,u=f*f*(3.-2.*f),d=6.*f*(1.-f);
 float a=snowHash(i),b=snowHash(i+vec2(1.,0.)),c=snowHash(i+vec2(0.,1.)),e=snowHash(i+1.);
 return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+e)*u.x*u.y,d*(vec2(b-a,c-a)+(a-b-c+e)*u.yx));
}
// Patches join up as the cover grows. \`at\` is in metres.
float snowPatch(vec2 at){
 float drift=.5+.25*sin(dot(at,vec2(.41,.23))+1.3*sin(at.y*.17))+.25*sin(dot(at,vec2(-.19,.37))+1.7*sin(at.x*.11));
 return smoothstep(0.,.35,snowCover*1.35-drift);
}
// Lamp light falling on open snow. The field ends 96 m from the eye.
vec3 snowLamp(vec3 p){
 vec2 uv=(p.xz-snowLampCorner)/384.;
 if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return vec3(0.);
 vec4 s=textureLod(snowLamps,uv,0.);
 if(s.a<.014)return vec3(0.);
 vec3 at=s.rgb/s.a;
 vec3 l=vec3((at.x-.5)*36.,at.z*128.-10.-p.y,(at.y-.5)*36.);
 if(l.y<.2)return vec3(0.);
 float fall=s.a*max(0.,normalize(l).y)*(1.-smoothstep(56.,94.,length(p.xz-cameraPosition.xz)));
 return vec3(1.,.70,.40)*fall;
}
// Single crystals that catch the light as the eye moves. A cell always
// spans a few pixels.
float snowGlint(vec3 p,vec3 eye){
 float range=length(eye);
 if(range>70.)return 0.;
 float cell=.0034*exp2(floor(log2(max(range,1.5))));
 vec2 q=p.xz/cell,id=floor(q);
 float h=snowHash(id);
 if(h<.972)return 0.;
 float turn=fract(h*917.+dot(eye/range,vec3(13.,9.,11.)));
 return smoothstep(.86,1.,turn)*(1.-smoothstep(.2,.5,length(q-id-.5)))*(1.-smoothstep(40.,70.,range));
}
// Colour of clean snow at full or no direct sun. \`below\` is the lit
// surface underneath, which carries distant lamps at night.
vec3 snowTone(vec3 below,float sun){
 // Snow is already blue in shade. Take back half the tint that the low sky
 // is about to add, or dusk turns it electric.
 return daylight?mix(vec3(.69,.785,.93),vec3(1.02,1.05,1.12),sun)*mix(vec3(1.),dot(skyLight,vec3(.3333))/skyLight,.55)
   :vec3(.235,.285,.405)+dot(below,vec3(.3,.6,.1))*vec3(1.10,.84,.66);
}
vec3 snowLit(vec3 c,vec3 p,vec3 eye,float sun,float clean){
 // Within the lamp field the snow is lit directly.
 vec3 s=snowTone(daylight?c:c*mix(.42,1.,smoothstep(50.,94.,length(eye.xz))),sun);
 if(daylight)return s+snowGlint(p,eye)*clean*sun*vec3(.95,.90,.80);
 vec3 lamp=snowLamp(p);
 return s+lamp/(1.+.7*lamp)*(1.05+3.2*clean*snowGlint(p,eye));
}
// Upward faces of anything standing outdoors.
vec3 snowOn(vec3 c,vec3 n,vec3 eye){
 vec3 p=cameraPosition-eye;
 float near=1.-smoothstep(30.,90.,length(eye));
 vec3 lump=near>0.?snowDrift(p.xz*2.1+p.y):vec3(.5,0.,0.);
 float lie=smoothstep(.40,.72,n.y+near*.30*(lump.x-.5));
 if(lie<=0.)return c;
 float sun=clamp(sunHit/max(.05,sunVector.y),0.,1.);
 // A grazing sun still lights a rough surface. Matches groundSun.
 float used=sun*.743;
 sunHit=mix(sunHit,used*sqrt(max(0.,sunRay.y)/.743),lie);
 sunUsed=mix(sunUsed,used,lie);
 vec3 s=snowLit(c,p,eye,sun,1.);
 s*=1.+near*.16*dot(lump.yz,sunVector.xz);
 return mix(c,s,lie*snowPatch(p.xz)*.96);
}
// The same for shaders that do not carry a normal.
vec3 snowCap(vec3 c,vec3 eye){
 vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
 return snowOn(c,n*sign(dot(n,eye)),eye);
}
// Boot prints along a path. Returns their dent and its slope.
vec3 snowSteps(vec2 p,float busy){
 vec3 sum=vec3(0.);
 for(int k=0;k<2;k++){
   p=mat2(.83,-.56,.56,.83)*p+7.3;
   vec2 q=p/vec2(.44,.62),id=floor(q);
   float h=snowHash(id+float(k)*31.);
   if(h>busy)continue;
   float a=(fract(h*57.)-.5)*1.5,c=cos(a),s=sin(a);
   vec2 d=(q-id-.5-.22*(vec2(fract(h*91.),fract(h*171.))-.5))*vec2(.44,.62);
   d=mat2(c,-s,s,c)*d/vec2(.060,.150);
   float r=dot(d,d);
   if(r>=2.2)continue;
   float dent=1.-smoothstep(.55,1.25,r);
   float heel=1.-.35*smoothstep(.06,.0,abs(d.y+.28)*.150);
   sum.x=max(sum.x,dent*heel);
   sum.yz+=mat2(c,s,-s,c)*d*(smoothstep(.45,.95,r)-smoothstep(.95,2.1,r));
 }
 return sum;
}
// Open ground: \`deep\` is untouched snow, \`worn\` is walked or driven flat.
vec3 snowGround(vec3 c,vec3 p,vec3 eye,float deep,float worn,float dirt,vec2 slope){
 float range=length(eye),near=1.-smoothstep(18.,55.,range),mid=1.-smoothstep(120.,420.,range);
 vec3 wide=mid>0.?snowDrift(p.xz*.37):vec3(.5,0.,0.);
 vec3 fine=near>0.?snowDrift(p.xz*3.1):vec3(.5,0.,0.);
 slope+=mid*.30*wide.yz*deep+near*(.22+.20*worn)*fine.yz;
 if(near>0.&&worn>.02){
   vec3 steps=snowSteps(p.xz,.42+.5*worn);
   slope+=near*steps.yz*.42*worn;
   dirt+=near*steps.x*.10*worn;
 }
 vec3 s=snowLit(c,p,eye,1.,deep*(1.-dirt));
 vec2 key=daylight?sunVector.xz:vec2(.5,.3);
 s*=clamp(1.+dot(slope,key)*(daylight?.2+.7*min(1.,sunLight.r):.5),.55,1.22);
 // Grit, sand and salt turn trampled snow grey, then brown.
 s*=mix(vec3(1.),vec3(.60,.575,.55),clamp(dirt+.10*(1.-wide.x)*worn,0.,1.));
 if(near>0.&&worn>.1){
   vec2 q=p.xz*61.,id=floor(q);
   float h=snowHash(id);
   s*=1.-.24*near*near*worn*step(.94,h)*(1.-smoothstep(.10,.30+.2*fract(h*77.),length(q-id-.5-.3*fract(h*vec2(531.,877.))+.15)));
 }
 return mix(c,s,clamp(1.-(1.-deep)*(1.-.92*worn),0.,1.));
}
// Streets, measured across (st.x) and along (st.y) in metres.
vec3 snowStreet(vec3 c,float kind,vec2 st,float halfWidth,vec3 p,vec3 eye,float patches,float wear){
 float x=abs(st.x),edge=halfWidth-x,range=length(eye);
 float near=1.-smoothstep(16.,60.,range),far=smoothstep(120.,420.,range);
 float cover=snowPatch(p.xz*.6);
 vec2 along=normalize(dFdx(p.xz)*dFdy(st.y)-dFdy(p.xz)*dFdx(st.y)+1e-6);
 float deep,worn,dirt;
 vec2 slope=vec2(0.);
 if(kind==${strip.road}.){
   // Main streets are salted down to wet asphalt in the tracks. Side
   // streets keep a packed, sanded crust.
   float quiet=1.-smoothstep(3.2,5.4,halfWidth);
   float wander=.13*sin(st.y*.21)+.08*sin(st.y*.57+x);
   float lane=abs(x-halfWidth*.5+wander);
   float track=1.-smoothstep(.13,.46,abs(lane-.78)+wear*.14);
   float ridge=smoothstep(.30,.46,abs(lane-.78))*(1.-smoothstep(.46,.80,abs(lane-.78)));
   float gutter=1.-smoothstep(.25,1.25,edge+wear*.6);
   float crust=clamp(mix(.44,.80,quiet)+.9*patches+.5*wear,0.,1.);
   worn=max(crust*(1.-track*mix(1.,.62,quiet)),.86*gutter);
   worn=max(worn,.62*ridge*(.6+wear));
   deep=.55*gutter;
   dirt=mix(.74,.46,quiet)-.30*gutter+.3*wear+.12*track;
   // Tyre treads press ribs into whatever stays in the tracks.
   float rib=sin(st.y*52.+sign(lane-.78)*abs(fract((lane-.6)*9.)-.5)*9.);
   worn*=1.+.30*near*track*rib;
   c*=mix(1.,.70,track*cover);
   slope=vec2(0.);
   worn*=mix(1.,.72,far);
 }else if(kind==${strip.pavement}.){
   float u=x-halfWidth;
   float path=smoothstep(.35,.85,u)*(1.-smoothstep(1.35,1.9,u));
   deep=.96*(1.-path)+.25*wear;
   worn=1.02*path;
   dirt=.20*path+.05+.10*wear*path;
 }else if(kind==${strip.tram}.||kind==${strip.exposedTram}.){
   float rail=1.-smoothstep(.06,.13,abs(x-${tracks.tram.gauge / 2}+.015));
   deep=0.;
   worn=(kind==${strip.tram}.?.70+.6*patches:.34)*(1.-rail);
   dirt=.52;
 }else if(kind==${strip.railway}.||kind==${strip.terminal}.){
   float rail=1.-smoothstep(.045,.09,abs(x-${tracks.railway.gauge / 2}));
   float tie=abs(fract(st.y/.62)-.5);
   deep=.90*(1.-rail);
   worn=0.;
   dirt=.10+.25*(1.-smoothstep(.0,.5,abs(x-${tracks.railway.gauge / 2})));
   slope=.35*near*vec2(smoothstep(.12,.2,tie)-smoothstep(.2,.3,tie));
 }else{
   deep=0.;worn=.34+.5*wear;dirt=.6;
 }
 return snowGround(c,p,eye,deep*cover,worn*cover,dirt,slope);
}
// A window ledge, cornice or balcony slab \`step_\` below this point of a
// wall carries a rounded cushion.
vec3 snowLedge(vec3 c,float on,float bright,vec3 p){
 return mix(c,snowLit(c,p,cameraPosition-p,bright,.6),clamp(on,0.,1.)*smoothstep(.15,.6,snowCover));
}
`;

// Geometry that exists only in winter.
let banks, lights, streets = 0, checked = 0;
export function furnish(scene, eye, cover) {
  if (!cover && !banks) return;
  banks ??= snowBanks(scene);
  const now = performance.now();
  if (now - checked > 1500) {
    checked = now;
    let count = 0;
    scene.traverse((o) => { if (o.geometry?.attributes.lane) count++; });
    if (count !== streets) banks.refresh();
    streets = count;
  }
  banks.update(eye, cover);
  // Only the ?snow link shows northern lights. It carries the Simulated
  // label, and measured weather never claims them.
  if (lights === undefined) {
    const query = new URLSearchParams(location.search);
    lights = query.has("snow") && (query.has("aurora") || auroraNight(Date.now())) ? aurora(scene) : null;
  }
  lights?.(cover < 1 ? 0 : (1 - sky.dayMix.value) * sky.skyParams.value[3]);
}
