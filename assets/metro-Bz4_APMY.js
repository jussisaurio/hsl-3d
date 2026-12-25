const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/surface-platforms-DtJpmZpn.js","assets/core-DWkOksyo.js","assets/kauppatori-B_GPhL9D.js","assets/three-BgMn9ldl.js","assets/coach-_CHf2vE4.js","assets/index-BPfxA8Jh.js","assets/fleet-buffers-BQ71bzTE.js","assets/vehicle-datum-BI5ijPIe.js","assets/portrait-sheet-D_wfvQIm.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/street-life-CqPZC9zx.js","assets/hall-folk-DkkVPYcp.js","assets/walk-cycle-DSeZS-bp.js","assets/street-random-BXc0GSDN.js"])))=>i.map(i=>d[i]);
import{s as X,_ as Ie,b as Le}from"./three-BgMn9ldl.js";import{az as ge,ax as xe,aj as qe,a8 as oe,V as ce,a9 as ee,D as se,ac as K,U as _e,I as Ve,K as $e,L as Te,aa as ie,an as G,cF as ye,cm as Pe,M as Oe,co as we,ci as Ce,B as je,f as Ee,cH as Ne,cI as Be,cj as Ge,g as De}from"./core-DWkOksyo.js";import{b as M,m as Y}from"./metro-D1B_8gBc.js";import{bM as E,bN as be,c3 as O,c8 as Ue,c9 as Z,ca as j,cb as Re,aN as We,cc as He,I as Xe,bP as te,cd as Ye,ce as Ze,cf as Ke,cg as Je,ch as Qe,ci as et}from"./index-BPfxA8Jh.js";import{a3 as tt,b as nt,d as at,e as ot,h as ne,g as st}from"./kauppatori-B_GPhL9D.js";import{l as le,u as it}from"./metro-cabin-ovWnlq9Y.js";import{b as fe}from"./coach-_CHf2vE4.js";import{b as he}from"./vehicle-datum-BI5ijPIe.js";import{i as rt,n as ct}from"./fleet-buffers-BQ71bzTE.js";import{b as lt}from"./metro-model-B5LaZBgY.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-B4YrG34d.js";import"./commuters-DZ29DS4-.js";const ft=110,de=220,ht=150;function dt(r,o){for(const a of r){const{twin:c}=a;c&&!(r.includes(c)&&ue(a,c,de))&&(a.twin=c.twin=void 0)}for(let a=0;a<r.length;a++)for(let c=a+1;c<r.length&&!r[a].twin;c++)!r[c].twin&&ue(r[a],r[c],ft)&&(r[a].twin=r[c],r[c].twin=r[a]);for(const a of r){const{v:c,twin:i,s:f,was:d,on:t}=a,h=Math.abs(f-d),m=t!==a.track||!(h<de),w=i?(i.s-f)/2:m?0:a.shift;a.shift=m?w:a.shift+(w-a.shift)*-Math.expm1(-h/ht),a.was=f,a.on=a.track,a.at=f+a.shift,a.drawn=!i||c===o||i.v!==o&&c.id<i.v.id}}const ue=(r,o,a)=>r.track===o.track&&r.v.line===o.v.line&&r.v.to===o.v.to&&Math.abs(r.s-o.s)<a,N=1.5,W=512,q={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function re(){const r=[[M.wall,M.bed],[M.wall,.6],[M.wall,1.3],[M.wall,1.95]];for(let o=0;o<=14;o++){const a=Math.PI*o/14;r.push([M.wall*Math.cos(a),M.spring+(M.crown-M.spring)*Math.sin(a)])}return r.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,M.bed]),r}function ut(){const r=[],o=(t,h,m,w=0,p=Math.hypot(h[0]-t[0],h[1]-t[1]),g)=>r.push({a:t,b:h,kind:m,u0:w,u1:p,normals:g}),a=re(),c=a.map((t,h)=>{const m=a[Math.max(0,h-1)],w=a[Math.min(a.length-1,h+1)],p=Math.hypot(w[0]-m[0],w[1]-m[1]);return[(m[1]-w[1])/p,(w[0]-m[0])/p]});let i=0;for(let t=1;t<a.length;t++){const h=Math.hypot(a[t][0]-a[t-1][0],a[t][1]-a[t-1][1]);o(a[t-1],a[t],q.rock,i,i+h,[c[t-1],c[t]]),i+=h}o([-2.75,M.bed],[M.wall,M.bed],q.bed,-2.75,M.wall),o([-2.75-.2,.32],[-2.1,.32],q.bench),o([-2.1,.32],[-2.1,M.bed],q.bench,.65,1.25);for(const t of[-.762,.762])o([t-.036,0],[t+.036,0],q.steel,1,1.07),o([t-.036,-.17],[t-.036,0],q.steel),o([t+.036,0],[t+.036,-.17],q.steel),o([t-.12,M.bed+.04],[t+.12,M.bed+.04],q.steel,0,.2);o([1.54,.12],[1.68,.12],q.guard),o([1.54,-.14],[1.54,.12],q.guard),o([1.68,.12],[1.68,-.14],q.guard);for(const[t,h]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const m of h){const w=t*(M.wall-.2),p=.032;o([w,m-p],[w-t*p,m],q.cable,m,m),o([w-t*p,m],[w,m+p],q.cable,m,m)}const{side:f,height:d}=M.lamp;for(const t of[1,-1])o([t*f,d-.07],[t*(f-.09),d],q.lamp,0,.5),o([t*(f-.09),d],[t*f,d+.07],q.lamp,.5,1);return r}function mt(r){const o=ut(),a=[],c=[],i=[];for(const{a:d,b:t,kind:h,u0:m,u1:w,normals:p}of o){const g=Math.hypot(t[0]-d[0],t[1]-d[1]),s=a.length/3,l=[(d[1]-t[1])/g,(t[0]-d[0])/g],[v,x]=p??[l,l];for(let n=0;n<r;n++)for(const[e,y,u]of[[d,m,v],[t,w,x]])a.push(e[0],e[1],n),c.push(u[0],u[1],h,y);for(let n=0;n<r-1;n++){const e=s+2*n;i.push(e,e+1,e+2,e+2,e+1,e+3)}}const f=new ie;return f.setAttribute("position",new G(a,3)),f.setAttribute("shape",new G(c,4)),f.setIndex(i),f}const pt=`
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
`,vt=`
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
int slot=int(mod(k,${W}.));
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
}`,gt=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${pt}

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
}`,xt=8,I=256;let $;function yt(){if($)return $;const r=new Float32Array(I*I),o=new Uint8Array(I*I*4);function a(d,t,h,m,w){const p=Float32Array.from({length:t*h},(g,s)=>{const l=Math.sin(s*127.1+w*311.7)*43758.5453;return l-Math.floor(l)-.5});for(let g=0;g<I;g++)for(let s=0;s<I;s++){const l=s*t/I,v=g*h/I,x=Math.floor(l),n=Math.floor(v),e=(l-x)**2*(3-2*(l-x)),y=(v-n)**2*(3-2*(v-n)),u=(x+1)%t,b=(n+1)%h*t,S=n*t;d[g*I+s]+=m*((p[S+x]*(1-e)+p[S+u]*e)*(1-y)+(p[b+x]*(1-e)+p[b+u]*e)*y)}}for(let d=0,t=6,h=7,m=.5;d<5;d++,t*=2,h*=2,m*=.62)a(r,t,h,m,d+1);const c=new Float32Array(I*I);a(c,5,4,.7,11),a(c,13,11,.3,12);const i=(d,t)=>r[(t&I-1)*I+(d&I-1)],f=d=>Math.max(0,Math.min(255,Math.round(255*(.5+d))));for(let d=0;d<I;d++)for(let t=0;t<I;t++){const h=(d*I+t)*4;o.set([f(i(t,d)*.8),f((i(t+1,d)-i(t-1,d))*1.2),f((i(t,d+1)-i(t,d-1))*1.2),f(c[d*I+t])],h)}return $=new ge(o,I,I,xe,_e),$.wrapS=$.wrapT=Ve,$.magFilter=$e,$.minFilter=Te,$.generateMipmaps=!0,$.anisotropy=8,$.needsUpdate=!0,$}const P=[0,0],U=[0,0];function Me(r){const o=new Float32Array(W*2*4),a=new ge(o,W,2,xe,qe),c={way:{value:a},first:{value:0},lid:{value:99},reach:{value:new ee(0,1e6)},ends:{value:new ee(0,1e6)},train:{value:new ce(0,0,0,0)},mouth:{value:new ce(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:yt()}},i=new oe({defines:{MOVES:1,TILE:xt.toFixed(1)},side:se,uniforms:c,vertexShader:vt,fragmentShader:gt}),f=new K(mt(r),i),d=f.position;f.frustumCulled=!1,f.name="Metro tunnel";let t,h=0,m=-1;function w(s,l){const v=l*N,x=l%W*4;E(s,v-.5,P),E(s,v+.5,U);const n=U[0]-P[0],e=U[1]-P[1],y=Math.hypot(n,e)||1;o.set([(P[0]+U[0])/2-d.x,be(s,v),(P[1]+U[1])/2-d.z,0],x),o.set([n/y,0,e/y,0],x+W*4)}function p(s,l,v,x,n){const e=Math.max(0,Math.floor((l-v)/N)),y=Math.min(Math.floor(s.length/N),e+r-1);E(s,l,P),(t!==s||e>m||y<h||Math.hypot(P[0]-d.x,P[1]-d.z)>1500)&&(d.set(Math.round(P[0]),0,Math.round(P[1])),t=s,h=e,m=e-1);let u=!1;for(let b=m+1;b<=y;b++,u=!0)w(s,b);for(let b=h-1;b>=e;b--,u=!0)w(s,b);h=e,m=y,u&&(a.needsUpdate=!0),c.first.value=e,c.reach.value.set(Math.max(e,Math.floor(x/N)),Math.min(y,Math.ceil(n/N))),c.ends.value.set(x,n)}function g(){f.removeFromParent(),f.geometry.dispose(),a.dispose(),i.dispose()}return{mesh:f,uniforms:c,place:p,dispose:g}}function wt(){const c=[],i=[[-7,-2],[7,-2],[7,9],[-7,9]];i.forEach(([t,h],m)=>{const[w,p]=i[(m+1)%4];c.push(t,h,0,w,p,0,t,h,-90,t,h,-90,w,p,0,w,p,-90)});for(const t of[0,1,2,0,2,3])c.push(...i[t],-90);const f=new ie().setAttribute("position",new G(c,3)),d=new K(f,new ye({side:se,toneMapped:!1}));return d.name="End of the tunnel",d.frustumCulled=!1,d}const me=Y.length/2,bt=260,pe=130,Mt=2e4,zt=1.1;function kt(r,o){var d;const{mouths:a}=r;let c=((d=a[0])==null?void 0:d.into)===!1||!a.length&&Z(r,o)===j.tunnel?0:1/0,i;function f(t,h){const m=Math.min(t>0?o-t:1/0,h<r.length?h-o:1/0);(!i||m>i.into)&&(i={from:t,to:h,into:m,mouth:t>0&&(h>=r.length||o-t<h-o)?t:h<r.length?h:-1e5})}for(const t of a)t.into?c=t.s:(f(c,t.s),c=1/0);return c<1/0&&f(c,r.length),i}const J=[0,0],R=[0,0],Q=[0,0];function Ft(r,o){E(r,o-12,J),E(r,o,R),E(r,o+12,Q);const a=R[0]-J[0],c=R[1]-J[1],i=Q[0]-R[0],f=Q[1]-R[1];return(a*f-c*i)/(Math.hypot(a,c)*Math.hypot(i,f)||1)/12}function At({clock:r=()=>performance.now()}={}){let o,a,c=-1/0,i,f=1;const d=[],t={};function h(s){return O.deep=!1,O.portal=1/0,O.ride=void 0,i=void 0,f=1,le(1,0,0),o&&s-c>Mt&&(o.dispose(),a.geometry.dispose(),a.material.dispose(),o=a=void 0,d.length=0),!1}function m(s,l,v,x){if(!i||i.id!==s||i.track!==l||Math.abs(v-i.s)>60)return i={id:s,track:l,s:v,now:x,speed:0,effort:0,fresh:!0},1;const n=Math.min(.25,(x-i.now)/1e3);if(n<=0)return 0;const e=(v-i.s)/n,y=i.speed;i.speed=i.fresh?e:y+(e-y)*-Math.expm1(-n/.12);const u=i.fresh?0:(i.speed-y)/n;return i.effort+=(u-i.effort)*-Math.expm1(-n/.35),Object.assign(i,{s:v,now:x,fresh:!1}),n}function w(s,l,v,x){var _;const n=r();if(!s)return h(n);const{track:e,s:y}=s,u=x(s),b=m(l.id,e,y,n),S=y-(v.x-u.x)*Math.sin(u.yaw)-(v.z-u.z)*Math.cos(u.yaw),k=kt(e,S),L=(k==null?void 0:k.into)??-1/0;L>-700&&!o&&(o=Me(bt),a=wt(),d.push(o.mesh,a)),O.deep=L>((k==null?void 0:k.mouth)===(k==null?void 0:k.to)?3:0),O.portal=Math.abs(L);const T=L>0?0:1;f+=Math.sign(T-f)*Math.min(Math.abs(T-f),b/1.1);const z=Math.min(30,Math.max(0,i.speed))/120;if(le(f,y,z),o&&L>-700){c=n;const{uniforms:C}=o;if(o.place(e,S,pe,k.from,k.to),C.train.value.set(y,me,1,1),C.smear.value=z,C.gain.value=1-.5*f,p(C.mouth.value,k.mouth),a.visible=O.portal<pe+160,a.visible&&k.mouth>0){const B=x({track:e,s:k.mouth});a.position.set(B.x,B.y,B.z),a.rotation.y=B.yaw+(k.mouth===k.from?Math.PI:0);const V=X.dayMix.value;a.material.color.setRGB(.04+.9*V,.05+.9*V,.08+.9*V),x(s)}}return O.ride=Object.assign(t,{id:l.id,inside:!0,speed:Math.max(0,i.speed),effort:i.effort,bend:Ft(e,S),tunnel:Math.min(1,Math.max(0,.5+L/12)),hall:0,walls:L>0?zt:0,portal:O.portal,doors:0,closing:!1,next:(_=Ue(e,y))==null?void 0:_.name,crowd:0}),O.deep}function p(s,l){const[v,x,n]=X.skyLight.value,e=X.dayMix.value;s.set(l,.01+1.5*v*e,.012+1.5*x*e,.018+1.5*n*e)}function g(s){p(s.mouth.value,s.mouth.value.x),s.gain.value=1-.5*X.dayMix.value,i?s.train.value.set(i.s,me,1,1):s.train.value.z=s.train.value.w=0}return{update:w,dimmed:g,parts:d}}const F={ballast:0,concrete:1,steel:2,guard:3,grass:4},A=(r,o,a)=>[r.x-r.az*o,r.y+a,r.z+r.ax*o];function D(r,o){const a=E(r,o,[0,0]),c=E(r,o+1,[0,0]),i=c[0]-a[0],f=c[1]-a[1],d=Math.hypot(i,f)||1;return{x:a[0],z:a[1],ax:i/d,az:f/d,y:be(r,o),s:o,way:Z(r,o)}}function ze(r,{s:o,into:a}){const{x:c,y:i,z:f}=D(r,o+(a?H:-H));return Math.max(4.4,Math.min(5.35,ne(c,f)-i))}function St(){const r=[],o=[],a=[];function c(h,m,w,p,g,s,l,v,x){r.push(...h,...m,...w,...w,...m,...p),o.push(s,v,l,v,s,x,s,x,l,v,l,x);for(let n=0;n<6;n++)a.push(g)}function i(h,m,w,p,g,s,l,v,x=F.concrete){const n=(e,y,u)=>[h+(p*v*u-g*s*e)/2,m+l*y,w+(g*v*u+p*s*e)/2];for(const[e,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=e?[e,e]:[-y,y],b=e?[e,-e]:[y,y];c(n(u[0],0,u[1]),n(b[0],0,b[1]),n(u[0],1,u[1]),n(b[0],1,b[1]),x,0,e?v:s,0,l)}c(n(1,1,-1),n(1,1,1),n(-1,1,-1),n(-1,1,1),x,0,v,0,s)}const f={side:3.35,foot:-3};function d(h,{s:m,into:w}){const p=D(h,m),g=D(h,m+(w?H:-H)),s=ze(h,{s:m,into:w}),l=re().map(([n,e])=>[n,Math.min(e,s-.35)]),v=l.map(([n,e],y)=>{if(e<=M.bed)return[Math.sign(n)*f.side,f.foot];if(e<=M.spring)return[Math.sign(n)*f.side,e];const u=Math.max(Math.abs(n)/f.side,(e-M.spring)/(s-M.spring));return[n/u,M.spring+(e-M.spring)/u]});for(let n=1;n<l.length;n++){const[e,y,u,b]=[v[n-1],v[n],l[n-1],l[n]];c(A(p,...e),A(p,...y),A(p,...u),A(p,...b),F.concrete,e[0],y[0],e[1],u[1])}c(A(p,-3.35,f.foot),A(p,f.side,f.foot),A(p,-2.75,M.bed),A(p,M.wall,M.bed),F.concrete,0,6,0,2);const x=(n,e,y,u)=>c(A(p,n,e),A(g,n,e),A(p,y,u),A(g,y,u),F.concrete,0,H,0,Math.hypot(y-n,u-e));x(f.side,f.foot,f.side,s),x(f.side,s,-3.35,s),x(-3.35,s,-3.35,f.foot)}for(const h of te.slice(0,2)){const m=[],w=g=>g.way===j.ground||g.way===j.raised;for(let g=6;g<h.length-6;g+=10)m.push(D(h,g));for(const g of h.mouths)d(h,g);const p=(g,s,l)=>{const v=A(g,s,0);return l?A(g,s,-1.5):(v[1]=Math.min(v[1]-.3,ne(v[0],v[2])-.3),v)};for(let g=1;g<m.length;g++){const s=m[g-1],l=m[g];if(!w(s)&&!w(l))continue;const v=s.way===j.raised||l.way===j.raised,x=(u,b,S,k,L,T=u,z=S)=>c(A(s,u,b),A(l,u,b),A(s,S,k),A(l,S,k),L,s.s,l.s,T,z);x(2.15,-.2,-2.15,-.2,F.ballast);for(const u of[-.762,.762])x(u+.036,0,u-.036,0,F.steel),x(u+.036,-.17,u+.036,0,F.steel),x(u-.036,0,u-.036,-.17,F.steel);x(1.68,.12,1.54,.12,F.guard),x(1.68,-.2,1.68,.12,F.guard),x(1.54,.12,1.54,-.12,F.guard);for(const u of[2.15,-2.15]){const b=u*(v?1:2.1),S=p(s,b,v),k=p(l,b,v),L=[A(s,u,-.2),A(l,u,-.2)];u>0?c(S,k,L[0],L[1],v?F.concrete:F.grass,s.s,l.s,0,1.4):c(L[0],L[1],S,k,v?F.concrete:F.grass,s.s,l.s,0,1.4)}if(!v){for(const[u,b]of[[s,m[g-2]],[l,m[g+1]]])(b==null?void 0:b.way)===j.raised&&c(p(u,4.515,!1),p(u,-4.515,!1),A(u,2.15,-.2),A(u,-2.15,-.2),F.concrete,0,9,0,4);continue}if(x(-2.15,-1.5,2.15,-1.5,F.concrete),x(2.15,-.2,2.15,.75,F.concrete),x(2.15,.75,1.95,.75,F.concrete),x(1.95,.75,1.95,-.2,F.concrete),g%4||h!==te[0])continue;const[n,,e]=A(s,-2,0),y=Math.min(ne(n,e),.5)-3;i(n,s.y-2.3,e,s.ax,s.az,7.4,.8,1.8),i(n,y,e,s.ax,s.az,3.6,s.y-2.3-y,1.3)}}const t=new ie;return t.setAttribute("position",new G(r,3)),t.setAttribute("uv",new G(o,2)),t.setAttribute("kind",new G(a,1)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function It(){const r=new oe({uniforms:{daylight:Le,...ot},side:se,vertexShader:`
attribute float kind;
flat varying float k;varying vec3 p,N;varying vec2 at;
void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
uniform bool daylight;
flat varying float k;varying vec3 p,N;varying vec2 at;
    ${nt}
    ${at}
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
}`}),o=new K(St(),r);return o.name="Surface metro track",o.renderOrder=-3,o.layers.enable(1),o}const H=48,ae={stub:-3.6,lid:-3.5,train:-4};function Lt(){const r=new we,o=[],a=[je,Ee].map(c=>new ye({colorWrite:!1,side:c}));for(const c of te.slice(0,2))for(const{s:i,into:f}of c.mouths){const d=ze(c,{s:i,into:f})-.35,t=new Ne(new Be(re().map(([s,l])=>new ee(s,Math.min(l,d))))),h=Me(40),m=D(c,i),w=new K(t,a[+f]);d<M.crown&&(h.uniforms.lid.value=d-.03),h.place(c,f?i+24:i-24,27,f?i:0,f?1e6:i);const{mesh:p}=h,g=D(c,f?i+28:i-28);p.geometry.boundingSphere=new Ge(new De(g.x,g.y,g.z).sub(p.position),40),p.frustumCulled=!0,p.renderOrder=ae.stub,w.renderOrder=ae.lid,w.position.set(m.x,m.y,m.z),w.rotation.y=Math.atan2(-m.ax,-m.az),h.uniforms.mouth.value.x=i,o.push(h),r.add(p,w)}return r.name="Mouths of the metro tunnel",{group:r,stubs:o}}const ve=24;async function Rt({scene:r,paint:o,link:a}){await Re(st);const c=It(),i=Lt(),f=new oe({vertexShader:o.vertexShader,fragmentShader:it(o.fragmentShader),defines:o.defines});f.uniforms=o.uniforms,f.defaultAttributeValues=o.defaultAttributeValues;const d=[];for(const n of[!1,!0]){await We();const e=new Pe(rt(lt(n).body),f,ve);He(e,"train",n),e.frustumCulled=!1,e.renderOrder=ae.train,e.setMatrixAt(0,new Oe),e.count=1,d.push(e)}if(!Xe.titled){const n=new we;n.add(c,i.group,...d),await Promise.resolve(a(n)).catch(()=>{})}for(const n of d)n.count=0;r.add(c,...d),tt.add(i.group);const t=At();let h;Ie(()=>import("./surface-platforms-DtJpmZpn.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).then(n=>n.surfacePlatforms({scene:r,link:a})).then(n=>{h=n},console.warn);const m=new WeakMap;function w(n){const e=m.get(n),y=Ke(n,e==null?void 0:e.track,e==null?void 0:e.s);if(!y)return void m.delete(n);const u=Object.assign(e??{v:n},y);return u.at=u.s+(u.shift??0),e||m.set(n,u),u}const p={track:null,s:0};function g(n){const e=w(n);if(e)return p.track=e.track,p.s=e.at,p}const s=new Ce,l={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},v=({track:n,s:e})=>Je(n,Math.min(n.length-40,Math.max(40,e)),l);Qe.metro=(n,e,y,u)=>{const b=g(n);if(!b)return null;v(b);const S=Math.sin(l.yaw),k=Math.cos(l.yaw);return et(Y,u,y,({x:L,y:T,z})=>{const _=L+fe(Y.rail,l.offsets,z);return{x:l.x-n.x+_*k+z*S,y:T+l.y+he+fe(Y.rail,l.grades,z)-e,z:l.z-n.z+z*k-_*S}})};function x(n,e,y,u,b,S){const k=[];for(const z of n){if(z.mode!=="metro")continue;const _=w(z);z.surfaced=!!_,_&&k.push(_)}dt(k,b);const L=ct(e),T=t.update(b&&g(b),b,e,v);for(const{uniforms:z}of i.stubs)t.dimmed(z);h==null||h(e);for(const z of d)z.count=0,z.position.copy(L);for(const{v:z,track:_,at:C,drawn:B}of k){if(z.below=[-33,33].every(Se=>Z(_,C+Se)===j.tunnel),!B||y>=4e3||z.below&&z!==b&&!T||(v({track:_,s:C}),T&&z!==b&&Math.hypot(l.x-e.x,l.z-e.z)>420))continue;const V=z===b?S:d[+(Math.hypot(l.x-e.x,l.z-e.z,e.y-l.y)<330)];if(V.count>=ve)continue;s.position.set(l.x,l.y+he,l.z).sub(L),s.rotation.y=l.yaw,s.updateMatrix();const{offsets:ke,grades:Fe,lineCode:Ae}=V.geometry.attributes;ke.setXYZW(V.count,...l.offsets),Fe.setXYZW(V.count,...l.grades),Ye(Ae,V.count,z.line,!1,z===b),V.setMatrixAt(V.count++,s.matrix),Z(_,C)===j.ground&&u(l)}for(const z of d)z.visible=z.count>0,z.count&&Ze(z);T&&O.show([...t.parts,...d,...S?[S,S.glazing]:[]])}return{draw:x,track:c}}export{Rt as metroLine,St as trackGeometry};
