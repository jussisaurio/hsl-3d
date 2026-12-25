const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/surface-platforms-gyBxfGF7.js","assets/core-DWkOksyo.js","assets/kauppatori-BJhTwtze.js","assets/three-DWSVWc9P.js","assets/coach-_CHf2vE4.js","assets/index-Bc3ohLqa.js","assets/fleet-buffers-BQ71bzTE.js","assets/vehicle-datum-BI5ijPIe.js","assets/portrait-sheet-D_wfvQIm.js","assets/face-shape-hNAYFYEM.js","assets/index-CXU-7X4V.css","assets/street-life-CqPZC9zx.js","assets/hall-folk-MKotPiZy.js","assets/walk-cycle-DyW2980Q.js","assets/street-random-BXc0GSDN.js"])))=>i.map(i=>d[i]);
import{s as W,_ as Me,b as ze}from"./three-DWSVWc9P.js";import{az as me,ax as ve,aj as ke,a8 as ne,V as ce,a9 as ee,D as se,ac as Y,U as Fe,I as Ae,K as Se,L as Ie,aa as ie,an as j,cF as ge,cm as Le,M as qe,co as xe,ci as _e,B as Ve,f as $e,cH as Te,cI as Oe,cj as Pe,g as Ce}from"./core-DWkOksyo.js";import{b as z,m as K}from"./metro-D1B_8gBc.js";import{bC as O,bD as ye,bE as $,bF as Ee,bG as X,bH as T,bI as Ne,aN as je,bJ as Be,I as Ge,bK as te,bL as De,bM as Ue,bN as He,bO as Re,bP as We,bQ as Ke}from"./index-Bc3ohLqa.js";import{$ as Xe,b as Ye,d as Ze,e as Je,h as ae,g as Qe}from"./kauppatori-BJhTwtze.js";import{l as le,u as et}from"./metro-cabin-C1ZCdgrM.js";import{b as fe}from"./coach-_CHf2vE4.js";import{b as he}from"./vehicle-datum-BI5ijPIe.js";import{i as tt,n as at}from"./fleet-buffers-BQ71bzTE.js";import{b as ot}from"./metro-model-B5LaZBgY.js";import"/hsl-3d/assets/data-5081ec7ad15055e9611ed54d.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-B4YrG34d.js";import"./commuters-DZ29DS4-.js";const P=1.5,U=512,q={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function re(){const g=[[z.wall,z.bed],[z.wall,.6],[z.wall,1.3],[z.wall,1.95]];for(let o=0;o<=14;o++){const u=Math.PI*o/14;g.push([z.wall*Math.cos(u),z.spring+(z.crown-z.spring)*Math.sin(u)])}return g.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,z.bed]),g}function nt(){const g=[],o=(e,l,p,b=0,v=Math.hypot(l[0]-e[0],l[1]-e[1]),c)=>g.push({a:e,b:l,kind:p,u0:b,u1:v,normals:c}),u=re(),m=u.map((e,l)=>{const p=u[Math.max(0,l-1)],b=u[Math.min(u.length-1,l+1)],v=Math.hypot(b[0]-p[0],b[1]-p[1]);return[(p[1]-b[1])/v,(b[0]-p[0])/v]});let r=0;for(let e=1;e<u.length;e++){const l=Math.hypot(u[e][0]-u[e-1][0],u[e][1]-u[e-1][1]);o(u[e-1],u[e],q.rock,r,r+l,[m[e-1],m[e]]),r+=l}o([-2.75,z.bed],[z.wall,z.bed],q.bed,-2.75,z.wall),o([-2.75-.2,.32],[-2.1,.32],q.bench),o([-2.1,.32],[-2.1,z.bed],q.bench,.65,1.25);for(const e of[-.762,.762])o([e-.036,0],[e+.036,0],q.steel,1,1.07),o([e-.036,-.17],[e-.036,0],q.steel),o([e+.036,0],[e+.036,-.17],q.steel),o([e-.12,z.bed+.04],[e+.12,z.bed+.04],q.steel,0,.2);o([1.54,.12],[1.68,.12],q.guard),o([1.54,-.14],[1.54,.12],q.guard),o([1.68,.12],[1.68,-.14],q.guard);for(const[e,l]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const p of l){const b=e*(z.wall-.2),v=.032;o([b,p-v],[b-e*v,p],q.cable,p,p),o([b-e*v,p],[b,p+v],q.cable,p,p)}const{side:f,height:h}=z.lamp;for(const e of[1,-1])o([e*f,h-.07],[e*(f-.09),h],q.lamp,0,.5),o([e*(f-.09),h],[e*f,h+.07],q.lamp,.5,1);return g}function st(g){const o=nt(),u=[],m=[],r=[];for(const{a:h,b:e,kind:l,u0:p,u1:b,normals:v}of o){const c=Math.hypot(e[0]-h[0],e[1]-h[1]),t=u.length/3,x=[(h[1]-e[1])/c,(e[0]-h[0])/c],[i,n]=v??[x,x];for(let s=0;s<g;s++)for(const[a,y,d]of[[h,p,i],[e,b,n]])u.push(a[0],a[1],s),m.push(d[0],d[1],l,y);for(let s=0;s<g-1;s++){const a=t+2*s;r.push(a,a+1,a+2,a+2,a+1,a+3)}}const f=new ie;return f.setAttribute("position",new j(u,3)),f.setAttribute("shape",new j(m,4)),f.setIndex(r),f}const it=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${z.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(z.lamp.side-.12).toFixed(2)}:-${(z.lamp.side-.12).toFixed(2)},${z.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,rt=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${P.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${U}.));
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
vec3 world=p.xyz+d.xyz*(s-k*${P.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,ct=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${it}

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
}`,lt=8,S=256;let _;function ft(){if(_)return _;const g=new Float32Array(S*S),o=new Uint8Array(S*S*4);function u(h,e,l,p,b){const v=Float32Array.from({length:e*l},(c,t)=>{const x=Math.sin(t*127.1+b*311.7)*43758.5453;return x-Math.floor(x)-.5});for(let c=0;c<S;c++)for(let t=0;t<S;t++){const x=t*e/S,i=c*l/S,n=Math.floor(x),s=Math.floor(i),a=(x-n)**2*(3-2*(x-n)),y=(i-s)**2*(3-2*(i-s)),d=(n+1)%e,M=(s+1)%l*e,I=s*e;h[c*S+t]+=p*((v[I+n]*(1-a)+v[I+d]*a)*(1-y)+(v[M+n]*(1-a)+v[M+d]*a)*y)}}for(let h=0,e=6,l=7,p=.5;h<5;h++,e*=2,l*=2,p*=.62)u(g,e,l,p,h+1);const m=new Float32Array(S*S);u(m,5,4,.7,11),u(m,13,11,.3,12);const r=(h,e)=>g[(e&S-1)*S+(h&S-1)],f=h=>Math.max(0,Math.min(255,Math.round(255*(.5+h))));for(let h=0;h<S;h++)for(let e=0;e<S;e++){const l=(h*S+e)*4;o.set([f(r(e,h)*.8),f((r(e+1,h)-r(e-1,h))*1.2),f((r(e,h+1)-r(e,h-1))*1.2),f(m[h*S+e])],l)}return _=new me(o,S,S,ve,Fe),_.wrapS=_.wrapT=Ae,_.magFilter=Se,_.minFilter=Ie,_.generateMipmaps=!0,_.anisotropy=8,_.needsUpdate=!0,_}const V=[0,0],G=[0,0];function we(g){const o=new Float32Array(U*2*4),u=new me(o,U,2,ve,ke),m={way:{value:u},first:{value:0},lid:{value:99},reach:{value:new ee(0,1e6)},ends:{value:new ee(0,1e6)},train:{value:new ce(0,0,0,0)},mouth:{value:new ce(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:ft()}},r=new ne({defines:{MOVES:1,TILE:lt.toFixed(1)},side:se,uniforms:m,vertexShader:rt,fragmentShader:ct}),f=new Y(st(g),r),h=f.position;f.frustumCulled=!1,f.name="Metro tunnel";let e,l=0,p=-1;function b(t,x){const i=x*P,n=x%U*4;O(t,i-.5,V),O(t,i+.5,G);const s=G[0]-V[0],a=G[1]-V[1],y=Math.hypot(s,a)||1;o.set([(V[0]+G[0])/2-h.x,ye(t,i),(V[1]+G[1])/2-h.z,0],n),o.set([s/y,0,a/y,0],n+U*4)}function v(t,x,i,n,s){const a=Math.max(0,Math.floor((x-i)/P)),y=Math.min(Math.floor(t.length/P),a+g-1);O(t,x,V),(e!==t||a>p||y<l||Math.hypot(V[0]-h.x,V[1]-h.z)>1500)&&(h.set(Math.round(V[0]),0,Math.round(V[1])),e=t,l=a,p=a-1);let d=!1;for(let M=p+1;M<=y;M++,d=!0)b(t,M);for(let M=l-1;M>=a;M--,d=!0)b(t,M);l=a,p=y,d&&(u.needsUpdate=!0),m.first.value=a,m.reach.value.set(Math.max(a,Math.floor(n/P)),Math.min(y,Math.ceil(s/P))),m.ends.value.set(n,s)}function c(){f.removeFromParent(),f.geometry.dispose(),u.dispose(),r.dispose()}return{mesh:f,uniforms:m,place:v,dispose:c}}function ht(){const m=[],r=[[-7,-2],[7,-2],[7,9],[-7,9]];r.forEach(([e,l],p)=>{const[b,v]=r[(p+1)%4];m.push(e,l,0,b,v,0,e,l,-90,e,l,-90,b,v,0,b,v,-90)});for(const e of[0,1,2,0,2,3])m.push(...r[e],-90);const f=new ie().setAttribute("position",new j(m,3)),h=new Y(f,new ge({side:se,toneMapped:!1}));return h.name="End of the tunnel",h.frustumCulled=!1,h}const de=K.length/2,dt=260,ue=130,ut=2e4,pt=1.1;function mt(g,o){var h;const{mouths:u}=g;let m=((h=u[0])==null?void 0:h.into)===!1||!u.length&&X(g,o)===T.tunnel?0:1/0,r;function f(e,l){const p=Math.min(e>0?o-e:1/0,l<g.length?l-o:1/0);(!r||p>r.into)&&(r={from:e,to:l,into:p,mouth:e>0&&(l>=g.length||o-e<l-o)?e:l<g.length?l:-1e5})}for(const e of u)e.into?m=e.s:(f(m,e.s),m=1/0);return m<1/0&&f(m,g.length),r}const J=[0,0],D=[0,0],Q=[0,0];function vt(g,o){O(g,o-12,J),O(g,o,D),O(g,o+12,Q);const u=D[0]-J[0],m=D[1]-J[1],r=Q[0]-D[0],f=Q[1]-D[1];return(u*f-m*r)/(Math.hypot(u,m)*Math.hypot(r,f)||1)/12}function gt({clock:g=()=>performance.now()}={}){let o,u,m=-1/0,r,f=1;const h=[],e={};function l(t){return $.deep=!1,$.portal=1/0,$.ride=void 0,r=void 0,f=1,le(1,0,0),o&&t-m>ut&&(o.dispose(),u.geometry.dispose(),u.material.dispose(),o=u=void 0,h.length=0),!1}function p(t,x,i,n){if(!r||r.id!==t||r.track!==x||Math.abs(i-r.s)>60)return r={id:t,track:x,s:i,now:n,speed:0,effort:0,fresh:!0},1;const s=Math.min(.25,(n-r.now)/1e3);if(s<=0)return 0;const a=(i-r.s)/s,y=r.speed;r.speed=r.fresh?a:y+(a-y)*-Math.expm1(-s/.12);const d=r.fresh?0:(r.speed-y)/s;return r.effort+=(d-r.effort)*-Math.expm1(-s/.35),Object.assign(r,{s:i,now:n,fresh:!1}),s}function b(t,x,i,n){var R;const s=g();if(!t)return l(s);const{track:a,s:y}=t,d=n(t),M=p(x.id,a,y,s),I=y-(i.x-d.x)*Math.sin(d.yaw)-(i.z-d.z)*Math.cos(d.yaw),w=mt(a,I),k=(w==null?void 0:w.into)??-1/0;k>-700&&!o&&(o=we(dt),u=ht(),h.push(o.mesh,u)),$.deep=k>((w==null?void 0:w.mouth)===(w==null?void 0:w.to)?3:0),$.portal=Math.abs(k);const L=k>0?0:1;f+=Math.sign(L-f)*Math.min(Math.abs(L-f),M/1.1);const C=Math.min(30,Math.max(0,r.speed))/120;if(le(f,y,C),o&&k>-700){m=s;const{uniforms:E}=o;if(o.place(a,I,ue,w.from,w.to),E.train.value.set(y,de,1,1),E.smear.value=C,E.gain.value=1-.5*f,v(E.mouth.value,w.mouth),u.visible=$.portal<ue+160,u.visible&&w.mouth>0){const N=n({track:a,s:w.mouth});u.position.set(N.x,N.y,N.z),u.rotation.y=N.yaw+(w.mouth===w.from?Math.PI:0);const Z=W.dayMix.value;u.material.color.setRGB(.04+.9*Z,.05+.9*Z,.08+.9*Z),n(t)}}return $.ride=Object.assign(e,{id:x.id,inside:!0,speed:Math.max(0,r.speed),effort:r.effort,bend:vt(a,I),tunnel:Math.min(1,Math.max(0,.5+k/12)),hall:0,walls:k>0?pt:0,portal:$.portal,doors:0,closing:!1,next:(R=Ee(a,y))==null?void 0:R.name,crowd:0}),$.deep}function v(t,x){const[i,n,s]=W.skyLight.value,a=W.dayMix.value;t.set(x,.01+1.5*i*a,.012+1.5*n*a,.018+1.5*s*a)}function c(t){v(t.mouth.value,t.mouth.value.x),t.gain.value=1-.5*W.dayMix.value,r?t.train.value.set(r.s,de,1,1):t.train.value.z=t.train.value.w=0}return{update:b,dimmed:c,parts:h}}const F={ballast:0,concrete:1,steel:2,guard:3,grass:4},A=(g,o,u)=>[g.x-g.az*o,g.y+u,g.z+g.ax*o];function B(g,o){const u=O(g,o,[0,0]),m=O(g,o+1,[0,0]),r=m[0]-u[0],f=m[1]-u[1],h=Math.hypot(r,f)||1;return{x:u[0],z:u[1],ax:r/h,az:f/h,y:ye(g,o),s:o,way:X(g,o)}}function be(g,{s:o,into:u}){const{x:m,y:r,z:f}=B(g,o+(u?H:-H));return Math.max(4.4,Math.min(5.35,ae(m,f)-r))}function xt(){const g=[],o=[],u=[];function m(l,p,b,v,c,t,x,i,n){g.push(...l,...p,...b,...b,...p,...v),o.push(t,i,x,i,t,n,t,n,x,i,x,n);for(let s=0;s<6;s++)u.push(c)}function r(l,p,b,v,c,t,x,i,n=F.concrete){const s=(a,y,d)=>[l+(v*i*d-c*t*a)/2,p+x*y,b+(c*i*d+v*t*a)/2];for(const[a,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const d=a?[a,a]:[-y,y],M=a?[a,-a]:[y,y];m(s(d[0],0,d[1]),s(M[0],0,M[1]),s(d[0],1,d[1]),s(M[0],1,M[1]),n,0,a?i:t,0,x)}m(s(1,1,-1),s(1,1,1),s(-1,1,-1),s(-1,1,1),n,0,i,0,t)}const f={side:3.35,foot:-3};function h(l,{s:p,into:b}){const v=B(l,p),c=B(l,p+(b?H:-H)),t=be(l,{s:p,into:b}),x=re().map(([s,a])=>[s,Math.min(a,t-.35)]),i=x.map(([s,a],y)=>{if(a<=z.bed)return[Math.sign(s)*f.side,f.foot];if(a<=z.spring)return[Math.sign(s)*f.side,a];const d=Math.max(Math.abs(s)/f.side,(a-z.spring)/(t-z.spring));return[s/d,z.spring+(a-z.spring)/d]});for(let s=1;s<x.length;s++){const[a,y,d,M]=[i[s-1],i[s],x[s-1],x[s]];m(A(v,...a),A(v,...y),A(v,...d),A(v,...M),F.concrete,a[0],y[0],a[1],d[1])}m(A(v,-3.35,f.foot),A(v,f.side,f.foot),A(v,-2.75,z.bed),A(v,z.wall,z.bed),F.concrete,0,6,0,2);const n=(s,a,y,d)=>m(A(v,s,a),A(c,s,a),A(v,y,d),A(c,y,d),F.concrete,0,H,0,Math.hypot(y-s,d-a));n(f.side,f.foot,f.side,t),n(f.side,t,-3.35,t),n(-3.35,t,-3.35,f.foot)}for(const l of te.slice(0,2)){const p=[],b=c=>c.way===T.ground||c.way===T.raised;for(let c=6;c<l.length-6;c+=10)p.push(B(l,c));for(const c of l.mouths)h(l,c);const v=(c,t,x)=>{const i=A(c,t,0);return x?A(c,t,-1.5):(i[1]=Math.min(i[1]-.3,ae(i[0],i[2])-.3),i)};for(let c=1;c<p.length;c++){const t=p[c-1],x=p[c];if(!b(t)&&!b(x))continue;const i=t.way===T.raised||x.way===T.raised,n=(d,M,I,w,k,L=d,C=I)=>m(A(t,d,M),A(x,d,M),A(t,I,w),A(x,I,w),k,t.s,x.s,L,C);n(2.15,-.2,-2.15,-.2,F.ballast);for(const d of[-.762,.762])n(d+.036,0,d-.036,0,F.steel),n(d+.036,-.17,d+.036,0,F.steel),n(d-.036,0,d-.036,-.17,F.steel);n(1.68,.12,1.54,.12,F.guard),n(1.68,-.2,1.68,.12,F.guard),n(1.54,.12,1.54,-.12,F.guard);for(const d of[2.15,-2.15]){const M=d*(i?1:2.1),I=v(t,M,i),w=v(x,M,i),k=[A(t,d,-.2),A(x,d,-.2)];d>0?m(I,w,k[0],k[1],i?F.concrete:F.grass,t.s,x.s,0,1.4):m(k[0],k[1],I,w,i?F.concrete:F.grass,t.s,x.s,0,1.4)}if(!i){for(const[d,M]of[[t,p[c-2]],[x,p[c+1]]])(M==null?void 0:M.way)===T.raised&&m(v(d,4.515,!1),v(d,-4.515,!1),A(d,2.15,-.2),A(d,-2.15,-.2),F.concrete,0,9,0,4);continue}if(n(-2.15,-1.5,2.15,-1.5,F.concrete),n(2.15,-.2,2.15,.75,F.concrete),n(2.15,.75,1.95,.75,F.concrete),n(1.95,.75,1.95,-.2,F.concrete),c%4||l!==te[0])continue;const[s,,a]=A(t,-2,0),y=Math.min(ae(s,a),.5)-3;r(s,t.y-2.3,a,t.ax,t.az,7.4,.8,1.8),r(s,y,a,t.ax,t.az,3.6,t.y-2.3-y,1.3)}}const e=new ie;return e.setAttribute("position",new j(g,3)),e.setAttribute("uv",new j(o,2)),e.setAttribute("kind",new j(u,1)),e.computeVertexNormals(),e.computeBoundingSphere(),e}function yt(){const g=new ne({uniforms:{daylight:ze,...Je},side:se,vertexShader:`
attribute float kind;
flat varying float k;varying vec3 p,N;varying vec2 at;
void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
uniform bool daylight;
flat varying float k;varying vec3 p,N;varying vec2 at;
    ${Ye}
    ${Ze}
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
}`}),o=new Y(xt(),g);return o.name="Surface metro track",o.renderOrder=-3,o.layers.enable(1),o}const H=48,oe={stub:-3.6,lid:-3.5,train:-4};function wt(){const g=new xe,o=[],u=[Ve,$e].map(m=>new ge({colorWrite:!1,side:m}));for(const m of te.slice(0,2))for(const{s:r,into:f}of m.mouths){const h=be(m,{s:r,into:f})-.35,e=new Te(new Oe(re().map(([t,x])=>new ee(t,Math.min(x,h))))),l=we(40),p=B(m,r),b=new Y(e,u[+f]);h<z.crown&&(l.uniforms.lid.value=h-.03),l.place(m,f?r+24:r-24,27,f?r:0,f?1e6:r);const{mesh:v}=l,c=B(m,f?r+28:r-28);v.geometry.boundingSphere=new Pe(new Ce(c.x,c.y,c.z).sub(v.position),40),v.frustumCulled=!0,v.renderOrder=oe.stub,b.renderOrder=oe.lid,b.position.set(p.x,p.y,p.z),b.rotation.y=Math.atan2(-p.ax,-p.az),l.uniforms.mouth.value.x=r,o.push(l),g.add(v,b)}return g.name="Mouths of the metro tunnel",{group:g,stubs:o}}const pe=24;async function Pt({scene:g,paint:o,link:u}){await Ne(Qe);const m=yt(),r=wt(),f=new ne({vertexShader:o.vertexShader,fragmentShader:et(o.fragmentShader),defines:o.defines});f.uniforms=o.uniforms,f.defaultAttributeValues=o.defaultAttributeValues;const h=[];for(const i of[!1,!0]){await je();const n=new Le(tt(ot(i).body),f,pe);Be(n,"train",i),n.frustumCulled=!1,n.renderOrder=oe.train,n.setMatrixAt(0,new qe),n.count=1,h.push(n)}if(!Ge.titled){const i=new xe;i.add(m,r.group,...h),await Promise.resolve(u(i)).catch(()=>{})}for(const i of h)i.count=0;g.add(m,...h),Xe.add(r.group);const e=gt();let l;Me(()=>import("./surface-platforms-gyBxfGF7.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])).then(i=>i.surfacePlatforms({scene:g,link:u})).then(i=>{l=i},console.warn);const p=new WeakMap;function b(i){const n=p.get(i),s=He(i,n==null?void 0:n.track,n==null?void 0:n.s);if(!s)return void p.delete(i);if(n)return Object.assign(n,s);const a={...s};return p.set(i,a),a}const v=new _e,c={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},t=({track:i,s:n})=>Re(i,Math.min(i.length-40,Math.max(40,n)),c);We.metro=(i,n,s,a)=>{const y=b(i);if(!y)return null;t(y);const d=Math.sin(c.yaw),M=Math.cos(c.yaw);return Ke(K,a,s,({x:I,y:w,z:k})=>{const L=I+fe(K.rail,c.offsets,k);return{x:c.x-i.x+L*M+k*d,y:w+c.y+he+fe(K.rail,c.grades,k)-n,z:c.z-i.z+k*M-L*d}})};function x(i,n,s,a,y,d){const M=at(n),I=e.update(y&&b(y),y,n,t);for(const{uniforms:w}of r.stubs)e.dimmed(w);l==null||l(n);for(const w of h)w.count=0,w.position.copy(M);for(const w of i){if(w.mode!=="metro")continue;const k=b(w);if(w.surfaced=!!k,w.below=!!k&&[-33,33].every(N=>X(k.track,k.s+N)===T.tunnel),!k||s>=4e3||w.below&&w!==y&&!I||(t(k),I&&w!==y&&Math.hypot(c.x-n.x,c.z-n.z)>420))continue;const L=w===y?d:h[+(Math.hypot(c.x-n.x,c.z-n.z,n.y-c.y)<330)];if(L.count>=pe)continue;v.position.set(c.x,c.y+he,c.z).sub(M),v.rotation.y=c.yaw,v.updateMatrix();const{offsets:C,grades:R,lineCode:E}=L.geometry.attributes;C.setXYZW(L.count,...c.offsets),R.setXYZW(L.count,...c.grades),De(E,L.count,w.line,!1,w===y),L.setMatrixAt(L.count++,v.matrix),X(k.track,k.s)===T.ground&&a(c)}for(const w of h)w.visible=w.count>0,w.count&&Ue(w);I&&$.show([...e.parts,...h,...d?[d,d.glazing]:[]])}return{draw:x,track:m}}export{Pt as metroLine,xt as trackGeometry};
