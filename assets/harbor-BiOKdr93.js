const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deck-meshes-Bv4emcbA.js","assets/shore-meshes-BOTZgxML.js","assets/harbor-meshes-B2UJ7bGC.js","assets/index-DYjnco3q.js","assets/core-sJdwnwAa.js","assets/broad-list-WBJQaGF2.js","assets/card-only-B54GPs4d.js","assets/vehicle-datum-C00wjl4s.js","assets/kauppatori-juChQ8wW.js","assets/three-yaHE6_Ww.js","assets/portrait-sheet-D5909WJT.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/mesh-sphere-DSP8yTmR.js","assets/moorings-XBKWEqk_.js","assets/ais-hull-h66DWXOS.js","assets/landings-BC6cdVWo.js"])))=>i.map(i=>d[i]);
import{ci as I,B as N,ag as j,cl as U,V as C,ah as H,af as $,i as J,M as Q,cr as X,D as Y}from"./core-sJdwnwAa.js";import{H as K,P as Z,h as T,Q as ee,S as te,T as oe,U as ie,F as ae,b as ne,d as re,i as se,l as ce,e as le}from"./kauppatori-juChQ8wW.js";import{w as fe,b as de}from"./three-yaHE6_Ww.js";import{N as me,M as ue,b9 as he,aC as pe,ba as ve,az as we}from"./index-DYjnco3q.js";import{f as xe,w as W}from"./broad-list-WBJQaGF2.js";import{m as ge}from"./mesh-sphere-DSP8yTmR.js";import{b as ye}from"./card-only-B54GPs4d.js";import"/hsl-3d/assets/data-2a1305bfc661ab40ac739ca7.js";import"./vehicle-datum-C00wjl4s.js";import"./portrait-sheet-D5909WJT.js";import"./face-shape-hNAYFYEM.js";const R=65535,be=W.length+1,E=10+2*be;function ke(t,o,i,n){return t<o*(n===1||n===2&&o===i?.92:1)?0:t<i*(n===2?.92:1)?1:2}const O=t=>{let o=0;for(let i=0;i<8;i++)o|=(t>>i&1)<<2*i;return o},B=({bounds:[t,,o]})=>O(Math.floor(t/960)+128)|O(Math.floor(o/960)+128)<<1,V=t=>t.reach??(t.detail?320:1700);function Me(t){const o=[[],[],[],[]];for(const n of t)n!=null&&n.index.length&&o[(n.uv instanceof Int8Array?0:2)+(V(n)>400)].push(n);const i=[];for(const n of o){let f=1/0;for(const a of n.sort((c,w)=>B(c)-B(w))){const c=a.finish.length;if(c>R)throw Error("A part of the waterfront is too large");f+c>R&&(i.push([]),f=0),i.at(-1).push(a),f+=c}}return i.map(Ae)}function Ae(t){const o=e=>t.reduce((r,d)=>r+e(d),0),i=o(e=>e.finish.length),n=t[0].uv instanceof Int8Array,f=new Float32Array(3*i),a=new(n?Int8Array:Float32Array)(2*i),c=new Uint8Array(i),w=new Uint16Array(o(e=>{var r;return e.index.length+(((r=e.far)==null?void 0:r.length)??0)})),x=new Float32Array(E*t.length);let h=0,l=0;const _=(e,r)=>{const d=l,g=Uint16Array.from(r??[]),y=xe(e.xyz,g);for(const s of g)w[l++]=h+s;return{at:[d,l-d],ends:y}},L=t.map(e=>{f.set(e.xyz,3*h),a.set(e.uv,2*h),c.set(e.finish,h);const r=_(e,e.index);return h+=e.finish.length,r});return h=0,t.forEach((e,r)=>{const[d,g,y,s]=e.bounds,z=s+V(e),k=_(e,e.far),v=k.at[1]?Math.min(z,s*.7+260):z;x.set([d,g,y,s,v,z,...L[r].at,...k.at,...L[r].ends,...k.ends],E*r),h+=e.finish.length}),{xyz:f,uv:a,finish:c,index:w,ranges:x,bounds:ge(f,3)}}const _e=new $({uniforms:{daylight:de,waveTime:fe,...ve,...le,...ce},side:Y,vertexShader:`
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
    ${ne}
    ${re}
    ${se}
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

vec3 texel=textureGrad(surfaceMap,vec3(u,${he.gravel}.),ux,uy).rgb;
float luma=dot(texel,vec3(.299,.587,.114));
stone=near*vec3(luma-.502,(texel.rb-luma)*2.7);
}
float stain=cloud(p.xz*.11)*.6+cloud(p.zx*.47)*.4-.5;
c=vec3(${pe[we.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);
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
}`}),ze=new Q,G=new J,F=new U;function Se(t,{xyz:o,uv:i,finish:n,index:f,ranges:a,bounds:[c,w,x,h]}){const l=new N,_=i instanceof Int8Array,L=f.BYTES_PER_ELEMENT;l.setAttribute("position",new j(o,3)),l.setAttribute("uv",new j(i,2,_)),l.setAttribute("finish",new j(n,1)),l.setIndex(new j(f,1)),l.boundingSphere=new U(new C(c,w,x),h),ye(l);const e=new H(l,_e),r=a.length/E;e.name="waterfront",_||e.layers.enable(1);const d=new Uint8Array(r),g=new Int32Array(r),y=new Int32Array(r);let s=0;e.visible=!1;const z=v=>{const M=v.matrixWorld.elements;let m=!1;for(let p=0,b=0;p<r;p++,b+=E){const A=M[12]-a[b],u=M[13]-a[b+1],S=M[14]-a[b+2],P=Math.sqrt(A*A+u*u+S*S)/(v.zoom||1);d[p]=ke(P,a[b+4],a[b+5],d[p]),m||(m=d[p]!==2)}e.visible=m};e.onBeforeRender=(v,M,m)=>{G.setFromProjectionMatrix(ze.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.coordinateSystem,m.reversedDepth),s=0;const p=m.isOrthographicCamera?1/0:.5*me(v).height*m.projectionMatrix.elements[5],b=m.matrixWorld.elements;for(let A=0,u=0;A<r;A++,u+=E){if(F.center.set(a[u],a[u+1],a[u+2]),F.radius=a[u+3],d[A]===2||!G.intersectsSphere(F))continue;const S=a[u+6+2*d[A]],P=Math.hypot(Math.max(0,Math.hypot(b[12]-a[u],b[14]-a[u+2])-F.radius),b[13]-a[u+1]),D=ue(a,P,p,u+10+d[A]*(W.length+1));D&&(s&&g[s-1]+y[s-1]===S?y[s-1]+=D:(g[s]=S,y[s++]=D))}l.setDrawRange(s?g[0]:0,s?y[0]:0)},e.onAfterRender=v=>{if(l.setDrawRange(0,1/0),s<2||v.missed)return;const M=v.getContext();let m=0;for(let p=1;p<s;p++)g[p]*=L,m+=y[p];v.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(M.TRIANGLES,y,1,M.UNSIGNED_SHORT,g,1,s-1),v.info.update(m,M.TRIANGLES,1)},e.updateMatrixWorld(!0),e.updateMatrixWorld=()=>{};const k=new X;k.update=z,k.updateMatrixWorld=()=>{},k.add(e),t.add(k)}async function Ee(t){const o=ie();return ae(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-DtX4JOer.js",import.meta.url),{type:"module"}),{bytes:t,heights:o},[o.buffer])}async function Ue(t){await q(t,"/decks.json",async()=>(await I(async()=>{const{deckMeshes:o}=await import("./deck-meshes-Bv4emcbA.js");return{deckMeshes:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]))).deckMeshes),await Le(t)}async function Le(t){const o=await q(t,"/harbor.json",async()=>(await I(async()=>{const{harborMeshes:i}=await import("./harbor-meshes-B2UJ7bGC.js");return{harborMeshes:i}},__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12,13]))).harborMeshes);await q(t,"/shore.json",async()=>(await I(async()=>{const{shoreMeshes:i}=await import("./shore-meshes-BOTZgxML.js");return{shoreMeshes:i}},__vite__mapDeps([1,2,3,4,5,6,7,8,9,10,11,12,13]))).shoreMeshes),o&&(await I(async()=>{const{mountBoats:i}=await import("./moorings-XBKWEqk_.js");return{mountBoats:i}},__vite__mapDeps([14,4,15,9,8,6,16]))).mountBoats(t,o(),T)}async function q(t,o,i){try{const n=await K(o);if(!n.ok)throw Error(n.status);const[f]=await Promise.all([n.arrayBuffer(),Z()]),a=()=>JSON.parse(new TextDecoder().decode(f));let c,w;try{({parts:c,floor:w}=await Ee(f))}catch{const x=[];let h=performance.now();for(const l of(await i())(a(),T))x.push(l),!(performance.now()-h<3)&&(await new Promise(requestAnimationFrame),h=performance.now());c=Me(x),w=ee(x,T),c.slow=!0}for(const x of c)Se(t,x),await new Promise(requestAnimationFrame);return te(o,w),oe(),performance.mark("hsl-harbor",{detail:c.slow?"fallback":"worker"}),a}catch(n){console.warn("Harbour unavailable",n)}}export{Le as harbor,Se as mountHarbor,Ue as waterside};
