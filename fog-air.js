import * as T from "three";
import { sky, celestial } from "./lighting.js";
import { cloudMatter } from "./cloud-sky.js";
import { fieldSize, lightField } from "./light-field.js";
import { lampUniforms } from "./street-irradiance.js";
import { fogAlongGLSL, lampAir, lampLightGLSL, veilUniforms } from "./finish.js";
import { foggy, placed } from "./weather-air.js";
import { fogMap } from "./fog-map.js";
import { linkPasses } from "./presentation/program-ready.js";

// Fog with a top and showers with an edge, as one image of a quarter of the
// resolution each way: the light they send to the eye, and in alpha the share of
// what lies behind that is left. The last passes lay it over the finished city by
// depth, so no material knows of it, and a wire or a lamp fades like its wall.
const steps = 14;
const own = {
  matter: cloudMatter,
  ground: { value: null }, groundFrame: { value: new T.Vector3() },
  fogBank: placed.fogBank, fogDrift: placed.fogDrift,
  showerA: placed.showerA, showerB: placed.showerB, showerFall: placed.showerFall,
  sunSide: sky.sunSide, sunLight: sky.sunLight, skyFire: sky.skyFire, skyZenith: sky.skyZenith, skyAway: sky.skyAway,
  lampMix: sky.lampMix, moonRay: celestial.moonRay,
  cityShade: lightField.cityShade, cityFrame: lightField.cityFrame,
  ...lampUniforms,
  ...lampAir,
  breath: { value: 0 },
};
const march = `
layout(location=0) out vec4 light;
layout(location=1) out vec4 ends;
uniform highp sampler3D matter;
uniform sampler2D ground,cityShade,lampField;
uniform vec3 groundFrame,showerFall,sunLight,skyFire,skyZenith,skyAway,moonRay;
uniform vec4 fogBank,showerA,showerB,cityFrame;
uniform vec2 fogDrift,sunSide,lampCorner;
uniform float lampMix,breath;
${fogAlongGLSL}
${lampLightGLSL}
// The sky without its blue, as a cloud shows it.
vec3 pale(float k){vec3 c=mix(skyZenith,skyAway,.70);return mix(vec3(dot(c,vec3(.3,.55,.15))),c,k);}
float heap(vec2 p,float lod){return textureLod(matter,vec3(p.x,breath,p.y)/860.,lod).r;}
// Light inside the bank at a point that lies \`under\` its top.
vec3 inside(vec3 q,vec3 ray,float under,float slope,float lamps){
 float deep=under*fogBank.x;
 vec3 day=vec3(0.),night=vec3(0.);
 if(dayShare>0.){
  float up=max(.12,sunAt.y),open=1.;
  if(cityFrame.w>0.){
   vec2 at=(q.xz-cityFrame.xy)*cityFrame.w,edge=abs(at-.5);
   if(max(edge.x,edge.y)<.495)open=smoothstep(-2.,2.,q.y-textureLod(cityShade,at,0.).r);
  }
  float sun=exp(-.34*deep/up)*slope*mix(.18,1.,open)*(1.-.5*damp.x);
  day=skyFire*sun*vec3(.43,.41,.385)*(1.+.8*pow(max(0.,dot(ray,sunAt)),6.))+pale(.5)*(.66+.20*exp(-deep)+.20*damp.x);
 }
 if(dayShare<1.){
  float moon=smoothstep(-.03,.12,moonRay.y)*(.5-.5*dot(moonRay,sunAt));
  // The street lamps shine into it from below.
  night=vec3(.105,.115,.150)+vec3(.09,.11,.15)*moon*exp(-deep)*slope+vec3(.46,.295,.135)*lamps*lampMix*(eyeToWorld[3].y<fogBank.y?.55:1.)*(.45+.55*(1.-exp(-deep)));
 }
 return mix(night,day,dayShare);
}
// What a lamp close by adds, a ball of light round its head. Where the volume of
// lamp-air.js is there, it knows every lamp, window and car.
float nearLamp(vec3 q){
 vec2 at=(q.xz-lampCorner)/384.;
 if(any(lessThan(at,vec2(.01)))||any(greaterThan(at,vec2(.99))))return 0.;
 vec4 field=textureLod(lampField,at,0.);
 if(field.a<.02)return 0.;
 vec3 to=vec3((field.x/field.a-.5)*36.,field.z/field.a*128.-10.-q.y,(field.y/field.a-.5)*36.);
 return min(1.,4.*field.a)*mix(.25,1.,smoothstep(-2.,1.,to.y))/(1.+.10*dot(to,to));
}
// The way through a shower, in shares of what it hides for each metre. It is a
// round column that hangs from its cloud, trails in a curve behind it and lands
// upright. Then the height of that way and its streaks.
vec4 column(vec3 from,vec3 ray,float far,vec4 shower){
 if(shower.w<=0.)return vec4(0.);
 float level=max(1e-4,dot(ray.xz,ray.xz)),wide=sqrt(level),near=-dot(from.xz-shower.xy,ray.xz)/level;
 float y=clamp(from.y+ray.y*max(near,0.),0.,showerFall.z);
 vec2 off=from.xz-shower.xy-showerFall.xy*y*y*.6/showerFall.z;
 near=-dot(off,ray.xz)/level;
 float s=dot(off,vec2(-ray.z,ray.x))/wide,radius=shower.z,span=radius*radius-s*s;
 if(span<=0.)return vec4(0.);
 span=sqrt(span);
 float a=max(0.,near-span/wide),b=min(far,near+span/wide);
 if(ray.y>0.)b=min(b,(showerFall.z-from.y)/ray.y);
 if(b<=a)return vec4(0.);
 float high=clamp((from.y+ray.y*.5*(a+b))/showerFall.z,0.,1.);
 // Streaks hang side by side, long ones of the block of noise, and lean with the fall.
 float lod=max(0.,log2(max(1.,near*.0012)));
 vec2 at=vec2(s+shower.x*.3,y*.10);
 float streak=1.5*textureLod(matter,vec3(at.x/2100.,.35,at.y/900.),lod).r+.9*textureLod(matter,vec3(at.x/620.,.7,at.y/420.),lod).r-1.2;
 float depth=span/radius,thick=shower.w*(b-a)*pow(depth,2.2)*max(.10,1.+streak*(1.45-.8*depth))*(1.-smoothstep(.84,1.,high));
 return vec4(thick,high,streak,a);
}
void main(){
 vec2 uv=(floor(st/pixel)+.5)*pixel;
 vec3 p=positionAt(min(depthAt(uv),.99999994),rayOrigin+vec3(rayScale*(uv*2.-1.),0.));
 float away=length(p);
 vec3 eye=eyeToWorld[3].xyz,ray=mat3(eyeToWorld)*(p/away);
 away=min(away,3e4);
 vec3 sum=vec3(0.);
 float left=1.;
 if(fogBank.x>0.){
  float most=fogBank.y+fogBank.w+3.,from=0.,to=away;
  if(eye.y>most)from=ray.y<-1e-4?(eye.y-most)/-ray.y:1e9;
  else if(ray.y>1e-4)to=min(to,(most-eye.y)/ray.y);
  if(from<to){
   vec2 tile=mod(floor(gl_FragCoord.xy),2.);
   float jitter=fract((tile.x+2.*abs(tile.x-tile.y)+.5)*.25+turn*.7548777);
   // Close steps where the sight goes in, wide ones where little is left to see.
   float reach=min(to-from,max(7./fogBank.x,(most+4.)/max(abs(ray.y),.02)));
   float first=min(1.,max(4.,.008*from)*${steps}./reach),wide=from,lamp=0.;
   float print=8.*rayScale.y*pixel.y;
   vec3 last=vec3(0.),q=eye;
   vec4 at=vec4(0.);
   for(int i=0;i<${steps};i++){
    float s=(float(i)+jitter)/${steps}.,way=from+reach*s*(first+(1.-first)*s),part=reach*(first+2.*(1.-first)*s)/${steps}.;
    q=eye+ray*way;
    at=textureLod(ground,(q.xz-groundFrame.xy)*groundFrame.z,0.);
    float lod=log2(max(1.,way*print/13.));
    vec2 w=q.xz-fogDrift;
    float big=heap(w,lod),top=at.r*64.*(1.+${(9 / 36).toFixed(3)}*(2.*big-1.)),under=top-q.y;
    if(under<=0.)continue;
    float fine=textureLod(matter,vec3(w.x,1.5*q.y-breath,w.y)/170.,log2(max(1.,way*print/2.7))).g;
    // The station measures near the ground. Fog holds more water the higher it reaches,
    // and only its top is torn.
    float thick=fogBank.x*clamp(under/5.-1.2*fine,0.,1.)*(.8+.4*fine)*(1.+3.*clamp(q.y/26.,0.,1.));
    if(thick<=0.)continue;
    // The side of a billow that faces the light is brighter, all the more late in the day.
    vec2 side=dayShare>.5?sunSide:moonRay.xz;
    float slope=clamp(1.+(big-heap(w+side*70.,lod))*.40/max(.12,dayShare>.5?sunAt.y:moonRay.y),.45,1.7);
    last=inside(q,ray,under,slope,at.g);
    vec3 here=last;
    if(airSpan.z>0.){
     vec3 lit=.16*lampLight(uv,way);
     here+=lit/(1.+.5*max(lit.r,max(lit.g,lit.b)));
    }else if(lampMix>0.)here+=vec3(1.,.72,.44)*.75*lampMix*nearLamp(q);
    float gone=exp(-thick*part);
    sum+=left*(1.-gone)*here;
    left*=gone;
    if(left<.004)break;
   }
   // The rest of a long way, as if it were even.
   float rest=to-from-reach;
   if(rest>1.&&left>.004){
    vec3 end=eye+ray*(from+reach);
    at=textureLod(ground,(end.xz-groundFrame.xy)*groundFrame.z,0.);
    float gone=exp(-fogAlong(end.y,ray.y,rest,vec4(fogBank.x,at.r*64.,fogBank.zw)));
    if(last==vec3(0.))last=inside(end,ray,4.,1.,at.g);
    sum+=left*(1.-gone)*last;
    left*=gone;
   }
   // Seen from above, the haze lies in front and the bank ends in the horizon. What
   // is behind it has that colour already.
   float over=smoothstep(fogBank.y-2.,fogBank.y+12.,eye.y);
   if(over>0.){
    float clear=1.-over*hazeShare(-ray*min(away,from+40.),eye.y,dayShare>.5,dusk.y,sunAt,damp.y);
    sum*=clear;
    left=1.-(1.-left)*clear;
   }
  }
 }
 vec4 a=column(eye,ray,away,showerA),b=column(eye,ray,away,showerB);
 float thick=a.x+b.x;
 if(thick>.002){
  vec3 seen=(a.x*a.yzw+b.x*b.yzw)/thick;
  // With the sun behind you it is white against its cloud, against the sun grey.
  float lit=.5-.5*dot(ray.xz,sunSide)/max(.01,length(ray.xz));
  vec3 day=pale(.20)*mix(1.04,.62,seen.x)+sunLight*vec3(.24,.225,.205)*lit*lit*(1.-.7*seen.x);
  vec3 grey=mix(vec3(.145,.155,.19)*mix(1.12,.8,seen.x),day,dayShare)*(1.+.09*seen.y);
  // Far away the air in front pales it. It hides what is behind it all the same.
  grey=mix(mix(vec3(.105,.115,.150),pale(.7),dayShare),grey,exp2(-seen.z*.00016));
  float share=1.-exp(-thick);
  sum+=left*share*grey;
  left*=1.-share;
 }
 light=vec4(sum,left);
 ends=vec4(log2(max(1.,away)),0.,0.,1.);
}`;
// The march takes four phases in a 2x2 pattern. This tent gives each of them a
// quarter, and leaves out what ended at another distance. See air.js.
const settle = `
layout(location=0) out vec4 light;
layout(location=1) out vec4 ends;
uniform sampler2D veil,veilFar;
void main(){
 ivec2 at=ivec2(gl_FragCoord.xy),most=textureSize(veil,0)-1;
 float here=texelFetch(veilFar,min(at,most),0).r,all=0.;
 vec4 sum=vec4(0.);
 for(int i=0;i<9;i++){
  ivec2 o=ivec2(i%3,i/3)-1,p=clamp(at+o,ivec2(0),most);
  float weight=float((2-abs(o.x))*(2-abs(o.y)))/(.05+abs(texelFetch(veilFar,p,0).r-here));
  sum+=texelFetch(veil,p,0)*weight;
  all+=weight;
 }
 light=sum/all;
 ends=vec4(here,0.,0.,1.);
}`;

const image = () => {
  const target = new T.WebGLRenderTarget(1, 1, { count: 2, depthBuffer: false, type: T.HalfFloatType });
  Object.assign(target.textures[1], { format: T.RGFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  return target;
};
// `pass`, `rays` and `uniforms` are those of the pipeline in optics.js.
export async function fogAir(renderer, { pass, rays, uniforms, camera }) {
  const map = fogMap(), before = { veil: { value: null }, veilFar: { value: null } };
  own.ground.value = map.texture;
  own.groundFrame.value.set(map.x, map.z, 1 / map.side);
  const marched = pass(rays + march, { ...uniforms, ...own }, T.GLSL3), settled = pass(settle, before, T.GLSL3);
  // A gesture alternates between two sizes, and each keeps its own.
  const sizes = [[image(), image()], [image(), image()]];
  await linkPasses(renderer, [marched, settled], camera, sizes[0][0]);
  return function draw(view, w, h, reduced) {
    const [raw, even] = sizes[+reduced];
    for (const target of [raw, even]) target.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
    own.breath.value = (performance.now() / 1000 * .8) % 860;
    if (foggy()) map.follow();
    renderer.setRenderTarget(raw);
    renderer.render(marched, camera);
    [before.veil.value, before.veilFar.value] = raw.textures;
    renderer.setRenderTarget(even);
    renderer.render(settled, camera);
    [veilUniforms.veil.value, veilUniforms.veilFar.value] = even.textures;
    const [density, top, soft] = placed.fogBank.value;
    veilUniforms.veilBank.value.set(density, top, soft, view.position.y);
    veilUniforms.veilWorld.value.setFromMatrix4(view.matrixWorld);
  };
}
