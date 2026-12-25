import{b as g,m as xe}from"./metro-D1B_8gBc.js";import{b7 as $,b8 as we,b6 as E,bV as ye,b3 as be,b2 as Me,b1 as ze,ai as Fe}from"./index-D1hIROYf.js";import{s as G}from"./three-B0yUZc18.js";import{l as ae}from"./metro-cabin-DzcfUh4K.js";import{az as fe,ax as he,aj as qe,a8 as Ie,V as ne,a9 as se,D as de,ac as pe,U as ke,I as Ae,K as Le,L as Te,aa as me,an as X,cE as Ee}from"./core-BkOVT5Ga.js";import{l as Ve,h as S}from"./metro-way-DY9BoG3K.js";import{t as _e,a as ue}from"./great-hall-_Rq4M2Pa.js";const _=1.5,D=512,q={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function $e(){const r=[[g.wall,g.bed],[g.wall,.6],[g.wall,1.3],[g.wall,1.95]];for(let n=0;n<=14;n++){const s=Math.PI*n/14;r.push([g.wall*Math.cos(s),g.spring+(g.crown-g.spring)*Math.sin(s)])}return r.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,g.bed]),r}function Se(){const r=[],n=(e,o,c,u=0,d=Math.hypot(o[0]-e[0],o[1]-e[1]),F)=>r.push({a:e,b:o,kind:c,u0:u,u1:d,normals:F}),s=$e(),l=s.map((e,o)=>{const c=s[Math.max(0,o-1)],u=s[Math.min(s.length-1,o+1)],d=Math.hypot(u[0]-c[0],u[1]-c[1]);return[(c[1]-u[1])/d,(u[0]-c[0])/d]});let a=0;for(let e=1;e<s.length;e++){const o=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);n(s[e-1],s[e],q.rock,a,a+o,[l[e-1],l[e]]),a+=o}n([-2.75,g.bed],[g.wall,g.bed],q.bed,-2.75,g.wall),n([-2.75-.2,.32],[-2.1,.32],q.bench),n([-2.1,.32],[-2.1,g.bed],q.bench,.65,1.25);for(const e of[-.762,.762])n([e-.036,0],[e+.036,0],q.steel,1,1.07),n([e-.036,-.17],[e-.036,0],q.steel),n([e+.036,0],[e+.036,-.17],q.steel),n([e-.12,g.bed+.04],[e+.12,g.bed+.04],q.steel,0,.2);n([1.54,.12],[1.68,.12],q.guard),n([1.54,-.14],[1.54,.12],q.guard),n([1.68,.12],[1.68,-.14],q.guard);for(const[e,o]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const c of o){const u=e*(g.wall-.2),d=.032;n([u,c-d],[u-e*d,c],q.cable,c,c),n([u-e*d,c],[u,c+d],q.cable,c,c)}const{side:i,height:t}=g.lamp;for(const e of[1,-1])n([e*i,t-.07],[e*(i-.09),t],q.lamp,0,.5),n([e*(i-.09),t],[e*i,t+.07],q.lamp,.5,1);return r}function je(r){const n=Se(),s=[],l=[],a=[];for(const{a:t,b:e,kind:o,u0:c,u1:u,normals:d}of n){const F=Math.hypot(e[0]-t[0],e[1]-t[1]),x=s.length/3,h=[(t[1]-e[1])/F,(e[0]-t[0])/F],[w,v]=d??[h,h];for(let p=0;p<r;p++)for(const[f,m,b]of[[t,c,w],[e,u,v]])s.push(f[0],f[1],p),l.push(b[0],b[1],o,m);for(let p=0;p<r-1;p++){const f=x+2*p;a.push(f,f+1,f+2,f+2,f+1,f+3)}}const i=new me;return i.setAttribute("position",new X(s,3)),i.setAttribute("shape",new X(l,4)),i.setIndex(a),i}const Be=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${g.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(g.lamp.side-.12).toFixed(2)}:-${(g.lamp.side-.12).toFixed(2)},${g.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,Ce=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${_.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${D}.));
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
vec3 world=p.xyz+d.xyz*(s-k*${_.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,De=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${Be}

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
}`,Pe=8,y=256;let A;function Re(){if(A)return A;const r=new Float32Array(y*y),n=new Uint8Array(y*y*4);function s(t,e,o,c,u){const d=Float32Array.from({length:e*o},(F,x)=>{const h=Math.sin(x*127.1+u*311.7)*43758.5453;return h-Math.floor(h)-.5});for(let F=0;F<y;F++)for(let x=0;x<y;x++){const h=x*e/y,w=F*o/y,v=Math.floor(h),p=Math.floor(w),f=(h-v)**2*(3-2*(h-v)),m=(w-p)**2*(3-2*(w-p)),b=(v+1)%e,z=(p+1)%o*e,R=p*e;t[F*y+x]+=c*((d[R+v]*(1-f)+d[R+b]*f)*(1-m)+(d[z+v]*(1-f)+d[z+b]*f)*m)}}for(let t=0,e=6,o=7,c=.5;t<5;t++,e*=2,o*=2,c*=.62)s(r,e,o,c,t+1);const l=new Float32Array(y*y);s(l,5,4,.7,11),s(l,13,11,.3,12);const a=(t,e)=>r[(e&y-1)*y+(t&y-1)],i=t=>Math.max(0,Math.min(255,Math.round(255*(.5+t))));for(let t=0;t<y;t++)for(let e=0;e<y;e++){const o=(t*y+e)*4;n.set([i(a(e,t)*.8),i((a(e+1,t)-a(e-1,t))*1.2),i((a(e,t+1)-a(e,t-1))*1.2),i(l[t*y+e])],o)}return A=new fe(n,y,y,he,ke),A.wrapS=A.wrapT=Ae,A.magFilter=Le,A.minFilter=Te,A.generateMipmaps=!0,A.anisotropy=8,A.needsUpdate=!0,A}const L=[0,0],B=[0,0];function Oe(r){const n=new Float32Array(D*2*4),s=new fe(n,D,2,he,qe),l={way:{value:s},first:{value:0},lid:{value:99},reach:{value:new se(0,1e6)},ends:{value:new se(0,1e6)},train:{value:new ne(0,0,0,0)},mouth:{value:new ne(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:Re()}},a=new Ie({defines:{MOVES:1,TILE:Pe.toFixed(1)},side:de,uniforms:l,vertexShader:Ce,fragmentShader:De}),i=new pe(je(r),a),t=i.position;i.frustumCulled=!1,i.name="Metro tunnel";let e,o=0,c=-1;function u(x,h){const w=h*_,v=h%D*4;$(x,w-.5,L),$(x,w+.5,B);const p=B[0]-L[0],f=B[1]-L[1],m=Math.hypot(p,f)||1;n.set([(L[0]+B[0])/2-t.x,we(x,w),(L[1]+B[1])/2-t.z,0],v),n.set([p/m,0,f/m,0],v+D*4)}function d(x,h,w,v,p){const f=Math.max(0,Math.floor((h-w)/_)),m=Math.min(Math.floor(x.length/_),f+r-1);$(x,h,L),(e!==x||f>c||m<o||Math.hypot(L[0]-t.x,L[1]-t.z)>1500)&&(t.set(Math.round(L[0]),0,Math.round(L[1])),e=x,o=f,c=f-1);let b=!1;for(let z=c+1;z<=m;z++,b=!0)u(x,z);for(let z=o-1;z>=f;z--,b=!0)u(x,z);o=f,c=m,b&&(s.needsUpdate=!0),l.first.value=f,l.reach.value.set(Math.max(f,Math.floor(v/_)),Math.min(m,Math.ceil(p/_))),l.ends.value.set(v,p)}function F(){i.removeFromParent(),i.geometry.dispose(),s.dispose(),a.dispose()}return{mesh:i,uniforms:l,place:d,dispose:F}}function Ue(){const l=[],a=[[-7,-2],[7,-2],[7,9],[-7,9]];a.forEach(([e,o],c)=>{const[u,d]=a[(c+1)%4];l.push(e,o,0,u,d,0,e,o,-90,e,o,-90,u,d,0,u,d,-90)});for(const e of[0,1,2,0,2,3])l.push(...a[e],-90);const i=new me().setAttribute("position",new X(l,3)),t=new pe(i,new Ee({side:de,toneMapped:!1}));return t.name="End of the tunnel",t.frustumCulled=!1,t}const oe=xe.length/2,ie=260,H=130,Ge=2e4,Ne=1.1,We=[],He=(r,n,s)=>{for(const{spans:l}of We)for(const a of l)if(a.track===r&&n>a.from-s&&n<a.to+s)return a};function Ke(r,n){var t;const{mouths:s}=r;let l=((t=s[0])==null?void 0:t.into)===!1||!s.length&&be(r,n)===Me.tunnel?0:1/0,a;function i(e,o){const c=Math.min(e>0?n-e:1/0,o<r.length?o-n:1/0);(!a||c>a.into)&&(a={from:e,to:o,into:c,mouth:e>0&&(o>=r.length||n-e<o-n)?e:o<r.length?o:-1e5})}for(const e of s)e.into?l=e.s:(i(l,e.s),l=1/0);return l<1/0&&i(l,r.length),a}const K=[0,0],C=[0,0],J=[0,0];function Je(r,n){$(r,n-12,K),$(r,n,C),$(r,n+12,J);const s=C[0]-K[0],l=C[1]-K[1],a=J[0]-C[0],i=J[1]-C[1];return(s*i-l*a)/(Math.hypot(s,l)*Math.hypot(a,i)||1)/12}function it({clock:r=()=>performance.now()}={}){let n,s,l=-1/0,a,i=1;const t=[],e={},o={track:void 0,at:0};function c(h){return o.track=void 0,E.deep=!1,E.portal=1/0,E.ride=void 0,a=void 0,i=1,ae(1,0,0),n&&h-l>Ge&&(n.dispose(),s.geometry.dispose(),s.material.dispose(),n=s=void 0,t.length=0),!1}function u(h,w,v,p){if(!a||a.id!==h||a.track!==w||Math.abs(v-a.s)>60)return a={id:h,track:w,s:v,now:p,speed:0,effort:0,fresh:!0},1;const f=Math.min(.25,(p-a.now)/1e3);if(f<=0)return 0;const m=(v-a.s)/f,b=a.speed;a.speed=a.fresh?m:b+(m-b)*-Math.expm1(-f/.12);const z=a.fresh?0:(a.speed-b)/f;return a.effort+=(z-a.effort)*-Math.expm1(-f/.35),Object.assign(a,{s:v,now:p,fresh:!1}),f}function d(h,w,v,p){var te;const f=r();if(!h)return c(f);const{track:m,s:b}=h,z=p(h),R=u(w.id,m,b,f),k=b-(v.x-z.x)*Math.sin(z.yaw)-(v.z-z.z)*Math.cos(z.yaw),M=Ke(m,k),V=(M==null?void 0:M.into)??-1/0;V>-700&&!n&&(n=Oe(ie),s=Ue(),t.push(n.mesh,s)),E.deep=V>((M==null?void 0:M.mouth)===(M==null?void 0:M.to)?3:0),E.portal=Math.abs(V);const Y=V>0?0:1;i+=Math.sign(Y-i)*Math.min(Math.abs(Y-i),R/1.1);const I=He(m,k,H+ie*1.5),Z=I?Math.min(1,Math.max(0,.5+Math.min(k-I.from,I.to-k)/8)):0;Object.assign(o,{track:m,at:k});const ee=Math.min(30,Math.max(0,a.speed))/120;if(ae(i,b,ee),n&&V>-700){l=f;const{uniforms:O}=n,ve=I&&k>I.to?I.to:M.from,ge=I&&k<I.from?I.from:M.to;if(n.mesh.visible=!I||k<=I.from||k>=I.to,n.mesh.visible&&n.place(m,k,H,Math.max(ve,M.from),Math.min(ge,M.to)),O.train.value.set(b,oe,1,1),O.smear.value=ee,O.gain.value=1-.5*i,F(O.mouth.value,M.mouth),s.visible=E.portal<H+160,s.visible&&M.mouth>0){const U=p({track:m,s:M.mouth});s.position.set(U.x,U.y,U.z),s.rotation.y=U.yaw+(M.mouth===M.from?Math.PI:0);const W=G.dayMix.value;s.material.color.setRGB(.04+.9*W,.05+.9*W,.08+.9*W),p(h)}}return E.ride=Object.assign(e,{id:w.id,inside:!0,speed:Math.max(0,a.speed),effort:a.effort,bend:Je(m,k),tunnel:Math.min(1,Math.max(0,.5+V/12)),hall:Z,walls:V>0?Ne+6*Z:0,portal:E.portal,doors:w.doorsOpen??0,closing:!!w.doorsClosing,next:(te=ye(m,b))==null?void 0:te.name,crowd:0}),E.deep}function F(h,w){const[v,p,f]=G.skyLight.value,m=G.dayMix.value;h.set(w,.01+1.5*v*m,.012+1.5*p*m,.018+1.5*f*m)}function x(h){F(h.mouth.value,h.mouth.value.x),h.gain.value=1-.5*G.dayMix.value,a?h.train.value.set(a.s,oe,1,1):h.train.value.z=h.train.value.w=0}return{update:d,dimmed:x,parts:t,place:o}}const j={west:-151.8,east:-17.8},Qe="Rautatientori",{platform:P}=Ve,re=1.65,le=2.95,N={spring:3.2,rise:3},rt=P+N.spring+N.rise,Xe=[-139,-122,-49,-34].flatMap(r=>[30.6,40.5].map(n=>({u:r,w:n,long:2.4,deep:.55})));function Q(r){const n=r.stations.find(a=>a.name===Qe),s=[],l=[0,0];for(let a=n.from-24;a<=n.to+24;a+=2)$(r,a,l),s.push([...ue(...l),a]);return s[0][0]>s.at(-1)[0]&&s.reverse(),(a,i=1)=>{let t=1;for(;t<s.length-1&&s[t][0]<a;)t++;const[e,o]=[s[t-1],s[t]],c=(a-e[0])/(o[0]-e[0]);return e[i]+(o[i]-e[i])*c}}function lt(r=ze){const n=Q(r[0]),s=Q(r[1]),l=r.slice(0,4).map(i=>{const t=Q(i),[e,o]=[t(j.west,2),t(j.east,2)];return{track:i,from:Math.min(e,o),to:Math.max(e,o)}}),a=i=>[s(i)-le,n(i)+le];return{north:s,south:n,spans:l,walls:a,edges:i=>[s(i)+re,n(i)-re],over(i,t){const[e,o]=a(i),c=(2*t-e-o)/(o-e);return P+N.spring+N.rise*Math.sqrt(Math.max(0,1-c*c))}}}const T=.36,Ye=.95,ce=.45;function ct(r){function n(t,e){if(t<j.west+T||t>j.east-T)return!1;const[o,c]=r.edges(t);if(e<o+ce||e>c-ce)return!1;const u=e>S.panes[0]-T&&e<S.panes[1]+T?Ye:T;return t>S.west-u&&t<S.east+T&&e>S.north-T&&e<S.south+T?!1:!Xe.some(d=>Math.abs(t-d.u)<d.long/2+T&&Math.abs(e-d.w)<d.deep/2+T)}const s=(t,e,o)=>Fe(P,o)&&n(...ue(t,e)),l=[j.west,j.east].flatMap(t=>r.walls(t).map(e=>_e(t,e))),a=l.map(t=>t[0]),i=l.map(t=>t[1]);return{box:[Math.min(...a),Math.max(...a),Math.min(...i),Math.max(...i)],deep:!0,floor:(t,e,o)=>s(t,e,o)?P:-1/0,ceiling:(t,e,o)=>s(t,e,o)?P+2.3:-1/0}}export{lt as a,rt as c,j as e,We as h,it as m,Qe as n,ct as p,$e as s,Oe as t};
