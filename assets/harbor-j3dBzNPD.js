const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deck-meshes-hGAIXWkx.js","assets/shore-meshes-D8uVyBi2.js","assets/harbor-meshes-DmEEZrGg.js","assets/index-C5yoStiM.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-B_cxbPGx.js","assets/three-Bvh_oYfR.js","assets/carriage-materials-DwkqJ94K.js","assets/stream-prefix-T_fmCed_.js","assets/index-CXU-7X4V.css","assets/mesh-sphere-DSP8yTmR.js","assets/moorings-yyodeEee.js","assets/ais-hull-Ct49JNWU.js","assets/landings-BC6cdVWo.js"])))=>i.map(i=>d[i]);
import{ci as j,B as G,ag as S,cm as $,V as C,ah as H,af as J,i as N,M as Q,cs as Y,D as Z}from"./core-ChOuTcgi.js";import{I as K,O as X,h as E,P as ee,Q as te,R as oe,S as ie,G as ae,T as ne,U as re,b as se,e as ce,j as le,l as fe,f as de}from"./kauppatori-B_cxbPGx.js";import{w as ue,b as me}from"./three-Bvh_oYfR.js";import{U as he,T as pe,b9 as ve,aD as q,ba as we,aA as L}from"./index-C5yoStiM.js";import{g as xe,w as R}from"./broad-list-uRrbIZsR.js";import{m as ge}from"./mesh-sphere-DSP8yTmR.js";import{b as ye}from"./card-only-RD6dG7wJ.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const T=65535,be=R.length+1,z=10+2*be;function ke(e,t,o,n){return e<t*(n===1||n===2&&t===o?.92:1)?0:e<o*(n===2?.92:1)?1:2}const I=e=>{let t=0;for(let o=0;o<8;o++)t|=(e>>o&1)<<2*o;return t},D=({bounds:[e,,t]})=>I(Math.floor(e/960)+128)|I(Math.floor(t/960)+128)<<1,U=e=>e.reach??(e.detail?320:1700);function Me(e){const t=[[],[],[],[]];for(const n of e)n!=null&&n.index.length&&t[(n.uv instanceof Int8Array?0:2)+(U(n)>400)].push(n);const o=[];for(const n of t){let c=1/0;for(const i of n.sort((r,m)=>D(r)-D(m))){const r=i.finish.length;if(r>T)throw Error("A part of the waterfront is too large");c+r>T&&(o.push([]),c=0),o.at(-1).push(i),c+=r}}return o.map(Ae)}function Ae(e){const t=a=>e.reduce((s,v)=>s+a(v),0),o=t(a=>a.finish.length),n=e[0].uv instanceof Int8Array,c=new Float32Array(3*o),i=new(n?Int8Array:Float32Array)(2*o),r=new Uint8Array(o),m=new Uint16Array(t(a=>{var s;return a.index.length+(((s=a.far)==null?void 0:s.length)??0)})),w=new Float32Array(z*e.length);let h=0,f=0;const A=(a,s)=>{const v=f,M=Uint16Array.from(s??[]),y=xe(a.xyz,M);for(const p of M)m[f++]=h+p;return{at:[v,f-v],ends:y}},d=e.map(a=>{c.set(a.xyz,3*h),i.set(a.uv,2*h),r.set(a.finish,h);const s=A(a,a.index);return h+=a.finish.length,s});return h=0,e.forEach((a,s)=>{const[v,M,y,p]=a.bounds,b=p+U(a),l=A(a,a.far),g=l.at[1]?Math.min(b,p*.7+260):b;w.set([v,M,y,p,g,b,...d[s].at,...l.at,...d[s].ends,...l.ends],z*s),h+=a.finish.length}),{xyz:c,uv:i,finish:r,index:m,ranges:w,bounds:ge(c,3)}}const _e=new J({uniforms:{daylight:me,waveTime:ue,...we,...de,...fe},side:Z,vertexShader:`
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
    ${se}
    ${ce}
    ${le}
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
vec3 light=daylight?skyTone+sunTone*sun:
vec3(.165,.21,.285)*(.8+.35*n.y);


if(daylight&&kind>197.5&&kind<198.5){
float open=sunHit>0.?sunHit/max(.02,dot(n,sunVector)):0.;
light=mix(groundShade,vec3(1.),open);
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

vec3 texel=textureGrad(surfaceMap,vec3(u,${ve.gravel}.),ux,uy).rgb;
float luma=dot(texel,vec3(.299,.587,.114));
stone=near*vec3(luma-.502,(texel.rb-luma)*2.7);
}
float stain=cloud(p.xz*.11)*.6+cloud(p.zx*.47)*.4-.5;
c=vec3(${q[L.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);

}else c=vec3(${q[L.yard]})*vec3(.91,.922,.932)*(1.+.3*grit+.08*wear);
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
}`}),ze=new Q,O=new N;function Se(e,t,o,n,c){for(let i=0;i<6;i++){const{normal:r,constant:m}=e[i];if(r.x*t+r.y*o+r.z*n+m<-c)return!0}return!1}function je(e,{xyz:t,uv:o,finish:n,index:c,ranges:i,bounds:[r,m,w,h]}){const f=new G,A=o instanceof Int8Array;c.BYTES_PER_ELEMENT,f.setAttribute("position",new S(t,3)),f.setAttribute("uv",new S(o,2,A)),f.setAttribute("finish",new S(n,1)),f.setIndex(new S(c,1)),f.boundingSphere=new $(new C(r,m,w),h),ye(f);const d=new H(f,_e),a=i.length/z;d.name="waterfront",A||d.layers.enable(1);const s=new Uint8Array(a),v=ne(d);d.clusters={boxes:re(t,3,c),refits:0},d.visible=!1;const M=p=>{const b=p.matrixWorld.elements;let l=!1;for(let g=0,x=0;g<a;g++,x+=z){const k=b[12]-i[x],u=b[13]-i[x+1],_=b[14]-i[x+2],F=Math.sqrt(k*k+u*u+_*_)/(p.zoom||1);s[g]=ke(F,i[x+4],i[x+5],s[g]),l||(l=s[g]!==2)}d.visible=l};d.onBeforeRender=(p,b,l)=>{O.setFromProjectionMatrix(ze.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),l.coordinateSystem,l.reversedDepth),v.begin(l);const g=l.isOrthographicCamera?1/0:.5*he(p).height*l.projectionMatrix.elements[5],x=l.matrixWorld.elements;for(let k=0,u=0;k<a;k++,u+=z){if(s[k]===2)continue;const _=i[u+3];if(Se(O.planes,i[u],i[u+1],i[u+2],_))continue;const F=i[u+6+2*s[k]],B=Math.sqrt((x[12]-i[u])**2+(x[14]-i[u+2])**2),V=Math.sqrt(Math.max(0,B-_)**2+(x[13]-i[u+1])**2),W=pe(i,V,g,u+10+s[k]*(R.length+1));v.add(F,W)}v.first()},d.onAfterRender=p=>{f.setDrawRange(0,1/0),v.rest(p)},d.updateMatrixWorld(!0),d.updateMatrixWorld=()=>{};const y=new Y;y.update=M,y.updateMatrixWorld=()=>{},y.add(d),e.add(y)}async function Fe(e){const t=ie();return ae(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-CMzoZ1Jx.js",import.meta.url),{type:"module"}),{bytes:e,heights:t},[t.buffer])}async function We(e){await P(e,"/decks.json",async()=>(await j(async()=>{const{deckMeshes:t}=await import("./deck-meshes-hGAIXWkx.js");return{deckMeshes:t}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]))).deckMeshes),await Ee(e)}async function Ee(e){const t=await P(e,"/harbor.json",async()=>(await j(async()=>{const{harborMeshes:o}=await import("./harbor-meshes-DmEEZrGg.js");return{harborMeshes:o}},__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12,13]))).harborMeshes);await P(e,"/shore.json",async()=>(await j(async()=>{const{shoreMeshes:o}=await import("./shore-meshes-D8uVyBi2.js");return{shoreMeshes:o}},__vite__mapDeps([1,2,3,4,5,6,7,8,9,10,11,12,13]))).shoreMeshes),t&&(await j(async()=>{const{mountBoats:o}=await import("./moorings-yyodeEee.js");return{mountBoats:o}},__vite__mapDeps([14,4,15,9,8,6,16]))).mountBoats(e,t(),E)}async function P(e,t,o){try{const n=await K(t);if(!n.ok)throw Error(n.status);const[c]=await Promise.all([n.arrayBuffer(),X()]),i=()=>JSON.parse(new TextDecoder().decode(c));let r,m;try{({parts:r,floor:m}=await Fe(c))}catch{const w=[];let h=performance.now();for(const f of(await o())(i(),E))w.push(f),!(performance.now()-h<3)&&(await new Promise(requestAnimationFrame),h=performance.now());r=Me(w),m=ee(w,E),r.slow=!0}for(const w of r)je(e,w),await new Promise(requestAnimationFrame);return te(t,m),oe(),performance.mark("hsl-harbor",{detail:r.slow?"fallback":"worker"}),i}catch(n){console.warn("Harbour unavailable",n)}}export{Ee as harbor,je as mountHarbor,We as waterside};
