const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deck-meshes-DW3s3dF0.js","assets/shore-meshes-Ce9aXS8c.js","assets/harbor-meshes-xnGJyxmL.js","assets/index-CPbys79q.js","assets/three-DkepTMLo.js","assets/core-DfHF9Fhm.js","assets/fleet-buffers-DkPYmfha.js","assets/coach-BDmE-_2G.js","assets/vehicle-datum-B3h6v1bo.js","assets/kauppatori---jOYNTu.js","assets/portrait-sheet-HVnjMozx.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/mesh-sphere-DSP8yTmR.js","assets/moorings-BX4H0hA7.js","assets/ais-hull-CytOwZBO.js","assets/landings-BC6cdVWo.js"])))=>i.map(i=>d[i]);
import{_ as E,w as O,b as U}from"./three-DkepTMLo.js";import{i as V,v as H,h as G,x as $,y as C,w as J,b as Y,d as Z,f as K,l as Q,e as X}from"./kauppatori---jOYNTu.js";import{aa as ee,ab as A,cj as N,g as te,ac as oe,a8 as ie,a as ae,M as ne,D as re}from"./core-DfHF9Fhm.js";import{aN as se,as as ce,aO as le,at as fe}from"./index-CPbys79q.js";import{m as de}from"./mesh-sphere-DSP8yTmR.js";import"/hsl-3d/assets/data-ca61c1e89ff1656574e4df18.js";import"./coach-BDmE-_2G.js";import"./fleet-buffers-DkPYmfha.js";import"./vehicle-datum-B3h6v1bo.js";import"./portrait-sheet-HVnjMozx.js";import"./face-shape-hNAYFYEM.js";const P=65535,M=10;function ue(t,o,i,n){return t<o*(n===1||n===2&&o===i?.92:1)?0:t<i*(n===2?.92:1)?1:2}const R=t=>{let o=0;for(let i=0;i<8;i++)o|=(t>>i&1)<<2*i;return o},q=({bounds:[t,,o]})=>R(Math.floor(t/960)+128)|R(Math.floor(o/960)+128)<<1;function me(t){const o=[],i=[];for(const r of t)r!=null&&r.index.length&&(r.uv instanceof Int8Array?o:i).push(r);const n=[];for(const r of[o,i]){let a=1/0;for(const f of r.sort((l,g)=>q(l)-q(g))){const l=f.finish.length;if(l>P)throw Error("A part of the waterfront is too large");a+l>P&&(n.push([]),a=0),n.at(-1).push(f),a+=l}}return n.map(pe)}function pe(t){const o=e=>t.reduce((s,h)=>s+e(h),0),i=o(e=>e.finish.length),n=t[0].uv instanceof Int8Array,r=new Float32Array(3*i),a=new(n?Int8Array:Float32Array)(2*i),f=new Uint8Array(i),l=new Uint16Array(o(e=>{var s;return e.index.length+(((s=e.far)==null?void 0:s.length)??0)})),g=new Float32Array(M*t.length);let p=0,u=0;const _=e=>{const s=u;for(const h of e??[])l[u++]=p+h;return[s,u-s]},S=t.map(e=>{r.set(e.xyz,3*p),a.set(e.uv,2*p),f.set(e.finish,p);const s=_(e.index);return p+=e.finish.length,s});return p=0,t.forEach((e,s)=>{const[h,b,x,c]=e.bounds,v=c+(e.reach??(e.detail?320:1700)),w=_(e.far),m=w[1]?Math.min(v,c*.7+260):v;g.set([h,b,x,c,m,v,...S[s],...w],M*s),p+=e.finish.length}),{xyz:r,uv:a,finish:f,index:l,ranges:g,bounds:de(r,3)}}const he=new ie({uniforms:{daylight:U,waveTime:O,...le,...X,...Q},side:re,vertexShader:`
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
    ${Y}
    ${Z}
    ${K}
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

vec3 texel=textureGrad(surfaceMap,vec3(u,${se.gravel}.),ux,uy).rgb;
float luma=dot(texel,vec3(.299,.587,.114));
stone=near*vec3(luma-.502,(texel.rb-luma)*2.7);
}
float stain=cloud(p.xz*.11)*.6+cloud(p.zx*.47)*.4-.5;
c=vec3(${ce[fe.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);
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
}`}),ve=new ne,F=new ae,L=new N;let j;function we(t,{xyz:o,uv:i,finish:n,index:r,ranges:a,bounds:[f,l,g,p]}){const u=new ee,_=i instanceof Int8Array,S=r.BYTES_PER_ELEMENT;u.setAttribute("position",new A(o,3)),u.setAttribute("uv",new A(i,2,_)),u.setAttribute("finish",new A(n,1)),u.setIndex(new A(r,1)),u.boundingSphere=new N(new te(f,l,g),p);const e=new oe(u,he),s=a.length/M;e.name="waterfront",_||e.layers.enable(1);const h=new Uint8Array(s),b=new Int32Array(s),x=new Int32Array(s);let c=0;e.onBeforeRender=(v,w,m)=>{F.setFromProjectionMatrix(ve.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.coordinateSystem,m.reversedDepth);const d=m.matrixWorld.elements,B=m.layers.mask&1;c=0;for(let k=0,y=0;k<s;k++,y+=M){const z=L.center.set(a[y],a[y+1],a[y+2]);if(B){const W=Math.hypot(d[12]-z.x,d[13]-z.y,d[14]-z.z)/(m.zoom||1);h[k]=ue(W,a[y+4],a[y+5],h[k])}if(L.radius=a[y+3],h[k]===2||!F.intersectsSphere(L))continue;const T=a[y+6+2*h[k]],D=a[y+7+2*h[k]];c&&b[c-1]+x[c-1]===T?x[c-1]+=D:(b[c]=T,x[c++]=D)}u.setDrawRange(c?b[0]:0,c?x[0]:0)},e.onAfterRender=v=>{if(u.setDrawRange(0,1/0),c<2||v.missed)return;const w=v.getContext();let m=0;for(let d=1;d<c;d++)b[d]*=S,m+=x[d];if(j??(j=v.extensions.has("WEBGL_multi_draw")&&v.extensions.get("WEBGL_multi_draw")),j)j.multiDrawElementsWEBGL(w.TRIANGLES,x,1,w.UNSIGNED_SHORT,b,1,c-1);else for(let d=1;d<c;d++)w.drawElements(w.TRIANGLES,x[d],w.UNSIGNED_SHORT,b[d]);v.info.update(m,w.TRIANGLES,1)},e.updateMatrixWorld(!0),e.updateMatrixWorld=()=>{},t.add(e)}async function ge(t){const o=C();return J(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-DjqZW8Ye.js",import.meta.url),{type:"module"}),{bytes:t,heights:o},[o.buffer])}async function Ie(t){await I(t,"/decks.json",async()=>(await E(async()=>{const{deckMeshes:o}=await import("./deck-meshes-DW3s3dF0.js");return{deckMeshes:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]))).deckMeshes),await xe(t)}async function xe(t){const o=await I(t,"/harbor.json",async()=>(await E(async()=>{const{harborMeshes:i}=await import("./harbor-meshes-xnGJyxmL.js");return{harborMeshes:i}},__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12,13]))).harborMeshes);await I(t,"/shore.json",async()=>(await E(async()=>{const{shoreMeshes:i}=await import("./shore-meshes-Ce9aXS8c.js");return{shoreMeshes:i}},__vite__mapDeps([1,2,3,4,5,6,7,8,9,10,11,12,13]))).shoreMeshes),o&&(await E(async()=>{const{mountBoats:i}=await import("./moorings-BX4H0hA7.js");return{mountBoats:i}},__vite__mapDeps([14,5,15,4,9,7,16]))).mountBoats(t,o(),G)}async function I(t,o,i){try{const n=await V(o);if(!n.ok)throw Error(n.status);const[r]=await Promise.all([n.arrayBuffer(),H()]),a=()=>JSON.parse(new TextDecoder().decode(r));let f;try{f=await ge(r)}catch{const l=[];let g=performance.now();for(const p of(await i())(a(),G))l.push(p),!(performance.now()-g<3)&&(await new Promise(requestAnimationFrame),g=performance.now());f=me(l),f.slow=!0}for(const l of f)we(t,l),await new Promise(requestAnimationFrame);return $(),performance.mark("hsl-harbor",{detail:f.slow?"fallback":"worker"}),a}catch(n){console.warn("Harbour unavailable",n)}}export{xe as harbor,we as mountHarbor,Ie as waterside};
