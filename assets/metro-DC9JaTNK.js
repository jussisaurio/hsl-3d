const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/surface-platforms-DmrLs4SK.js","assets/core-DWkOksyo.js","assets/kauppatori-gpjJDfpT.js","assets/three-D0BUVBJE.js","assets/coach-_CHf2vE4.js","assets/index-BFTbFaij.js","assets/fleet-buffers-BQ71bzTE.js","assets/vehicle-datum-BI5ijPIe.js","assets/portrait-sheet-BpZjR3DO.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/street-life-CqPZC9zx.js","assets/hall-folk-91wtwc27.js","assets/walk-cycle-c1m8wUe-.js","assets/street-random-BXc0GSDN.js","assets/footpath-DLmjrVH7.js"])))=>i.map(i=>d[i]);
import{s as X,_ as qe,b as _e}from"./three-D0BUVBJE.js";import{az as xe,ax as ye,aj as Ve,a8 as se,V as le,a9 as te,D as ie,ac as K,U as $e,I as Te,K as Oe,L as Pe,aa as re,an as G,cF as we,cm as Ce,M as je,co as be,ci as Ee,B as Be,f as Ne,cH as Ge,cI as De,cj as Ue,g as Re}from"./core-DWkOksyo.js";import{b as M,m as Y}from"./metro-D1B_8gBc.js";import{bN as E,bO as Me,c3 as O,c8 as We,c9 as Z,ca as j,cb as He,aQ as Qe,cc as Xe,bQ as ne,cd as Ye,ce as Ze,cf as Ke,cg as Je,ch as et,ci as tt}from"./index-BFTbFaij.js";import{a5 as nt,b as at,d as ot,e as st,h as ae,g as it}from"./kauppatori-gpjJDfpT.js";import{l as fe,u as rt}from"./metro-cabin-CRES1llA.js";import{b as he}from"./coach-_CHf2vE4.js";import{b as de}from"./vehicle-datum-BI5ijPIe.js";import{i as ct,n as lt}from"./fleet-buffers-BQ71bzTE.js";import{b as ft}from"./metro-model-CWImmISu.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./portrait-sheet-BpZjR3DO.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-B4YrG34d.js";import"./commuters-CVrDjBnM.js";const ht=110,ue=220,dt=150;function ze(r,a){const n=a.v.x-r.v.x,o=a.v.z-r.v.z,s=r.v.angle*Math.PI/180;return Math.hypot(n,o)*Math.sign(n*Math.sin(s)-o*Math.cos(s))}const me=(r,a,n)=>r.v.line===a.v.line&&r.v.to===a.v.to&&Math.abs(ze(r,a))<n;function ut(r,a){for(const n of r){const{twin:o}=n;o&&!(r.includes(o)&&me(n,o,ue))&&(n.twin=o.twin=void 0)}for(let n=0;n<r.length;n++)for(let o=n+1;o<r.length&&!r[n].twin;o++)!r[o].twin&&me(r[n],r[o],ht)&&(r[n].twin=r[o],r[o].twin=r[n]);for(const n of r){const{v:o,twin:s,s:h}=n,l=Math.hypot(o.x-n.x,o.z-n.z),e=!(l<ue),f=s?ze(n,s)/2:e?0:n.shift;n.shift=e?f:n.shift+(f-n.shift)*-Math.expm1(-l/dt),n.x=o.x,n.z=o.z,n.at=h+n.shift,n.drawn=!s||o===a||s.v!==a&&o.id<s.v.id}}const N=1.5,H=512,_={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function ce(){const r=[[M.wall,M.bed],[M.wall,.6],[M.wall,1.3],[M.wall,1.95]];for(let a=0;a<=14;a++){const n=Math.PI*a/14;r.push([M.wall*Math.cos(n),M.spring+(M.crown-M.spring)*Math.sin(n)])}return r.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,M.bed]),r}function mt(){const r=[],a=(e,f,p,w=0,v=Math.hypot(f[0]-e[0],f[1]-e[1]),x)=>r.push({a:e,b:f,kind:p,u0:w,u1:v,normals:x}),n=ce(),o=n.map((e,f)=>{const p=n[Math.max(0,f-1)],w=n[Math.min(n.length-1,f+1)],v=Math.hypot(w[0]-p[0],w[1]-p[1]);return[(p[1]-w[1])/v,(w[0]-p[0])/v]});let s=0;for(let e=1;e<n.length;e++){const f=Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);a(n[e-1],n[e],_.rock,s,s+f,[o[e-1],o[e]]),s+=f}a([-2.75,M.bed],[M.wall,M.bed],_.bed,-2.75,M.wall),a([-2.75-.2,.32],[-2.1,.32],_.bench),a([-2.1,.32],[-2.1,M.bed],_.bench,.65,1.25);for(const e of[-.762,.762])a([e-.036,0],[e+.036,0],_.steel,1,1.07),a([e-.036,-.17],[e-.036,0],_.steel),a([e+.036,0],[e+.036,-.17],_.steel),a([e-.12,M.bed+.04],[e+.12,M.bed+.04],_.steel,0,.2);a([1.54,.12],[1.68,.12],_.guard),a([1.54,-.14],[1.54,.12],_.guard),a([1.68,.12],[1.68,-.14],_.guard);for(const[e,f]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const p of f){const w=e*(M.wall-.2),v=.032;a([w,p-v],[w-e*v,p],_.cable,p,p),a([w-e*v,p],[w,p+v],_.cable,p,p)}const{side:h,height:l}=M.lamp;for(const e of[1,-1])a([e*h,l-.07],[e*(h-.09),l],_.lamp,0,.5),a([e*(h-.09),l],[e*h,l+.07],_.lamp,.5,1);return r}function pt(r){const a=mt(),n=[],o=[],s=[];for(const{a:l,b:e,kind:f,u0:p,u1:w,normals:v}of a){const x=Math.hypot(e[0]-l[0],e[1]-l[1]),i=n.length/3,g=[(l[1]-e[1])/x,(e[0]-l[0])/x],[d,y]=v??[g,g];for(let u=0;u<r;u++)for(const[t,c,m]of[[l,p,d],[e,w,y]])n.push(t[0],t[1],u),o.push(m[0],m[1],f,c);for(let u=0;u<r-1;u++){const t=i+2*u;s.push(t,t+1,t+2,t+2,t+1,t+3)}}const h=new re;return h.setAttribute("position",new G(n,3)),h.setAttribute("shape",new G(o,4)),h.setIndex(s),h}const vt=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${M.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(M.lamp.side-.12).toFixed(2)}:-${(M.lamp.side-.12).toFixed(2)},${M.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,gt=`
precision highp sampler2D;
attribute vec4 shape;
uniform sampler2D way;
uniform float first,lid;
uniform vec2 reach;
uniform vec2 ends;     // where the rock begins and ends, between two rings
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
float hash(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
float swell(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${N.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${H}.));
vec4 p=texelFetch(way,ivec2(slot,0),0),d=texelFetch(way,ivec2(slot,1),0);
vec2 o=position.xy;
kind=shape.z;

if(kind<.5){
float lump=swell(vec2(s*.42,shape.w*.9))+.5*swell(vec2(s*1.1+7.,shape.w*2.1));
o+=shape.xy*(.02-.2*lump)*step(.3,position.y);
}

if(kind>4.5&&kind<5.5){float t=fract(s/6.);o.y-=.3*t*(1.-t)*(.6+.8*hash(vec2(floor(s/6.),shape.w)));}

o.y=min(o.y,lid);
vec3 right=vec3(-d.z,0.,d.x);
vec3 world=p.xyz+d.xyz*(s-k*${N.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,xt=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${vt}

vec2 wide,across,down;


vec4 tile(vec2 p,vec2 f){
vec2 a=across*f,b=down*f;
a.x+=a.x<0.?-smear*f.x:smear*f.x;
return textureGrad(grain,p*f,a,b);
}

float stripe(float s,float pitch,float half_){
float w=max(wide.x,.004),d=abs(fract(s/pitch+.5)-.5)*pitch;
return clamp((half_+.5*w-d)/w,0.,1.)*min(1.,2.*half_/w+step(w,2.*half_));
}
void main(){
across=dFdx(q);
down=dFdy(q);
wide=abs(across)+abs(down)+vec2(smear,0.);
vec3 n=normalize(N),v=normalize(V),c;
float shine=0.,shade=1.;
if(kind<.5){

vec4 fine=tile(q,vec2(1./TILE)),large=tile(q+3.,vec2(.21/TILE));
float h=.85*(fine.r-.5)+.6*(large.r-.5)+.2*(tile(q,vec2(.03,1.1)/TILE).r-.5)*smoothstep(.02,.12,smear);
vec2 slope=(fine.gb-.5)*3.6+(large.gb-.5)*1.6;
vec3 up=vec3(-n.y,n.x,0.);
n=normalize(n-up*slope.y-vec3(0.,0.,1.)*slope.x);

shade=clamp(.8+2.6*h,.18,1.3);

float wet=smoothstep(.58,.74,large.a);
c=vec3(.33,.315,.295)*(.8+.7*h);
c*=1.-.38*wet;
shine=.05+.3*wet;

c*=mix(vec3(.55,.5,.46),vec3(1.),smoothstep(-.2,2.2,at.y));
}else if(kind<1.5){
float x=abs(q.y);
c=vec3(.25,.24,.225)*(.85+.5*(tile(q,vec2(1.3/TILE)).r-.5));

c=mix(c,vec3(.34,.33,.31),stripe(q.x,.75,.14)*step(abs(x-.762),.32));
c*=1.-.6*(1.-smoothstep(.1,.16,x));
c*=mix(vec3(.62,.5,.4),vec3(1.),smoothstep(.1,.5,abs(x-.762)));
shade=.55+.45*smoothstep(1.6,2.4,x);
}else if(kind<2.5){
c=vec3(.36,.35,.33)*(.9+.4*(tile(q,vec2(1.3/TILE)).r-.5));
c*=1.-.5*stripe(q.x,1.,.008);
}else if(kind<3.5){
c=q.y>=1.?vec3(.5,.51,.53):vec3(.12,.075,.05);
shine=q.y>=1.?.9:.05;
}else if(kind<4.5)c=vec3(.42,.33,.12);
else if(kind<5.5){
c=mix(vec3(.045),vec3(.3,.31,.32),stripe(q.x,6.,.03));
shine=.12;
}else{

float shift=at.x>0.?.25:.75,w=max(smear,.01),d=abs(fract(q.x/every-shift+.5)-.5)*every;
float lit=clamp((.62+.5*w-d)/w,0.,1.)*min(1.,1.24/w);


if(lit<.004)c=vec3(.1);else{
gl_FragColor=vec4(min(vec3(1.),pow(lampTint*(.3+1.9*lit),vec3(1./2.2)))*mix(.55,1.,min(1.,lit*2.)),1.);
return;
}
}
vec3 light=tunnelLight(at,n);

float along=at.z-train.x,beside=1.-smoothstep(train.y-1.5,train.y+1.5,abs(along));
float side=max(0.,abs(at.x)-1.5);
float pane=.72+.28*smoothstep(-.35,.35,cos(along*2.992));
light+=train.z*beside*pane*vec3(1.,.83,.62)*.30*exp(-pow((at.y-2.15)/.95,2.))*max(0.,abs(n.x)*.85+.15)*smoothstep(0.,.6,side);
float ahead=along-train.y;
if(ahead>0.)light+=train.w*vec3(.95,.97,1.)*26./(60.+ahead*ahead)*(.25+max(0.,-n.z))*exp(-pow((at.y-1.)/3.,2.));

light*=1.-.8*beside*(1.-smoothstep(.2,1.1,at.y))*step(abs(at.x),2.2);
c=c*light*shade+shine*light*pow(max(0.,1.-abs(dot(v,n))),3.)*.5;

float away=length(V);
c=mix(vec3(.004,.0042,.0045),c,exp(-away*.0065))*gain;
c=c/(1.+c*.35);
gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}`,yt=8,L=256;let V;function wt(){if(V)return V;const r=new Float32Array(L*L),a=new Uint8Array(L*L*4);function n(l,e,f,p,w){const v=Float32Array.from({length:e*f},(x,i)=>{const g=Math.sin(i*127.1+w*311.7)*43758.5453;return g-Math.floor(g)-.5});for(let x=0;x<L;x++)for(let i=0;i<L;i++){const g=i*e/L,d=x*f/L,y=Math.floor(g),u=Math.floor(d),t=(g-y)**2*(3-2*(g-y)),c=(d-u)**2*(3-2*(d-u)),m=(y+1)%e,b=(u+1)%f*e,A=u*e;l[x*L+i]+=p*((v[A+y]*(1-t)+v[A+m]*t)*(1-c)+(v[b+y]*(1-t)+v[b+m]*t)*c)}}for(let l=0,e=6,f=7,p=.5;l<5;l++,e*=2,f*=2,p*=.62)n(r,e,f,p,l+1);const o=new Float32Array(L*L);n(o,5,4,.7,11),n(o,13,11,.3,12);const s=(l,e)=>r[(e&L-1)*L+(l&L-1)],h=l=>Math.max(0,Math.min(255,Math.round(255*(.5+l))));for(let l=0;l<L;l++)for(let e=0;e<L;e++){const f=(l*L+e)*4;a.set([h(s(e,l)*.8),h((s(e+1,l)-s(e-1,l))*1.2),h((s(e,l+1)-s(e,l-1))*1.2),h(o[l*L+e])],f)}return V=new xe(a,L,L,ye,$e),V.wrapS=V.wrapT=Te,V.magFilter=Oe,V.minFilter=Pe,V.generateMipmaps=!0,V.anisotropy=8,V.needsUpdate=!0,V}const T=[0,0],R=[0,0];function ke(r){const a=new Float32Array(H*2*4),n=new xe(a,H,2,ye,Ve),o={way:{value:n},first:{value:0},lid:{value:99},reach:{value:new te(0,1e6)},ends:{value:new te(0,1e6)},train:{value:new le(0,0,0,0)},mouth:{value:new le(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:wt()}},s=new se({defines:{MOVES:1,TILE:yt.toFixed(1)},side:ie,uniforms:o,vertexShader:gt,fragmentShader:xt}),h=new K(pt(r),s),l=h.position;h.frustumCulled=!1,h.name="Metro tunnel";let e,f=0,p=-1;function w(i,g){const d=g*N,y=g%H*4;E(i,d-.5,T),E(i,d+.5,R);const u=R[0]-T[0],t=R[1]-T[1],c=Math.hypot(u,t)||1;a.set([(T[0]+R[0])/2-l.x,Me(i,d),(T[1]+R[1])/2-l.z,0],y),a.set([u/c,0,t/c,0],y+H*4)}function v(i,g,d,y,u){const t=Math.max(0,Math.floor((g-d)/N)),c=Math.min(Math.floor(i.length/N),t+r-1);E(i,g,T),(e!==i||t>p||c<f||Math.hypot(T[0]-l.x,T[1]-l.z)>1500)&&(l.set(Math.round(T[0]),0,Math.round(T[1])),e=i,f=t,p=t-1);let m=!1;for(let b=p+1;b<=c;b++,m=!0)w(i,b);for(let b=f-1;b>=t;b--,m=!0)w(i,b);f=t,p=c,m&&(n.needsUpdate=!0),o.first.value=t,o.reach.value.set(Math.max(t,Math.floor(y/N)),Math.min(c,Math.ceil(u/N))),o.ends.value.set(y,u)}function x(){h.removeFromParent(),h.geometry.dispose(),n.dispose(),s.dispose()}return{mesh:h,uniforms:o,place:v,dispose:x}}function bt(){const o=[],s=[[-7,-2],[7,-2],[7,9],[-7,9]];s.forEach(([e,f],p)=>{const[w,v]=s[(p+1)%4];o.push(e,f,0,w,v,0,e,f,-90,e,f,-90,w,v,0,w,v,-90)});for(const e of[0,1,2,0,2,3])o.push(...s[e],-90);const h=new re().setAttribute("position",new G(o,3)),l=new K(h,new we({side:ie,toneMapped:!1}));return l.name="End of the tunnel",l.frustumCulled=!1,l}const pe=Y.length/2,Mt=260,ve=130,zt=2e4,kt=1.1;function Ft(r,a){var l;const{mouths:n}=r;let o=((l=n[0])==null?void 0:l.into)===!1||!n.length&&Z(r,a)===j.tunnel?0:1/0,s;function h(e,f){const p=Math.min(e>0?a-e:1/0,f<r.length?f-a:1/0);(!s||p>s.into)&&(s={from:e,to:f,into:p,mouth:e>0&&(f>=r.length||a-e<f-a)?e:f<r.length?f:-1e5})}for(const e of n)e.into?o=e.s:(h(o,e.s),o=1/0);return o<1/0&&h(o,r.length),s}const J=[0,0],W=[0,0],ee=[0,0];function At(r,a){E(r,a-12,J),E(r,a,W),E(r,a+12,ee);const n=W[0]-J[0],o=W[1]-J[1],s=ee[0]-W[0],h=ee[1]-W[1];return(n*h-o*s)/(Math.hypot(n,o)*Math.hypot(s,h)||1)/12}function St({clock:r=()=>performance.now()}={}){let a,n,o=-1/0,s,h=1;const l=[],e={};function f(i){return O.deep=!1,O.portal=1/0,O.ride=void 0,s=void 0,h=1,fe(1,0,0),a&&i-o>zt&&(a.dispose(),n.geometry.dispose(),n.material.dispose(),a=n=void 0,l.length=0),!1}function p(i,g,d,y){if(!s||s.id!==i||s.track!==g||Math.abs(d-s.s)>60)return s={id:i,track:g,s:d,now:y,speed:0,effort:0,fresh:!0},1;const u=Math.min(.25,(y-s.now)/1e3);if(u<=0)return 0;const t=(d-s.s)/u,c=s.speed;s.speed=s.fresh?t:c+(t-c)*-Math.expm1(-u/.12);const m=s.fresh?0:(s.speed-c)/u;return s.effort+=(m-s.effort)*-Math.expm1(-u/.35),Object.assign(s,{s:d,now:y,fresh:!1}),u}function w(i,g,d,y){var k;const u=r();if(!i)return f(u);const{track:t,s:c}=i,m=y(i),b=p(g.id,t,c,u),A=c-(d.x-m.x)*Math.sin(m.yaw)-(d.z-m.z)*Math.cos(m.yaw),z=Ft(t,A),I=(z==null?void 0:z.into)??-1/0;I>-700&&!a&&(a=ke(Mt),n=bt(),l.push(a.mesh,n)),O.deep=I>((z==null?void 0:z.mouth)===(z==null?void 0:z.to)?3:0),O.portal=Math.abs(I);const P=I>0?0:1;h+=Math.sign(P-h)*Math.min(Math.abs(P-h),b/1.1);const $=Math.min(30,Math.max(0,s.speed))/120;if(fe(h,c,$),a&&I>-700){o=u;const{uniforms:q}=a;if(a.place(t,A,ve,z.from,z.to),q.train.value.set(c,pe,1,1),q.smear.value=$,q.gain.value=1-.5*h,v(q.mouth.value,z.mouth),n.visible=O.portal<ve+160,n.visible&&z.mouth>0){const C=y({track:t,s:z.mouth});n.position.set(C.x,C.y,C.z),n.rotation.y=C.yaw+(z.mouth===z.from?Math.PI:0);const U=X.dayMix.value;n.material.color.setRGB(.04+.9*U,.05+.9*U,.08+.9*U),y(i)}}return O.ride=Object.assign(e,{id:g.id,inside:!0,speed:Math.max(0,s.speed),effort:s.effort,bend:At(t,A),tunnel:Math.min(1,Math.max(0,.5+I/12)),hall:0,walls:I>0?kt:0,portal:O.portal,doors:0,closing:!1,next:(k=We(t,c))==null?void 0:k.name,crowd:0}),O.deep}function v(i,g){const[d,y,u]=X.skyLight.value,t=X.dayMix.value;i.set(g,.01+1.5*d*t,.012+1.5*y*t,.018+1.5*u*t)}function x(i){v(i.mouth.value,i.mouth.value.x),i.gain.value=1-.5*X.dayMix.value,s?i.train.value.set(s.s,pe,1,1):i.train.value.z=i.train.value.w=0}return{update:w,dimmed:x,parts:l}}const F={ballast:0,concrete:1,steel:2,guard:3,grass:4},S=(r,a,n)=>[r.x-r.az*a,r.y+n,r.z+r.ax*a];function D(r,a){const n=E(r,a,[0,0]),o=E(r,a+1,[0,0]),s=o[0]-n[0],h=o[1]-n[1],l=Math.hypot(s,h)||1;return{x:n[0],z:n[1],ax:s/l,az:h/l,y:Me(r,a),s:a,way:Z(r,a)}}function Fe(r,{s:a,into:n}){const{x:o,y:s,z:h}=D(r,a+(n?Q:-Q));return Math.max(4.4,Math.min(5.35,ae(o,h)-s))}function It(){const r=[],a=[],n=[];function o(f,p,w,v,x,i,g,d,y){r.push(...f,...p,...w,...w,...p,...v),a.push(i,d,g,d,i,y,i,y,g,d,g,y);for(let u=0;u<6;u++)n.push(x)}function s(f,p,w,v,x,i,g,d,y=F.concrete){const u=(t,c,m)=>[f+(v*d*m-x*i*t)/2,p+g*c,w+(x*d*m+v*i*t)/2];for(const[t,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=t?[t,t]:[-c,c],b=t?[t,-t]:[c,c];o(u(m[0],0,m[1]),u(b[0],0,b[1]),u(m[0],1,m[1]),u(b[0],1,b[1]),y,0,t?d:i,0,g)}o(u(1,1,-1),u(1,1,1),u(-1,1,-1),u(-1,1,1),y,0,d,0,i)}const h={side:3.35,foot:-3};function l(f,{s:p,into:w}){const v=D(f,p),x=D(f,p+(w?Q:-Q)),i=Fe(f,{s:p,into:w}),g=ce().map(([u,t])=>[u,Math.min(t,i-.35)]),d=g.map(([u,t],c)=>{if(t<=M.bed)return[Math.sign(u)*h.side,h.foot];if(t<=M.spring)return[Math.sign(u)*h.side,t];const m=Math.max(Math.abs(u)/h.side,(t-M.spring)/(i-M.spring));return[u/m,M.spring+(t-M.spring)/m]});for(let u=1;u<g.length;u++){const[t,c,m,b]=[d[u-1],d[u],g[u-1],g[u]];o(S(v,...t),S(v,...c),S(v,...m),S(v,...b),F.concrete,t[0],c[0],t[1],m[1])}o(S(v,-3.35,h.foot),S(v,h.side,h.foot),S(v,-2.75,M.bed),S(v,M.wall,M.bed),F.concrete,0,6,0,2);const y=(u,t,c,m)=>o(S(v,u,t),S(x,u,t),S(v,c,m),S(x,c,m),F.concrete,0,Q,0,Math.hypot(c-u,m-t));y(h.side,h.foot,h.side,i),y(h.side,i,-3.35,i),y(-3.35,i,-3.35,h.foot)}for(const f of ne.slice(0,2)){const p=[],w=x=>x.way===j.ground||x.way===j.raised;for(let x=6;x<f.length-6;x+=10)p.push(D(f,x));for(const x of f.mouths)l(f,x);const v=(x,i,g)=>{const d=S(x,i,0);return g?S(x,i,-1.5):(d[1]=Math.min(d[1]-.3,ae(d[0],d[2])-.3),d)};for(let x=1;x<p.length;x++){const i=p[x-1],g=p[x];if(!w(i)&&!w(g))continue;const d=i.way===j.raised||g.way===j.raised,y=(m,b,A,z,I,P=m,$=A)=>o(S(i,m,b),S(g,m,b),S(i,A,z),S(g,A,z),I,i.s,g.s,P,$);y(2.15,-.2,-2.15,-.2,F.ballast);for(const m of[-.762,.762])y(m+.036,0,m-.036,0,F.steel),y(m+.036,-.17,m+.036,0,F.steel),y(m-.036,0,m-.036,-.17,F.steel);y(1.68,.12,1.54,.12,F.guard),y(1.68,-.2,1.68,.12,F.guard),y(1.54,.12,1.54,-.12,F.guard);for(const m of[2.15,-2.15]){const b=m*(d?1:2.1),A=v(i,b,d),z=v(g,b,d),I=[S(i,m,-.2),S(g,m,-.2)];m>0?o(A,z,I[0],I[1],d?F.concrete:F.grass,i.s,g.s,0,1.4):o(I[0],I[1],A,z,d?F.concrete:F.grass,i.s,g.s,0,1.4)}if(!d){for(const[m,b]of[[i,p[x-2]],[g,p[x+1]]])(b==null?void 0:b.way)===j.raised&&o(v(m,4.515,!1),v(m,-4.515,!1),S(m,2.15,-.2),S(m,-2.15,-.2),F.concrete,0,9,0,4);continue}if(y(-2.15,-1.5,2.15,-1.5,F.concrete),y(2.15,-.2,2.15,.75,F.concrete),y(2.15,.75,1.95,.75,F.concrete),y(1.95,.75,1.95,-.2,F.concrete),x%4||f!==ne[0])continue;const[u,,t]=S(i,-2,0),c=Math.min(ae(u,t),.5)-3;s(u,i.y-2.3,t,i.ax,i.az,7.4,.8,1.8),s(u,c,t,i.ax,i.az,3.6,i.y-2.3-c,1.3)}}const e=new re;return e.setAttribute("position",new G(r,3)),e.setAttribute("uv",new G(a,2)),e.setAttribute("kind",new G(n,1)),e.computeVertexNormals(),e.computeBoundingSphere(),e}function Lt(){const r=new se({uniforms:{daylight:_e,...st},side:ie,vertexShader:`
attribute float kind;
flat varying float k;varying vec3 p,N;varying vec2 at;
void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
uniform bool daylight;
flat varying float k;varying vec3 p,N;varying vec2 at;
    ${at}
    ${ot}
float cellHash(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
void main(){
vec3 n=normalize(N),eye=cameraPosition-p,v=normalize(eye);
if(dot(n,v)<0.)n=-n;
vec2 aa=max(vec2(.001),fwidth(at));
float fine=1.-smoothstep(.04,.2,max(aa.x,aa.y));
float stones=mix(.5,cellHash(floor(at*14.)),fine);
vec3 c=vec3(.40,.375,.345)*(.72+.5*stones);
if(k==${F.ballast}.){

float tie=abs(fract(at.x/.65)-.5)*.65;
float cover=(1.-smoothstep(.12,.12+aa.x,tie))*(1.-smoothstep(1.2,1.22+aa.y,abs(at.y)));
cover=mix(.38*step(abs(at.y),1.2),cover,1.-smoothstep(.15,.5,aa.x));
c=mix(c*(1.-.25*(1.-smoothstep(.5,1.,abs(abs(at.y)-.76)))),vec3(.56,.55,.525),cover);
}else if(k==${F.concrete}.){
float stain=.5+.5*sin(at.x*1.7+2.*sin(at.x*.37));
c=vec3(.60,.595,.575)*(.9+.08*stain-.06*stones);
c*=1.-.35*(1.-smoothstep(.01,.012+aa.x,abs(fract(at.x/12.)-.5)*12.))*fine;
}else if(k==${F.steel}.)c=n.y>.5?vec3(.68,.69,.7):vec3(.33,.22,.16);
else if(k==${F.guard}.)c=vec3(.60,.50,.23);
else if(k==${F.grass}.)c=mix(vec3(.27,.30,.17),vec3(.40,.37,.27),stones*.2+.25+.2*sin(at.x*.21))*(daylight?1.:1.5);
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 light=daylight?vec3(.62,.70,.79)*(.82+.18*n.y)+sun*vec3(.66,.55,.42):vec3(.25,.31,.44)*(.8+.3*n.y);
c*=light;
if(k==${F.steel}.&&n.y>.5)c=mix(c,horizonColor(reflect(-v,n)),.35);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),a=new K(It(),r);return a.name="Surface metro track",a.renderOrder=-3,a.layers.enable(1),a}const Q=48,oe={stub:-3.6,lid:-3.5,train:-4};function qt(){const r=new be,a=[],n=[Be,Ne].map(o=>new we({colorWrite:!1,side:o}));for(const o of ne.slice(0,2))for(const{s,into:h}of o.mouths){const l=Fe(o,{s,into:h})-.35,e=new Ge(new De(ce().map(([i,g])=>new te(i,Math.min(g,l))))),f=ke(40),p=D(o,s),w=new K(e,n[+h]);l<M.crown&&(f.uniforms.lid.value=l-.03),f.place(o,h?s+24:s-24,27,h?s:0,h?1e6:s);const{mesh:v}=f,x=D(o,h?s+28:s-28);v.geometry.boundingSphere=new Ue(new Re(x.x,x.y,x.z).sub(v.position),40),v.frustumCulled=!0,v.renderOrder=oe.stub,w.renderOrder=oe.lid,w.position.set(p.x,p.y,p.z),w.rotation.y=Math.atan2(-p.ax,-p.az),f.uniforms.mouth.value.x=s,a.push(f),r.add(v,w)}return r.name="Mouths of the metro tunnel",{group:r,stubs:a}}const ge=24;async function Wt({scene:r,paint:a,link:n}){await He(it);const o=Lt(),s=qt(),h=new se({vertexShader:a.vertexShader,fragmentShader:rt(a.fragmentShader),defines:a.defines});h.uniforms=a.uniforms,h.defaultAttributeValues=a.defaultAttributeValues;const l=[];for(const t of[!1,!0]){await Qe();const c=new Ce(ct(ft(t).body),h,ge);Xe(c,"train",t),c.frustumCulled=!1,c.renderOrder=oe.train,c.setMatrixAt(0,new je),c.count=1,l.push(c)}const e=new be;e.add(o,s.group,...l),await Promise.resolve(n(e)).catch(()=>{});for(const t of l)t.count=0;r.add(o,...l),nt.add(s.group);const f=St();let p;qe(()=>import("./surface-platforms-DmrLs4SK.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])).then(t=>t.surfacePlatforms({scene:r,link:n})).then(t=>{p=t},console.warn);const w=new WeakMap;function v(t){const c=w.get(t),m=Ke(t,c==null?void 0:c.track,c==null?void 0:c.s);if(!m)return void w.delete(t);const b=Object.assign(c??{v:t},m);return b.at=b.s+(b.shift??0),c||w.set(t,b),b}const x={track:null,s:0};function i(t){const c=v(t);if(c)return x.track=c.track,x.s=c.at,x}const g=new Ee,d={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},y=({track:t,s:c})=>Je(t,Math.min(t.length-40,Math.max(40,c)),d);et.metro=(t,c,m,b)=>{const A=i(t);if(!A)return null;y(A);const z=Math.sin(d.yaw),I=Math.cos(d.yaw);return tt(Y,b,m,({x:P,y:$,z:k})=>{const q=P+he(Y.rail,d.offsets,k);return{x:d.x-t.x+q*I+k*z,y:$+d.y+de+he(Y.rail,d.grades,k)-c,z:d.z-t.z+k*I-q*z}})};function u(t,c,m,b,A,z){const I=[];for(const k of t){if(k.mode!=="metro")continue;const q=v(k);k.surfaced=!!q,q&&I.push(q)}ut(I,A);const P=lt(c),$=f.update(A&&i(A),A,c,y);for(const{uniforms:k}of s.stubs)f.dimmed(k);p==null||p(c);for(const k of l)k.count=0,k.position.copy(P);for(const{v:k,track:q,at:C,drawn:U}of I){if(k.below=[-33,33].every(Le=>Z(q,C+Le)===j.tunnel),!U||m>=4e3||k.below&&k!==A&&!$||(y({track:q,s:C}),$&&k!==A&&Math.hypot(d.x-c.x,d.z-c.z)>420))continue;const B=k===A?z:l[+(Math.hypot(d.x-c.x,d.z-c.z,c.y-d.y)<330)];if(B.count>=ge)continue;g.position.set(d.x,d.y+de,d.z).sub(P),g.rotation.y=d.yaw,g.updateMatrix();const{offsets:Ae,grades:Se,lineCode:Ie}=B.geometry.attributes;Ae.setXYZW(B.count,...d.offsets),Se.setXYZW(B.count,...d.grades),Ye(Ie,B.count,k.line,!1,k===A),B.setMatrixAt(B.count++,g.matrix),Z(q,C)===j.ground&&b(d)}for(const k of l)k.visible=k.count>0,k.count&&Ze(k);$&&O.show([...f.parts,...l,...z?[z,z.glazing]:[]])}return{draw:u,track:o}}export{Wt as metroLine,It as trackGeometry};
