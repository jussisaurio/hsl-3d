const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-CQ_cZNhi.js","assets/index-BOexdHbE.js","assets/three-BaNCZ3QB.js","assets/core-Dw9skMP8.js","assets/fleet-buffers-DvJ3di5k.js","assets/street-strips-DtaqybPs.js","assets/kauppatori-BvHKKPJq.js","assets/surface-pO7-YlmH.js","assets/carriage-materials-DDEOH7pK.js","assets/index-CjkWk34w.css","assets/departure-board-B2vZef5L.js","assets/service-notices-CXa9C1A7.js","assets/dialog-B1CsjZaQ.js","assets/api-client-CpJAK1Br.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-C6dy7vwH.js","assets/stop-register-e2TepklW.js","assets/stop-search-CwB9MaON.js"])))=>i.map(i=>d[i]);
import{k as he,_ as ye,d as se}from"./three-BaNCZ3QB.js";import{aa as we,ab as E,cj as ee,ac as be,a8 as re,D as le,cA as xe}from"./core-Dw9skMP8.js";import{k as S,f as ke,u as Me}from"./street-kit-iK_GWFUc.js";import{l as ce,t as F,k as Ae}from"./street-strips-DtaqybPs.js";import{aZ as Ne,a_ as Se,a$ as ze,b0 as $e,b1 as Ue,b2 as fe,h as te}from"./index-BOexdHbE.js";import{p as oe,s as ne}from"./platform-profile-SQ3vKDKm.js";import{s as M,l as _e,k as Ie}from"./street-kit-models-Dd6iEnR_.js";import{p as Pe}from"./poster-art-DbMw-dpu.js";import{a as Le,i as De,b as ue,s as me,e as Ge,l as Re,c as de}from"./kauppatori-BvHKKPJq.js";import{p as Be}from"./pavement-Xnxm93gn.js";import"./fleet-buffers-DvJ3di5k.js";import"/hsl-3d/assets/data-9699b511ff91c616d4b2f4c7.js";import"./surface-pO7-YlmH.js";import"./carriage-materials-DDEOH7pK.js";const Ce=[[S.bench,5.5],[S.bin,7.6],[S.case,10.5],[S.screen,16],[S.bin,19.5],[S.bench,21.6],[S.case,26.5]],H=Math.PI/2-.054,Fe=.55;function Ve(){const u=new Map,z=Math.cos(H),A=Math.sin(H);for(const{ref:o,side:v,island:r}of Ne.values()){if(v!=="east"||!r.west)continue;const g=oe[o],a=oe[r.west.ref];if(!g||!a)continue;const n=Math.max(...g.map(s=>s[1]));for(let s=-113;s<n;s+=32)for(const[p,U]of Ce){const m=s+U,l=ne(g,m),h=ne(a,m);if(!l||!h)continue;const $=l[0]+.35,N=p===S.bench,K=ke[p][1]+(N?.36:0)+.43+Se.radius+.05;if(![h,l].some(([_,G])=>Math.abs((_+G)/2-$)<K))for(const _ of N?[-1,1]:[0]){const G=$-.36*_*A,j=m+.36*_*z,I=Ae(G,j),[W,O]=ce(I);u.has(I)||u.set(I,[]),u.get(I).push({x:G-W*F,z:j-O*F,raise:Fe,yaw:_<0?H+Math.PI:H,kind:p,variant:N?1:Math.abs(Math.round(s/32))%4})}}}return u}const je=26,V=340,ae=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,V],[78,190],[58,190],[62,V],[60,200],[70,240]],C=96e3,ge=8,ie=256,Oe=64;function Te(){const u=new Array(ge).fill(-1);let z="";function A(o,v,r){const[g,a]=r.split("|");o.save(),o.translate(512*((v>>1)%2)+446,512*(v>>2)+256*(v&1)+256),o.rotate(-Math.PI/2),o.fillStyle="#000",o.fillRect(0,-1,ie,Oe+2),o.fillStyle="#fff",o.textBaseline="middle";const n=(s,p,U)=>{o.font=`600 ${U}px Arial`,o.fillText(s,13,p,ie-26)};a?(n(g,20,29),n(a,47,23)):n(g,33,34),o.restore()}return{show(o,v){const r=[];for(const a of o){if(u.includes(a))continue;const n=u.findIndex(s=>!o.includes(s));u[n]=a,r.push(n)}if(!r.length)return;const g=z=u.join();$e().then(()=>{const a=Ue();for(const n of r)A(a,n,v[u[n]]);g===z&&(fe.guideSheet.value.needsUpdate=!0)})},slot:o=>u.indexOf(o)}}const Ee=()=>new re({uniforms:{daylight:se,...de,...Re,guideSheet:fe.guideSheet},side:le,vertexShader:`
attribute vec4 facing,pigment;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 role;
void main(){
world=position;
n=facing.xyz;
tint=pigment.rgb;
st=uv;
role=vec2(floor(pigment.a*255.+.5),floor(facing.w*127.+.5));
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D guideSheet;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 role;
  ${ue}
  ${me}
  ${Ge}
  ${Pe}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${M.metal}.)gloss=.42;
if(kind==${M.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${M.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${M.poster}.){

vec2 uv=st;
float bill=0.;
if(role.y>=64.){
float turn=st.x*5.;
bill=floor(turn);
uv.x=fract(turn)*1.04-.02;
uv.y=st.y*1.05-.025;
}
float gap=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
base=gap<0.?vec3(.13,.15,.15):posterArt(uv,mod(role.y,64.)+bill*4.)*.93;
glow=role.y>=64.?.34*smoothstep(-.1,1.1,st.y):0.;
gloss=.16;
}
if(kind==${M.name}.){
vec2 edge=min(st,1.-st)*vec2(1.12,.31);
base=mix(base,vec3(.93,.95,.95),1.-smoothstep(.008,.013,min(edge.x,edge.y)));
if(role.y>=0.){

float strip=floor(role.y*.5),pair=role.y-2.*strip,column=mod(strip,2.);
vec2 at=clamp(st,.02,.98);
vec2 cell=vec2(512.*column+446.+64.*(1.-at.y),1024.-(512.*floor(strip*.5)+256.*pair+256.)+256.*at.x);
base=mix(base,vec3(.95,.96,.95),texture2D(guideSheet,cell/1024.).r);
}
gloss=.3;
}

if(kind==${M.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${M.leaf}.?.45:kind==${M.cloth}.?.38:0.;
sun=max(sun,through*(.35+.65*abs(dot(N,sunVector))));
vec3 c;
if(daylight){
if(sun>0.)sun*=exposureAt(world,N,1.);
vec3 h=normalize(view+sunVector);
c=base*(vec3(.60,.66,.74)*(.80+.20*N.y)+vec3(.70,.58,.45)*sun)+gloss*sun*pow(max(0.,dot(N,h)),38.);
c+=gloss*.10*vec3(.62,.73,.86)*pow(1.-max(0.,dot(N,view)),4.);
}else{
vec3 lamps=localLamp(world,N,view,gloss*.8);
c=base*(vec3(.25,.29,.38)*(.75+.25*N.y)+vec3(.27,.165,.08)*(1.-.4*N.y)+1.3*lamps+glow*vec3(1.4,1.2,.95));
if(kind==${M.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${M.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${M.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),He=new re({uniforms:{daylight:se,...de},side:le,vertexShader:`
attribute vec3 anchor,yaw;
attribute vec4 facing,pigment;
varying vec3 world,n,tint;
flat varying float role;
void main(){
mat2 turn=mat2(yaw.x,-yaw.y,yaw.y,yaw.x);
vec3 p=position;
p.xz=turn*p.xz;
world=anchor+p;
n=vec3(turn*facing.xz,facing.y).xzy;
tint=pigment.rgb;
role=floor(pigment.a*255.+.5);

gl_Position=abs(facing.w-yaw.z)<.05?projectionMatrix*viewMatrix*vec4(world,1.):vec4(2.,2.,2.,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,n,tint;
flat varying float role;
  ${ue}
  ${me}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${M.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function Ke(u){const z=_e(),A=z[0].count+z[1].count,o=new Float32Array(3*A),v=new Int8Array(4*A),r=new Uint8Array(4*A),g=[];let a=0;for(const[s,{points:p,corners:U}]of z.entries()){for(const m of U)g.push(a+m);for(let m=0;m<p.length;m+=12,a++){o.set(p.subarray(m,m+3),3*a);for(let l=0;l<3;l++)v[4*a+l]=126*p[m+3+l],r[4*a+l]=Math.min(255,255*p[m+6+l]);v[4*a+3]=Math.round(127*(s?.77:1)),r[4*a+3]=p[m+9]}}const n=new xe;n.setIndex(g),n.setAttribute("position",new E(o,3)),n.setAttribute("facing",new E(v,4,!0)),n.setAttribute("pigment",new E(r,4,!0));for(const s of["anchor","yaw"])n.setAttribute(s,u.attributes[s]);return n.instanceCount=u.instanceCount,n}async function rt(u,z,A){const o=await Le("/street-kit.bin");if(!o.ok)throw Error("Street kit HTTP "+o.status);const{names:v,pieces:r}=Me(await o.arrayBuffer());for(const[e,c]of Ve())r.set(e,[...r.get(e)??[],...c]);Be(r,te);const g=Te(),a=new we,n=(e,c,y)=>{const t=new E(c,y,e!=="position");return t.setUsage(ee),a.setAttribute(e,t),t},s=n("position",new Float32Array(3*C),3),p=n("facing",new Int8Array(4*C),4),U=n("pigment",new Uint8Array(4*C),4),m=n("uv",new Uint16Array(2*C),2),l=new E(new Uint32Array(2.4*C),1);l.setUsage(ee),a.setIndex(l);const h=new be(a,Ee());h.name="street-kit",h.frustumCulled=!1,h.layers.enable(1),h.visible=!1,A==null||A(h),u.add(h);let $=0,N=0;function K({points:e,corners:c,count:y},t,f,w,B,k){if($+y>C||N+c.length>l.array.length)return;const d=Math.cos(B),i=Math.sin(B),P=s.array,R=p.array,L=U.array,q=m.array;for(let D=0,b=0;D<y;D++,b+=12){const x=$+D,X=e[b],J=e[b+2],Q=e[b+3],Y=e[b+5];P[3*x]=t+X*d-J*i,P[3*x+1]=f+e[b+1],P[3*x+2]=w+X*i+J*d,R[4*x]=126*(Q*d-Y*i),R[4*x+1]=126*e[b+4],R[4*x+2]=126*(Q*i+Y*d),R[4*x+3]=k,L[4*x]=Math.min(255,255*e[b+6]),L[4*x+1]=Math.min(255,255*e[b+7]),L[4*x+2]=Math.min(255,255*e[b+8]),L[4*x+3]=e[b+9],q[2*x]=65535*e[b+10],q[2*x+1]=65535*e[b+11]}for(let D=0;D<c.length;D++)l.array[N+D]=$+c[D];$+=y,N+=c.length}const _=he()?.62:1;let G=1/0,j=1/0,I=-1;const W={x:0,z:0};let O=null,Z=0,pe;const T=[];function ve(e,c){T.length=0;for(const[t,f]of r){const[w,B]=ce(t),k=w*F,d=B*F;if(!(e<k-V||c<d-V||e>k+F+V||c>d+F+V||!z(t)))for(const i of f){const P=Math.hypot(i.x+k-e,i.z+d-c);P>ae[i.kind][1]*_||(i.y??(i.y=te(i.x+k,i.z+d)+(i.raise??0)),T.push({piece:i,d:P,x:i.x+k,z:i.z+d}))}}T.sort((t,f)=>t.d-f.d);const y=[];for(const{piece:t}of T){if(t.kind!==S.nameplate||y.length===ge)continue;const f=t.variant&32767;y.includes(f)||y.push(f)}g.show(y,v),$=N=0;for(const{piece:t,d:f,x:w,z:B}of T){const{kind:k,variant:d,y:i,yaw:P}=t;let R=d,L=d;k===S.nameplate?(R=d>>15?3:0,L=g.slot(d&32767)):k===S.column&&(L=64+d),K(Ie(k,R,f<ae[k][0]*_),w,i,B,P,L)}for(const t of[s,p,U,m,l]){const f=t===l?N:$*t.itemSize;t.clearUpdateRanges(),f&&(t.addUpdateRange(0,f),t.needsUpdate=!0)}a.setDrawRange(0,N)}return{mesh:h,lampMaterial:He,lamps:Ke,update(e,c,y,t){const f=ze(y,330,h.visible,50);if(O=f&&y<60?Object.assign(W,{x:e,z:c}):null,Z=performance.now(),O&&(pe??(pe=ye(async()=>{const{cameraBoards:w}=await import("./departures-CQ_cZNhi.js");return{cameraBoards:w}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17])).then(({cameraBoards:w})=>w(()=>performance.now()-Z<5e3?O:null)).catch(w=>console.warn("Live displays unavailable",w)))),f&&(I!==t||Math.hypot(e-G,c-j)>je)){const w=I!==t||!h.visible;G=e,j=c,I=t,ve(e,c),w&&De()}h.visible=f&&N>0}}}export{ae as spans,rt as streetKit};
