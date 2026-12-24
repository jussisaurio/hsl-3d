const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/departures-Ct7MjWbx.js","assets/stop-reference-4g8QcdtJ.js","assets/departure-board-CCCpGeNy.js","assets/index-Sn65xIFo.js","assets/three-HoNuNNXC.js","assets/core-C_w0crWR.js","assets/fleet-buffers-DlZxEpdy.js","assets/surface-DOSZVC3J.js","assets/kauppatori-BCimmEFt.js","assets/landmarks-CJTgqJ01.js","assets/carriage-materials-mGIbAFnD.js","assets/index-B5sukK0b.css","assets/service-notices-CZMHptTc.js","assets/dialog-B1CsjZaQ.js","assets/api-client-CClATKyq.js","assets/service-notices-xxIEqSX_.css","assets/transit-endpoint-m8xXdlYP.js","assets/stops-C7WZR3_A.js","assets/departure-signs-CyGztqs9.js","assets/boards-B4rMfqSR.js","assets/stop-register-CTsoJhBm.js","assets/stop-search-DUG4Lvjl.js"])))=>i.map(i=>d[i]);
import{i as Ae,_ as $e,j as Me,b as ge}from"./three-HoNuNNXC.js";import{aj as Ue,ak as Le,al as _e}from"./index-Sn65xIFo.js";import{aa as De,ab as M,cq as ce,ac as fe,a8 as ve,D as pe,cu as Ie}from"./core-C_w0crWR.js";import{o as je,k as K}from"./street-kit-BqV5XV0r.js";import{l as Pe,t as R}from"./surface-DOSZVC3J.js";import{b as Be,w as Ge,i as Re,e as ye,f as we,g as Ce,j as Oe,k as he,h as me}from"./kauppatori-BCimmEFt.js";import{g as Ve,s as d,m as Te,l as Fe}from"./street-kit-models-D_EdSCZ_.js";import{p as Ke}from"./poster-art-DbMw-dpu.js";import{g as Ee,b as be}from"./boards-B4rMfqSR.js";import{p as We}from"./pavement-CN-l2w7j.js";import"./fleet-buffers-DlZxEpdy.js";import"/hsl-3d/assets/data-51dd6ba9511be68c851ffe4d.js";import"./landmarks-CJTgqJ01.js";import"./carriage-materials-mGIbAFnD.js";import"./street-life-Hqr1EWd-.js";const Xe=26,U=340,ue=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,U],[78,190],[58,190],[62,U],[60,200],[70,240]],$=96e3,xe=8,de=256,qe=64;function He(){const y=new Array(xe).fill(-1);let N="";function L(a,u,r){const[w,g]=r.split("|");a.save(),a.translate(512*((u>>1)%2)+446,512*(u>>2)+256*(u&1)+256),a.rotate(-Math.PI/2),a.fillStyle="#000",a.fillRect(0,-1,de,qe+2),a.fillStyle="#fff",a.textBaseline="middle";const v=(_,C,O)=>{a.font=`600 ${O}px Arial`,a.fillText(_,13,C,de-26)};g?(v(w,20,29),v(g,47,23)):v(w,33,34),a.restore()}return{show(a,u){const r=[];for(const g of a){if(y.includes(g))continue;const v=y.findIndex(_=>!a.includes(_));y[v]=g,r.push(v)}if(!r.length)return;const w=N=y.join();_e().then(()=>{const g=Ee();for(const v of r)L(g,v,u[y[v]]);w===N&&(be.guideSheet.value.needsUpdate=!0)})},slot:a=>y.indexOf(a)}}const Je=()=>new ve({uniforms:{daylight:ge,...he,...Oe,guideSheet:be.guideSheet},side:pe,vertexShader:`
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
  ${Ce}
  ${Ke}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${d.metal}.)gloss=.42;
if(kind==${d.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${d.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${d.poster}.){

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
if(kind==${d.name}.){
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

if(kind==${d.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${d.leaf}.?.45:kind==${d.cloth}.?.38:0.;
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
if(kind==${d.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${d.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${d.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),Ze=new ve({uniforms:{daylight:ge,...he},side:pe,vertexShader:`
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
if(role==${d.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function Qe({position:y,facing:N,pigment:L,index:a},u){const r=new Ie;r.setIndex(new M(a,1)),r.setAttribute("position",new M(y,3)),r.setAttribute("facing",new M(N,4,!0)),r.setAttribute("pigment",new M(L,4,!0));for(const w of["anchor","yaw"])r.setAttribute(w,u.attributes[w]);return r.instanceCount=u.instanceCount,r}async function gt(y,N,L,a){const u=await Be("/street-kit.bin");if(!u.ok)throw Error("Street kit HTTP "+u.status);const r=await u.arrayBuffer(),{buffer:w,platforms:g,models:v,lamps:_}=await Ge(()=>new Worker(new URL("/hsl-3d/assets/street-kit.worker-ryBXxXSD.js",import.meta.url),{type:"module"}),r,[r]),{names:C,keys:O,rows:E}=je(w),W=new Set([...O(),...g.keys()]),V=new Map,X={size:W.size,get(e){return g.has(e)?(V.has(e)||V.set(e,[...E(e)??[],...g.get(e)]),V.get(e)):E(e)}},q=He(),j=new De,P=(e,s,l)=>{const t=new M(s,l,e!=="position");return t.setUsage(ce),j.setAttribute(e,t),t},H=P("position",new Float32Array(3*$),3),J=P("facing",new Int8Array(4*$),4),Z=P("pigment",new Uint8Array(4*$),4),Q=P("uv",new Uint16Array(2*$),2),z=new M(new Uint32Array(2.4*$),1);z.setUsage(ce),j.setIndex(z);const p=new fe(j,Je());p.name="street-kit",p.frustumCulled=!1,p.layers.enable(1),Ue(p),p.visible=!1;const Y=new fe(Qe(_,L),Ze);await(a==null?void 0:a([p,Y])),We(X,me),y.add(p);let A=0,S=0;function ke({points:e,corners:s,count:l},t,i,h,n,c){if(A+l>$||S+s.length>z.array.length)return;const o=Math.cos(n),b=Math.sin(n),I=H.array,x=J.array,G=Z.array,ne=Q.array;for(let k=0,f=0;k<l;k++,f+=12){const m=A+k,ie=e[f],re=e[f+2],se=e[f+3],le=e[f+5];I[3*m]=t+ie*o-re*b,I[3*m+1]=i+e[f+1],I[3*m+2]=h+ie*b+re*o,x[4*m]=126*(se*o-le*b),x[4*m+1]=126*e[f+4],x[4*m+2]=126*(se*b+le*o),x[4*m+3]=c,G[4*m]=Math.min(255,255*e[f+6]),G[4*m+1]=Math.min(255,255*e[f+7]),G[4*m+2]=Math.min(255,255*e[f+8]),G[4*m+3]=e[f+9],ne[2*m]=65535*e[f+10],ne[2*m+1]=65535*e[f+11]}for(let k=0;k<s.length;k++)z.array[S+k]=A+s[k];A+=l,S+=s.length}const ee=Ae()?.62:1;let te=1/0,oe=1/0,T=-1,B=0;const Se={x:0,z:0};let F=null,ae=0,Ne;const D=[];function ze(e,s){D.length=0;for(const t of W){const[i,h]=Pe(t),n=i*R,c=h*R;if(!(e<n-U||s<c-U||e>n+R+U||s>c+R+U||!N(t)))for(const o of X.get(t)){const b=Math.hypot(o.x+n-e,o.z+c-s);b>ue[o.kind][1]*ee||(o.y??(o.y=me(o.x+n,o.z+c)+(o.raise??0)),D.push({piece:o,d:b,x:o.x+n,z:o.z+c}))}}D.sort((t,i)=>t.d-i.d);const l=[];for(const{piece:t}of D){if(t.kind!==K.nameplate||l.length===xe)continue;const i=t.variant&32767;l.includes(i)||l.push(i)}q.show(l,C),A=S=0;for(const{piece:t,d:i,x:h,z:n}of D){const{kind:c,variant:o,y:b,yaw:I}=t;let x=o;c===K.nameplate?x=q.slot(o&32767):c===K.column&&(x=64+o),ke(v.get(Te(c,Fe(c,o,B),i<ue[c][0]*ee)),h,b,n,I,x)}for(const t of[H,J,Z,Q,z]){const i=t===z?S:A*t.itemSize;t.clearUpdateRanges(),i&&(t.addUpdateRange(0,i),t.needsUpdate=!0)}j.setDrawRange(0,S)}return{mesh:p,lamps:Y,update(e,s,l,t){const i=Le(l,330,p.visible,50);F=i&&l<60?Object.assign(Se,{x:e,z:s}):null,ae=performance.now(),F&&(Ne??(Ne=$e(async()=>{const{cameraBoards:n}=await import("./departures-Ct7MjWbx.js");return{cameraBoards:n}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])).then(({cameraBoards:n})=>n(()=>performance.now()-ae<5e3?F:null)).catch(n=>console.warn("Live displays unavailable",n))));const h=Ve(Me.value);if(i&&(T!==t||B!==h||Math.hypot(e-te,s-oe)>Xe)){const n=T!==t||B!==h||!p.visible;B=h,te=e,oe=s,T=t,ze(e,s),n&&Re(!0)}p.visible=i&&S>0}}}export{ue as spans,gt as streetKit};
