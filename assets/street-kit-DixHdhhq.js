const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-CNG9weKt.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-DBdfXlly.js","assets/index-ePLOd-06.js","assets/three-DWl1UGjk.js","assets/core-BRgaDBVu.js","assets/fleet-buffers-DwHHJqy_.js","assets/coach-BDmE-_2G.js","assets/vehicle-datum-B3h6v1bo.js","assets/kauppatori-CfBR31vg.js","assets/portrait-sheet-BYQeQoC4.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/service-notices-D6LQKTts.js","assets/dialog-B1CsjZaQ.js","assets/api-client-D8Oo9xcz.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-BC0R5W7o.js","assets/stops-BuMXS7mr.js","assets/departure-signs-CyGztqs9.js","assets/boards-DJXc2a53.js","assets/stop-register-CIOX9L8I.js","assets/stop-search-pcSVQsqw.js"])))=>i.map(i=>d[i]);
import{n as Be,_ as Ce,h as me,g as Ge,b as ze}from"./three-DWl1UGjk.js";import{aR as Te,aS as Ve,af as qe}from"./index-ePLOd-06.js";import{aa as Ke,ab as R,cn as ge,ac as he,ci as Oe,a8 as Ae,D as Ne,ct as Ee}from"./core-BRgaDBVu.js";import{k as S,o as He}from"./street-kit-oMvZHSXH.js";import{b as We,w as Je,i as Xe,e as ke,f as Me,g as Ze,j as Qe,k as $e,D as Ye,t as O,h as pe}from"./kauppatori-CfBR31vg.js";import{g as et,l as tt,s as y,p as we,t as ot,a as at,b as nt,m as it}from"./street-kit-models-DsFRB1mM.js";import{p as st}from"./poster-art-DbMw-dpu.js";import{g as rt,b as Le}from"./boards-DJXc2a53.js";import{p as lt,a as ct}from"./pavement-BkerM6Dg.js";import"./fleet-buffers-DwHHJqy_.js";import"./coach-BDmE-_2G.js";import"./vehicle-datum-B3h6v1bo.js";import"/hsl-3d/assets/data-9ec3210260ed36881fab2177.js";import"./portrait-sheet-BYQeQoC4.js";import"./face-shape-hNAYFYEM.js";import"./street-life-CqPZC9zx.js";const ye=50,ft=256,dt=7,be=2;Object.values(S).filter(a=>a>=S.carpet||[S.bench,S.bin,S.rack].includes(a)).flatMap(a=>Array.from({length:a===S.rack?16:4},(d,b)=>({kind:a,variant:b})));const ut=.06,vt=-.6;function mt(a){const d=a.length/dt,b=[];for(let t=0,u=0;t<d;t++){u+=a[t]|a[d+t]<<8;const s=u/ye,v=(a[2*d+t]|a[3*d+t]<<8)/ye,c=a[4*d+t]*2*Math.PI/ft,l=a[5*d+t],g=a[6*d+t];if(l===S.porch){b.push({x:s,z:v,yaw:c,kind:l,variant:g&3,raise:vt+ut*(g>>2)});continue}if(l!==S.hedge){b.push({x:s,z:v,yaw:c,kind:l,variant:g});continue}const B=Math.cos(c),C=Math.sin(c),E=g&3;for(let $=0;$<=g>>2;$++)b.push({x:s+B*$*be,z:v+C*$*be,yaw:c,kind:l,variant:E&1|($&1)<<1})}return b}const gt=26,U=340,xe=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,U],[78,190],[58,190],[62,U],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],F=96e3,Ue=8,Se=256,ht=64;function pt(){const a=new Array(Ue).fill(-1);let d="";function b(t,u,s){const[v,c]=s.split("|");t.save(),t.translate(512*((u>>1)%2)+446,512*(u>>2)+256*(u&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,Se,ht+2),t.fillStyle="#fff",t.textBaseline="middle";const l=(g,B,C)=>{t.font=`600 ${C}px Arial`,t.fillText(g,13,B,Se-26)};c?(l(v,20,29),l(c,47,23)):l(v,33,34),t.restore()}return{show(t,u){const s=[];for(const c of t){if(a.includes(c))continue;const l=a.findIndex(g=>!t.includes(g));a[l]=c,s.push(l)}if(!s.length)return;const v=d=a.join();qe().then(()=>{const c=rt();for(const l of s)b(c,l,u[a[l]]);v===d&&(Le.guideSheet.value.needsUpdate=!0)})},slot:t=>a.indexOf(t)}}const wt=()=>new Ae({uniforms:{daylight:ze,...$e,...Qe,guideSheet:Le.guideSheet},side:Ne,vertexShader:`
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
  ${ke}
  ${Me}
  ${Ze}
  ${st}


void hedgeLeaves(vec2 q,bool bare,float near,inout vec3 base,inout vec3 N){
vec2 cell=floor(q),tilt=vec2(0.);
float top=0.,tone=.42;
for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
vec2 o=cell+vec2(i,j);
vec3 r=fract(sin(vec3(dot(o,vec2(12.99,78.23)),dot(o,vec2(39.35,11.14)),dot(o,vec2(73.16,52.24))))*43758.55);
float a=bare?1.57+1.3*(r.z-.5):6.283*r.z,c=cos(a),s=sin(a),order=fract(r.z*7.3+r.x)+.01;
vec2 d=q-o-r.xy;
d=vec2(c*d.x+s*d.y,c*d.y-s*d.x)*(bare?vec2(.62,5.):vec2(1.05,1.9));
if(order>top&&dot(d,d)<1.){
top=order;
tilt=r.xy-.5+vec2(-s,c)*d.y*.4;
tone=(.86+.46*r.y)*(1.-.25*dot(d,d));
}
}
base*=mix(1.,tone,near);
N=normalize(N+near*vec3(tilt.x,.5*tilt.y,tilt.y));
}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
float kind=role.x;

bool hedge=kind==${y.leaf}.&&st.x>0.;
if(dot(N,view)<0.&&!hedge)N=-N;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${y.metal}.)gloss=.42;

vec2 leafAt=st*${we}.*vec2(24.,26.);
float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
if(hedge){
gloss=.03;
float near=1.-smoothstep(.3,1.1,leafFoot);
if(near>0.)hedgeLeaves(leafAt,st.x*${we}.>${ot}.,near,base,N);
}
if(kind==${y.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${y.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${y.poster}.){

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
if(kind==${y.name}.){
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

if(kind==${y.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${y.leaf}.?.45:kind==${y.cloth}.?.38:0.;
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
if(kind==${y.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${y.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${y.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),yt=new Ae({uniforms:{daylight:ze,...$e},side:Ne,vertexShader:`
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
  ${ke}
  ${Me}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${y.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function bt({position:a,facing:d,pigment:b,index:t},u){const s=new Ee;s.setIndex(new R(t,1)),s.setAttribute("position",new R(a,3)),s.setAttribute("facing",new R(d,4,!0)),s.setAttribute("pigment",new R(b,4,!0));for(const v of["anchor","yaw"])s.setAttribute(v,u.attributes[v]);return s.instanceCount=u.instanceCount,s}async function Rt(a,d,b,t,u,s){const v=await We("/street-kit.bin");if(!v.ok)throw Error("Street kit HTTP "+v.status);const c=await v.arrayBuffer(),{buffer:l,platforms:g,models:B,lamps:C}=await Je(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-BfLA50JH.js",import.meta.url),{type:"module"}),c,[c]),{names:E,keys:$,rows:Q}=He(l),H=new Set([...$(),...g.keys()]),V=new Map,_=new Map,Y={size:H.size,get(e){return!g.has(e)&&!_.has(e)?Q(e):(V.has(e)||V.set(e,[...Q(e)??[],...g.get(e)??[],..._.has(e)?mt(_.get(e)):[]]),V.get(e))}},ee=pt(),G=new Ke,q=(e,i,m)=>{const x=new R(i,m,e!=="position");return x.setUsage(ge),G.setAttribute(e,x),x},te=q("position",new Float32Array(3*F),3),oe=q("facing",new Int8Array(4*F),4),ae=q("pigment",new Uint8Array(4*F),4),ne=q("uv",new Uint16Array(2*F),2),j=new R(new Uint32Array(2.4*F),1);j.setUsage(ge),G.setIndex(j);const z=new he(G,wt());z.name="street-kit",z.frustumCulled=!1;const{center:_e}=G.boundingSphere=new Oe(void 0,U);z.layers.enable(1),Te(z),z.visible=!1;const ie=new he(bt(C,b),yt);await(t==null?void 0:t([z,ie])),lt(Y,pe),a.add(z);let D=0,L=0;function je({points:e,corners:i,count:m},x,n,f,A,h){if(D+m>F||L+i.length>j.array.length)return;const r=Math.cos(A),o=Math.sin(A),k=te.array,P=oe.array,M=ae.array,T=ne.array;for(let N=0,p=0;N<m;N++,p+=12){const w=D+N,fe=e[p],de=e[p+2],ue=e[p+3],ve=e[p+5];k[3*w]=x+fe*r-de*o,k[3*w+1]=n+e[p+1],k[3*w+2]=f+fe*o+de*r,P[4*w]=126*(ue*r-ve*o),P[4*w+1]=126*e[p+4],P[4*w+2]=126*(ue*o+ve*r),P[4*w+3]=h,M[4*w]=Math.min(255,255*e[p+6]),M[4*w+1]=Math.min(255,255*e[p+7]),M[4*w+2]=Math.min(255,255*e[p+8]),M[4*w+3]=e[p+9],T[2*w]=65535*e[p+10],T[2*w+1]=65535*e[p+11]}for(let N=0;N<i.length;N++)j.array[L+N]=D+i[N];D+=m,L+=i.length}const se=Be()?.62:1;let re=1/0,le=1/0,W=-1,K=0,J=!1,X=!1;const De={x:0,z:0};let Z=null,ce=0,Ie;const I=[];function Pe(e){const i=u==null?void 0:u(e);_.get(e)!==i&&(i?(_.set(e,i),H.add(e)):_.delete(e),V.delete(e),ct(e))}function Fe(e,i,m){return!X||e.raise?!1:(e.shaded||s==null||s(i,m,7,()=>{e.shaded=!0}),e.shaded===!0)}function Re(e,i){var x;I.length=0;for(const n of H){const[f,A]=Ye(n),h=f*O,r=A*O;if(!(e<h-U||i<r-U||e>h+O+U||i>r+O+U||!d(n)))for(const o of Y.get(n)){const k=Math.hypot(o.x+h-e,o.z+r-i);k>xe[o.kind][1]*se||!at(o.kind,K,J)||(o.y??(o.y=pe(o.x+h,o.z+r)+(o.raise??0)),I.push({piece:o,d:k,x:o.x+h,z:o.z+r}))}}I.sort((n,f)=>n.d-f.d);const m=[];for(const{piece:n}of I){if(n.kind!==S.nameplate||m.length===Ue)continue;const f=n.variant&32767;m.includes(f)||m.push(f)}ee.show(m,E),D=L=0,_e.set(e,((x=I[0])==null?void 0:x.piece.y)??0,i);for(const{piece:n,d:f,x:A,z:h}of I){const{kind:r,variant:o,y:k,yaw:P}=n;let M=o;r===S.nameplate?M=ee.slot(o&32767):r===S.column&&(M=64+o);const T=f<xe[r][0]*se,N=nt(r,o,K,r===S.bench&&T&&Fe(n,A,h));je(B.get(it(r,N,T)),A,k,h,P,M)}for(const n of[te,oe,ae,ne,j]){const f=n===j?L:D*n.itemSize;n.clearUpdateRanges(),f&&(n.addUpdateRange(0,f),n.needsUpdate=!0)}G.setDrawRange(0,L)}return{mesh:z,yard:Pe,lamps:ie,update(e,i,m,x){const n=Ve(m,330,z.visible,50);Z=n&&m<60?Object.assign(De,{x:e,z:i}):null,ce=performance.now(),Z&&(Ie??(Ie=Ce(async()=>{const{cameraBoards:o}=await import("./departures-CNG9weKt.js");return{cameraBoards:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({cameraBoards:o})=>o(()=>performance.now()-ce<5e3?Z:null)).catch(o=>console.warn("Live displays unavailable",o))));const f=et(me.value),A=Ge.value>=.1,h=tt(me.value)&&!A,r=K!==f||J!==A||X!==h;if(n&&(W!==x||r||Math.hypot(e-re,i-le)>gt)){const o=W!==x||r||!z.visible;K=f,J=A,X=h,re=e,le=i,W=x,Re(e,i),o&&Xe(!0)}z.visible=n&&L>0}}}export{xe as spans,Rt as streetKit};
