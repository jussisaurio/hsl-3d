const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/surface-platforms-DDdLkUHc.js","assets/core-DWkOksyo.js","assets/kauppatori-B_GPhL9D.js","assets/three-BgMn9ldl.js","assets/coach-_CHf2vE4.js","assets/index-8gofBjB9.js","assets/fleet-buffers-BQ71bzTE.js","assets/vehicle-datum-BI5ijPIe.js","assets/portrait-sheet-D_wfvQIm.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/street-life-CqPZC9zx.js","assets/hall-folk-CL9V2nmI.js","assets/walk-cycle-D0kuyuy-.js","assets/street-random-BXc0GSDN.js","assets/footpath-CI8DSOrU.js"])))=>i.map(i=>d[i]);
import{s as X,_ as Le,b as qe}from"./three-BgMn9ldl.js";import{az as ge,ax as xe,aj as _e,a8 as oe,V as ce,a9 as ee,D as se,ac as K,U as Ve,I as $e,K as Oe,L as Te,aa as ie,an as G,cF as ye,cm as Pe,M as Ce,co as we,ci as je,B as Ee,f as Be,cH as Ne,cI as Ge,cj as De,g as Ue}from"./core-DWkOksyo.js";import{b as M,m as Y}from"./metro-D1B_8gBc.js";import{bN as E,bO as be,c3 as P,c8 as Re,c9 as Z,ca as j,cb as We,aO as He,cc as Xe,I as Ye,bQ as te,cd as Ze,ce as Ke,cf as Qe,cg as Je,ch as et,ci as tt}from"./index-8gofBjB9.js";import{a3 as nt,b as at,d as ot,e as st,h as ne,g as it}from"./kauppatori-B_GPhL9D.js";import{l as le,u as rt}from"./metro-cabin-ovWnlq9Y.js";import{b as fe}from"./coach-_CHf2vE4.js";import{b as he}from"./vehicle-datum-BI5ijPIe.js";import{i as ct,n as lt}from"./fleet-buffers-BQ71bzTE.js";import{b as ft}from"./metro-model-B5LaZBgY.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-B4YrG34d.js";import"./commuters-DZ29DS4-.js";const ht=110,de=220,dt=150;function Me(c,o){const a=o.v.x-c.v.x,i=o.v.z-c.v.z,r=c.v.angle*Math.PI/180;return Math.hypot(a,i)*Math.sign(a*Math.sin(r)-i*Math.cos(r))}const ue=(c,o,a)=>c.v.line===o.v.line&&c.v.to===o.v.to&&Math.abs(Me(c,o))<a;function ut(c,o){for(const a of c){const{twin:i}=a;i&&!(c.includes(i)&&ue(a,i,de))&&(a.twin=i.twin=void 0)}for(let a=0;a<c.length;a++)for(let i=a+1;i<c.length&&!c[a].twin;i++)!c[i].twin&&ue(c[a],c[i],ht)&&(c[a].twin=c[i],c[i].twin=c[a]);for(const a of c){const{v:i,twin:r,s:d}=a,h=Math.hypot(i.x-a.x,i.z-a.z),t=!(h<de),f=r?Me(a,r)/2:t?0:a.shift;a.shift=t?f:a.shift+(f-a.shift)*-Math.expm1(-h/dt),a.x=i.x,a.z=i.z,a.at=d+a.shift,a.drawn=!r||i===o||r.v!==o&&i.id<r.v.id}}const B=1.5,W=512,q={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function re(){const c=[[M.wall,M.bed],[M.wall,.6],[M.wall,1.3],[M.wall,1.95]];for(let o=0;o<=14;o++){const a=Math.PI*o/14;c.push([M.wall*Math.cos(a),M.spring+(M.crown-M.spring)*Math.sin(a)])}return c.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,M.bed]),c}function mt(){const c=[],o=(t,f,m,w=0,p=Math.hypot(f[0]-t[0],f[1]-t[1]),g)=>c.push({a:t,b:f,kind:m,u0:w,u1:p,normals:g}),a=re(),i=a.map((t,f)=>{const m=a[Math.max(0,f-1)],w=a[Math.min(a.length-1,f+1)],p=Math.hypot(w[0]-m[0],w[1]-m[1]);return[(m[1]-w[1])/p,(w[0]-m[0])/p]});let r=0;for(let t=1;t<a.length;t++){const f=Math.hypot(a[t][0]-a[t-1][0],a[t][1]-a[t-1][1]);o(a[t-1],a[t],q.rock,r,r+f,[i[t-1],i[t]]),r+=f}o([-2.75,M.bed],[M.wall,M.bed],q.bed,-2.75,M.wall),o([-2.75-.2,.32],[-2.1,.32],q.bench),o([-2.1,.32],[-2.1,M.bed],q.bench,.65,1.25);for(const t of[-.762,.762])o([t-.036,0],[t+.036,0],q.steel,1,1.07),o([t-.036,-.17],[t-.036,0],q.steel),o([t+.036,0],[t+.036,-.17],q.steel),o([t-.12,M.bed+.04],[t+.12,M.bed+.04],q.steel,0,.2);o([1.54,.12],[1.68,.12],q.guard),o([1.54,-.14],[1.54,.12],q.guard),o([1.68,.12],[1.68,-.14],q.guard);for(const[t,f]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const m of f){const w=t*(M.wall-.2),p=.032;o([w,m-p],[w-t*p,m],q.cable,m,m),o([w-t*p,m],[w,m+p],q.cable,m,m)}const{side:d,height:h}=M.lamp;for(const t of[1,-1])o([t*d,h-.07],[t*(d-.09),h],q.lamp,0,.5),o([t*(d-.09),h],[t*d,h+.07],q.lamp,.5,1);return c}function pt(c){const o=mt(),a=[],i=[],r=[];for(const{a:h,b:t,kind:f,u0:m,u1:w,normals:p}of o){const g=Math.hypot(t[0]-h[0],t[1]-h[1]),s=a.length/3,l=[(h[1]-t[1])/g,(t[0]-h[0])/g],[v,x]=p??[l,l];for(let n=0;n<c;n++)for(const[e,y,u]of[[h,m,v],[t,w,x]])a.push(e[0],e[1],n),i.push(u[0],u[1],f,y);for(let n=0;n<c-1;n++){const e=s+2*n;r.push(e,e+1,e+2,e+2,e+1,e+3)}}const d=new ie;return d.setAttribute("position",new G(a,3)),d.setAttribute("shape",new G(i,4)),d.setIndex(r),d}const vt=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${B.toFixed(1)},ends.x,ends.y);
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
vec3 world=p.xyz+d.xyz*(s-k*${B.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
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
}`,yt=8,I=256;let $;function wt(){if($)return $;const c=new Float32Array(I*I),o=new Uint8Array(I*I*4);function a(h,t,f,m,w){const p=Float32Array.from({length:t*f},(g,s)=>{const l=Math.sin(s*127.1+w*311.7)*43758.5453;return l-Math.floor(l)-.5});for(let g=0;g<I;g++)for(let s=0;s<I;s++){const l=s*t/I,v=g*f/I,x=Math.floor(l),n=Math.floor(v),e=(l-x)**2*(3-2*(l-x)),y=(v-n)**2*(3-2*(v-n)),u=(x+1)%t,b=(n+1)%f*t,S=n*t;h[g*I+s]+=m*((p[S+x]*(1-e)+p[S+u]*e)*(1-y)+(p[b+x]*(1-e)+p[b+u]*e)*y)}}for(let h=0,t=6,f=7,m=.5;h<5;h++,t*=2,f*=2,m*=.62)a(c,t,f,m,h+1);const i=new Float32Array(I*I);a(i,5,4,.7,11),a(i,13,11,.3,12);const r=(h,t)=>c[(t&I-1)*I+(h&I-1)],d=h=>Math.max(0,Math.min(255,Math.round(255*(.5+h))));for(let h=0;h<I;h++)for(let t=0;t<I;t++){const f=(h*I+t)*4;o.set([d(r(t,h)*.8),d((r(t+1,h)-r(t-1,h))*1.2),d((r(t,h+1)-r(t,h-1))*1.2),d(i[h*I+t])],f)}return $=new ge(o,I,I,xe,Ve),$.wrapS=$.wrapT=$e,$.magFilter=Oe,$.minFilter=Te,$.generateMipmaps=!0,$.anisotropy=8,$.needsUpdate=!0,$}const T=[0,0],U=[0,0];function ze(c){const o=new Float32Array(W*2*4),a=new ge(o,W,2,xe,_e),i={way:{value:a},first:{value:0},lid:{value:99},reach:{value:new ee(0,1e6)},ends:{value:new ee(0,1e6)},train:{value:new ce(0,0,0,0)},mouth:{value:new ce(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:wt()}},r=new oe({defines:{MOVES:1,TILE:yt.toFixed(1)},side:se,uniforms:i,vertexShader:gt,fragmentShader:xt}),d=new K(pt(c),r),h=d.position;d.frustumCulled=!1,d.name="Metro tunnel";let t,f=0,m=-1;function w(s,l){const v=l*B,x=l%W*4;E(s,v-.5,T),E(s,v+.5,U);const n=U[0]-T[0],e=U[1]-T[1],y=Math.hypot(n,e)||1;o.set([(T[0]+U[0])/2-h.x,be(s,v),(T[1]+U[1])/2-h.z,0],x),o.set([n/y,0,e/y,0],x+W*4)}function p(s,l,v,x,n){const e=Math.max(0,Math.floor((l-v)/B)),y=Math.min(Math.floor(s.length/B),e+c-1);E(s,l,T),(t!==s||e>m||y<f||Math.hypot(T[0]-h.x,T[1]-h.z)>1500)&&(h.set(Math.round(T[0]),0,Math.round(T[1])),t=s,f=e,m=e-1);let u=!1;for(let b=m+1;b<=y;b++,u=!0)w(s,b);for(let b=f-1;b>=e;b--,u=!0)w(s,b);f=e,m=y,u&&(a.needsUpdate=!0),i.first.value=e,i.reach.value.set(Math.max(e,Math.floor(x/B)),Math.min(y,Math.ceil(n/B))),i.ends.value.set(x,n)}function g(){d.removeFromParent(),d.geometry.dispose(),a.dispose(),r.dispose()}return{mesh:d,uniforms:i,place:p,dispose:g}}function bt(){const i=[],r=[[-7,-2],[7,-2],[7,9],[-7,9]];r.forEach(([t,f],m)=>{const[w,p]=r[(m+1)%4];i.push(t,f,0,w,p,0,t,f,-90,t,f,-90,w,p,0,w,p,-90)});for(const t of[0,1,2,0,2,3])i.push(...r[t],-90);const d=new ie().setAttribute("position",new G(i,3)),h=new K(d,new ye({side:se,toneMapped:!1}));return h.name="End of the tunnel",h.frustumCulled=!1,h}const me=Y.length/2,Mt=260,pe=130,zt=2e4,kt=1.1;function Ft(c,o){var h;const{mouths:a}=c;let i=((h=a[0])==null?void 0:h.into)===!1||!a.length&&Z(c,o)===j.tunnel?0:1/0,r;function d(t,f){const m=Math.min(t>0?o-t:1/0,f<c.length?f-o:1/0);(!r||m>r.into)&&(r={from:t,to:f,into:m,mouth:t>0&&(f>=c.length||o-t<f-o)?t:f<c.length?f:-1e5})}for(const t of a)t.into?i=t.s:(d(i,t.s),i=1/0);return i<1/0&&d(i,c.length),r}const Q=[0,0],R=[0,0],J=[0,0];function At(c,o){E(c,o-12,Q),E(c,o,R),E(c,o+12,J);const a=R[0]-Q[0],i=R[1]-Q[1],r=J[0]-R[0],d=J[1]-R[1];return(a*d-i*r)/(Math.hypot(a,i)*Math.hypot(r,d)||1)/12}function St({clock:c=()=>performance.now()}={}){let o,a,i=-1/0,r,d=1;const h=[],t={};function f(s){return P.deep=!1,P.portal=1/0,P.ride=void 0,r=void 0,d=1,le(1,0,0),o&&s-i>zt&&(o.dispose(),a.geometry.dispose(),a.material.dispose(),o=a=void 0,h.length=0),!1}function m(s,l,v,x){if(!r||r.id!==s||r.track!==l||Math.abs(v-r.s)>60)return r={id:s,track:l,s:v,now:x,speed:0,effort:0,fresh:!0},1;const n=Math.min(.25,(x-r.now)/1e3);if(n<=0)return 0;const e=(v-r.s)/n,y=r.speed;r.speed=r.fresh?e:y+(e-y)*-Math.expm1(-n/.12);const u=r.fresh?0:(r.speed-y)/n;return r.effort+=(u-r.effort)*-Math.expm1(-n/.35),Object.assign(r,{s:v,now:x,fresh:!1}),n}function w(s,l,v,x){var _;const n=c();if(!s)return f(n);const{track:e,s:y}=s,u=x(s),b=m(l.id,e,y,n),S=y-(v.x-u.x)*Math.sin(u.yaw)-(v.z-u.z)*Math.cos(u.yaw),k=Ft(e,S),L=(k==null?void 0:k.into)??-1/0;L>-700&&!o&&(o=ze(Mt),a=bt(),h.push(o.mesh,a)),P.deep=L>((k==null?void 0:k.mouth)===(k==null?void 0:k.to)?3:0),P.portal=Math.abs(L);const O=L>0?0:1;d+=Math.sign(O-d)*Math.min(Math.abs(O-d),b/1.1);const z=Math.min(30,Math.max(0,r.speed))/120;if(le(d,y,z),o&&L>-700){i=n;const{uniforms:C}=o;if(o.place(e,S,pe,k.from,k.to),C.train.value.set(y,me,1,1),C.smear.value=z,C.gain.value=1-.5*d,p(C.mouth.value,k.mouth),a.visible=P.portal<pe+160,a.visible&&k.mouth>0){const N=x({track:e,s:k.mouth});a.position.set(N.x,N.y,N.z),a.rotation.y=N.yaw+(k.mouth===k.from?Math.PI:0);const V=X.dayMix.value;a.material.color.setRGB(.04+.9*V,.05+.9*V,.08+.9*V),x(s)}}return P.ride=Object.assign(t,{id:l.id,inside:!0,speed:Math.max(0,r.speed),effort:r.effort,bend:At(e,S),tunnel:Math.min(1,Math.max(0,.5+L/12)),hall:0,walls:L>0?kt:0,portal:P.portal,doors:0,closing:!1,next:(_=Re(e,y))==null?void 0:_.name,crowd:0}),P.deep}function p(s,l){const[v,x,n]=X.skyLight.value,e=X.dayMix.value;s.set(l,.01+1.5*v*e,.012+1.5*x*e,.018+1.5*n*e)}function g(s){p(s.mouth.value,s.mouth.value.x),s.gain.value=1-.5*X.dayMix.value,r?s.train.value.set(r.s,me,1,1):s.train.value.z=s.train.value.w=0}return{update:w,dimmed:g,parts:h}}const F={ballast:0,concrete:1,steel:2,guard:3,grass:4},A=(c,o,a)=>[c.x-c.az*o,c.y+a,c.z+c.ax*o];function D(c,o){const a=E(c,o,[0,0]),i=E(c,o+1,[0,0]),r=i[0]-a[0],d=i[1]-a[1],h=Math.hypot(r,d)||1;return{x:a[0],z:a[1],ax:r/h,az:d/h,y:be(c,o),s:o,way:Z(c,o)}}function ke(c,{s:o,into:a}){const{x:i,y:r,z:d}=D(c,o+(a?H:-H));return Math.max(4.4,Math.min(5.35,ne(i,d)-r))}function It(){const c=[],o=[],a=[];function i(f,m,w,p,g,s,l,v,x){c.push(...f,...m,...w,...w,...m,...p),o.push(s,v,l,v,s,x,s,x,l,v,l,x);for(let n=0;n<6;n++)a.push(g)}function r(f,m,w,p,g,s,l,v,x=F.concrete){const n=(e,y,u)=>[f+(p*v*u-g*s*e)/2,m+l*y,w+(g*v*u+p*s*e)/2];for(const[e,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=e?[e,e]:[-y,y],b=e?[e,-e]:[y,y];i(n(u[0],0,u[1]),n(b[0],0,b[1]),n(u[0],1,u[1]),n(b[0],1,b[1]),x,0,e?v:s,0,l)}i(n(1,1,-1),n(1,1,1),n(-1,1,-1),n(-1,1,1),x,0,v,0,s)}const d={side:3.35,foot:-3};function h(f,{s:m,into:w}){const p=D(f,m),g=D(f,m+(w?H:-H)),s=ke(f,{s:m,into:w}),l=re().map(([n,e])=>[n,Math.min(e,s-.35)]),v=l.map(([n,e],y)=>{if(e<=M.bed)return[Math.sign(n)*d.side,d.foot];if(e<=M.spring)return[Math.sign(n)*d.side,e];const u=Math.max(Math.abs(n)/d.side,(e-M.spring)/(s-M.spring));return[n/u,M.spring+(e-M.spring)/u]});for(let n=1;n<l.length;n++){const[e,y,u,b]=[v[n-1],v[n],l[n-1],l[n]];i(A(p,...e),A(p,...y),A(p,...u),A(p,...b),F.concrete,e[0],y[0],e[1],u[1])}i(A(p,-3.35,d.foot),A(p,d.side,d.foot),A(p,-2.75,M.bed),A(p,M.wall,M.bed),F.concrete,0,6,0,2);const x=(n,e,y,u)=>i(A(p,n,e),A(g,n,e),A(p,y,u),A(g,y,u),F.concrete,0,H,0,Math.hypot(y-n,u-e));x(d.side,d.foot,d.side,s),x(d.side,s,-3.35,s),x(-3.35,s,-3.35,d.foot)}for(const f of te.slice(0,2)){const m=[],w=g=>g.way===j.ground||g.way===j.raised;for(let g=6;g<f.length-6;g+=10)m.push(D(f,g));for(const g of f.mouths)h(f,g);const p=(g,s,l)=>{const v=A(g,s,0);return l?A(g,s,-1.5):(v[1]=Math.min(v[1]-.3,ne(v[0],v[2])-.3),v)};for(let g=1;g<m.length;g++){const s=m[g-1],l=m[g];if(!w(s)&&!w(l))continue;const v=s.way===j.raised||l.way===j.raised,x=(u,b,S,k,L,O=u,z=S)=>i(A(s,u,b),A(l,u,b),A(s,S,k),A(l,S,k),L,s.s,l.s,O,z);x(2.15,-.2,-2.15,-.2,F.ballast);for(const u of[-.762,.762])x(u+.036,0,u-.036,0,F.steel),x(u+.036,-.17,u+.036,0,F.steel),x(u-.036,0,u-.036,-.17,F.steel);x(1.68,.12,1.54,.12,F.guard),x(1.68,-.2,1.68,.12,F.guard),x(1.54,.12,1.54,-.12,F.guard);for(const u of[2.15,-2.15]){const b=u*(v?1:2.1),S=p(s,b,v),k=p(l,b,v),L=[A(s,u,-.2),A(l,u,-.2)];u>0?i(S,k,L[0],L[1],v?F.concrete:F.grass,s.s,l.s,0,1.4):i(L[0],L[1],S,k,v?F.concrete:F.grass,s.s,l.s,0,1.4)}if(!v){for(const[u,b]of[[s,m[g-2]],[l,m[g+1]]])(b==null?void 0:b.way)===j.raised&&i(p(u,4.515,!1),p(u,-4.515,!1),A(u,2.15,-.2),A(u,-2.15,-.2),F.concrete,0,9,0,4);continue}if(x(-2.15,-1.5,2.15,-1.5,F.concrete),x(2.15,-.2,2.15,.75,F.concrete),x(2.15,.75,1.95,.75,F.concrete),x(1.95,.75,1.95,-.2,F.concrete),g%4||f!==te[0])continue;const[n,,e]=A(s,-2,0),y=Math.min(ne(n,e),.5)-3;r(n,s.y-2.3,e,s.ax,s.az,7.4,.8,1.8),r(n,y,e,s.ax,s.az,3.6,s.y-2.3-y,1.3)}}const t=new ie;return t.setAttribute("position",new G(c,3)),t.setAttribute("uv",new G(o,2)),t.setAttribute("kind",new G(a,1)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Lt(){const c=new oe({uniforms:{daylight:qe,...st},side:se,vertexShader:`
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
}`}),o=new K(It(),c);return o.name="Surface metro track",o.renderOrder=-3,o.layers.enable(1),o}const H=48,ae={stub:-3.6,lid:-3.5,train:-4};function qt(){const c=new we,o=[],a=[Ee,Be].map(i=>new ye({colorWrite:!1,side:i}));for(const i of te.slice(0,2))for(const{s:r,into:d}of i.mouths){const h=ke(i,{s:r,into:d})-.35,t=new Ne(new Ge(re().map(([s,l])=>new ee(s,Math.min(l,h))))),f=ze(40),m=D(i,r),w=new K(t,a[+d]);h<M.crown&&(f.uniforms.lid.value=h-.03),f.place(i,d?r+24:r-24,27,d?r:0,d?1e6:r);const{mesh:p}=f,g=D(i,d?r+28:r-28);p.geometry.boundingSphere=new De(new Ue(g.x,g.y,g.z).sub(p.position),40),p.frustumCulled=!0,p.renderOrder=ae.stub,w.renderOrder=ae.lid,w.position.set(m.x,m.y,m.z),w.rotation.y=Math.atan2(-m.ax,-m.az),f.uniforms.mouth.value.x=r,o.push(f),c.add(p,w)}return c.name="Mouths of the metro tunnel",{group:c,stubs:o}}const ve=24;async function Wt({scene:c,paint:o,link:a}){await We(it);const i=Lt(),r=qt(),d=new oe({vertexShader:o.vertexShader,fragmentShader:rt(o.fragmentShader),defines:o.defines});d.uniforms=o.uniforms,d.defaultAttributeValues=o.defaultAttributeValues;const h=[];for(const n of[!1,!0]){await He();const e=new Pe(ct(ft(n).body),d,ve);Xe(e,"train",n),e.frustumCulled=!1,e.renderOrder=ae.train,e.setMatrixAt(0,new Ce),e.count=1,h.push(e)}if(!Ye.titled){const n=new we;n.add(i,r.group,...h),await Promise.resolve(a(n)).catch(()=>{})}for(const n of h)n.count=0;c.add(i,...h),nt.add(r.group);const t=St();let f;Le(()=>import("./surface-platforms-DDdLkUHc.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])).then(n=>n.surfacePlatforms({scene:c,link:a})).then(n=>{f=n},console.warn);const m=new WeakMap;function w(n){const e=m.get(n),y=Qe(n,e==null?void 0:e.track,e==null?void 0:e.s);if(!y)return void m.delete(n);const u=Object.assign(e??{v:n},y);return u.at=u.s+(u.shift??0),e||m.set(n,u),u}const p={track:null,s:0};function g(n){const e=w(n);if(e)return p.track=e.track,p.s=e.at,p}const s=new je,l={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},v=({track:n,s:e})=>Je(n,Math.min(n.length-40,Math.max(40,e)),l);et.metro=(n,e,y,u)=>{const b=g(n);if(!b)return null;v(b);const S=Math.sin(l.yaw),k=Math.cos(l.yaw);return tt(Y,u,y,({x:L,y:O,z})=>{const _=L+fe(Y.rail,l.offsets,z);return{x:l.x-n.x+_*k+z*S,y:O+l.y+he+fe(Y.rail,l.grades,z)-e,z:l.z-n.z+z*k-_*S}})};function x(n,e,y,u,b,S){const k=[];for(const z of n){if(z.mode!=="metro")continue;const _=w(z);z.surfaced=!!_,_&&k.push(_)}ut(k,b);const L=lt(e),O=t.update(b&&g(b),b,e,v);for(const{uniforms:z}of r.stubs)t.dimmed(z);f==null||f(e);for(const z of h)z.count=0,z.position.copy(L);for(const{v:z,track:_,at:C,drawn:N}of k){if(z.below=[-33,33].every(Ie=>Z(_,C+Ie)===j.tunnel),!N||y>=4e3||z.below&&z!==b&&!O||(v({track:_,s:C}),O&&z!==b&&Math.hypot(l.x-e.x,l.z-e.z)>420))continue;const V=z===b?S:h[+(Math.hypot(l.x-e.x,l.z-e.z,e.y-l.y)<330)];if(V.count>=ve)continue;s.position.set(l.x,l.y+he,l.z).sub(L),s.rotation.y=l.yaw,s.updateMatrix();const{offsets:Fe,grades:Ae,lineCode:Se}=V.geometry.attributes;Fe.setXYZW(V.count,...l.offsets),Ae.setXYZW(V.count,...l.grades),Ze(Se,V.count,z.line,!1,z===b),V.setMatrixAt(V.count++,s.matrix),Z(_,C)===j.ground&&u(l)}for(const z of h)z.visible=z.count>0,z.count&&Ke(z);O&&P.show([...t.parts,...h,...S?[S,S.glazing]:[]])}return{draw:x,track:i}}export{Wt as metroLine,It as trackGeometry};
