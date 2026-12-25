const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-BsvHON4A.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-bKtkCUPs.js","assets/index-D9QO62Is.js","assets/three-DQpZF1x4.js","assets/core-BRgaDBVu.js","assets/fleet-buffers-DwHHJqy_.js","assets/coach-BDmE-_2G.js","assets/vehicle-datum-B3h6v1bo.js","assets/kauppatori-BoPMwf96.js","assets/portrait-sheet-BYQeQoC4.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/service-notices-yeFdx9k-.js","assets/dialog-B1CsjZaQ.js","assets/api-client-Dh_oexyt.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-BhOwg0Wb.js","assets/stops-CEBOaCUK.js","assets/departure-signs-CyGztqs9.js","assets/boards-x9aVcUMg.js","assets/stop-register-Ccxcw9sg.js","assets/stop-search-DotYTLE1.js"])))=>i.map(i=>d[i]);
import{n as De,_ as Pe,h as Be,g as Ce,b as ye}from"./three-DQpZF1x4.js";import{aR as Re,aS as je,af as Ge}from"./index-D9QO62Is.js";import{aa as Te,ab as R,cn as de,ac as me,ci as Ve,a8 as be,D as xe,ct as Fe}from"./core-BRgaDBVu.js";import{k as z,o as Ke}from"./street-kit-oMvZHSXH.js";import{b as Oe,w as Ee,i as We,e as Se,f as ze,g as qe,j as He,k as Ne,C as Xe,t as O,h as ge}from"./kauppatori-BoPMwf96.js";import{g as Je,s as b,a as Ze,m as Qe,l as Ye}from"./street-kit-models-fc2ejKZr.js";import{p as et}from"./poster-art-DbMw-dpu.js";import{g as tt,b as Me}from"./boards-x9aVcUMg.js";import{p as nt,a as ot}from"./pavement-DaVXHWCb.js";import"./fleet-buffers-DwHHJqy_.js";import"./coach-BDmE-_2G.js";import"./vehicle-datum-B3h6v1bo.js";import"/hsl-3d/assets/data-525db12398d718cfcc763554.js";import"./portrait-sheet-BYQeQoC4.js";import"./face-shape-hNAYFYEM.js";import"./street-life-CqPZC9zx.js";const pe=50,at=256,it=7,ve=2;Object.values(z).filter(n=>n>=z.carpet||[z.bench,z.bin,z.rack].includes(n)).flatMap(n=>Array.from({length:n===z.rack?16:4},(f,h)=>({kind:n,variant:h})));const st=.06,rt=-.6;function lt(n){const f=n.length/it,h=[];for(let t=0,u=0;t<f;t++){u+=n[t]|n[f+t]<<8;const s=u/pe,m=(n[2*f+t]|n[3*f+t]<<8)/pe,d=n[4*f+t]*2*Math.PI/at,l=n[5*f+t],x=n[6*f+t];if(l===z.porch){h.push({x:s,z:m,yaw:d,kind:l,variant:x&3,raise:rt+st*(x>>2)});continue}if(l!==z.hedge){h.push({x:s,z:m,yaw:d,kind:l,variant:x});continue}const j=Math.cos(d),G=Math.sin(d),E=x&3;for(let M=0;M<=x>>2;M++)h.push({x:s+j*M*ve,z:m+G*M*ve,yaw:d,kind:l,variant:E&1|(M&1)<<1})}return h}const ct=26,_=340,he=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,_],[78,190],[58,190],[62,_],[60,200],[70,240],[40,170],[40,150],[40,170],[45,220],[45,220],[50,260],[30,130],[28,200],[36,170],[55,280],[45,220],[40,300],[36,230],[36,170],[45,230],[32,130],[36,230]],C=96e3,ke=8,we=256,ft=64;function ut(){const n=new Array(ke).fill(-1);let f="";function h(t,u,s){const[m,d]=s.split("|");t.save(),t.translate(512*((u>>1)%2)+446,512*(u>>2)+256*(u&1)+256),t.rotate(-Math.PI/2),t.fillStyle="#000",t.fillRect(0,-1,we,ft+2),t.fillStyle="#fff",t.textBaseline="middle";const l=(x,j,G)=>{t.font=`600 ${G}px Arial`,t.fillText(x,13,j,we-26)};d?(l(m,20,29),l(d,47,23)):l(m,33,34),t.restore()}return{show(t,u){const s=[];for(const d of t){if(n.includes(d))continue;const l=n.findIndex(x=>!t.includes(x));n[l]=d,s.push(l)}if(!s.length)return;const m=f=n.join();Ge().then(()=>{const d=tt();for(const l of s)h(d,l,u[n[l]]);m===f&&(Me.guideSheet.value.needsUpdate=!0)})},slot:t=>n.indexOf(t)}}const dt=()=>new be({uniforms:{daylight:ye,...Ne,...He,guideSheet:Me.guideSheet},side:xe,vertexShader:`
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
  ${Se}
  ${ze}
  ${qe}
  ${et}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${b.metal}.)gloss=.42;
if(kind==${b.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${b.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${b.poster}.){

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
if(kind==${b.name}.){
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

if(kind==${b.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${b.leaf}.?.45:kind==${b.cloth}.?.38:0.;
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
if(kind==${b.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${b.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${b.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),mt=new be({uniforms:{daylight:ye,...Ne},side:xe,vertexShader:`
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
  ${Se}
  ${ze}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${b.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function gt({position:n,facing:f,pigment:h,index:t},u){const s=new Fe;s.setIndex(new R(t,1)),s.setAttribute("position",new R(n,3)),s.setAttribute("facing",new R(f,4,!0)),s.setAttribute("pigment",new R(h,4,!0));for(const m of["anchor","yaw"])s.setAttribute(m,u.attributes[m]);return s.instanceCount=u.instanceCount,s}async function Lt(n,f,h,t,u){const s=await Oe("/street-kit.bin");if(!s.ok)throw Error("Street kit HTTP "+s.status);const m=await s.arrayBuffer(),{buffer:d,platforms:l,models:x,lamps:j}=await Ee(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-BqBTzXz-.js",import.meta.url),{type:"module"}),m,[m]),{names:G,keys:E,rows:M}=Ke(d),W=new Set([...E(),...l.keys()]),V=new Map,L=new Map,J={size:W.size,get(e){return!l.has(e)&&!L.has(e)?M(e):(V.has(e)||V.set(e,[...M(e)??[],...l.get(e)??[],...L.has(e)?lt(L.get(e)):[]]),V.get(e))}},Z=ut(),T=new Te,F=(e,r,g)=>{const w=new R(r,g,e!=="position");return w.setUsage(de),T.setAttribute(e,w),w},Q=F("position",new Float32Array(3*C),3),Y=F("facing",new Int8Array(4*C),4),ee=F("pigment",new Uint8Array(4*C),4),te=F("uv",new Uint16Array(2*C),2),I=new R(new Uint32Array(2.4*C),1);I.setUsage(de),T.setIndex(I);const S=new me(T,dt());S.name="street-kit",S.frustumCulled=!1;const{center:Ae}=T.boundingSphere=new Ve(void 0,_);S.layers.enable(1),Re(S),S.visible=!1;const ne=new me(gt(j,h),mt);await(t==null?void 0:t([S,ne])),nt(J,ge),n.add(S);let D=0,U=0;function $e({points:e,corners:r,count:g},w,i,c,N,y){if(D+g>C||U+r.length>I.array.length)return;const o=Math.cos(N),a=Math.sin(N),k=Q.array,B=Y.array,A=ee.array,re=te.array;for(let $=0,p=0;$<g;$++,p+=12){const v=D+$,le=e[p],ce=e[p+2],fe=e[p+3],ue=e[p+5];k[3*v]=w+le*o-ce*a,k[3*v+1]=i+e[p+1],k[3*v+2]=c+le*a+ce*o,B[4*v]=126*(fe*o-ue*a),B[4*v+1]=126*e[p+4],B[4*v+2]=126*(fe*a+ue*o),B[4*v+3]=y,A[4*v]=Math.min(255,255*e[p+6]),A[4*v+1]=Math.min(255,255*e[p+7]),A[4*v+2]=Math.min(255,255*e[p+8]),A[4*v+3]=e[p+9],re[2*v]=65535*e[p+10],re[2*v+1]=65535*e[p+11]}for(let $=0;$<r.length;$++)I.array[U+$]=D+r[$];D+=g,U+=r.length}const oe=De()?.62:1;let ae=1/0,ie=1/0,q=-1,K=0,H=!1;const Ue={x:0,z:0};let X=null,se=0,_e;const P=[];function Le(e){const r=u==null?void 0:u(e);L.get(e)!==r&&(r?(L.set(e,r),W.add(e)):L.delete(e),V.delete(e),ot(e))}function Ie(e,r){var w;P.length=0;for(const i of W){const[c,N]=Xe(i),y=c*O,o=N*O;if(!(e<y-_||r<o-_||e>y+O+_||r>o+O+_||!f(i)))for(const a of J.get(i)){const k=Math.hypot(a.x+y-e,a.z+o-r);k>he[a.kind][1]*oe||!Ze(a.kind,K,H)||(a.y??(a.y=ge(a.x+y,a.z+o)+(a.raise??0)),P.push({piece:a,d:k,x:a.x+y,z:a.z+o}))}}P.sort((i,c)=>i.d-c.d);const g=[];for(const{piece:i}of P){if(i.kind!==z.nameplate||g.length===ke)continue;const c=i.variant&32767;g.includes(c)||g.push(c)}Z.show(g,G),D=U=0,Ae.set(e,((w=P[0])==null?void 0:w.piece.y)??0,r);for(const{piece:i,d:c,x:N,z:y}of P){const{kind:o,variant:a,y:k,yaw:B}=i;let A=a;o===z.nameplate?A=Z.slot(a&32767):o===z.column&&(A=64+a),$e(x.get(Qe(o,Ye(o,a,K),c<he[o][0]*oe)),N,k,y,B,A)}for(const i of[Q,Y,ee,te,I]){const c=i===I?U:D*i.itemSize;i.clearUpdateRanges(),c&&(i.addUpdateRange(0,c),i.needsUpdate=!0)}T.setDrawRange(0,U)}return{mesh:S,yard:Le,lamps:ne,update(e,r,g,w){const i=je(g,330,S.visible,50);X=i&&g<60?Object.assign(Ue,{x:e,z:r}):null,se=performance.now(),X&&(_e??(_e=Pe(async()=>{const{cameraBoards:o}=await import("./departures-BsvHON4A.js");return{cameraBoards:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22])).then(({cameraBoards:o})=>o(()=>performance.now()-se<5e3?X:null)).catch(o=>console.warn("Live displays unavailable",o))));const c=Je(Be.value),N=Ce.value>=.1,y=K!==c||H!==N;if(i&&(q!==w||y||Math.hypot(e-ae,r-ie)>ct)){const o=q!==w||y||!S.visible;K=c,H=N,ae=e,ie=r,q=w,Ie(e,r),o&&We(!0)}S.visible=i&&U>0}}}export{he as spans,Lt as streetKit};
