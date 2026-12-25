const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/surface-platforms-FuD1WGEJ.js","assets/core-DWkOksyo.js","assets/kauppatori-CpFASEMU.js","assets/three-CgSrvEv9.js","assets/coach-_CHf2vE4.js","assets/index-BEFx07Y2.js","assets/fleet-buffers-BQ71bzTE.js","assets/vehicle-datum-BI5ijPIe.js","assets/portrait-sheet-D_wfvQIm.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/street-life-CqPZC9zx.js","assets/hall-folk-E63IjGUc.js","assets/walk-cycle-BZsJLk9H.js","assets/street-random-BXc0GSDN.js"])))=>i.map(i=>d[i]);
import{s as Y,_ as Le,b as qe}from"./three-CgSrvEv9.js";import{az as ge,ax as xe,aj as _e,a8 as se,V as le,a9 as te,D as ie,ac as J,U as Ve,I as $e,K as Te,L as Pe,aa as re,an as D,cF as ye,cm as Oe,M as Ce,co as we,ci as je,B as Ee,f as Ne,cH as Be,cI as Ge,cj as De,g as Ue}from"./core-DWkOksyo.js";import{b as M,m as Z}from"./metro-D1B_8gBc.js";import{bM as E,bN as be,c3 as O,c8 as Re,c9 as K,ca as j,cb as We,aN as He,cc as Xe,I as Ye,bP as ne,cd as Ze,ce as Ke,cf as Je,cg as Qe,ch as et,ci as tt}from"./index-BEFx07Y2.js";import{a3 as nt,b as at,d as ot,e as st,h as ae,g as it}from"./kauppatori-CpFASEMU.js";import{l as fe,u as rt}from"./metro-cabin-DQb0-sdC.js";import{b as he}from"./coach-_CHf2vE4.js";import{b as de}from"./vehicle-datum-BI5ijPIe.js";import{i as ct,n as lt}from"./fleet-buffers-BQ71bzTE.js";import{b as ft}from"./metro-model-B5LaZBgY.js";import"/hsl-3d/assets/data-5081ec7ad15055e9611ed54d.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-B4YrG34d.js";import"./commuters-DZ29DS4-.js";const ht=110,dt=220,ut=1.5;function mt(i,a,h){for(const n of i){const{twin:s}=n;s&&!(i.includes(s)&&ue(n,s,dt))&&(n.twin=void 0)}for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length&&!i[n].twin;s++)!i[s].twin&&ue(i[n],i[s],ht)&&(i[n].twin=i[s],i[s].twin=i[n]);const m=-Math.expm1(-h/ut);for(const n of i){const{v:s,twin:c}=n,t=c?(c.s-n.s)/2:0;n.shift=n.shift===void 0?t:n.shift+(t-n.shift)*m,n.at=n.s+n.shift,n.drawn=!c||s===a||c.v!==a&&s.id<c.v.id}}const ue=(i,a,h)=>i.track===a.track&&i.v.line===a.v.line&&i.v.to===a.v.to&&Math.abs(i.s-a.s)<h,G=1.5,H=512,q={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function ce(){const i=[[M.wall,M.bed],[M.wall,.6],[M.wall,1.3],[M.wall,1.95]];for(let a=0;a<=14;a++){const h=Math.PI*a/14;i.push([M.wall*Math.cos(h),M.spring+(M.crown-M.spring)*Math.sin(h)])}return i.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,M.bed]),i}function pt(){const i=[],a=(t,d,p,w=0,v=Math.hypot(d[0]-t[0],d[1]-t[1]),y)=>i.push({a:t,b:d,kind:p,u0:w,u1:v,normals:y}),h=ce(),m=h.map((t,d)=>{const p=h[Math.max(0,d-1)],w=h[Math.min(h.length-1,d+1)],v=Math.hypot(w[0]-p[0],w[1]-p[1]);return[(p[1]-w[1])/v,(w[0]-p[0])/v]});let n=0;for(let t=1;t<h.length;t++){const d=Math.hypot(h[t][0]-h[t-1][0],h[t][1]-h[t-1][1]);a(h[t-1],h[t],q.rock,n,n+d,[m[t-1],m[t]]),n+=d}a([-2.75,M.bed],[M.wall,M.bed],q.bed,-2.75,M.wall),a([-2.75-.2,.32],[-2.1,.32],q.bench),a([-2.1,.32],[-2.1,M.bed],q.bench,.65,1.25);for(const t of[-.762,.762])a([t-.036,0],[t+.036,0],q.steel,1,1.07),a([t-.036,-.17],[t-.036,0],q.steel),a([t+.036,0],[t+.036,-.17],q.steel),a([t-.12,M.bed+.04],[t+.12,M.bed+.04],q.steel,0,.2);a([1.54,.12],[1.68,.12],q.guard),a([1.54,-.14],[1.54,.12],q.guard),a([1.68,.12],[1.68,-.14],q.guard);for(const[t,d]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const p of d){const w=t*(M.wall-.2),v=.032;a([w,p-v],[w-t*v,p],q.cable,p,p),a([w-t*v,p],[w,p+v],q.cable,p,p)}const{side:s,height:c}=M.lamp;for(const t of[1,-1])a([t*s,c-.07],[t*(s-.09),c],q.lamp,0,.5),a([t*(s-.09),c],[t*s,c+.07],q.lamp,.5,1);return i}function vt(i){const a=pt(),h=[],m=[],n=[];for(const{a:c,b:t,kind:d,u0:p,u1:w,normals:v}of a){const y=Math.hypot(t[0]-c[0],t[1]-c[1]),o=h.length/3,g=[(c[1]-t[1])/y,(t[0]-c[0])/y],[l,x]=v??[g,g];for(let f=0;f<i;f++)for(const[e,r,u]of[[c,p,l],[t,w,x]])h.push(e[0],e[1],f),m.push(u[0],u[1],d,r);for(let f=0;f<i-1;f++){const e=o+2*f;n.push(e,e+1,e+2,e+2,e+1,e+3)}}const s=new re;return s.setAttribute("position",new D(h,3)),s.setAttribute("shape",new D(m,4)),s.setIndex(n),s}const gt=`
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
`,xt=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${G.toFixed(1)},ends.x,ends.y);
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
vec3 world=p.xyz+d.xyz*(s-k*${G.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,yt=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${gt}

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
}`,wt=8,L=256;let $;function bt(){if($)return $;const i=new Float32Array(L*L),a=new Uint8Array(L*L*4);function h(c,t,d,p,w){const v=Float32Array.from({length:t*d},(y,o)=>{const g=Math.sin(o*127.1+w*311.7)*43758.5453;return g-Math.floor(g)-.5});for(let y=0;y<L;y++)for(let o=0;o<L;o++){const g=o*t/L,l=y*d/L,x=Math.floor(g),f=Math.floor(l),e=(g-x)**2*(3-2*(g-x)),r=(l-f)**2*(3-2*(l-f)),u=(x+1)%t,b=(f+1)%d*t,A=f*t;c[y*L+o]+=p*((v[A+x]*(1-e)+v[A+u]*e)*(1-r)+(v[b+x]*(1-e)+v[b+u]*e)*r)}}for(let c=0,t=6,d=7,p=.5;c<5;c++,t*=2,d*=2,p*=.62)h(i,t,d,p,c+1);const m=new Float32Array(L*L);h(m,5,4,.7,11),h(m,13,11,.3,12);const n=(c,t)=>i[(t&L-1)*L+(c&L-1)],s=c=>Math.max(0,Math.min(255,Math.round(255*(.5+c))));for(let c=0;c<L;c++)for(let t=0;t<L;t++){const d=(c*L+t)*4;a.set([s(n(t,c)*.8),s((n(t+1,c)-n(t-1,c))*1.2),s((n(t,c+1)-n(t,c-1))*1.2),s(m[c*L+t])],d)}return $=new ge(a,L,L,xe,Ve),$.wrapS=$.wrapT=$e,$.magFilter=Te,$.minFilter=Pe,$.generateMipmaps=!0,$.anisotropy=8,$.needsUpdate=!0,$}const P=[0,0],R=[0,0];function Me(i){const a=new Float32Array(H*2*4),h=new ge(a,H,2,xe,_e),m={way:{value:h},first:{value:0},lid:{value:99},reach:{value:new te(0,1e6)},ends:{value:new te(0,1e6)},train:{value:new le(0,0,0,0)},mouth:{value:new le(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:bt()}},n=new se({defines:{MOVES:1,TILE:wt.toFixed(1)},side:ie,uniforms:m,vertexShader:xt,fragmentShader:yt}),s=new J(vt(i),n),c=s.position;s.frustumCulled=!1,s.name="Metro tunnel";let t,d=0,p=-1;function w(o,g){const l=g*G,x=g%H*4;E(o,l-.5,P),E(o,l+.5,R);const f=R[0]-P[0],e=R[1]-P[1],r=Math.hypot(f,e)||1;a.set([(P[0]+R[0])/2-c.x,be(o,l),(P[1]+R[1])/2-c.z,0],x),a.set([f/r,0,e/r,0],x+H*4)}function v(o,g,l,x,f){const e=Math.max(0,Math.floor((g-l)/G)),r=Math.min(Math.floor(o.length/G),e+i-1);E(o,g,P),(t!==o||e>p||r<d||Math.hypot(P[0]-c.x,P[1]-c.z)>1500)&&(c.set(Math.round(P[0]),0,Math.round(P[1])),t=o,d=e,p=e-1);let u=!1;for(let b=p+1;b<=r;b++,u=!0)w(o,b);for(let b=d-1;b>=e;b--,u=!0)w(o,b);d=e,p=r,u&&(h.needsUpdate=!0),m.first.value=e,m.reach.value.set(Math.max(e,Math.floor(x/G)),Math.min(r,Math.ceil(f/G))),m.ends.value.set(x,f)}function y(){s.removeFromParent(),s.geometry.dispose(),h.dispose(),n.dispose()}return{mesh:s,uniforms:m,place:v,dispose:y}}function Mt(){const m=[],n=[[-7,-2],[7,-2],[7,9],[-7,9]];n.forEach(([t,d],p)=>{const[w,v]=n[(p+1)%4];m.push(t,d,0,w,v,0,t,d,-90,t,d,-90,w,v,0,w,v,-90)});for(const t of[0,1,2,0,2,3])m.push(...n[t],-90);const s=new re().setAttribute("position",new D(m,3)),c=new J(s,new ye({side:ie,toneMapped:!1}));return c.name="End of the tunnel",c.frustumCulled=!1,c}const me=Z.length/2,zt=260,pe=130,kt=2e4,Ft=1.1;function At(i,a){var c;const{mouths:h}=i;let m=((c=h[0])==null?void 0:c.into)===!1||!h.length&&K(i,a)===j.tunnel?0:1/0,n;function s(t,d){const p=Math.min(t>0?a-t:1/0,d<i.length?d-a:1/0);(!n||p>n.into)&&(n={from:t,to:d,into:p,mouth:t>0&&(d>=i.length||a-t<d-a)?t:d<i.length?d:-1e5})}for(const t of h)t.into?m=t.s:(s(m,t.s),m=1/0);return m<1/0&&s(m,i.length),n}const Q=[0,0],W=[0,0],ee=[0,0];function St(i,a){E(i,a-12,Q),E(i,a,W),E(i,a+12,ee);const h=W[0]-Q[0],m=W[1]-Q[1],n=ee[0]-W[0],s=ee[1]-W[1];return(h*s-m*n)/(Math.hypot(h,m)*Math.hypot(n,s)||1)/12}function It({clock:i=()=>performance.now()}={}){let a,h,m=-1/0,n,s=1;const c=[],t={};function d(o){return O.deep=!1,O.portal=1/0,O.ride=void 0,n=void 0,s=1,fe(1,0,0),a&&o-m>kt&&(a.dispose(),h.geometry.dispose(),h.material.dispose(),a=h=void 0,c.length=0),!1}function p(o,g,l,x){if(!n||n.id!==o||n.track!==g||Math.abs(l-n.s)>60)return n={id:o,track:g,s:l,now:x,speed:0,effort:0,fresh:!0},1;const f=Math.min(.25,(x-n.now)/1e3);if(f<=0)return 0;const e=(l-n.s)/f,r=n.speed;n.speed=n.fresh?e:r+(e-r)*-Math.expm1(-f/.12);const u=n.fresh?0:(n.speed-r)/f;return n.effort+=(u-n.effort)*-Math.expm1(-f/.35),Object.assign(n,{s:l,now:x,fresh:!1}),f}function w(o,g,l,x){var V;const f=i();if(!o)return d(f);const{track:e,s:r}=o,u=x(o),b=p(g.id,e,r,f),A=r-(l.x-u.x)*Math.sin(u.yaw)-(l.z-u.z)*Math.cos(u.yaw),z=At(e,A),I=(z==null?void 0:z.into)??-1/0;I>-700&&!a&&(a=Me(zt),h=Mt(),c.push(a.mesh,h)),O.deep=I>((z==null?void 0:z.mouth)===(z==null?void 0:z.to)?3:0),O.portal=Math.abs(I);const T=I>0?0:1;s+=Math.sign(T-s)*Math.min(Math.abs(T-s),b/1.1);const C=Math.min(30,Math.max(0,n.speed))/120;if(fe(s,r,C),a&&I>-700){m=f;const{uniforms:k}=a;if(a.place(e,A,pe,z.from,z.to),k.train.value.set(r,me,1,1),k.smear.value=C,k.gain.value=1-.5*s,v(k.mouth.value,z.mouth),h.visible=O.portal<pe+160,h.visible&&z.mouth>0){const _=x({track:e,s:z.mouth});h.position.set(_.x,_.y,_.z),h.rotation.y=_.yaw+(z.mouth===z.from?Math.PI:0);const N=Y.dayMix.value;h.material.color.setRGB(.04+.9*N,.05+.9*N,.08+.9*N),x(o)}}return O.ride=Object.assign(t,{id:g.id,inside:!0,speed:Math.max(0,n.speed),effort:n.effort,bend:St(e,A),tunnel:Math.min(1,Math.max(0,.5+I/12)),hall:0,walls:I>0?Ft:0,portal:O.portal,doors:0,closing:!1,next:(V=Re(e,r))==null?void 0:V.name,crowd:0}),O.deep}function v(o,g){const[l,x,f]=Y.skyLight.value,e=Y.dayMix.value;o.set(g,.01+1.5*l*e,.012+1.5*x*e,.018+1.5*f*e)}function y(o){v(o.mouth.value,o.mouth.value.x),o.gain.value=1-.5*Y.dayMix.value,n?o.train.value.set(n.s,me,1,1):o.train.value.z=o.train.value.w=0}return{update:w,dimmed:y,parts:c}}const F={ballast:0,concrete:1,steel:2,guard:3,grass:4},S=(i,a,h)=>[i.x-i.az*a,i.y+h,i.z+i.ax*a];function U(i,a){const h=E(i,a,[0,0]),m=E(i,a+1,[0,0]),n=m[0]-h[0],s=m[1]-h[1],c=Math.hypot(n,s)||1;return{x:h[0],z:h[1],ax:n/c,az:s/c,y:be(i,a),s:a,way:K(i,a)}}function ze(i,{s:a,into:h}){const{x:m,y:n,z:s}=U(i,a+(h?X:-X));return Math.max(4.4,Math.min(5.35,ae(m,s)-n))}function Lt(){const i=[],a=[],h=[];function m(d,p,w,v,y,o,g,l,x){i.push(...d,...p,...w,...w,...p,...v),a.push(o,l,g,l,o,x,o,x,g,l,g,x);for(let f=0;f<6;f++)h.push(y)}function n(d,p,w,v,y,o,g,l,x=F.concrete){const f=(e,r,u)=>[d+(v*l*u-y*o*e)/2,p+g*r,w+(y*l*u+v*o*e)/2];for(const[e,r]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=e?[e,e]:[-r,r],b=e?[e,-e]:[r,r];m(f(u[0],0,u[1]),f(b[0],0,b[1]),f(u[0],1,u[1]),f(b[0],1,b[1]),x,0,e?l:o,0,g)}m(f(1,1,-1),f(1,1,1),f(-1,1,-1),f(-1,1,1),x,0,l,0,o)}const s={side:3.35,foot:-3};function c(d,{s:p,into:w}){const v=U(d,p),y=U(d,p+(w?X:-X)),o=ze(d,{s:p,into:w}),g=ce().map(([f,e])=>[f,Math.min(e,o-.35)]),l=g.map(([f,e],r)=>{if(e<=M.bed)return[Math.sign(f)*s.side,s.foot];if(e<=M.spring)return[Math.sign(f)*s.side,e];const u=Math.max(Math.abs(f)/s.side,(e-M.spring)/(o-M.spring));return[f/u,M.spring+(e-M.spring)/u]});for(let f=1;f<g.length;f++){const[e,r,u,b]=[l[f-1],l[f],g[f-1],g[f]];m(S(v,...e),S(v,...r),S(v,...u),S(v,...b),F.concrete,e[0],r[0],e[1],u[1])}m(S(v,-3.35,s.foot),S(v,s.side,s.foot),S(v,-2.75,M.bed),S(v,M.wall,M.bed),F.concrete,0,6,0,2);const x=(f,e,r,u)=>m(S(v,f,e),S(y,f,e),S(v,r,u),S(y,r,u),F.concrete,0,X,0,Math.hypot(r-f,u-e));x(s.side,s.foot,s.side,o),x(s.side,o,-3.35,o),x(-3.35,o,-3.35,s.foot)}for(const d of ne.slice(0,2)){const p=[],w=y=>y.way===j.ground||y.way===j.raised;for(let y=6;y<d.length-6;y+=10)p.push(U(d,y));for(const y of d.mouths)c(d,y);const v=(y,o,g)=>{const l=S(y,o,0);return g?S(y,o,-1.5):(l[1]=Math.min(l[1]-.3,ae(l[0],l[2])-.3),l)};for(let y=1;y<p.length;y++){const o=p[y-1],g=p[y];if(!w(o)&&!w(g))continue;const l=o.way===j.raised||g.way===j.raised,x=(u,b,A,z,I,T=u,C=A)=>m(S(o,u,b),S(g,u,b),S(o,A,z),S(g,A,z),I,o.s,g.s,T,C);x(2.15,-.2,-2.15,-.2,F.ballast);for(const u of[-.762,.762])x(u+.036,0,u-.036,0,F.steel),x(u+.036,-.17,u+.036,0,F.steel),x(u-.036,0,u-.036,-.17,F.steel);x(1.68,.12,1.54,.12,F.guard),x(1.68,-.2,1.68,.12,F.guard),x(1.54,.12,1.54,-.12,F.guard);for(const u of[2.15,-2.15]){const b=u*(l?1:2.1),A=v(o,b,l),z=v(g,b,l),I=[S(o,u,-.2),S(g,u,-.2)];u>0?m(A,z,I[0],I[1],l?F.concrete:F.grass,o.s,g.s,0,1.4):m(I[0],I[1],A,z,l?F.concrete:F.grass,o.s,g.s,0,1.4)}if(!l){for(const[u,b]of[[o,p[y-2]],[g,p[y+1]]])(b==null?void 0:b.way)===j.raised&&m(v(u,4.515,!1),v(u,-4.515,!1),S(u,2.15,-.2),S(u,-2.15,-.2),F.concrete,0,9,0,4);continue}if(x(-2.15,-1.5,2.15,-1.5,F.concrete),x(2.15,-.2,2.15,.75,F.concrete),x(2.15,.75,1.95,.75,F.concrete),x(1.95,.75,1.95,-.2,F.concrete),y%4||d!==ne[0])continue;const[f,,e]=S(o,-2,0),r=Math.min(ae(f,e),.5)-3;n(f,o.y-2.3,e,o.ax,o.az,7.4,.8,1.8),n(f,r,e,o.ax,o.az,3.6,o.y-2.3-r,1.3)}}const t=new re;return t.setAttribute("position",new D(i,3)),t.setAttribute("uv",new D(a,2)),t.setAttribute("kind",new D(h,1)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function qt(){const i=new se({uniforms:{daylight:qe,...st},side:ie,vertexShader:`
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
}`}),a=new J(Lt(),i);return a.name="Surface metro track",a.renderOrder=-3,a.layers.enable(1),a}const X=48,oe={stub:-3.6,lid:-3.5,train:-4};function _t(){const i=new we,a=[],h=[Ee,Ne].map(m=>new ye({colorWrite:!1,side:m}));for(const m of ne.slice(0,2))for(const{s:n,into:s}of m.mouths){const c=ze(m,{s:n,into:s})-.35,t=new Be(new Ge(ce().map(([o,g])=>new te(o,Math.min(g,c))))),d=Me(40),p=U(m,n),w=new J(t,h[+s]);c<M.crown&&(d.uniforms.lid.value=c-.03),d.place(m,s?n+24:n-24,27,s?n:0,s?1e6:n);const{mesh:v}=d,y=U(m,s?n+28:n-28);v.geometry.boundingSphere=new De(new Ue(y.x,y.y,y.z).sub(v.position),40),v.frustumCulled=!0,v.renderOrder=oe.stub,w.renderOrder=oe.lid,w.position.set(p.x,p.y,p.z),w.rotation.y=Math.atan2(-p.ax,-p.az),d.uniforms.mouth.value.x=n,a.push(d),i.add(v,w)}return i.name="Mouths of the metro tunnel",{group:i,stubs:a}}const ve=24;async function Ht({scene:i,paint:a,link:h}){await We(it);const m=qt(),n=_t(),s=new se({vertexShader:a.vertexShader,fragmentShader:rt(a.fragmentShader),defines:a.defines});s.uniforms=a.uniforms,s.defaultAttributeValues=a.defaultAttributeValues;const c=[];for(const e of[!1,!0]){await He();const r=new Oe(ct(ft(e).body),s,ve);Xe(r,"train",e),r.frustumCulled=!1,r.renderOrder=oe.train,r.setMatrixAt(0,new Ce),r.count=1,c.push(r)}if(!Ye.titled){const e=new we;e.add(m,n.group,...c),await Promise.resolve(h(e)).catch(()=>{})}for(const e of c)e.count=0;i.add(m,...c),nt.add(n.group);const t=It();let d;Le(()=>import("./surface-platforms-FuD1WGEJ.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).then(e=>e.surfacePlatforms({scene:i,link:h})).then(e=>{d=e},console.warn);const p=new WeakMap;function w(e){const r=p.get(e),u=Je(e,r==null?void 0:r.track,r==null?void 0:r.s);if(!u)return void p.delete(e);const b=Object.assign(r??{v:e},u);return b.at=b.s+(b.shift??0),r||p.set(e,b),b}const v={track:null,s:0};function y(e){const r=w(e);if(r)return v.track=r.track,v.s=r.at,v}let o=-1/0;const g=new je,l={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},x=({track:e,s:r})=>Qe(e,Math.min(e.length-40,Math.max(40,r)),l);et.metro=(e,r,u,b)=>{const A=y(e);if(!A)return null;x(A);const z=Math.sin(l.yaw),I=Math.cos(l.yaw);return tt(Z,b,u,({x:T,y:C,z:V})=>{const k=T+he(Z.rail,l.offsets,V);return{x:l.x-e.x+k*I+V*z,y:C+l.y+de+he(Z.rail,l.grades,V)-r,z:l.z-e.z+V*I-k*z}})};function f(e,r,u,b,A,z){const I=performance.now(),T=[];for(const k of e){if(k.mode!=="metro")continue;const _=w(k);k.surfaced=!!_,_&&T.push(_)}mt(T,A,Math.min(.25,(I-o)/1e3)),o=I;const C=lt(r),V=t.update(A&&y(A),A,r,x);for(const{uniforms:k}of n.stubs)t.dimmed(k);d==null||d(r);for(const k of c)k.count=0,k.position.copy(C);for(const{v:k,track:_,at:N,drawn:ke}of T){if(k.below=[-33,33].every(Ie=>K(_,N+Ie)===j.tunnel),!ke||u>=4e3||k.below&&k!==A&&!V||(x({track:_,s:N}),V&&k!==A&&Math.hypot(l.x-r.x,l.z-r.z)>420))continue;const B=k===A?z:c[+(Math.hypot(l.x-r.x,l.z-r.z,r.y-l.y)<330)];if(B.count>=ve)continue;g.position.set(l.x,l.y+de,l.z).sub(C),g.rotation.y=l.yaw,g.updateMatrix();const{offsets:Fe,grades:Ae,lineCode:Se}=B.geometry.attributes;Fe.setXYZW(B.count,...l.offsets),Ae.setXYZW(B.count,...l.grades),Ze(Se,B.count,k.line,!1,k===A),B.setMatrixAt(B.count++,g.matrix),K(_,N)===j.ground&&b(l)}for(const k of c)k.visible=k.count>0,k.count&&Ke(k);V&&O.show([...t.parts,...c,...z?[z,z.glazing]:[]])}return{draw:f,track:m}}export{Ht as metroLine,Lt as trackGeometry};
