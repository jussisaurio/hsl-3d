import{az as me,ax as ve,aj as be,a8 as oe,V as re,a9 as ee,D as ne,ac as X,U as Me,I as ze,K as ke,L as Fe,aa as se,an as _,cF as ge,cm as Se,M as Ae,co as xe,ci as Ie,cH as Le,cI as qe,B as Ve,f as $e,cj as Te,g as Ce}from"./core-DWkOksyo.js";import{b as k,m as R}from"./metro-D1B_8gBc.js";import{bB as C,bC as ye,bD as $,bE as Be,bF as K,bG as T,bH as Ne,aN as Oe,bI as Pe,I as _e,bJ as te,bK as je,bL as Ee,bM as Ge,bN as De,bO as Ue,bP as He}from"./index-Cuw4Lm6-.js";import{$ as We,b as Re,d as Ke,e as Xe,h as ce,g as Ye}from"./kauppatori-D7yGZzxJ.js";import{l as le,u as Ze}from"./metro-cabin-CWcBJDxX.js";import{s as W,b as Je}from"./three-lpf6LbEp.js";import{b as fe}from"./coach-_CHf2vE4.js";import{b as he}from"./vehicle-datum-BI5ijPIe.js";import{i as Qe,n as et}from"./fleet-buffers-BQ71bzTE.js";import{b as tt}from"./metro-model-B5LaZBgY.js";import"/hsl-3d/assets/data-3f908703004b7d0b65b07af9.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-B4YrG34d.js";import"./commuters-DZ29DS4-.js";const B=1.5,G=512,L={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function ie(){const v=[[k.wall,k.bed],[k.wall,.6],[k.wall,1.3],[k.wall,1.95]];for(let o=0;o<=14;o++){const u=Math.PI*o/14;v.push([k.wall*Math.cos(u),k.spring+(k.crown-k.spring)*Math.sin(u)])}return v.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,k.bed]),v}function at(){const v=[],o=(e,d,p,w=0,i=Math.hypot(d[0]-e[0],d[1]-e[1]),y)=>v.push({a:e,b:d,kind:p,u0:w,u1:i,normals:y}),u=ie(),g=u.map((e,d)=>{const p=u[Math.max(0,d-1)],w=u[Math.min(u.length-1,d+1)],i=Math.hypot(w[0]-p[0],w[1]-p[1]);return[(p[1]-w[1])/i,(w[0]-p[0])/i]});let r=0;for(let e=1;e<u.length;e++){const d=Math.hypot(u[e][0]-u[e-1][0],u[e][1]-u[e-1][1]);o(u[e-1],u[e],L.rock,r,r+d,[g[e-1],g[e]]),r+=d}o([-2.75,k.bed],[k.wall,k.bed],L.bed,-2.75,k.wall),o([-2.75-.2,.32],[-2.1,.32],L.bench),o([-2.1,.32],[-2.1,k.bed],L.bench,.65,1.25);for(const e of[-.762,.762])o([e-.036,0],[e+.036,0],L.steel,1,1.07),o([e-.036,-.17],[e-.036,0],L.steel),o([e+.036,0],[e+.036,-.17],L.steel),o([e-.12,k.bed+.04],[e+.12,k.bed+.04],L.steel,0,.2);o([1.54,.12],[1.68,.12],L.guard),o([1.54,-.14],[1.54,.12],L.guard),o([1.68,.12],[1.68,-.14],L.guard);for(const[e,d]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const p of d){const w=e*(k.wall-.2),i=.032;o([w,p-i],[w-e*i,p],L.cable,p,p),o([w-e*i,p],[w,p+i],L.cable,p,p)}const{side:s,height:f}=k.lamp;for(const e of[1,-1])o([e*s,f-.07],[e*(s-.09),f],L.lamp,0,.5),o([e*(s-.09),f],[e*s,f+.07],L.lamp,.5,1);return v}function ot(v){const o=at(),u=[],g=[],r=[];for(const{a:f,b:e,kind:d,u0:p,u1:w,normals:i}of o){const y=Math.hypot(e[0]-f[0],e[1]-f[1]),t=u.length/3,c=[(f[1]-e[1])/y,(e[0]-f[0])/y],[a,h]=i??[c,c];for(let l=0;l<v;l++)for(const[n,x,m]of[[f,p,a],[e,w,h]])u.push(n[0],n[1],l),g.push(m[0],m[1],d,x);for(let l=0;l<v-1;l++){const n=t+2*l;r.push(n,n+1,n+2,n+2,n+1,n+3)}}const s=new se;return s.setAttribute("position",new _(u,3)),s.setAttribute("shape",new _(g,4)),s.setIndex(r),s}const nt=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${k.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(k.lamp.side-.12).toFixed(2)}:-${(k.lamp.side-.12).toFixed(2)},${k.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,st=`
precision highp sampler2D;
attribute vec4 shape;
uniform sampler2D way;
uniform float first;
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
int slot=int(mod(k,${G}.));
vec4 p=texelFetch(way,ivec2(slot,0),0),d=texelFetch(way,ivec2(slot,1),0);
vec2 o=position.xy;
kind=shape.z;

if(kind<.5){
float lump=swell(vec2(s*.42,shape.w*.9))+.5*swell(vec2(s*1.1+7.,shape.w*2.1));
o+=shape.xy*(.02-.2*lump)*step(.3,position.y);
}

if(kind>4.5&&kind<5.5){float t=fract(s/6.);o.y-=.3*t*(1.-t)*(.6+.8*hash(vec2(floor(s/6.),shape.w)));}
vec3 right=vec3(-d.z,0.,d.x);
vec3 world=p.xyz+d.xyz*(s-k*${B.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,it=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${nt}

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
}`,rt=8,I=256;let q;function ct(){if(q)return q;const v=new Float32Array(I*I),o=new Uint8Array(I*I*4);function u(f,e,d,p,w){const i=Float32Array.from({length:e*d},(y,t)=>{const c=Math.sin(t*127.1+w*311.7)*43758.5453;return c-Math.floor(c)-.5});for(let y=0;y<I;y++)for(let t=0;t<I;t++){const c=t*e/I,a=y*d/I,h=Math.floor(c),l=Math.floor(a),n=(c-h)**2*(3-2*(c-h)),x=(a-l)**2*(3-2*(a-l)),m=(h+1)%e,z=(l+1)%d*e,b=l*e;f[y*I+t]+=p*((i[b+h]*(1-n)+i[b+m]*n)*(1-x)+(i[z+h]*(1-n)+i[z+m]*n)*x)}}for(let f=0,e=6,d=7,p=.5;f<5;f++,e*=2,d*=2,p*=.62)u(v,e,d,p,f+1);const g=new Float32Array(I*I);u(g,5,4,.7,11),u(g,13,11,.3,12);const r=(f,e)=>v[(e&I-1)*I+(f&I-1)],s=f=>Math.max(0,Math.min(255,Math.round(255*(.5+f))));for(let f=0;f<I;f++)for(let e=0;e<I;e++){const d=(f*I+e)*4;o.set([s(r(e,f)*.8),s((r(e+1,f)-r(e-1,f))*1.2),s((r(e,f+1)-r(e,f-1))*1.2),s(g[f*I+e])],d)}return q=new me(o,I,I,ve,Me),q.wrapS=q.wrapT=ze,q.magFilter=ke,q.minFilter=Fe,q.generateMipmaps=!0,q.anisotropy=8,q.needsUpdate=!0,q}const V=[0,0],j=[0,0];function we(v){const o=new Float32Array(G*2*4),u=new me(o,G,2,ve,be),g={way:{value:u},first:{value:0},reach:{value:new ee(0,1e6)},ends:{value:new ee(0,1e6)},train:{value:new re(0,0,0,0)},mouth:{value:new re(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:ct()}},r=new oe({defines:{MOVES:1,TILE:rt.toFixed(1)},side:ne,uniforms:g,vertexShader:st,fragmentShader:it}),s=new X(ot(v),r),f=s.position;s.frustumCulled=!1,s.name="Metro tunnel";let e,d=0,p=-1;function w(t,c){const a=c*B,h=c%G*4;C(t,a-.5,V),C(t,a+.5,j);const l=j[0]-V[0],n=j[1]-V[1],x=Math.hypot(l,n)||1;o.set([(V[0]+j[0])/2-f.x,ye(t,a),(V[1]+j[1])/2-f.z,0],h),o.set([l/x,0,n/x,0],h+G*4)}function i(t,c,a,h,l){const n=Math.max(0,Math.floor((c-a)/B)),x=Math.min(Math.floor(t.length/B),n+v-1);C(t,c,V),(e!==t||n>p||x<d||Math.hypot(V[0]-f.x,V[1]-f.z)>1500)&&(f.set(Math.round(V[0]),0,Math.round(V[1])),e=t,d=n,p=n-1);let m=!1;for(let z=p+1;z<=x;z++,m=!0)w(t,z);for(let z=d-1;z>=n;z--,m=!0)w(t,z);d=n,p=x,m&&(u.needsUpdate=!0),g.first.value=n,g.reach.value.set(Math.max(n,Math.floor(h/B)),Math.min(x,Math.ceil(l/B))),g.ends.value.set(h,l)}function y(){s.removeFromParent(),s.geometry.dispose(),u.dispose(),r.dispose()}return{mesh:s,uniforms:g,place:i,dispose:y}}function lt(){const g=[],r=[[-7,-2],[7,-2],[7,9],[-7,9]];r.forEach(([e,d],p)=>{const[w,i]=r[(p+1)%4];g.push(e,d,0,w,i,0,e,d,-90,e,d,-90,w,i,0,w,i,-90)});for(const e of[0,1,2,0,2,3])g.push(...r[e],-90);const s=new se().setAttribute("position",new _(g,3)),f=new X(s,new ge({side:ne,toneMapped:!1}));return f.name="End of the tunnel",f.frustumCulled=!1,f}const de=R.length/2,ft=260,ue=130,ht=2e4,dt=1.1;function ut(v,o){var f;const{mouths:u}=v;let g=((f=u[0])==null?void 0:f.into)===!1||!u.length&&K(v,o)===T.tunnel?0:1/0,r;function s(e,d){const p=Math.min(e>0?o-e:1/0,d<v.length?d-o:1/0);(!r||p>r.into)&&(r={from:e,to:d,into:p,mouth:e>0&&(d>=v.length||o-e<d-o)?e:d<v.length?d:-1e5})}for(const e of u)e.into?g=e.s:(s(g,e.s),g=1/0);return g<1/0&&s(g,v.length),r}const Z=[0,0],E=[0,0],J=[0,0];function pt(v,o){C(v,o-12,Z),C(v,o,E),C(v,o+12,J);const u=E[0]-Z[0],g=E[1]-Z[1],r=J[0]-E[0],s=J[1]-E[1];return(u*s-g*r)/(Math.hypot(u,g)*Math.hypot(r,s)||1)/12}function mt({clock:v=()=>performance.now()}={}){let o,u,g=-1/0,r,s=1;const f=[],e={};function d(t){return $.deep=!1,$.portal=1/0,$.ride=void 0,r=void 0,s=1,le(1,0,0),o&&t-g>ht&&(o.dispose(),u.geometry.dispose(),u.material.dispose(),o=u=void 0,f.length=0),!1}function p(t,c,a,h){if(!r||r.id!==t||r.track!==c||Math.abs(a-r.s)>60)return r={id:t,track:c,s:a,now:h,speed:0,effort:0,fresh:!0},1;const l=Math.min(.25,(h-r.now)/1e3);if(l<=0)return 0;const n=(a-r.s)/l,x=r.speed;r.speed=r.fresh?n:x+(n-x)*-Math.expm1(-l/.12);const m=r.fresh?0:(r.speed-x)/l;return r.effort+=(m-r.effort)*-Math.expm1(-l/.35),Object.assign(r,{s:a,now:h,fresh:!1}),l}function w(t,c,a,h){var U;const l=v();if(!t)return d(l);const{track:n,s:x}=t,m=h(t),z=p(c.id,n,x,l),b=x-(a.x-m.x)*Math.sin(m.yaw)-(a.z-m.z)*Math.cos(m.yaw),M=ut(n,b),S=(M==null?void 0:M.into)??-1/0;S>-700&&!o&&(o=we(ft),u=lt(),f.push(o.mesh,u)),$.deep=S>((M==null?void 0:M.mouth)===(M==null?void 0:M.to)?3:0),$.portal=Math.abs(S);const N=S>0?0:1;s+=Math.sign(N-s)*Math.min(Math.abs(N-s),z/1.1);const O=Math.min(30,Math.max(0,r.speed))/120;if(le(s,x,O),o&&S>-700){g=l;const{uniforms:P}=o;if(o.place(n,b,ue,M.from,M.to),P.train.value.set(x,de,1,1),P.smear.value=O,P.gain.value=1-.5*s,i(P.mouth.value,M.mouth),u.visible=$.portal<ue+160,u.visible&&M.mouth>0){const H=h({track:n,s:M.mouth});u.position.set(H.x,H.y,H.z),u.rotation.y=H.yaw+(M.mouth===M.from?Math.PI:0);const Y=W.dayMix.value;u.material.color.setRGB(.04+.9*Y,.05+.9*Y,.08+.9*Y),h(t)}}return $.ride=Object.assign(e,{id:c.id,inside:!0,speed:Math.max(0,r.speed),effort:r.effort,bend:pt(n,b),tunnel:Math.min(1,Math.max(0,.5+S/12)),hall:0,walls:S>0?dt:0,portal:$.portal,doors:0,closing:!1,next:(U=Be(n,x))==null?void 0:U.name,crowd:0}),$.deep}function i(t,c){const[a,h,l]=W.skyLight.value,n=W.dayMix.value;t.set(c,.01+1.5*a*n,.012+1.5*h*n,.018+1.5*l*n)}function y(t){i(t.mouth.value,t.mouth.value.x),t.gain.value=1-.5*W.dayMix.value,r?t.train.value.set(r.s,de,1,1):t.train.value.z=t.train.value.w=0}return{update:w,dimmed:y,parts:f}}const F={ballast:0,concrete:1,steel:2,guard:3,grass:4},A=(v,o,u)=>[v.x-v.az*o,v.y+u,v.z+v.ax*o];function D(v,o){const u=C(v,o,[0,0]),g=C(v,o+1,[0,0]),r=g[0]-u[0],s=g[1]-u[1],f=Math.hypot(r,s)||1;return{x:u[0],z:u[1],ax:r/f,az:s/f,y:ye(v,o),s:o,way:K(v,o)}}function vt(){const v=[],o=[],u=[];function g(d,p,w,i,y,t,c,a,h){v.push(...d,...p,...w,...w,...p,...i),o.push(t,a,c,a,t,h,t,h,c,a,c,h);for(let l=0;l<6;l++)u.push(y)}function r(d,p,w,i,y,t,c,a,h=F.concrete){const l=(n,x,m)=>[d+(i*a*m-y*t*n)/2,p+c*x,w+(y*a*m+i*t*n)/2];for(const[n,x]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=n?[n,n]:[-x,x],z=n?[n,-n]:[x,x];g(l(m[0],0,m[1]),l(z[0],0,z[1]),l(m[0],1,m[1]),l(z[0],1,z[1]),h,0,n?a:t,0,c)}g(l(1,1,-1),l(1,1,1),l(-1,1,-1),l(-1,1,1),h,0,a,0,t)}const s={side:3.35,top:5.35,foot:-3};function f(d,{s:p,into:w}){const i=D(d,p),y=D(d,p+(w?Q:-Q)),t=ie(),c=t.map(([h,l],n)=>{if(l<=k.bed)return[Math.sign(h)*s.side,s.foot];if(l<=k.spring)return[Math.sign(h)*s.side,l];const x=Math.max(Math.abs(h)/s.side,(l-k.spring)/(s.top-k.spring));return[h/x,k.spring+(l-k.spring)/x]});for(let h=1;h<t.length;h++){const[l,n,x,m]=[c[h-1],c[h],t[h-1],t[h]];g(A(i,...l),A(i,...n),A(i,...x),A(i,...m),F.concrete,l[0],n[0],l[1],x[1])}g(A(i,-3.35,s.foot),A(i,s.side,s.foot),A(i,-2.75,k.bed),A(i,k.wall,k.bed),F.concrete,0,6,0,2);const a=(h,l,n,x)=>g(A(i,h,l),A(y,h,l),A(i,n,x),A(y,n,x),F.concrete,0,Q,0,Math.hypot(n-h,x-l));a(s.side,s.foot,s.side,s.top),a(s.side,s.top,-3.35,s.top),a(-3.35,s.top,-3.35,s.foot)}for(const d of te.slice(0,2)){const p=[],w=y=>y.way===T.ground||y.way===T.raised;for(let y=6;y<d.length-6;y+=10)p.push(D(d,y));for(const y of d.mouths)f(d,y);const i=(y,t,c)=>{const a=A(y,t,0);return c?A(y,t,-1.5):(a[1]=Math.min(a[1]-.3,ce(a[0],a[2])-.3),a)};for(let y=1;y<p.length;y++){const t=p[y-1],c=p[y];if(!w(t)&&!w(c))continue;const a=t.way===T.raised||c.way===T.raised,h=(m,z,b,M,S,N=m,O=b)=>g(A(t,m,z),A(c,m,z),A(t,b,M),A(c,b,M),S,t.s,c.s,N,O);h(2.15,-.2,-2.15,-.2,F.ballast);for(const m of[-.762,.762])h(m+.036,0,m-.036,0,F.steel),h(m+.036,-.17,m+.036,0,F.steel),h(m-.036,0,m-.036,-.17,F.steel);h(1.68,.12,1.54,.12,F.guard),h(1.68,-.2,1.68,.12,F.guard),h(1.54,.12,1.54,-.12,F.guard);for(const m of[2.15,-2.15]){const z=m*(a?1:2.1),b=i(t,z,a),M=i(c,z,a),S=[A(t,m,-.2),A(c,m,-.2)];m>0?g(b,M,S[0],S[1],a?F.concrete:F.grass,t.s,c.s,0,1.4):g(S[0],S[1],b,M,a?F.concrete:F.grass,t.s,c.s,0,1.4)}if(!a){for(const[m,z]of[[t,p[y-2]],[c,p[y+1]]])(z==null?void 0:z.way)===T.raised&&g(i(m,4.515,!1),i(m,-4.515,!1),A(m,2.15,-.2),A(m,-2.15,-.2),F.concrete,0,9,0,4);continue}if(h(-2.15,-1.5,2.15,-1.5,F.concrete),h(2.15,-.2,2.15,.75,F.concrete),h(2.15,.75,1.95,.75,F.concrete),h(1.95,.75,1.95,-.2,F.concrete),y%4||d!==te[0])continue;const[l,,n]=A(t,-2,0),x=Math.min(ce(l,n),.5)-3;r(l,t.y-2.3,n,t.ax,t.az,7.4,.8,1.8),r(l,x,n,t.ax,t.az,3.6,t.y-2.3-x,1.3)}}const e=new se;return e.setAttribute("position",new _(v,3)),e.setAttribute("uv",new _(o,2)),e.setAttribute("kind",new _(u,1)),e.computeVertexNormals(),e.computeBoundingSphere(),e}function gt(){const v=new oe({uniforms:{daylight:Je,...Xe},side:ne,vertexShader:`
attribute float kind;
flat varying float k;varying vec3 p,N;varying vec2 at;
void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
uniform bool daylight;
flat varying float k;varying vec3 p,N;varying vec2 at;
    ${Re}
    ${Ke}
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
}`}),o=new X(vt(),v);return o.name="Surface metro track",o.layers.enable(1),o}const Q=48,ae={stub:-3.6,lid:-3.5,train:-4};function xt(){const v=new xe,o=[],u=new Le(new qe(ie().map(([r,s])=>new ee(r,s)))),g=[Ve,$e].map(r=>new ge({colorWrite:!1,side:r}));for(const r of te.slice(0,2))for(const{s,into:f}of r.mouths){const e=we(40),d=D(r,s),p=new X(u,g[+f]);e.place(r,f?s+24:s-24,27,f?s:0,f?1e6:s);const{mesh:w}=e,i=D(r,f?s+28:s-28);w.geometry.boundingSphere=new Te(new Ce(i.x,i.y,i.z).sub(w.position),40),w.frustumCulled=!0,w.renderOrder=ae.stub,p.renderOrder=ae.lid,p.position.set(d.x,d.y,d.z),p.rotation.y=Math.atan2(-d.ax,-d.az),e.uniforms.mouth.value.x=s,o.push(e),v.add(w,p)}return v.name="Mouths of the metro tunnel",{group:v,stubs:o}}const pe=24;async function Ct({scene:v,paint:o,link:u}){await Ne(Ye);const g=gt(),r=xt(),s=new oe({vertexShader:o.vertexShader,fragmentShader:Ze(o.fragmentShader),defines:o.defines});s.uniforms=o.uniforms,s.defaultAttributeValues=o.defaultAttributeValues;const f=[];for(const c of[!1,!0]){await Oe();const a=new Se(Qe(tt(c).body),s,pe);Pe(a,"train",c),a.frustumCulled=!1,a.renderOrder=ae.train,a.setMatrixAt(0,new Ae),a.count=1,f.push(a)}if(!_e.titled){const c=new xe;c.add(g,r.group,...f),await Promise.resolve(u(c)).catch(()=>{})}for(const c of f)c.count=0;v.add(g,...f),We.add(r.group);const e=mt(),d=new WeakMap;function p(c){const a=d.get(c),h=Ge(c,a==null?void 0:a.track,a==null?void 0:a.s);if(!h)return void d.delete(c);if(a)return Object.assign(a,h);const l={...h};return d.set(c,l),l}const w=new Ie,i={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},y=({track:c,s:a})=>De(c,Math.min(c.length-40,Math.max(40,a)),i);Ue.metro=(c,a,h,l)=>{const n=p(c);if(!n)return null;y(n);const x=Math.sin(i.yaw),m=Math.cos(i.yaw);return He(R,l,h,({x:z,y:b,z:M})=>{const S=z+fe(R.rail,i.offsets,M);return{x:i.x-c.x+S*m+M*x,y:b+i.y+he+fe(R.rail,i.grades,M)-a,z:i.z-c.z+M*m-S*x}})};function t(c,a,h,l,n,x){const m=et(a),z=e.update(n&&p(n),n,a,y);for(const{uniforms:b}of r.stubs)e.dimmed(b);for(const b of f)b.count=0,b.position.copy(m);for(const b of c){if(b.mode!=="metro")continue;const M=p(b);if(b.surfaced=!!M,b.below=!!M&&[-33,33].every(P=>K(M.track,M.s+P)===T.tunnel),!M||h>=4e3||b.below&&b!==n&&!z||(y(M),z&&b!==n&&Math.hypot(i.x-a.x,i.z-a.z)>420))continue;const S=b===n?x:f[+(Math.hypot(i.x-a.x,i.z-a.z,a.y-i.y)<330)];if(S.count>=pe)continue;w.position.set(i.x,i.y+he,i.z).sub(m),w.rotation.y=i.yaw,w.updateMatrix();const{offsets:N,grades:O,lineCode:U}=S.geometry.attributes;N.setXYZW(S.count,...i.offsets),O.setXYZW(S.count,...i.grades),je(U,S.count,b.line,!1,b===n),S.setMatrixAt(S.count++,w.matrix),K(M.track,M.s)===T.ground&&l(i)}for(const b of f)b.visible=b.count>0,b.count&&Ee(b);z&&$.show([...e.parts,...f,...x?[x,x.glazing]:[]])}return{draw:t,track:g}}export{Ct as metroLine,vt as trackGeometry};
