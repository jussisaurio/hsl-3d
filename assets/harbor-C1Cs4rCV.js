const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deck-meshes-FKk9LKMD.js","assets/shore-meshes-BbNeTIVr.js","assets/harbor-meshes-DVyFj7yk.js","assets/index-MXGFz8W_.js","assets/core-ChOuTcgi.js","assets/broad-list-C_Dn5mp3.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-DJ0JjRiJ.js","assets/three-DldkCG07.js","assets/carriage-materials-pilaA_pG.js","assets/index-CXU-7X4V.css","assets/mesh-sphere-DSP8yTmR.js","assets/moorings-BHshk8vH.js","assets/ais-hull-Cv5n8cJr.js","assets/landings-BC6cdVWo.js"])))=>i.map(i=>d[i]);
import{ci as F,B as $,ag as S,cm as B,V as C,ah as H,af as J,i as N,M as Q,cs as X,D as Y}from"./core-ChOuTcgi.js";import{I as K,O as Z,h as P,P as ee,Q as te,R as oe,S as ie,G as ae,T as re,U as ne,b as se,e as ce,j as le,l as fe,f as de}from"./kauppatori-DJ0JjRiJ.js";import{w as ue,b as me}from"./three-DldkCG07.js";import{T as he,S as pe,b8 as ve,aC as L,b9 as we,az as T}from"./index-MXGFz8W_.js";import{g as xe,w as U}from"./broad-list-C_Dn5mp3.js";import{m as ge}from"./mesh-sphere-DSP8yTmR.js";import{b as ye}from"./card-only-RD6dG7wJ.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-pilaA_pG.js";const I=65535,be=U.length+1,A=10+2*be;function ke(e,t,o,r){return e<t*(r===1||r===2&&t===o?.92:1)?0:e<o*(r===2?.92:1)?1:2}const D=e=>{let t=0;for(let o=0;o<8;o++)t|=(e>>o&1)<<2*o;return t},O=({bounds:[e,,t]})=>D(Math.floor(e/960)+128)|D(Math.floor(t/960)+128)<<1,V=e=>e.reach??(e.detail?320:1700);function Me(e){const t=[[],[],[],[]];for(const r of e)r!=null&&r.index.length&&t[(r.uv instanceof Int8Array?0:2)+(V(r)>400)].push(r);const o=[];for(const r of t){let l=1/0;for(const a of r.sort((s,v)=>O(s)-O(v))){const s=a.finish.length;if(s>I)throw Error("A part of the waterfront is too large");l+s>I&&(o.push([]),l=0),o.at(-1).push(a),l+=s}}return o.map(_e)}function _e(e){const t=i=>e.reduce((n,p)=>n+i(p),0),o=t(i=>i.finish.length),r=e[0].uv instanceof Int8Array,l=new Float32Array(3*o),a=new(r?Int8Array:Float32Array)(2*o),s=new Uint8Array(o),v=new Uint16Array(t(i=>{var n;return i.index.length+(((n=i.far)==null?void 0:n.length)??0)})),w=new Float32Array(A*e.length);let m=0,f=0;const _=(i,n)=>{const p=f,M=Uint16Array.from(n??[]),y=xe(i.xyz,M);for(const h of M)v[f++]=m+h;return{at:[p,f-p],ends:y}},d=e.map(i=>{l.set(i.xyz,3*m),a.set(i.uv,2*m),s.set(i.finish,m);const n=_(i,i.index);return m+=i.finish.length,n});return m=0,e.forEach((i,n)=>{const[p,M,y,h]=i.bounds,b=h+V(i),c=_(i,i.far),g=c.at[1]?Math.min(b,h*.7+260):b;w.set([p,M,y,h,g,b,...d[n].at,...c.at,...d[n].ends,...c.ends],A*n),m+=i.finish.length}),{xyz:l,uv:a,finish:s,index:v,ranges:w,bounds:ge(l,3)}}const Ae=new J({uniforms:{daylight:me,waveTime:ue,...we,...de,...fe},side:Y,vertexShader:`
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
c=vec3(${L[T.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);

}else c=vec3(${L[T.yard]})*vec3(.91,.922,.932)*(1.+.3*grit+.08*wear);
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
}`}),ze=new Q,R=new N,j=new B;function Se(e,{xyz:t,uv:o,finish:r,index:l,ranges:a,bounds:[s,v,w,m]}){const f=new $,_=o instanceof Int8Array;l.BYTES_PER_ELEMENT,f.setAttribute("position",new S(t,3)),f.setAttribute("uv",new S(o,2,_)),f.setAttribute("finish",new S(r,1)),f.setIndex(new S(l,1)),f.boundingSphere=new B(new C(s,v,w),m),ye(f);const d=new H(f,Ae),i=a.length/A;d.name="waterfront",_||d.layers.enable(1);const n=new Uint8Array(i),p=re(d);d.clusters={boxes:ne(t,3,l),refits:0},d.visible=!1;const M=h=>{const b=h.matrixWorld.elements;let c=!1;for(let g=0,x=0;g<i;g++,x+=A){const k=b[12]-a[x],u=b[13]-a[x+1],z=b[14]-a[x+2],E=Math.sqrt(k*k+u*u+z*z)/(h.zoom||1);n[g]=ke(E,a[x+4],a[x+5],n[g]),c||(c=n[g]!==2)}d.visible=c};d.onBeforeRender=(h,b,c)=>{R.setFromProjectionMatrix(ze.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),c.coordinateSystem,c.reversedDepth),p.begin(c);const g=c.isOrthographicCamera?1/0:.5*he(h).height*c.projectionMatrix.elements[5],x=c.matrixWorld.elements;for(let k=0,u=0;k<i;k++,u+=A){if(j.center.set(a[u],a[u+1],a[u+2]),j.radius=a[u+3],n[k]===2||!R.intersectsSphere(j))continue;const z=a[u+6+2*n[k]],E=Math.sqrt((x[12]-a[u])**2+(x[14]-a[u+2])**2),W=Math.sqrt(Math.max(0,E-j.radius)**2+(x[13]-a[u+1])**2),G=pe(a,W,g,u+10+n[k]*(U.length+1));p.add(z,G)}p.first()},d.onAfterRender=h=>{f.setDrawRange(0,1/0),p.rest(h)},d.updateMatrixWorld(!0),d.updateMatrixWorld=()=>{};const y=new X;y.update=M,y.updateMatrixWorld=()=>{},y.add(d),e.add(y)}async function je(e){const t=ie();return ae(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-DtX4JOer.js",import.meta.url),{type:"module"}),{bytes:e,heights:t},[t.buffer])}async function Ue(e){await q(e,"/decks.json",async()=>(await F(async()=>{const{deckMeshes:t}=await import("./deck-meshes-FKk9LKMD.js");return{deckMeshes:t}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]))).deckMeshes),await Fe(e)}async function Fe(e){const t=await q(e,"/harbor.json",async()=>(await F(async()=>{const{harborMeshes:o}=await import("./harbor-meshes-DVyFj7yk.js");return{harborMeshes:o}},__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12]))).harborMeshes);await q(e,"/shore.json",async()=>(await F(async()=>{const{shoreMeshes:o}=await import("./shore-meshes-BbNeTIVr.js");return{shoreMeshes:o}},__vite__mapDeps([1,2,3,4,5,6,7,8,9,10,11,12]))).shoreMeshes),t&&(await F(async()=>{const{mountBoats:o}=await import("./moorings-BHshk8vH.js");return{mountBoats:o}},__vite__mapDeps([13,4,14,9,8,6,15]))).mountBoats(e,t(),P)}async function q(e,t,o){try{const r=await K(t);if(!r.ok)throw Error(r.status);const[l]=await Promise.all([r.arrayBuffer(),Z()]),a=()=>JSON.parse(new TextDecoder().decode(l));let s,v;try{({parts:s,floor:v}=await je(l))}catch{const w=[];let m=performance.now();for(const f of(await o())(a(),P))w.push(f),!(performance.now()-m<3)&&(await new Promise(requestAnimationFrame),m=performance.now());s=Me(w),v=ee(w,P),s.slow=!0}for(const w of s)Se(e,w),await new Promise(requestAnimationFrame);return te(t,v),oe(),performance.mark("hsl-harbor",{detail:s.slow?"fallback":"worker"}),a}catch(r){console.warn("Harbour unavailable",r)}}export{Fe as harbor,Se as mountHarbor,Ue as waterside};
