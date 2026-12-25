const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deck-meshes-LPfqFCX2.js","assets/shore-meshes-D6gWY-VK.js","assets/harbor-meshes-B_sVN9oP.js","assets/index-CZoDM8_D.js","assets/core-sJdwnwAa.js","assets/large-parts-EDdkbuuV.js","assets/card-only-BB7kUKy5.js","assets/vehicle-datum-BL1Nox2Y.js","assets/kauppatori-Bg1SxNCW.js","assets/three-BCFa43L4.js","assets/portrait-sheet-Ccc1iTSu.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/mesh-sphere-DSP8yTmR.js","assets/moorings-Dah_W9Ik.js","assets/ais-hull-CU54wdq-.js","assets/landings-BC6cdVWo.js"])))=>i.map(i=>d[i]);
import{ci as F,B as N,ag as L,cl as G,V as C,ah as H,af as $,i as J,M as X,cr as Y,D as K}from"./core-sJdwnwAa.js";import{g as Q,L as Z,h as P,M as ee,N as te,O as oe,P as ie,F as ae,b as ne,d as re,f as se,l as ce,e as le}from"./kauppatori-Bg1SxNCW.js";import{w as fe,b as de}from"./three-BCFa43L4.js";import{b7 as me,b8 as W,b9 as ue,ba as he,bb as pe,aA as ve,bc as we,ax as xe}from"./index-CZoDM8_D.js";import{m as ge}from"./mesh-sphere-DSP8yTmR.js";import{b as ye}from"./card-only-BB7kUKy5.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./large-parts-EDdkbuuV.js";import"./vehicle-datum-BL1Nox2Y.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";const O=65535,be=W.length+1,S=10+2*be;function ke(t,o,i,n){return t<o*(n===1||n===2&&o===i?.92:1)?0:t<i*(n===2?.92:1)?1:2}const R=t=>{let o=0;for(let i=0;i<8;i++)o|=(t>>i&1)<<2*i;return o},q=({bounds:[t,,o]})=>R(Math.floor(t/960)+128)|R(Math.floor(o/960)+128)<<1,U=t=>t.reach??(t.detail?320:1700);function Ae(t){const o=[[],[],[],[]];for(const n of t)n!=null&&n.index.length&&o[(n.uv instanceof Int8Array?0:2)+(U(n)>400)].push(n);const i=[];for(const n of o){let f=1/0;for(const a of n.sort((c,v)=>q(c)-q(v))){const c=a.finish.length;if(c>O)throw Error("A part of the waterfront is too large");f+c>O&&(i.push([]),f=0),i.at(-1).push(a),f+=c}}return i.map(Me)}function Me(t){const o=e=>t.reduce((r,d)=>r+e(d),0),i=o(e=>e.finish.length),n=t[0].uv instanceof Int8Array,f=new Float32Array(3*i),a=new(n?Int8Array:Float32Array)(2*i),c=new Uint8Array(i),v=new Uint16Array(o(e=>{var r;return e.index.length+(((r=e.far)==null?void 0:r.length)??0)})),w=new Float32Array(S*t.length);let u=0,l=0;const _=(e,r)=>{const d=l,x=Uint16Array.from(r??[]),g=me(e.xyz,x);for(const s of x)v[l++]=u+s;return{at:[d,l-d],ends:g}},E=t.map(e=>{f.set(e.xyz,3*u),a.set(e.uv,2*u),c.set(e.finish,u);const r=_(e,e.index);return u+=e.finish.length,r});return u=0,t.forEach((e,r)=>{const[d,x,g,s]=e.bounds,z=s+U(e),k=_(e,e.far),p=k.at[1]?Math.min(z,s*.7+260):z;w.set([d,x,g,s,p,z,...E[r].at,...k.at,...E[r].ends,...k.ends],S*r),u+=e.finish.length}),{xyz:f,uv:a,finish:c,index:v,ranges:w,bounds:ge(f,3)}}const _e=new $({uniforms:{daylight:de,waveTime:fe,...we,...le,...ce},side:K,vertexShader:`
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

vec3 texel=textureGrad(surfaceMap,vec3(u,${pe.gravel}.),ux,uy).rgb;
float luma=dot(texel,vec3(.299,.587,.114));
stone=near*vec3(luma-.502,(texel.rb-luma)*2.7);
}
float stain=cloud(p.xz*.11)*.6+cloud(p.zx*.47)*.4-.5;
c=vec3(${ve[xe.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);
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
}`}),ze=new X,B=new J,j=new G;function Se(t,{xyz:o,uv:i,finish:n,index:f,ranges:a,bounds:[c,v,w,u]}){const l=new N,_=i instanceof Int8Array,E=f.BYTES_PER_ELEMENT;l.setAttribute("position",new L(o,3)),l.setAttribute("uv",new L(i,2,_)),l.setAttribute("finish",new L(n,1)),l.setIndex(new L(f,1)),l.boundingSphere=new G(new C(c,v,w),u),ye(l);const e=new H(l,_e),r=a.length/S;e.name="waterfront",_||e.layers.enable(1);const d=new Uint8Array(r),x=new Int32Array(r),g=new Int32Array(r);let s=0;e.visible=!1;const z=p=>{const A=p.matrixWorld.elements;let m=!1;for(let h=0,y=0;h<r;h++,y+=S){const M=Math.hypot(A[12]-a[y],A[13]-a[y+1],A[14]-a[y+2])/(p.zoom||1);d[h]=ke(M,a[y+4],a[y+5],d[h]),m||(m=d[h]!==2)}e.visible=m};e.onBeforeRender=(p,A,m)=>{B.setFromProjectionMatrix(ze.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.coordinateSystem,m.reversedDepth),s=0;const h=m.isOrthographicCamera?1/0:.5*ue(p).height*m.projectionMatrix.elements[5],y=m.matrixWorld.elements;for(let M=0,b=0;M<r;M++,b+=S){if(j.center.set(a[b],a[b+1],a[b+2]),j.radius=a[b+3],d[M]===2||!B.intersectsSphere(j))continue;const T=a[b+6+2*d[M]],V=Math.hypot(Math.max(0,Math.hypot(y[12]-a[b],y[14]-a[b+2])-j.radius),y[13]-a[b+1]),I=he(a,V,h,b+10+d[M]*(W.length+1));I&&(s&&x[s-1]+g[s-1]===T?g[s-1]+=I:(x[s]=T,g[s++]=I))}l.setDrawRange(s?x[0]:0,s?g[0]:0)},e.onAfterRender=p=>{if(l.setDrawRange(0,1/0),s<2||p.missed)return;const A=p.getContext();let m=0;for(let h=1;h<s;h++)x[h]*=E,m+=g[h];p.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A.TRIANGLES,g,1,A.UNSIGNED_SHORT,x,1,s-1),p.info.update(m,A.TRIANGLES,1)},e.updateMatrixWorld(!0),e.updateMatrixWorld=()=>{};const k=new Y;k.update=z,k.updateMatrixWorld=()=>{},k.add(e),t.add(k)}async function Ee(t){const o=ie();return ae(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-DtX4JOer.js",import.meta.url),{type:"module"}),{bytes:t,heights:o},[o.buffer])}async function We(t){await D(t,"/decks.json",async()=>(await F(async()=>{const{deckMeshes:o}=await import("./deck-meshes-LPfqFCX2.js");return{deckMeshes:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]))).deckMeshes),await Le(t)}async function Le(t){const o=await D(t,"/harbor.json",async()=>(await F(async()=>{const{harborMeshes:i}=await import("./harbor-meshes-B_sVN9oP.js");return{harborMeshes:i}},__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12,13]))).harborMeshes);await D(t,"/shore.json",async()=>(await F(async()=>{const{shoreMeshes:i}=await import("./shore-meshes-D6gWY-VK.js");return{shoreMeshes:i}},__vite__mapDeps([1,2,3,4,5,6,7,8,9,10,11,12,13]))).shoreMeshes),o&&(await F(async()=>{const{mountBoats:i}=await import("./moorings-Dah_W9Ik.js");return{mountBoats:i}},__vite__mapDeps([14,4,15,9,8,6,16]))).mountBoats(t,o(),P)}async function D(t,o,i){try{const n=await Q(o);if(!n.ok)throw Error(n.status);const[f]=await Promise.all([n.arrayBuffer(),Z()]),a=()=>JSON.parse(new TextDecoder().decode(f));let c,v;try{({parts:c,floor:v}=await Ee(f))}catch{const w=[];let u=performance.now();for(const l of(await i())(a(),P))w.push(l),!(performance.now()-u<3)&&(await new Promise(requestAnimationFrame),u=performance.now());c=Ae(w),v=ee(w,P),c.slow=!0}for(const w of c)Se(t,w),await new Promise(requestAnimationFrame);return te(o,v),oe(),performance.mark("hsl-harbor",{detail:c.slow?"fallback":"worker"}),a}catch(n){console.warn("Harbour unavailable",n)}}export{Le as harbor,Se as mountHarbor,We as waterside};
