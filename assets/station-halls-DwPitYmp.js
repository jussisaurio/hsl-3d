import{b,m as xe}from"./metro-FcHrbAX-.js";import{cf as $,cg as ye,ch as _,ci as be,cj as Me,ck as ze,bK as Q,aj as Fe}from"./index-BAE2Gb9z.js";import{z as qe,s as G}from"./three-D5RApjs3.js";import{l as se}from"./metro-cabin-Do4OYosv.js";import{p as ke}from"./card-only-RD6dG7wJ.js";import{aD as ce,aB as he,U as Ie,Y as Ae,$ as Le,m as Te,B as fe,F as Y,ao as Ee,af as _e,f as ne,a as oe,D as de,ah as pe,cG as $e}from"./core-sJdwnwAa.js";import{l as Be,h as De}from"./metro-way-Buae0rSP.js";import{s as Pe,t as Re,a as Ve}from"./great-hall-Cfa-2RFp.js";const D=1.5,V=512,k={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function je(){const i=[[b.wall,b.bed],[b.wall,.6],[b.wall,1.3],[b.wall,1.95]];for(let n=0;n<=14;n++){const s=Math.PI*n/14;i.push([b.wall*Math.cos(s),b.spring+(b.crown-b.spring)*Math.sin(s)])}return i.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,b.bed]),i}function Se(){const i=[],n=(e,c,o,h=0,m=Math.hypot(c[0]-e[0],c[1]-e[1]),p)=>i.push({a:e,b:c,kind:o,u0:h,u1:m,normals:p}),s=je(),a=s.map((e,c)=>{const o=s[Math.max(0,c-1)],h=s[Math.min(s.length-1,c+1)],m=Math.hypot(h[0]-o[0],h[1]-o[1]);return[(o[1]-h[1])/m,(h[0]-o[0])/m]});let r=0;for(let e=1;e<s.length;e++){const c=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);n(s[e-1],s[e],k.rock,r,r+c,[a[e-1],a[e]]),r+=c}n([-2.75,b.bed],[b.wall,b.bed],k.bed,-2.75,b.wall),n([-2.75-.2,.32],[-2.1,.32],k.bench),n([-2.1,.32],[-2.1,b.bed],k.bench,.65,1.25);for(const e of[-.762,.762])n([e-.036,0],[e+.036,0],k.steel,1,1.07),n([e-.036,-.17],[e-.036,0],k.steel),n([e+.036,0],[e+.036,-.17],k.steel),n([e-.12,b.bed+.04],[e+.12,b.bed+.04],k.steel,0,.2);n([1.54,.12],[1.68,.12],k.guard),n([1.54,-.14],[1.54,.12],k.guard),n([1.68,.12],[1.68,-.14],k.guard);for(const[e,c]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const o of c){const h=e*(b.wall-.2),m=.032;n([h,o-m],[h-e*m,o],k.cable,o,o),n([h-e*m,o],[h,o+m],k.cable,o,o)}const{side:l,height:t}=b.lamp;for(const e of[1,-1])n([e*l,t-.07],[e*(l-.09),t],k.lamp,0,.5),n([e*(l-.09),t],[e*l,t+.07],k.lamp,.5,1);return i}function me(i,n=1,s=!1){const a=Se().filter(({kind:o})=>!s||o!==k.cable&&o!==k.guard),r=[],l=[],t=[],e=Math.ceil((i-1)/n)+1;for(const{a:o,b:h,kind:m,u0:p,u1:f,normals:d}of a){const u=Math.hypot(h[0]-o[0],h[1]-o[1]),y=r.length/3,w=[(o[1]-h[1])/u,(h[0]-o[0])/u],[M,g]=d??[w,w];for(let v=0;v<e;v++)for(const[x,F,j]of[[o,p,M],[h,f,g]])r.push(x[0],x[1],Math.min(i-1,v*n)),l.push(j[0],j[1],m,F);for(let v=0;v<e-1;v++){const x=y+2*v;t.push(x,x+1,x+2,x+2,x+1,x+3)}}const c=new fe;return c.setAttribute("position",new Y(r,3)),c.setAttribute("shape",new Y(l,4)),c.setIndex(t),c}const Ce=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${b.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(b.lamp.side-.12).toFixed(2)}:-${(b.lamp.side-.12).toFixed(2)},${b.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,Ge=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${D.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${V}.));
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
vec3 world=p.xyz+d.xyz*(s-k*${D.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,Oe=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${Ce}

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
}`,Ue=8,z=256;let L;function We(){for(const i of He());return L}function*He(){if(L)return;const i=new Float32Array(z*z),n=new Uint8Array(z*z*4);function s(t,e,c,o,h){const m=Float32Array.from({length:e*c},(p,f)=>{const d=Math.sin(f*127.1+h*311.7)*43758.5453;return d-Math.floor(d)-.5});for(let p=0;p<z;p++)for(let f=0;f<z;f++){const d=f*e/z,u=p*c/z,y=Math.floor(d),w=Math.floor(u),M=(d-y)**2*(3-2*(d-y)),g=(u-w)**2*(3-2*(u-w)),v=(y+1)%e,x=(w+1)%c*e,F=w*e;t[p*z+f]+=o*((m[F+y]*(1-M)+m[F+v]*M)*(1-g)+(m[x+y]*(1-M)+m[x+v]*M)*g)}}for(let t=0,e=6,c=7,o=.5;t<5;t++,e*=2,c*=2,o*=.62)s(i,e,c,o,t+1),yield;const a=new Float32Array(z*z);s(a,5,4,.7,11),s(a,13,11,.3,12),yield;const r=(t,e)=>i[(e&z-1)*z+(t&z-1)],l=t=>Math.max(0,Math.min(255,Math.round(255*(.5+t))));for(let t=0;t<z;t++,t%64||(yield))for(let e=0;e<z;e++){const c=(t*z+e)*4;n.set([l(r(e,t)*.8),l((r(e+1,t)-r(e-1,t))*1.2),l((r(e,t+1)-r(e,t-1))*1.2),l(a[t*z+e])],c)}L||(L=ke(new ce(n,z,z,he,Ie)),L.wrapS=L.wrapT=Ae,L.magFilter=Le,L.minFilter=Te,L.generateMipmaps=!0,L.anisotropy=8,L.needsUpdate=!0)}const T=[0,0],P=[0,0];function ie(i,n=me(i)){const s=new Float32Array(V*2*4),a=new ce(s,V,2,he,Ee),r={way:{value:a},first:{value:0},lid:{value:99},reach:{value:new oe(0,1e6)},ends:{value:new oe(0,1e6)},train:{value:new ne(0,0,0,0)},mouth:{value:new ne(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:We()}},l=new _e({defines:{MOVES:1,TILE:Ue.toFixed(1)},side:de,uniforms:r,vertexShader:Ge,fragmentShader:Oe}),t=new pe(n,l),e=t.position;t.frustumCulled=!1,t.name="Metro tunnel";let c,o=0,h=-1;function m(d,u){const y=u*D,w=u%V*4;$(d,y-.5,T),$(d,y+.5,P);const M=P[0]-T[0],g=P[1]-T[1],v=Math.hypot(M,g)||1;s.set([(T[0]+P[0])/2-e.x,ye(d,y),(T[1]+P[1])/2-e.z,0],w),s.set([M/v,0,g/v,0],w+V*4)}function p(d,u,y,w,M){const g=Math.max(0,Math.floor((u-y)/D)),v=Math.min(Math.floor(d.length/D),g+i-1);$(d,u,T),(c!==d||g>h||v<o||Math.hypot(T[0]-e.x,T[1]-e.z)>1500)&&(e.set(Math.round(T[0]),0,Math.round(T[1])),c=d,o=g,h=g-1);let x=!1;for(let F=h+1;F<=v;F++,x=!0)m(d,F);for(let F=o-1;F>=g;F--,x=!0)m(d,F);o=g,h=v,x&&(a.needsUpdate=!0),r.first.value=g,r.reach.value.set(Math.max(g,Math.floor(w/D)),Math.min(v,Math.ceil(M/D))),r.ends.value.set(w,M)}function f(){t.removeFromParent(),t.geometry.dispose(),a.dispose(),l.dispose()}return{mesh:t,uniforms:r,place:p,dispose:f}}function Ne(){const a=[],r=[[-7,-2],[7,-2],[7,9],[-7,9]];r.forEach(([e,c],o)=>{const[h,m]=r[(o+1)%4];a.push(e,c,0,h,m,0,e,c,-90,e,c,-90,h,m,0,h,m,-90)});for(const e of[0,1,2,0,2,3])a.push(...r[e],-90);const l=new fe().setAttribute("position",new Y(a,3)),t=new pe(l,new $e({side:de,toneMapped:!1}));return t.name="End of the tunnel",t.frustumCulled=!1,t}const re=xe.length/2,O=260,W=130,Ke=2e4,Ye=1.1,Je=[],Qe=(i,n,s)=>{for(const{spans:a}of Je)for(const r of a)if(r.track===i&&n>r.from-s&&n<r.to+s)return r};function Xe(i,n){var t;const{mouths:s}=i;let a=((t=s[0])==null?void 0:t.into)===!1||!s.length&&Me(i,n)===ze.tunnel?0:1/0,r;function l(e,c){const o=Math.min(e>0?n-e:1/0,c<i.length?c-n:1/0);(!r||o>r.into)&&(r={from:e,to:c,into:o,mouth:e>0&&(c>=i.length||n-e<c-n)?e:c<i.length?c:-1e5})}for(const e of s)e.into?a=e.s:(l(a,e.s),a=1/0);return a<1/0&&l(a,i.length),r}const H=[0,0],R=[0,0],N=[0,0];function Ze(i,n){$(i,n-12,H),$(i,n,R),$(i,n+12,N);const s=R[0]-H[0],a=R[1]-H[1],r=N[0]-R[0],l=N[1]-R[1];return(s*l-a*r)/(Math.hypot(s,a)*Math.hypot(r,l)||1)/12}function gt({clock:i=()=>performance.now(),phone:n=qe()}={}){let s,a,r=-1/0,l,t=1;const e=[],c={},o={track:void 0,at:0};function h(u){return o.track=void 0,_.deep=!1,_.portal=1/0,_.ride=void 0,l=void 0,t=1,se(1,0,0),s&&u-r>Ke&&(s.dispose(),a.geometry.dispose(),a.material.dispose(),s=a=void 0,e.length=0),!1}function m(u,y,w,M){if(!l||l.id!==u||l.track!==y||Math.abs(w-l.s)>60)return l={id:u,track:y,s:w,now:M,speed:0,effort:0,fresh:!0},1;const g=Math.min(.25,(M-l.now)/1e3);if(g<=0)return 0;const v=(w-l.s)/g,x=l.speed;l.speed=l.fresh?v:x+(v-x)*-Math.expm1(-g/.12);const F=l.fresh?0:(l.speed-x)/g;return l.effort+=(F-l.effort)*-Math.expm1(-g/.35),Object.assign(l,{s:w,now:M,fresh:!1}),g}function p(u,y,w,M){var ae;const g=i();if(!u)return h(g);const{track:v,s:x}=u,F=M(u),j=m(y.id,v,x,g),A=x-(w.x-F.x)*Math.sin(F.yaw)-(w.z-F.z)*Math.cos(F.yaw),q=Xe(v,A),B=(q==null?void 0:q.into)??-1/0;B>-700&&!s&&(s=n?ie(O,me(O,4,!0)):ie(O),a=Ne(),e.push(s.mesh,a)),_.deep=B>((q==null?void 0:q.mouth)===(q==null?void 0:q.to)?3:0),_.portal=Math.abs(B);const Z=B>0?0:1;t+=Math.sign(Z-t)*Math.min(Math.abs(Z-t),j/1.1);const I=Qe(v,A,W+O*1.5),ee=I?Math.min(1,Math.max(0,.5+Math.min(A-I.from,I.to-A)/8)):0;Object.assign(o,{track:v,at:A});const te=Math.min(30,Math.max(0,l.speed))/120;if(se(t,x,te),s&&B>-700){r=g;const{uniforms:S}=s,ge=I&&A>I.to?I.to:q.from,we=I&&A<I.from?I.from:q.to;if(s.mesh.visible=!I||A<=I.from||A>=I.to,s.mesh.visible&&s.place(v,A,W,Math.max(ge,q.from),Math.min(we,q.to)),S.train.value.set(x,re,1,1),S.smear.value=te,S.gain.value=1-.5*t,f(S.mouth.value,q.mouth),a.visible=_.portal<W+160,a.visible&&q.mouth>0){const C=M({track:v,s:q.mouth});a.position.set(C.x,C.y,C.z),a.rotation.y=C.yaw+(q.mouth===q.from?Math.PI:0);const U=G.dayMix.value;a.material.color.setRGB(.04+.9*U,.05+.9*U,.08+.9*U),M(u)}}return _.ride=Object.assign(c,{id:y.id,inside:!0,speed:Math.max(0,l.speed),effort:l.effort,bend:Ze(v,A),tunnel:Math.min(1,Math.max(0,.5+B/12)),hall:ee,walls:B>0?Ye+6*ee:0,portal:_.portal,doors:+!!y.doorsReleased,closing:!!y.doorsClosing,next:(ae=be(v,x))==null?void 0:ae.name,crowd:0}),_.deep}function f(u,y){const[w,M,g]=G.skyLight.value,v=G.dayMix.value;u.set(y,.01+1.5*w*v,.012+1.5*M*v,.018+1.5*g*v)}function d(u){f(u.mouth.value,u.mouth.value.x),u.gain.value=1-.5*G.dayMix.value,l?u.train.value.set(l.s,re,1,1):u.train.value.z=u.train.value.w=0}return{update:p,dimmed:d,parts:e,place:o}}const ue={west:-151.8,east:-17.8},et="Rautatientori",{platform:X}=Be,tt=1.65,at=2.95,J={spring:3.2,rise:3},wt=X+J.spring+J.rise,st={height:4.35,lines:[24.95,28.6,31.9,35.55,39.2,42.5,46.15],from:ue.west+2,pitch:5},nt=[-139,-122,-49,-34].flatMap(i=>[30.6,40.5].map(n=>({u:i,w:n,long:2.4,deep:.55}))),ot={w:38,half:.62,height:2.15},it={name:et,ends:ue,level:X,toLocal:Ve,toWorld:Re,vault:J,grid:st,benches:nt,edge:tt,beyond:at,house:De,site:Pe,lift:ot,openings:[],way:!0,folk:[26,40]};function K({name:i,toLocal:n},s){const a=s.stations.find(t=>t.name===i),r=[],l=[0,0];for(let t=a.from-24;t<=a.to+24;t+=2)$(s,t,l),r.push([...n(...l),t]);return r[0][0]>r.at(-1)[0]&&r.reverse(),(t,e=1)=>{let c=1;for(;c<r.length-1&&r[c][0]<t;)c++;const[o,h]=[r[c-1],r[c]],m=(t-o[0])/(h[0]-o[0]);return o[e]+(h[e]-o[e])*m}}const xt=(i=Q)=>ve(it,i);function ve(i,n=Q){const{ends:s,vault:a,edge:r,beyond:l}=i,t=K(i,n[0]),e=K(i,n[1]),c=n.slice(0,4).map(h=>{const m=K(i,h),[p,f]=[m(s.west,2),m(s.east,2)];return{track:h,from:Math.min(p,f),to:Math.max(p,f)}}),o=h=>[e(h)-l,t(h)+l];return{...i,north:e,south:t,spans:c,walls:o,edges:h=>[e(h)+r,t(h)-r],over(h,m){const[p,f]=o(h),d=(2*m-p-f)/(f-p);return X+a.spring+a.rise*Math.sqrt(Math.max(0,1-d*d))}}}const E=.36,rt=.95,le=.45;function yt(i){const{ends:n,level:s,house:a,benches:r,toLocal:l,toWorld:t}=i;function e(p,f){if(p<n.west+E||p>n.east-E)return!1;const[d,u]=i.edges(p);if(f<d+le||f>u-le)return!1;const y=i.way&&f>a.panes[0]-E&&f<a.panes[1]+E?rt:E;return a&&p>a.west-y&&p<a.east+E&&f>a.north-E&&f<a.south+E?!1:!r.some(w=>Math.abs(p-w.u)<w.long/2+E&&Math.abs(f-w.w)<w.deep/2+E)}const c=(p,f,d)=>Fe(s,d)&&e(...l(p,f)),o=[n.west,n.east].flatMap(p=>i.walls(p).map(f=>t(p,f))),h=o.map(p=>p[0]),m=o.map(p=>p[1]);return{box:[Math.min(...h),Math.max(...h),Math.min(...m),Math.max(...m)],deep:!0,floor:(p,f,d)=>c(p,f,d)?s:-1/0,ceiling:(p,f,d)=>c(p,f,d)?s+2.3:-1/0}}const lt={Hakaniemi:{file:"hakaniemi",swedish:"Hagnäs",level:-21,ends:{west:-74.2,east:74.2},edge:1.65,beyond:2.95,vault:{spring:3.2,rise:2.7},grid:{height:4.35,lines:[-3.55,.05,3.65],pitch:5},benches:[-52,-30,48,62].map(i=>({u:i,w:0,long:2.4,deep:.55})),house:{west:15.2,east:32.4,north:-1.75,south:1.85},openings:[{at:"house west",w:.05,half:1.5,height:2.6},{at:"house east",w:.05,half:1.2,height:2.6},{at:"west",w:-.17,half:1.6,height:2.6},{at:"east",w:.28,half:.5,height:2.15,lift:!0},{at:"east",w:-1.62,half:.5,height:2.15,lift:!0}],folk:[14,20],colour:[.17,.33,.52]}};function bt(i,n=Q){const s=lt[i],[a,r]=n.map(f=>{const{s:d}=f.stations.find(u=>u.name===i);return[$(f,d,[0,0]),$(f,d+1,[0,0])]}),l=Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1]),t=(a[1][0]-a[0][0])/l,e=(a[1][1]-a[0][1])/l,c=-(r[0][0]-a[0][0])*e+(r[0][1]-a[0][1])*t,o=a[0][0]-e*c/2,h=a[0][1]+t*c/2;return ve({...s,name:i,toWorld:(f,d)=>[o+t*f-e*d,h+e*f+t*d],toLocal:(f,d)=>[t*(f-o)+e*(d-h),-e*(f-o)+t*(d-h)],site:{x:o,z:h,yaw:-Math.atan2(e,t)},grid:{...s.grid,from:s.ends.west+2}},n)}export{bt as a,xt as b,me as c,wt as d,je as e,He as f,Je as h,gt as m,et as n,yt as p,lt as s,ie as t};
