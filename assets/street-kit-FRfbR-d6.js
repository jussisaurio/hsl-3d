const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-fwUUVFvi.js","assets/index-x7CLQyzV.js","assets/three-IEhsUcIu.js","assets/core-bq6CZGIr.js","assets/fleet-buffers-BHxLg-nM.js","assets/street-strips-DtaqybPs.js","assets/kauppatori-B4Rn5kxy.js","assets/surface-BG9W0aKo.js","assets/carriage-materials-KurRai1H.js","assets/index-CjkWk34w.css","assets/departure-board-8kZQdqW0.js","assets/service-notices-ScJyL54-.js","assets/dialog-B1CsjZaQ.js","assets/api-client-Dq2NPLfY.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-BvxLslRQ.js","assets/stop-register-DkifAfH6.js","assets/stop-search-DjhSQcxH.js"])))=>i.map(i=>d[i]);
import{e as ze,_ as Ae,d as ue}from"./three-IEhsUcIu.js";import{a8 as $e,a9 as Me,aa as Ue,ab as Le,ac as ge,h as le}from"./index-x7CLQyzV.js";import{aa as _e,ab as M,cj as ce,ac as fe,a8 as ve,D as pe,ct as De}from"./core-bq6CZGIr.js";import{o as Ie,k as F}from"./street-kit-BqV5XV0r.js";import{l as Pe,t as B}from"./street-strips-DtaqybPs.js";import{a as Ge,w as je,i as Be,b as ye,s as we,e as Re,l as Ce,c as he}from"./kauppatori-B4Rn5kxy.js";import{s as u,m as Oe,l as Te}from"./street-kit-models-Bdw3DRn2.js";import{p as Ve}from"./poster-art-DbMw-dpu.js";import{p as Fe}from"./pavement-C-k-DEnT.js";import"./fleet-buffers-BHxLg-nM.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import"./surface-BG9W0aKo.js";import"./carriage-materials-KurRai1H.js";const Ke=26,U=340,me=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,U],[78,190],[58,190],[62,U],[60,200],[70,240]],$=96e3,be=8,de=256,Ee=64;function We(){const y=new Array(be).fill(-1);let N="";function L(a,d,i){const[h,g]=i.split("|");a.save(),a.translate(512*((d>>1)%2)+446,512*(d>>2)+256*(d&1)+256),a.rotate(-Math.PI/2),a.fillStyle="#000",a.fillRect(0,-1,de,Ee+2),a.fillStyle="#fff",a.textBaseline="middle";const v=(_,R,C)=>{a.font=`600 ${C}px Arial`,a.fillText(_,13,R,de-26)};g?(v(h,20,29),v(g,47,23)):v(h,33,34),a.restore()}return{show(a,d){const i=[];for(const g of a){if(y.includes(g))continue;const v=y.findIndex(_=>!a.includes(_));y[v]=g,i.push(v)}if(!i.length)return;const h=N=y.join();Ue().then(()=>{const g=Le();for(const v of i)L(g,v,d[y[v]]);h===N&&(ge.guideSheet.value.needsUpdate=!0)})},slot:a=>y.indexOf(a)}}const He=()=>new ve({uniforms:{daylight:ue,...he,...Ce,guideSheet:ge.guideSheet},side:pe,vertexShader:`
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
  ${ye}
  ${we}
  ${Re}
  ${Ve}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${u.metal}.)gloss=.42;
if(kind==${u.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${u.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${u.poster}.){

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
if(kind==${u.name}.){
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

if(kind==${u.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${u.leaf}.?.45:kind==${u.cloth}.?.38:0.;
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
if(kind==${u.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${u.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${u.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),Je=new ve({uniforms:{daylight:ue,...he},side:pe,vertexShader:`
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
  ${ye}
  ${we}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${u.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function qe({position:y,facing:N,pigment:L,index:a},d){const i=new De;i.setIndex(new M(a,1)),i.setAttribute("position",new M(y,3)),i.setAttribute("facing",new M(N,4,!0)),i.setAttribute("pigment",new M(L,4,!0));for(const h of["anchor","yaw"])i.setAttribute(h,d.attributes[h]);return i.instanceCount=d.instanceCount,i}async function ct(y,N,L,a){const d=await Ge("/street-kit.bin");if(!d.ok)throw Error("Street kit HTTP "+d.status);const i=await d.arrayBuffer(),{buffer:h,platforms:g,models:v,lamps:_}=await je(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-BzJv4aTG.js",import.meta.url),{type:"module"}),i,[i]),{names:R,keys:C,rows:K}=Ie(h),E=new Set([...C(),...g.keys()]),O=new Map,W={size:E.size,get(e){return g.has(e)?(O.has(e)||O.set(e,[...K(e)??[],...g.get(e)]),O.get(e)):K(e)}},H=We(),P=new _e,G=(e,s,r)=>{const t=new M(s,r,e!=="position");return t.setUsage(ce),P.setAttribute(e,t),t},J=G("position",new Float32Array(3*$),3),q=G("facing",new Int8Array(4*$),4),X=G("pigment",new Uint8Array(4*$),4),Z=G("uv",new Uint16Array(2*$),2),z=new M(new Uint32Array(2.4*$),1);z.setUsage(ce),P.setIndex(z);const p=new fe(P,He());p.name="street-kit",p.frustumCulled=!1,p.layers.enable(1),$e(p),p.visible=!1;const Q=new fe(qe(_,L),Je);await(a==null?void 0:a([p,Q])),Fe(W,le),y.add(p);let A=0,k=0;function xe({points:e,corners:s,count:r},t,n,l,w,c){if(A+r>$||k+s.length>z.array.length)return;const o=Math.cos(w),b=Math.sin(w),I=J.array,x=q.array,j=X.array,ae=Z.array;for(let S=0,f=0;S<r;S++,f+=12){const m=A+S,ne=e[f],ie=e[f+2],se=e[f+3],re=e[f+5];I[3*m]=t+ne*o-ie*b,I[3*m+1]=n+e[f+1],I[3*m+2]=l+ne*b+ie*o,x[4*m]=126*(se*o-re*b),x[4*m+1]=126*e[f+4],x[4*m+2]=126*(se*b+re*o),x[4*m+3]=c,j[4*m]=Math.min(255,255*e[f+6]),j[4*m+1]=Math.min(255,255*e[f+7]),j[4*m+2]=Math.min(255,255*e[f+8]),j[4*m+3]=e[f+9],ae[2*m]=65535*e[f+10],ae[2*m+1]=65535*e[f+11]}for(let S=0;S<s.length;S++)z.array[k+S]=A+s[S];A+=r,k+=s.length}const Y=ze()?.62:1;let ee=1/0,te=1/0,T=-1;const Se={x:0,z:0};let V=null,oe=0,ke;const D=[];function Ne(e,s){D.length=0;for(const t of E){const[n,l]=Pe(t),w=n*B,c=l*B;if(!(e<w-U||s<c-U||e>w+B+U||s>c+B+U||!N(t)))for(const o of W.get(t)){const b=Math.hypot(o.x+w-e,o.z+c-s);b>me[o.kind][1]*Y||(o.y??(o.y=le(o.x+w,o.z+c)+(o.raise??0)),D.push({piece:o,d:b,x:o.x+w,z:o.z+c}))}}D.sort((t,n)=>t.d-n.d);const r=[];for(const{piece:t}of D){if(t.kind!==F.nameplate||r.length===be)continue;const n=t.variant&32767;r.includes(n)||r.push(n)}H.show(r,R),A=k=0;for(const{piece:t,d:n,x:l,z:w}of D){const{kind:c,variant:o,y:b,yaw:I}=t;let x=o;c===F.nameplate?x=H.slot(o&32767):c===F.column&&(x=64+o),xe(v.get(Oe(c,Te(c,o),n<me[c][0]*Y)),l,b,w,I,x)}for(const t of[J,q,X,Z,z]){const n=t===z?k:A*t.itemSize;t.clearUpdateRanges(),n&&(t.addUpdateRange(0,n),t.needsUpdate=!0)}P.setDrawRange(0,k)}return{mesh:p,lamps:Q,update(e,s,r,t){const n=Me(r,330,p.visible,50);if(V=n&&r<60?Object.assign(Se,{x:e,z:s}):null,oe=performance.now(),V&&(ke??(ke=Ae(async()=>{const{cameraBoards:l}=await import("./departures-fwUUVFvi.js");return{cameraBoards:l}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17])).then(({cameraBoards:l})=>l(()=>performance.now()-oe<5e3?V:null)).catch(l=>console.warn("Live displays unavailable",l)))),n&&(T!==t||Math.hypot(e-ee,s-te)>Ke)){const l=T!==t||!p.visible;ee=e,te=s,T=t,Ne(e,s),l&&Be()}p.visible=n&&k>0}}}export{me as spans,ct as streetKit};
