import{b,m as Y}from"./metro-Bqh2XIwX.js";import{bI as E,bJ as ce,bK as $,bL as xe,bM as ye,bN as Me}from"./index-Caf1x8Hd.js";import{c as be,s as G}from"./three-Bvh_oYfR.js";import{l as te}from"./metro-cabin-DepBoHSb.js";import{p as ze}from"./card-only-RD6dG7wJ.js";import{aD as fe,aB as he,U as ke,Y as Fe,$ as qe,m as Ie,B as de,F as W,ao as Ae,af as Te,f as ae,a as ne,D as pe,ah as me,cG as Le}from"./core-ChOuTcgi.js";import{p as $e,a as Ee}from"./shelter-life-V8dXuUQk.js";import{p as oe}from"./street-life-CqPZC9zx.js";import{c as se}from"./hall-folk-DTYDBvmI.js";import{n as Se}from"./footpath-DG4n-pmK.js";import{s as _e,l as Be}from"./street-random-BXc0GSDN.js";const _=1.5,j=512,q={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function De(){const f=[[b.wall,b.bed],[b.wall,.6],[b.wall,1.3],[b.wall,1.95]];for(let t=0;t<=14;t++){const a=Math.PI*t/14;f.push([b.wall*Math.cos(a),b.spring+(b.crown-b.spring)*Math.sin(a)])}return f.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,b.bed]),f}function Oe(){const f=[],t=(e,l,c,r=0,d=Math.hypot(l[0]-e[0],l[1]-e[1]),x)=>f.push({a:e,b:l,kind:c,u0:r,u1:d,normals:x}),a=De(),i=a.map((e,l)=>{const c=a[Math.max(0,l-1)],r=a[Math.min(a.length-1,l+1)],d=Math.hypot(r[0]-c[0],r[1]-c[1]);return[(c[1]-r[1])/d,(r[0]-c[0])/d]});let h=0;for(let e=1;e<a.length;e++){const l=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);t(a[e-1],a[e],q.rock,h,h+l,[i[e-1],i[e]]),h+=l}t([-2.75,b.bed],[b.wall,b.bed],q.bed,-2.75,b.wall),t([-2.75-.2,.32],[-2.1,.32],q.bench),t([-2.1,.32],[-2.1,b.bed],q.bench,.65,1.25);for(const e of[-.762,.762])t([e-.036,0],[e+.036,0],q.steel,1,1.07),t([e-.036,-.17],[e-.036,0],q.steel),t([e+.036,0],[e+.036,-.17],q.steel),t([e-.12,b.bed+.04],[e+.12,b.bed+.04],q.steel,0,.2);t([1.54,.12],[1.68,.12],q.guard),t([1.54,-.14],[1.54,.12],q.guard),t([1.68,.12],[1.68,-.14],q.guard);for(const[e,l]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const c of l){const r=e*(b.wall-.2),d=.032;t([r,c-d],[r-e*d,c],q.cable,c,c),t([r-e*d,c],[r,c+d],q.cable,c,c)}const{side:o,height:s}=b.lamp;for(const e of[1,-1])t([e*o,s-.07],[e*(o-.09),s],q.lamp,0,.5),t([e*(o-.09),s],[e*o,s+.07],q.lamp,.5,1);return f}function ue(f,t=1,a=!1){const i=Oe().filter(({kind:c})=>!a||c!==q.cable&&c!==q.guard),h=[],o=[],s=[],e=Math.ceil((f-1)/t)+1;for(const{a:c,b:r,kind:d,u0:x,u1:u,normals:n}of i){const p=Math.hypot(r[0]-c[0],r[1]-c[1]),v=h.length/3,g=[(c[1]-r[1])/p,(r[0]-c[0])/p],[M,w]=n??[g,g];for(let m=0;m<e;m++)for(const[y,k,R]of[[c,x,M],[r,u,w]])h.push(y[0],y[1],Math.min(f-1,m*t)),o.push(R[0],R[1],d,k);for(let m=0;m<e-1;m++){const y=v+2*m;s.push(y,y+1,y+2,y+2,y+1,y+3)}}const l=new de;return l.setAttribute("position",new W(h,3)),l.setAttribute("shape",new W(o,4)),l.setIndex(s),l}const Ve=`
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
`,je=`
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
int slot=int(mod(k,${j}.));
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
}`,Re=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${Ve}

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
}`,Ce=8,z=256;let T;function Pe(){for(const f of Ge());return T}function*Ge(){if(T)return;const f=new Float32Array(z*z),t=new Uint8Array(z*z*4);function a(s,e,l,c,r){const d=Float32Array.from({length:e*l},(x,u)=>{const n=Math.sin(u*127.1+r*311.7)*43758.5453;return n-Math.floor(n)-.5});for(let x=0;x<z;x++)for(let u=0;u<z;u++){const n=u*e/z,p=x*l/z,v=Math.floor(n),g=Math.floor(p),M=(n-v)**2*(3-2*(n-v)),w=(p-g)**2*(3-2*(p-g)),m=(v+1)%e,y=(g+1)%l*e,k=g*e;s[x*z+u]+=c*((d[k+v]*(1-M)+d[k+m]*M)*(1-w)+(d[y+v]*(1-M)+d[y+m]*M)*w)}}for(let s=0,e=6,l=7,c=.5;s<5;s++,e*=2,l*=2,c*=.62)a(f,e,l,c,s+1),yield;const i=new Float32Array(z*z);a(i,5,4,.7,11),a(i,13,11,.3,12),yield;const h=(s,e)=>f[(e&z-1)*z+(s&z-1)],o=s=>Math.max(0,Math.min(255,Math.round(255*(.5+s))));for(let s=0;s<z;s++,s%64||(yield))for(let e=0;e<z;e++){const l=(s*z+e)*4;t.set([o(h(e,s)*.8),o((h(e+1,s)-h(e-1,s))*1.2),o((h(e,s+1)-h(e,s-1))*1.2),o(i[s*z+e])],l)}T||(T=ze(new fe(t,z,z,he,ke)),T.wrapS=T.wrapT=Fe,T.magFilter=qe,T.minFilter=Ie,T.generateMipmaps=!0,T.anisotropy=8,T.needsUpdate=!0)}const L=[0,0],B=[0,0];function ie(f,t=ue(f)){const a=new Float32Array(j*2*4),i=new fe(a,j,2,he,Ae),h={way:{value:i},first:{value:0},lid:{value:99},reach:{value:new ne(0,1e6)},ends:{value:new ne(0,1e6)},train:{value:new ae(0,0,0,0)},mouth:{value:new ae(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:Pe()}},o=new Te({defines:{MOVES:1,TILE:Ce.toFixed(1)},side:pe,uniforms:h,vertexShader:je,fragmentShader:Re}),s=new me(t,o),e=s.position;s.frustumCulled=!1,s.name="Metro tunnel";let l,c=0,r=-1;function d(n,p){const v=p*_,g=p%j*4;E(n,v-.5,L),E(n,v+.5,B);const M=B[0]-L[0],w=B[1]-L[1],m=Math.hypot(M,w)||1;a.set([(L[0]+B[0])/2-e.x,ce(n,v),(L[1]+B[1])/2-e.z,0],g),a.set([M/m,0,w/m,0],g+j*4)}function x(n,p,v,g,M){const w=Math.max(0,Math.floor((p-v)/_)),m=Math.min(Math.floor(n.length/_),w+f-1);E(n,p,L),(l!==n||w>r||m<c||Math.hypot(L[0]-e.x,L[1]-e.z)>1500)&&(e.set(Math.round(L[0]),0,Math.round(L[1])),l=n,c=w,r=w-1);let y=!1;for(let k=r+1;k<=m;k++,y=!0)d(n,k);for(let k=c-1;k>=w;k--,y=!0)d(n,k);c=w,r=m,y&&(i.needsUpdate=!0),h.first.value=w,h.reach.value.set(Math.max(w,Math.floor(g/_)),Math.min(m,Math.ceil(M/_))),h.ends.value.set(g,M)}function u(){s.removeFromParent(),s.geometry.dispose(),i.dispose(),o.dispose()}return{mesh:s,uniforms:h,place:x,dispose:u}}function Ne(){const i=[],h=[[-7,-2],[7,-2],[7,9],[-7,9]];h.forEach(([e,l],c)=>{const[r,d]=h[(c+1)%4];i.push(e,l,0,r,d,0,e,l,-90,e,l,-90,r,d,0,r,d,-90)});for(const e of[0,1,2,0,2,3])i.push(...h[e],-90);const o=new de().setAttribute("position",new W(i,3)),s=new me(o,new Le({side:pe,toneMapped:!1}));return s.name="End of the tunnel",s.frustumCulled=!1,s}const re=Y.length/2,N=260,K=130,Ue=2e4,Ke=1.1,He=[],dt=new Map,Je=(f,t,a)=>{for(const{spans:i}of He)for(const h of i)if(h.track===f&&t>h.from-a&&t<h.to+a)return h};function We(f,t){var s;const{mouths:a}=f;let i=((s=a[0])==null?void 0:s.into)===!1||!a.length&&ye(f,t)===Me.tunnel?0:1/0,h;function o(e,l){const c=Math.min(e>0?t-e:1/0,l<f.length?l-t:1/0);(!h||c>h.into)&&(h={from:e,to:l,into:c,mouth:e>0&&(l>=f.length||t-e<l-t)?e:l<f.length?l:-1e5})}for(const e of a)e.into?i=e.s:(o(i,e.s),i=1/0);return i<1/0&&o(i,f.length),h}const H=[0,0],D=[0,0],J=[0,0];function Ye(f,t){E(f,t-12,H),E(f,t,D),E(f,t+12,J);const a=D[0]-H[0],i=D[1]-H[1],h=J[0]-D[0],o=J[1]-D[1];return(a*o-i*h)/(Math.hypot(a,i)*Math.hypot(h,o)||1)/12}function pt({clock:f=()=>performance.now(),phone:t=be()}={}){let a,i,h=-1/0,o,s=1;const e=[],l={},c={track:void 0,at:0};function r(p){return c.track=void 0,$.deep=!1,$.portal=1/0,$.ride=void 0,o=void 0,s=1,te(1,0,0),a&&p-h>Ue&&(a.dispose(),i.geometry.dispose(),i.material.dispose(),a=i=void 0,e.length=0),!1}function d(p,v,g,M){if(!o||o.id!==p||o.track!==v||Math.abs(g-o.s)>60)return o={id:p,track:v,s:g,now:M,speed:0,effort:0,fresh:!0},1;const w=Math.min(.25,(M-o.now)/1e3);if(w<=0)return 0;const m=(g-o.s)/w,y=o.speed;o.speed=o.fresh?m:y+(m-y)*-Math.expm1(-w/.12);const k=o.fresh?0:(o.speed-y)/w;return o.effort+=(k-o.effort)*-Math.expm1(-w/.35),Object.assign(o,{s:g,now:M,fresh:!1}),w}function x(p,v,g,M){var ee;const w=f();if(!p)return r(w);const{track:m,s:y}=p,k=M(p),R=d(v.id,m,y,w),A=y-(g.x-k.x)*Math.sin(k.yaw)-(g.z-k.z)*Math.cos(k.yaw),F=We(m,A),S=(F==null?void 0:F.into)??-1/0;S>-700&&!a&&(a=t?ie(N,ue(N,4,!0)):ie(N),i=Ne(),e.push(a.mesh,i)),$.deep=S>((F==null?void 0:F.mouth)===(F==null?void 0:F.to)?3:0),$.portal=Math.abs(S);const Q=S>0?0:1;s+=Math.sign(Q-s)*Math.min(Math.abs(Q-s),R/1.1);const I=Je(m,A,K+N*1.5),X=I?Math.min(1,Math.max(0,.5+Math.min(A-I.from,I.to-A)/8)):0;Object.assign(c,{track:m,at:A});const Z=Math.min(30,Math.max(0,o.speed))/120;if(te(s,y,Z),a&&S>-700){h=w;const{uniforms:C}=a,ge=I&&A>I.to?I.to:F.from,we=I&&A<I.from?I.from:F.to;if(a.mesh.visible=!I||A<=I.from||A>=I.to,a.mesh.visible&&a.place(m,A,K,Math.max(ge,F.from),Math.min(we,F.to)),C.train.value.set(y,re,1,1),C.smear.value=Z,C.gain.value=1-.5*s,u(C.mouth.value,F.mouth),i.visible=$.portal<K+160,i.visible&&F.mouth>0){const P=M({track:m,s:F.mouth});i.position.set(P.x,P.y,P.z),i.rotation.y=P.yaw+(F.mouth===F.from?Math.PI:0);const U=G.dayMix.value;i.material.color.setRGB(.04+.9*U,.05+.9*U,.08+.9*U),M(p)}}return $.ride=Object.assign(l,{id:v.id,inside:!0,speed:Math.max(0,o.speed),effort:o.effort,bend:Ye(m,A),tunnel:Math.min(1,Math.max(0,.5+S/12)),hall:X,walls:S>0?Ke+6*X:0,portal:$.portal,doors:+!!v.doorsReleased,closing:!!v.doorsClosing,next:(ee=xe(m,y))==null?void 0:ee.name,crowd:0}),$.deep}function u(p,v){const[g,M,w]=G.skyLight.value,m=G.dayMix.value;p.set(v,.01+1.5*g*m,.012+1.5*M*m,.018+1.5*w*m)}function n(p){u(p.mouth.value,p.mouth.value.x),p.gain.value=1-.5*G.dayMix.value,o?p.train.value.set(o.s,re,1,1):p.train.value.z=p.train.value.w=0}return{update:x,dimmed:n,parts:e,place:c}}const ve=Y.cars.flatMap(({doors:f})=>f.map(({z:t})=>t)),Qe=(f,t)=>[ve[f]+(t?.42:-.42),.75+.35*t],le=(f,t)=>f*2+t;function Xe(f,t){const a=_e(Be([f,t]));a();const i=$e({attendance:Ee(f*7+1),locked:!0,ground:0,phase:a(),size:.92+.12*a(),skin:Math.sqrt(a()),hair:a(),choice:a(),coat:se[Math.floor(a()*se.length)]});return i.look=a,i.idles=a()<.6?oe.phone:oe.waiting,i.speed=1.2+.3*a(),i.stepping=Se(),i.shift=100*a(),i}const O=[0,0],V=[0,0];function Ze({track:f,s:t},a,i,h,o){const[s,e]=Qe(i,h);E(f,t+s-.5,O),E(f,t+s+.5,V);const l=V[0]-O[0],c=V[1]-O[1],r=a*(Y.width/2-e)/(Math.hypot(l,c)||1);return o.x=(O[0]+V[0])/2-c*r,o.z=(O[1]+V[1])/2+l*r,o.y=ce(f,t+s)+1.05,o.dx=c*Math.sign(a),o.dz=-l*Math.sign(a),o}const et=9;function mt(f=5){const t=[],a=[],i={};let h,o,s=0,e,l=!1;function c(r,d,x){t.length=0,h=r.id,s++;const u=new Set;for(let n=0;t.length<f&&n<40;n++){const p=Xe(n+100*s,1982),v=Math.floor(p.look()*ve.length),g=p.look()<.5?0:1;u.has(le(v,g))||(u.add(le(v,g)),Object.assign(p,{doing:"aboard",door:v,k:g,hand:p.look()<.5?1:-1,from:d,fresh:!0}),x&&(p.aboard=!1),t.push(p))}}return{list:t,follow(r,d,x,u){l=!!r,r&&(r.id!==h&&c(r,x,u),o=r,e=d)},take(r,d,x){const u=t.findIndex(n=>n.door===r.door&&n.k===r.k&&n.hand===d);u>=0&&t.splice(u,1),Object.assign(r,{doing:"aboard",hand:d,from:x,train:void 0,off:!1,fresh:!1,feet:void 0}),t.push(r)},leaving(r,d){const x=[];for(const u of t)u.from!==r&&d(u.door)&&(u.look()<.55||t.length-x.length>et)&&x.push(u);for(const u of x)t.splice(t.indexOf(u),1);return x},people(r,d,x){const u=o&&e(o);if(!u)return a;if(!l&&Math.hypot(o.x-r.x,o.z-r.z)>230)return t.length=0,h=o=void 0,a;for(const n of t){Ze(u,n.hand,n.door,n.k,i);const p=.25*Math.sin(d*.05+n.shift),v=Math.atan2(i.dx,i.dz)+p,g=Math.min(.1,Math.max(0,d-(n.time??d))),M=n.dir===void 0?0:Math.atan2(Math.sin(v-n.dir),Math.cos(v-n.dir))*Math.exp(-g*7);n.dir=v-M,n.dx=Math.sin(n.dir),n.dz=Math.cos(n.dir),n.px=n.ax=i.x,n.pz=n.az=i.z,n.y=i.y,n.ground=0,n.walk=n.vx=n.vz=n.dt=0,n.rested=1,n.prop=n.idles,n.shown=n.still=!0,n.gaze=.4*Math.sin(d*.17+n.shift),n.time=d,n.wanted=n.attendance<x}return t}}}export{ie as a,Ge as b,dt as c,mt as d,ve as e,Ze as f,He as h,pt as m,Xe as n,le as p,De as s,ue as t};
