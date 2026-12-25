const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deck-meshes-CF1LJ0TQ.js","assets/shore-meshes-Dq-cCUED.js","assets/harbor-meshes-JZzCZNKK.js","assets/index-CbhdJavN.js","assets/three-D27np0W2.js","assets/core-DPoXBQoV.js","assets/fleet-buffers-B-eanUoG.js","assets/coach-BiUMDt1y.js","assets/vehicle-datum-DvWVyh1k.js","assets/kauppatori-CsaEIkZe.js","assets/road-car-BxvHQ4fO.js","assets/carriage-materials-CEh-HBKL.js","assets/index-B5sukK0b.css","assets/mesh-sphere-DSP8yTmR.js","assets/moorings-BKnAH4EF.js","assets/ais-hull-B_ky8KG8.js","assets/landings-BC6cdVWo.js"])))=>i.map(i=>d[i]);
import{_ as u,w as _,b as z}from"./three-D27np0W2.js";import{b as S,l as L,h as b,i as M,d as j,w as A,e as q,f as P,g as D,j as E,k as T}from"./kauppatori-CsaEIkZe.js";import{aa as w,ab as s,ci as V,g as F,ac as x,a8 as I,cj as O,ck as G,D as B}from"./core-DPoXBQoV.js";import{f as R,g as $,p as H,h as U}from"./index-CbhdJavN.js";import"/hsl-3d/assets/data-e8387712fe794eb16c5a943d.js";import"./coach-BiUMDt1y.js";import"./fleet-buffers-B-eanUoG.js";import"./vehicle-datum-DvWVyh1k.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-CEh-HBKL.js";const y=new I({uniforms:{daylight:z,waveTime:_,...H,...T,...E},side:B,vertexShader:`
attribute float finish;
flat varying float code;
varying vec3 p;
varying vec2 grain;
varying float wet;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
grain=uv;
code=finish;

wet=(finish-200.)*.06-.3;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
    ${q}
    ${P}
    ${D}
flat varying float code;
varying vec3 p;
varying vec2 grain;
varying float wet;
uniform float waveTime;
uniform highp sampler2DArray surfaceMap;
float dice(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float cloud(vec2 p){
vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
return mix(mix(dice(i),dice(i+vec2(1.,0.)),f.x),mix(dice(i+vec2(0.,1.)),dice(i+1.),f.x),f.y);
}
float joint(float u,float w){
float a=max(.001,fwidth(u));
return (1.-smoothstep(w-.5*a,w+.5*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.15,.83,a));
}
void main(){

bool wild=code>199.5, rock=wild&&code<239.5;
float kind=code>248.5?code-249.:code;
vec3 n=rock?vec3(grain.x,sqrt(max(.04,1.-dot(grain,grain))),grain.y):normalize(cross(dFdx(p),dFdy(p)));
float aa=length(fwidth(p.xz))+.001;
vec2 q=vec2(0.);
float broad=0.,fine=0.,crack=0.,close=0.;
if(rock){

q=mat2(.86,.51,-.51,.86)*p.xz;
broad=cloud(q*vec2(.16,.31));
float mid=aa<.9?cloud(q*vec2(.9,1.7)+p.y):.5;
close=1.-smoothstep(.03,.13,aa);
fine=.5+close*(cloud(q*6.+p.y*5.)*.6+cloud(q.yx*17.)*.4-.5);

float bend=.30*broad+.02*mid;
crack=max(joint(q.x*.13+bend,.002+.006*mid*mid),.7*joint(q.y*.21-bend,.006*mid*mid))*(1.-smoothstep(.10,.45,aa));
n=normalize(n+vec3(mid-.5,0.,broad-.5)*.42+(fine-.5)*vec3(.6,0.,-.45));
broad=broad*.6+mid*.4;
}
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 light=daylight?vec3(.62,.69,.79)+vec3(.62,.52,.41)*sun:
vec3(.165,.21,.285)*(.8+.35*n.y);


if(daylight&&kind>197.5&&kind<198.5){
float open=sunHit>0.?sunHit/max(.02,dot(n,sunVector)):0.;
light=mix(vec3(.64,.73,.855),vec3(1.),open);
groundSun(open);
}
if(!daylight&&!wild)light+=1.3*localLamp(p,n.y<0.?-n:n,normalize(cameraPosition-p),.1);
vec3 c=vec3(.23,.245,.253);
float grit=(fract(sin(dot(floor(p.xz*70.+p.y*43.),vec2(12.9898,78.233)))*43758.5453)-.5)*(1.-smoothstep(.007,.022,aa));
float wear=sin(p.x*.61+p.z*.37)*sin(p.x*.23-p.z*.71+1.3);
if(kind<.5){

float row=grain.y*2.35;
float shift=.5*mod(floor(row),2.);
float u=grain.x*.76+shift;
float gap=max(joint(row,.028),joint(u,.014));
float block=fract(sin(dot(vec2(floor(u+.5),floor(row+.5)),vec2(41.7,17.3)))*953.7);
c=mix(vec3(.41,.405,.40),vec3(.435,.395,.372),step(.62,block))*(.82+.34*fract(block*7.3));
c*=1.-.45*gap+.24*grit+.07*wear;
}else if(kind<1.5){
float u=grain.x*.42;
float slab=fract(sin(floor(u+.5)*91.7)*437.5);
c=vec3(.565,.548,.515)*(.90+.18*slab)*(1.-.45*joint(u,.008))*(1.+.20*grit+.09*wear);
}else if(rock){
c=mix(vec3(.475,.468,.452),vec3(.585,.525,.480),smoothstep(.36,.70,broad));

float crust=smoothstep(.50,.85,fine*.5+(1.-broad)*.6)*smoothstep(.5,1.3,wet);
c=mix(c,vec3(.37,.38,.345),.55*crust);

c*=(.93+.32*(fine-.5)+.34*grit)*(1.-.34*crack);
c=mix(c,vec3(.24,.25,.20),.26*close*smoothstep(.50,.95,cloud(q*2.3+7.))*smoothstep(.45,.9,wet));
}else if(kind>239.5){
c=kind<240.5?vec3(.68,.09,.06):kind<241.5?vec3(.05,.36,.18):kind<242.5?vec3(.86,.64,.07):kind<243.5?vec3(.07,.075,.08):
kind<245.5?vec3(.47,.50,.49):kind<246.5?vec3(.7,.1,.07):kind<247.5?vec3(.36,.25,.19):vec3(.74,.73,.68);
c*=1.+.10*wear+.10*grit;
}else if(kind>197.5){

if(kind<198.5){

vec2 u=p.xz/3.4,ux=dFdx(u),uy=dFdy(u);
float near=1.-smoothstep(.10,.16,3.4*max(min(length(ux),length(uy)),max(length(ux),length(uy))*.125));
vec3 stone=vec3(0.);
if(near>0.){

vec3 texel=textureGrad(surfaceMap,vec3(u,${R.gravel}.),ux,uy).rgb;
float luma=dot(texel,vec3(.299,.587,.114));
stone=near*vec3(luma-.502,(texel.rb-luma)*2.7);
}
float stain=cloud(p.xz*.11)*.6+cloud(p.zx*.47)*.4-.5;
c=vec3(${$[U.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);
}else c=vec3(.206,.214,.222)*(1.+.3*grit+.08*wear);
}else if(kind<2.5||kind>10.){
if(!daylight&&kind>10.){
float spacing=(kind-10.)*.1;
vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
}

float board=fract(sin(floor(grain.x*5.7+.5)*57.31)*913.7);
float seen=1.-smoothstep(.06,.30,fwidth(grain.x));
c=mix(vec3(.445,.43,.405),vec3(.47,.43,.375),.5+(board-.5)*seen)*(1.+(.36*board-.18)*seen);
c*=1.-.55*joint(grain.x*5.7,.05);
c*=1.+.10*wear+seen*(.10*sin(grain.y*23.+board*40.)*sin(grain.y*3.1+board*9.)+.12*grit);
}else if(kind<3.5){

float beam=smoothstep(.0,.03,p.y-.34);
float pile=1.-smoothstep(.10,.13,abs(fract(grain.x/2.9)-.5)*2.9);
c=mix(mix(vec3(.10,.105,.10),vec3(.30,.28,.25),pile),vec3(.43,.40,.355)*(1.+.2*grit)*(1.-.4*joint(grain.x*.31,.006)),beam);
}
else if(kind<4.5)c=vec3(.135,.14,.145)*(1.+.3*grit);
else if(kind<5.5)c=vec3(.80,.55,.13)*(1.+.12*grit);
else if(kind<6.5)c=vec3(1.,.232,.057);
else if(kind>8.5&&kind<9.5)c=vec3(.62,.55,.42);
else c=vec3(.93,.93,.84);


float tide=(rock?wet+.12+.35*(broad-.5):p.y)+.10*wear+.12*grit-.09*sin(waveTime*.75+p.x*.31-p.z*.23+2.*sin(p.x*.07+p.z*.11));
vec3 soaked=mix(vec3(.36,.50,.38),vec3(.52,.53,.52),smoothstep(.02,.30,tide));
c*=light*mix(rock?mix(soaked,vec3(.62,.63,.60),.45):soaked,vec3(1.),smoothstep(.26,.58,tide));
if(!daylight){
if(kind>7.5&&kind<8.5)c=vec3(1.,.823,.53);

if(kind>243.5&&kind<244.5)c=vec3(1.,.96,.82)*step(.72,fract(waveTime*.31+dice(floor(p.xz*.1))));
if(kind>245.5&&kind<246.5)c=vec3(1.,.13,.08);
}
#ifdef SNOW

float lie=rock?smoothstep(.12,.42,tide-.35*(broad-.5)):step(.4,tide);
if(lie>0.)c=mix(c,snowCap(c,cameraPosition-p),lie);
#endif
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});function W(a,e){const{xyz:t,uv:r,finish:c,index:d,far:i,bounds:[l,f,k,v]}=e,o=new w;o.setAttribute("position",new s(t,3)),o.setAttribute("uv",new s(r,2,r instanceof Int8Array)),o.setAttribute("finish",new s(c,1)),o.setIndex(new s(d,1)),o.boundingSphere=new V(new F(l,f,k),v);const p=new x(o,y);i||p.layers.enable(1);const n=new O;if(n.position.copy(o.boundingSphere.center),p.position.copy(n.position).multiplyScalar(-1),n.addLevel(p,0),i){const m=new w;m.attributes=o.attributes,m.setIndex(new s(i,1)),m.boundingSphere=o.boundingSphere;const g=new x(m,y);g.position.copy(p.position),i.length&&n.addLevel(g,v*.7+260,.08)}n.addLevel(new G,v+(e.reach??(e.detail?320:1700)),.08),n.updateMatrixWorld(!0),n.updateMatrixWorld=()=>{},a.add(n)}async function C(a){const e=j();return A(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-D2EdNMf9.js",import.meta.url),{type:"module"}),{bytes:a,heights:e},[e.buffer])}async function oe(a){await h(a,"/decks.json",async()=>(await u(async()=>{const{deckMeshes:e}=await import("./deck-meshes-CF1LJ0TQ.js");return{deckMeshes:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]))).deckMeshes),await N(a)}async function N(a){const e=await h(a,"/harbor.json",async()=>(await u(async()=>{const{harborMeshes:t}=await import("./harbor-meshes-JZzCZNKK.js");return{harborMeshes:t}},__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12,13]))).harborMeshes);await h(a,"/shore.json",async()=>(await u(async()=>{const{shoreMeshes:t}=await import("./shore-meshes-Dq-cCUED.js");return{shoreMeshes:t}},__vite__mapDeps([1,2,3,4,5,6,7,8,9,10,11,12,13]))).shoreMeshes),e&&(await u(async()=>{const{mountBoats:t}=await import("./moorings-BKnAH4EF.js");return{mountBoats:t}},__vite__mapDeps([14,5,15,4,9,7,16]))).mountBoats(a,e(),b)}async function h(a,e,t){try{const r=await S(e);if(!r.ok)throw Error(r.status);const[c]=await Promise.all([r.arrayBuffer(),L()]),d=()=>JSON.parse(new TextDecoder().decode(c));let i;try{i=await C(c)}catch{i=(await t())(d(),b)}let l=performance.now();for(const f of i)f&&W(a,f),!(performance.now()-l<3)&&(await new Promise(requestAnimationFrame),l=performance.now());return M(),performance.mark("hsl-harbor",{detail:Array.isArray(i)?"worker":"fallback"}),d}catch(r){console.warn("Harbour unavailable",r)}}export{N as harbor,W as mountHarbor,oe as waterside};
