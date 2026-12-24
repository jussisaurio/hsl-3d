import{P as oe,ch as he,ci as Oe,bz as je,by as Be,ak as _,cj as Re}from"./index-7W4N_gtP.js";import{w as _e,f as Ve}from"./fleet-buffers-Bc__-a6u.js";import{c as Ne,b as Xe}from"./surface-zVOWyB2-.js";import{az as ne,bc as Fe,aj as le,a9 as O,cv as ve,an as B,cj as me,a8 as K,D as se,V as qe,ac as J,aa as xe,g as j,cq as ce,cf as He,ci as Ze,cF as Ye,C as Ge,M as De,cp as Ae,cs as Ee,ax as Ke,a4 as Je,b as Qe,K as et,L as tt,H as at}from"./core-ChpSasZx.js";import{s as D}from"./three-C8rxYLxJ.js";import{j as E,o as ot,q as ie}from"./kauppatori-DRjhw6On.js";import{i as st}from"./fmi-weather-aL-lIPjf.js";import{c as rt,a as it,w as nt}from"./landmarks-Bq-9-7DX.js";import{c as lt}from"./coach-BhTswhSt.js";import"/hsl-3d/assets/data-2c0e693fcc52f8f7b816fb70.js";import"./carriage-materials-PbgZrifR.js";const ct=[],{roof:Y}=oe,Te=Y.halfLength*4+.25,Ie=Y.halfDepth*4+.25,R=Math.ceil(Math.hypot(Te,Ie)),P=128;function ut(){const h=new Float32Array(P*P),v=new ne(h,P,P,Fe,le),r=new O,f=[],c=new Float32Array(256),l=new ne(c,16,16,Fe,le);let e=-1/0,t;function n(i,d,m,x=ct,w){if(t===x&&i>=e&&i-e<500&&Math.abs(d.x-r.x-16)<4&&Math.abs(d.z-r.y-16)<4)return;t=x,e=i;const k=2*Math.round(d.x/2)-16,u=2*Math.round(d.z/2)-16;if(r.set(k,u),w){for(let s=0;s<256;s++)c[s]=w(k+2*(s&15)+1,u+2*(s>>4)+1);l.needsUpdate=!0}for(let s=0;s<P;s+=8){for(let p=0;p<P;p+=8){const y=m(k+p/4+1,u+s/4+1,!0),S=s*P+p;h.fill(Number.isFinite(y)?y:-1e3,S,S+8)}for(let p=1;p<8;p++)h.copyWithin((s+p)*P,s*P,(s+1)*P)}f.length=0;for(const s of x){const p=(s.x-k)*4-.5,y=(s.z-u)*4-.5;if(p<-R||y<-R||p>P+R||y>P+R)continue;const S=s.base+Y.top;m(s.x,s.z,!0)<=S&&f.push(s);for(let F=Math.max(0,Math.ceil(y-R));F<P&&F<=y+R;F++)for(let g=Math.max(0,Math.ceil(p-R));g<P&&g<=p+R;g++){const M=(g-p)*s.c+(F-y)*s.s,b=(F-y)*s.c-(g-p)*s.s;if(Math.abs(M)>Te||Math.abs(b)>Ie)continue;const z=F*P+g;h[z]=Math.max(h[z],S)}}v.needsUpdate=!0}function a(i,d,m){const x=i.position,w=i.matrixWorld.elements;let k=0,u=0;for(const s of f){const p=s.x-x.x,y=s.z-x.z,S=Math.max(0,Math.abs(p*s.c+y*s.s)-Y.halfLength),F=Math.max(0,Math.abs(y*s.c-p*s.s)-Y.halfDepth),g=Math.hypot(S,F,x.y-s.base-Y.top),M=Math.max(0,1-g/10)**2;M<=k||(k=M,u=(p*w[0]+y*w[2])/Math.sqrt(7+p*p+y*y))}m.rain[0]=.105*d*(1-.55*k),m.patter[0]=.16*d*k,m.patter[1]=u}function o(i){let d=900,m;for(const x of f){const w=(x.x-i.x)**2+(x.z-i.z)**2;w<d&&(d=w,m=x)}return m}return{texture:v,ground:l,origin:r,refresh:n,sound:a,nearest:o}}const{roof:ue}=oe,dt=`
attribute vec4 seed;
uniform sampler2D coverMap,lampField;
uniform highp sampler2D groundMap;
uniform vec2 coverOrigin,lampCorner,viewport;
uniform float seconds,lamps,day,power;
uniform vec4 eave;   // x, z, underside of the roof, ground
uniform vec2 eaveTurn;
varying vec4 shape;  // card position, kind, softness
varying vec4 tint;
float ground(vec2 at){
 vec2 q=(at-coverOrigin)/2.-.5,i=floor(q),f=q-i;
 ivec2 k=ivec2(clamp(i,0.,14.));
 float a=texelFetch(groundMap,k,0).r,b=texelFetch(groundMap,k+ivec2(1,0),0).r;
 float c=texelFetch(groundMap,k+ivec2(0,1),0).r,d=texelFetch(groundMap,k+ivec2(1,1),0).r;
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
void main(){
 gl_Position=vec4(2.,2.,2.,1.);shape=tint=vec4(0.);
 float rate=1.6+seed.z,time=seconds*rate+seed.w*7.,life=fract(time),turn=floor(time);
 float kind=seed.w<.12?2.:seed.w<.55?1.:0.;
 vec3 p;vec2 size;float alpha;
 vec2 card=position.xy;
 if(kind>1.5){
   if(eave.w<-900.)return;
   // Water gathers along the front and back edge and lets go in drops.
   float along=(floor(seed.x*41.)+.5)/41.*2.-1.,side=seed.y<.72?-1.:1.;
   vec2 q=vec2(along*${ue.halfLength.toFixed(3)},side*${ue.halfDepth.toFixed(3)});
   p.xz=eave.xy+vec2(q.x*eaveTurn.x-q.y*eaveTurn.y,q.x*eaveTurn.y+q.y*eaveTurn.x);
   float hang=.35,fall=max(0.,life-hang)/(1.-hang)*.78;
   p.y=eave.z-4.9*fall*fall;
   if(p.y<eave.w)return;
   size=vec2(.0045,.0045+.030*fall);
   alpha=.85*smoothstep(0.,hang,life);
 }else{
   // A new spot for each drop, on a lattice that repeats every 16 m.
   vec2 jump=fract(seed.xy+turn*vec2(.7548777,.5698403));
   vec2 relative=mod(jump*16.-cameraPosition.xz+8.,16.)-8.;
   p.xz=cameraPosition.xz+relative;
   float y=ground(p.xz);
   if(texture2D(coverMap,(p.xz-coverOrigin)/32.).r>y+1.)return;
   float reach=length(vec3(relative.x,cameraPosition.y-y,relative.y));
   alpha=(1.-smoothstep(5.5,8.,length(relative)))*(1.-smoothstep(9.,22.,reach));
   if(alpha<=0.)return;
   p.y=y+.045;
   if(kind<.5){
     size=vec2(.012+.066*life*(.6+.8*seed.z));
     alpha*=(1.-life)*(1.-life)*.34;
     p.xz+=card*size;
   }else{
     float hop=min(1.,life*2.6);
     if(hop>=1.)return;
     size=vec2(.024+.034*hop,.014+.062*hop*(1.-.5*hop));
     p.y+=size.y;
     alpha*=(1.-hop)*.85;
   }
 }
 vec4 eye=viewMatrix*vec4(p,1.);
 if(kind>.5)eye.xy+=card*size;
 gl_Position=projectionMatrix*eye;
 shape=vec4(card,kind>.5&&kind<1.5?1.+.4*fract(seed.x*7.3+turn*.618):kind,life);
 vec3 light=mix(vec3(.30,.36,.48),vec3(.80,.87,.93),day);
 if(lamps>0.){
   vec2 uv=(p.xz-lampCorner)/384.;
   float a=max(abs(uv.x-.5),abs(uv.y-.5))<.49?texture2D(lampField,uv).a:0.;
   light+=lamps*a*vec3(1.,.70,.40);
 }
 tint=vec4(light,alpha*power);
}`,ft=`
varying vec4 shape;
varying vec4 tint;
void main(){
 vec2 p=shape.xy;
 float r=length(p),a;
 if(shape.z<.5){
   float w=max(.10,fwidth(r)*1.2);
   a=(1.-smoothstep(0.,w,abs(r-.86)))+.5*(1.-smoothstep(0.,w,abs(r-.50)))*step(shape.w,.6);
 }else if(shape.z<1.5){
   // A thin crown that tears into a few droplets, no two alike.
   float odd=(shape.z-1.)*15.7,flying=min(1.,shape.w*2.6);
   vec2 q=p+vec2(.22*sin(odd*3.),0.);
   float wall=abs(abs(q.x)-(.34+.30*(q.y+1.)*flying));
   a=.55*(1.-smoothstep(.03,.22,wall))*(1.-smoothstep(-1.,.2-.9*flying,q.y));
   for(int i=0;i<4;i++){
     float k=float(i),s=sin(odd+k*2.4);
     vec2 at=vec2((k-1.5)*.42+.16*s,.05+.55*abs(sin(odd*1.7+k*1.9)));
     a+=(.5+.5*abs(s))*(1.-smoothstep(.03,.15+.05*s,length((p-at)*vec2(1.,.75))));
   }
   a=min(1.,a);
 }else a=1.-smoothstep(.35,1.,r);
 gl_FragColor=vec4(tint.rgb,tint.a*a);
}`;function pt(h,v,r){const f=h?420:1100,c=new ve;c.setIndex([0,1,2,2,1,3]),c.setAttribute("position",new B([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const l=new Float32Array(f*4);let e=49734321;for(let o=0;o<l.length;o++)e=Math.imul(e,1664525)+1013904223>>>0,l[o]=(e>>>8)/16777216;c.setAttribute("seed",new me(l,4));const t={coverMap:{value:v.texture},coverOrigin:{value:v.origin},groundMap:{value:v.ground},viewport:r,...E,lamps:D.lampMix,day:D.dayMix,seconds:{value:0},power:{value:0},eave:{value:new qe(0,0,0,-1e3)},eaveTurn:{value:new O(1,0)}},n=new K({uniforms:t,vertexShader:dt,fragmentShader:ft,transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0}),a=new J(c,n);return a.name="Rain on the ground",a.frustumCulled=!1,{mesh:a,update(o,i,d,m,x){if(a.visible=i>0&&m<22,!a.visible)return;t.seconds.value=o*.001%3600,t.power.value=d*Math.min(1,i*2.2),c.instanceCount=Math.ceil(f*Math.min(1,.25+i));const w=v.nearest(x);t.eave.value.w=-1e3,w&&(t.eave.value.set(w.x,w.z,w.base+ue.top-.06,w.base+.02),t.eaveTurn.value.set(w.c,w.s))},dispose(){n.dispose(),c.dispose()}}}const de=48,fe=26,We=64,ht=`
uniform vec2 wind;
varying vec3 at;
varying vec4 place;
void main(){
 vec3 p=vec3(position.x*${de}.,mix(-${fe}.,${We}.,position.y),position.z*${de}.);
 at=vec3(uv.x,p.y,position.y);
 gl_Position=place=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
 // Along the wind the sheets hang straight, across it they lean.
 at.z=dot(vec2(-position.z,position.x),wind)/8.;
}`,vt=`
uniform sampler2D noiseMap,seenImage;
uniform float seconds,power,seenReady;
uniform vec3 shade;
varying vec3 at;
varying vec4 place;
float sheet(float turns,float metres,float speed,float off){
 // Whole turns of the texture around the horizon leave no seam.
 vec2 p=vec2(at.x*turns+floor(turns*.5)*off,(at.y+speed*seconds)/metres);
 p.x+=(at.y*at.z)*turns/${(2*Math.PI*de).toFixed(2)};
 return texture2D(noiseMap,p).r;
}
void main(){
 float rise=(at.y+${fe}.)/${fe+We}.;
 float fine=smoothstep(.60,1.,sheet(13.,330.,8.2,.31));
 float finer=smoothstep(.55,1.,sheet(23.,200.,7.1,.17));
 // Gusts carry more of it here, less there.
 float gust=clamp((textureLod(noiseMap,vec2(at.x+.0011*seconds,at.y/900.+.006*seconds),3.).r-.5)*7.+.5,0.,1.);
 float drift=.4+1.1*gust*gust;
 float a=(.050+.42*fine+.30*finer)*drift*smoothstep(0.,.22,rise)*(1.-smoothstep(.6,1.,rise));
 vec3 light=shade;
 // Every drop shows the street behind it, upside down and small.
 if(seenReady>0.)light=mix(light,sqrt(textureLod(seenImage,place.xy/place.w*.5+.5,5.).rgb)*1.25+.03,.72);
 gl_FragColor=vec4(light,a*power);
}`;function mt(h){const r=[],f=[],c=[];for(let a=0;a<=40;a++){const o=a/40*2*Math.PI;for(const i of[0,1])r.push(Math.cos(o),i,Math.sin(o)),f.push(a/40,i);a<40&&c.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3)}const l=new xe;l.setAttribute("position",new B(r,3)),l.setAttribute("uv",new B(f,2)),l.setIndex(c);const e={noiseMap:{value:h},...he,seconds:{value:0},power:{value:0},wind:{value:new O},shade:{value:new j}},t=new K({uniforms:e,vertexShader:ht,fragmentShader:vt,transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0}),n=new J(l,t);return n.name="Rain veil",n.frustumCulled=!1,n.renderOrder=898,{mesh:n,update(a,o,i,d,m){const x=Math.min(1,o*1.3)*Math.max(0,Math.min(1,(150-m)/60));n.visible=x>.01,e.seconds.value=a*.001%6e3,e.power.value=x*(.55-.13*D.dayMix.value),e.wind.value.copy(i),e.shade.value.copy(d).multiplyScalar(.95-.7*D.lampMix.value)},dispose(){l.dispose(),t.dispose()}}}const xt=`
attribute vec4 patchSpeed;
attribute vec4 direction;
attribute vec2 sprayPattern;
attribute vec4 seed;
uniform float seconds;
uniform vec2 wind;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float speed=patchSpeed.w;
  vec2 forward=direction.xy;
  vec2 outwards=vec2(-forward.y,forward.x)*direction.z;
  float wake=sprayPattern.y;
  float power=smoothstep(1.7,13.,speed);
  // Buses have a long rear overhang. Turbulent mist hangs in the wake
  // longer than coarse drops thrown directly from the tread.
  float mist=step(.33,seed.y);
  float cycles=seed.w-wake*(.65+.35*mist);
  float t=fract(seconds*cycles+seed.x+sprayPattern.x);
  float age=t/cycles;
  float behind=age*speed*(.62+.36*seed.z);
  float spread=age*(.36+power*1.65)*seed.y;
  vec3 p=patchSpeed.xyz;
  p.xz+=outwards*spread-forward*behind+wind*age*age*.17;
  p.y+=4.*t*(1.-t)*(.06+(.18+.21*seed.z)*power)*(1.+.31*wake);
  float radius=mix(.015+.018*t,.12+t*(.28+.18*seed.y),mist)*(1.+.22*wake);
  vec4 view=viewMatrix*vec4(p,1.);
  view.xy+=position.xy*radius;
  gl_Position=projectionMatrix*view;
  uvSpray=position.xy;
  alpha=direction.w*mix(.68,.24,mist)*smoothstep(.0,.13,t)*(1.-smoothstep(.5,1.,t))*smoothstep(.45,1.6,-view.z);
}`,yt=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function Vt(h,v,r,f=lt){const c=h?24:48,l=h?24:36,e=h?42:66,t=new ve,n=[],a=[],o=[];let i=211;const d=()=>((i=Math.imul(i,1664525)+1013904223>>>0)>>>8)/16777216;for(let M=0;M<l;M++){const b=M*4;o.push(b,b+1,b+2,b+2,b+1,b+3),n.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const z=d(),T=d(),q=2.2+Math.floor(d()*96)/60;for(let L=0;L<4;L++)a.push(M/l,z,T,q)}t.setIndex(o),t.setAttribute("position",new B(n,3)),t.setAttribute("seed",new B(a,4));function m(M,b=4){const z=new me(new Float32Array(c*b),b);return z.setUsage(ce),t.setAttribute(M,z),z}const x=m("patchSpeed"),w=m("direction"),k=m("sprayPattern",2),u={seconds:{value:0},wind:{value:new O},tint:{value:new j}},s=new K({vertexShader:xt,fragmentShader:yt,uniforms:u,transparent:!0,depthWrite:!1}),p=new J(t,s);p.name="Tyre spray",p.frustumCulled=p.visible=!1,t.instanceCount=0;let y=0;const S=new He(new j,7);function F(M,b,z,T,q,L,I){if(M)for(let W=0;W<M.length&&y<c;W++){const A=M[W],C=b?f[A.mode]:void 0;if(b&&(!(C!=null&&C.hasTyres)||!_e(A.mode,A.id,L,I))||!(A.speed>1.7)||!Number.isFinite(A.speed))continue;const{x:V,z:$}=A,N=(V-z.x)**2+($-z.z)**2;if(N>=e*e)continue;const G=C?A.angle*Math.PI/180:0,Q=C?Math.sin(G):A.dx,ee=C?-Math.cos(G):A.dz;if(!Number.isFinite(Q+ee))continue;const ye=C?null:rt[it(A.shape)],we=C?C.rearAxle:-ye.rear,te=V-we*Q,ae=$-we*ee,re=v(te,ae);if(S.center.set(te,re,ae),!T.intersectsSphere(S)||r(te,ae,!0)>re+1.5)continue;const ge=Math.sqrt(N+(z.y-re)**2);if(ge>=e)continue;const be=Math.min(22,A.speed),Me=q*Math.min(1,(be-1.7)/8)*Math.min(1,(e-ge)/14)*(C?1:A.alpha);if(!(Me>.01))continue;const ze=C?C.wheelHalfTrack:nt(ye),Ue=C?1.25:.1+.8*A.paint;for(let X=-1;X<=1;X+=2){const ke=te-ee*X*ze,Se=ae+Q*X*ze;x.setXYZW(y,ke,v(ke,Se)+.065,Se,be),w.setXYZW(y,Q,ee,X,Me),k.setXY(y++,Ue+X*.08,C?1:0)}}}function g(M,b,z,T,q,{view:L,cars:I,actors:W,filter:A,pinned:C}){y=0,F(W,!0,q,L,z,A,C),F(I,!1,q,L,z),t.instanceCount=y,p.visible=y>0,y&&(x.needsUpdate=w.needsUpdate=k.needsUpdate=!0,u.seconds.value=M%6e4/1e3,u.wind.value.set(b.windX,b.windZ),u.tint.value.set(.79,.86,.92).multiplyScalar(T?1:.56))}return{mesh:p,update:g,dispose(){p.removeFromParent(),t.dispose(),s.dispose()}}}const H=[-1,-.18,1.24,.235],wt=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function gt(){const h=[],v=[];function r(e,t,n,a){h.push(...e,...t,...n);for(let o=0;o<3;o++)v.push(a,a,a)}function f(e,t,n,a,o){r(e,t,n,o),r(e,n,a,o)}function c(e,t,n){const a=e*Math.PI/8;return[Math.sin(a)*t,n,Math.cos(a)*t]}for(let e=0;e<16;e++){const t=.77+.14*Math.cos(e*Math.PI/8)+.045*(e%2),n=i=>c(i,i%2?.477:.512,i%2?.665:.636),a=i=>c(i,.327,.812);r([0,.87,0],a(e),a(e+1),t+.15),f(a(e),n(e),n(e+1),a(e+1),t);const o=i=>c(i,i%2?.477:.512,i%2?.655:.626);f(n(e),o(e),o(e+1),n(e+1),.29),e%2===0&&f(c(e-.035,.51,.637),c(e+.035,.51,.637),c(e+.05,.326,.814),c(e-.05,.326,.814),.44)}for(let e=0;e<16;e+=4)for(const[t,n,a]of[[-.08,.069,.021],[.069,.909,.008]])f(c(e,a,t),c(e+4,a,t),c(e+4,a,n),c(e,a,n),.21);const l=new xe;return l.setAttribute("position",new B(h,3)),l.setAttribute("color",new B(v,3)),l.rotateX(-.168),l.rotateZ(-.125),l}function Nt(h,v){const r=new Ze(gt(),new Ye({vertexColors:!0,side:se}),h?48:96);r.name="Rain umbrellas",r.frustumCulled=r.visible=!1,r.instanceMatrix.setUsage(ce);const f=wt.map(o=>new Ge(o)),c=new De;r.setColorAt(0,f[0]),r.instanceColor.setUsage(ce);let l;function e(o,i){l=.76*o,r.material.color.setScalar(.23+.77*i),r.count=0,r.visible=!1}function t(o,i,{c:d,s:m,lift:x},w,k=Oe.near){const u=Math.sqrt((o.px-w.x)**2+(o.pz-w.z)**2+Math.max(i-w.y,w.y-i-1.9,0)**2);if(u>105||o.locked&&!o.watch||o.seated||o.riding||o.seller||o.grip||o.market||o.attendance*73.37%1>=l||r.count>=r.instanceMatrix.count||u<k+.6||v(o.px,o.pz,!0)>i+1.6)return;if(o.shelters&&o.raise<=.42)for(const g of o.shelters){const M=o.px-g.x,b=o.pz-g.z;if(Math.abs(M*g.c+b*g.s)<oe.umbrella.halfLength&&Math.abs(b*g.c-M*g.s)<oe.umbrella.halfDepth)return}const s=o.phase*2*Math.PI,p=-Be*Math.cos(s)*o.walk,y=H[1]+je*Math.sin(s)*o.walk+p*H[3],S=H[3]-p*H[1],F=Ae.smoothstep(u,k+.6,k+1.1)*(1-Ae.smoothstep(u,85,105));return c.set(d*F,0,m*F,o.px+d*y+m*S,0,o.size*F,0,i+(H[2]+x-.018)*o.size,-m*F,0,d*F,o.pz-m*y+d*S,0,0,0,1),r.setMatrixAt(r.count,c),r.setColorAt(r.count++,f[Math.floor(o.attendance*271)%f.length]),H}function n(){r.count&&(r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0,r.visible=!0)}function a(){r.removeFromParent(),r.dispose(),r.geometry.dispose(),r.material.dispose()}return{mesh:r,begin:e,carry:t,finish:n,dispose:a}}const U=96,Z=4;function bt(h,v,r,f,c){h.fill(0);const l=24,e=new Float32Array(U*U).fill(l*l);for(let t=0;t<c*3;t+=3){const n=f[t]-v,a=f[t+2]-r;if(!(n>-l&&a>-l&&n<U*Z+l&&a<U*Z+l))continue;const o=d=>Math.max(0,Math.floor((d-l)/Z)),i=d=>Math.min(U-1,Math.floor((d+l)/Z));for(let d=o(a);d<=i(a);d++)for(let m=o(n);m<=i(n);m++){const x=(n-(m+.5)*Z)**2+(a-(d+.5)*Z)**2,w=d*U+m;x<e[w]&&(e[w]=x,h.set([n,f[t+1],a,1],4*w))}}return h}const Mt=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,zt=`
varying vec2 st;
uniform sampler2D frame;
uniform highp sampler2D depths;
uniform vec2 sourceScale,depthScale,size;
uniform float lamps;
void main(){
vec2 uv=st*sourceScale;
vec3 c=textureLod(frame,uv,0.).rgb;
float d=texelFetch(depths,ivec2(uv*vec2(textureSize(depths,0))),0).r;
float away=d>=1.?6e4:min(5e4,1./(depthScale.x*(d*2.-1.)+depthScale.y));


float peak=max(c.r,max(c.g,c.b));
gl_FragColor=vec4(c*c*(1.+lamps*6.*smoothstep(.86,1.,peak)*(1.-smoothstep(20.,80.,away))),away);
}`,Ce=16,kt=`
varying vec2 st;
uniform highp sampler2D scene,depths;
uniform highp sampler2D lampHead;
uniform mat4 lens;
uniform mat3 toWorld;
uniform vec3 up,eyeAt,rayOrigin,skyLow,skyHigh;
uniform vec2 rayScale,depthScale,sourceScale,size,lampCorner;
uniform float lamps;
vec3 placeOf(ivec2 p){
vec2 grid=vec2(textureSize(depths,0)),uv=(vec2(p)+.5)/grid/sourceScale;
float d=texelFetch(depths,p,0).r;
return (rayOrigin+vec3(rayScale*(uv*2.-1.),0.))/(depthScale.x*(d*2.-1.)+depthScale.y);
}
vec3 leaning(vec3 a,vec3 b){return dot(a,a)<dot(b,b)?a:-b;}

vec2 within(vec2 uv){return clamp(uv,.5/size,1.-.5/size);}
float awayAt(vec2 uv){return texelFetch(scene,ivec2(within(uv)*size),0).a;}


vec3 lampAlong(vec3 p,vec3 ray){
if(lamps<=0.||ray.y<.02)return vec3(0.);
vec3 lamp;float rise=8.;
for(int i=0;i<2;i++){
vec2 q=p.xz+ray.xz/ray.y*rise-lampCorner;
if(min(q.x,q.y)<0.||max(q.x,q.y)>=384.)return vec3(0.);
vec4 head=texelFetch(lampHead,ivec2(q/4.),0);
if(head.a<.5)return vec3(0.);
lamp=head.xyz+vec3(lampCorner.x,0.,lampCorner.y);
rise=max(2.,lamp.y-p.y);
}
vec3 to=lamp-p;
float far=length(to);
vec3 miss=to-ray*dot(to,ray);
vec4 at=lens*vec4((lamp-eyeAt)*toWorld,1.);
if(at.w>0.){
vec2 uv=at.xy/at.w*.5+.5;
if(all(lessThan(abs(uv-.5),vec2(.5)))&&awayAt(uv)<at.w-2.)return vec3(0.);
}
float wide=max(.3,.0022*(far+length(p-eyeAt)));
return lamps*vec3(1.,.60,.27)*9.*(.3*.3)/(wide*wide)*exp(-dot(miss,miss)/(wide*wide))*(1.-smoothstep(90.,150.,far));
}
void main(){
gl_FragColor=vec4(0.);
ivec2 here=ivec2(st*sourceScale*vec2(textureSize(depths,0)));
vec3 p=placeOf(here);
float away=-p.z;
if(away>700.)return;
const ivec2 X=ivec2(1,0),Y=ivec2(0,1);
vec3 n=cross(leaning(placeOf(here+X)-p,placeOf(here-X)-p),leaning(placeOf(here+Y)-p,placeOf(here-Y)-p));
if(dot(n,up)<.93*length(n))return;
vec3 ray=reflect(normalize(p),up);
float reach=400.;
if(p.z+ray.z*reach>-.3)reach=max(.1,.98*(-.3-p.z)/ray.z);
vec4 a=lens*vec4(p,1.),b=lens*vec4(p+ray*reach,1.);
vec2 from=a.xy/a.w*.5+.5,path=b.xy/b.w*.5+.5-from;
float k=1./a.w,turn=1./b.w-k,end=1.;
if(path.y>0.)end=min(end,(1.-from.y)/path.y);
float climb=dot(ray,up);
float before=0.,found=-1.,at=0.;
bool clear=true;
for(int i=1;i<=${Ce};i++){
float f=float(i)/${Ce}.;
at=end*.999*f*mix(f,1.,.35);
float mine=1./(k+turn*at),there=awayAt(from+path*at);
if(mine>there){
if(clear){

float lo=before,hi=at;
for(int j=0;j<5;j++){
float mid=.5*(lo+hi);
if(1./(k+turn*mid)>awayAt(from+path*mid))hi=mid;else lo=mid;
}
float gap=1./(k+turn*hi)-awayAt(from+path*hi);

float run=(1./(k+turn*hi)-away)/max(.001,-ray.z);
if(gap<.5+.03*away+.02/(k+turn*hi)&&climb*run>.12+.008*away){found=hi;break;}
}
clear=false;
}else clear=true;
before=at;
}
vec3 light;
float reached;
if(found>=0.){
light=textureLod(scene,within(from+path*found),.5).rgb;
reached=length(path*found);
}else{
vec2 uv=within(from+path*end*.999);
float there=awayAt(uv);
vec3 air=mix(skyLow,skyHigh,smoothstep(0.,.75,climb));
reached=length(path*end);
light=air;
if(there<5e4){


float t=ray.z<-.001?(there+p.z)/-ray.z:400.;
float wall=(1.-smoothstep(17.,27.,climb*t))*(1.-smoothstep(150.,400.,t));
vec3 front=.4*textureLod(scene,uv,5.).rgb+.6*textureLod(scene,uv-vec2(0.,.05),6.).rgb;
light=mix(air,front,wall);
}
}
light+=lampAlong(eyeAt+toWorld*p,toWorld*ray);

float share=.25+.75*min(1.,2.*reached);
gl_FragColor=vec4(min(light,vec3(12.))*share,share);
}`,Le=()=>new Qe(4,4,{type:at,depthBuffer:!1,generateMipmaps:!0,minFilter:tt,magFilter:et}),St=1080;async function Xt(h){const v=Le(),r=Le(),f=new Ee;r.texture.anisotropy=8;const c=new xe;c.setAttribute("position",new B([-1,-1,0,3,-1,0,-1,3,0],3));const l=new ne(new Float32Array(U*U*4),U,U,Ke,le);let e=-1;function t(){const{version:u}=E.lampField.value,{x:s,y:p}=E.lampCorner.value;e===u||!ie.points||(e=u,bt(l.image.data,s,p,ie.points,ie.count),l.needsUpdate=!0)}const n={frame:{value:null},depths:{value:null},scene:{value:v.texture},sourceScale:{value:new O},size:{value:new O},rayScale:{value:new O},rayOrigin:{value:new j},depthScale:{value:new O},lens:{value:new De},toWorld:{value:new Je},up:{value:new j},eyeAt:{value:new j},skyLow:{value:new j},skyHigh:{value:new j},lamps:D.lampMix,lampCorner:E.lampCorner,lampHead:{value:l}},a=u=>{const s=new J(c,new K({vertexShader:Mt,fragmentShader:u,uniforms:n,depthTest:!1,depthWrite:!1}));return s.frustumCulled=!1,s},o=a(zt),i=a(kt);await ot(h,[o,i],f,v);const d=[.024,.022,.028],m=D.dayMix;let x=0,w=!1;function k(u,s,p,y,S){if(!(_.roadFilm.value>0)||!p.depthTexture||(w=!w&&performance.now()-x<40))return;const F=Math.min(.75,St/y),g=Math.ceil(y*F),M=Math.ceil(S*F);v.setSize(g,M),r.setSize(g,M),D.lampMix.value>0&&t(),n.frame.value=p.texture,n.depths.value=p.depthTexture,n.sourceScale.value.set(y/p.width,S/p.height),n.size.value.set(g,M);const b=s.projectionMatrixInverse.elements;n.rayScale.value.set(b[0],b[5]),n.rayOrigin.value.set(b[12],b[13],b[14]),n.depthScale.value.set(b[11],b[15]),n.lens.value.copy(s.projectionMatrix),n.toWorld.value.setFromMatrix4(s.matrixWorld),n.eyeAt.value.setFromMatrixPosition(s.matrixWorld);const z=s.matrixWorldInverse.elements;n.up.value.set(z[4],z[5],z[6]);const T=D.skyAway.value,q=D.skyZenith.value,L=m.value,I=(A,C,V)=>A.set(...[0,1,2].map($=>d[$]+((C[$]*V)**2-d[$])*L));I(n.skyLow.value,T,1),I(n.skyHigh.value,[0,1,2].map(A=>.5*(T[A]+q[A])),1);const W=u.getRenderTarget();u.setRenderTarget(v),u.render(o,f),u.setRenderTarget(r),u.render(i,f),u.setRenderTarget(W),_.wetImage.value=r.texture,he.seenImage.value=v.texture,_.wetClip.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),_.wetShow.value=1,x=performance.now()}return k.expire=u=>{u-x>400&&(_.wetShow.value=0)},k.dispose=()=>{_.wetShow.value=0,_.wetImage.value=null,v.dispose(),r.dispose()},k}const Pe=44,Ft=1800*1e3,$e=(h,v,r)=>Math.min(r,Math.max(v,h)),pe=2*Math.PI,At={x:0,y:0,z:0};function Ct(h,v,r,f,c,l){const e=l?l.rate:st(h,r,f,c);if(!Number.isFinite(e)||e<=0)return null;const t=v&&v.time<=c&&c-v.time<=Ft,n=l??(t?v:null),{t2m:a,ws_10min:o,wd_10min:i}=n||{},d=Number.isFinite(o)&&o>0&&Number.isFinite(i)&&i>=0&&i<=360?Math.min(o,25):0,m=d?i*pe/360:0,x=Number.isFinite(a)?$e((2-a)/3,0,1):0;return{rate:e,snow:x,windX:-Math.sin(m)*d,windZ:Math.cos(m)*d,source:l?"Preview":"Radar",hasStation:!!t&&!l}}function Ht(h,v,r,f=Date.now(),c=null){const l=Ne(r.z),e=Xe(r.x);return Ct(h,v,l,e,f,c)}function Lt(h){return Number.isFinite(h)&&h>0?Math.min(1,Math.sqrt(h/10)):0}const Pt=`
attribute vec4 seed;
uniform sampler2D coverMap,lampField,seenImage;
uniform float seenReady;
uniform vec2 coverOrigin,lampCorner;
uniform vec2 wind;
uniform vec2 drift;
uniform vec2 viewport;
uniform float cycle;
uniform float flurry;
uniform float mixSnow;
uniform float brightness;
uniform float densityAlpha;
uniform float exclusion;
uniform vec3 shade;
uniform float lamps;
uniform vec4 cabinBox;
uniform vec2 forwardDir;
varying vec4 particle;
varying vec4 tint;

void main(){
 float snow=1.0-step(mixSnow,seed.w);
 float variant=fract(seed.w*93.71);
 float size=fract(seed.w*19.07);
 // Three nested cubes. Few flakes fall close by and many further out, and
 // each cube moves across the view at its own pace.
 float pick=fract(seed.w*41.3);
 float box=22.0*(pick<mix(0.0,0.22,snow)?0.5:pick>mix(0.62,0.60,snow)?2.0:1.0);
 float scale=box/22.0;
 // Integer cycle counts make a 44 second phase reset continuous. The
 // resulting speeds are 7–9 m/s for drops and 0.7–1.6 m/s for flakes.
 float cycles=snow>0.5?floor(mix(1.4,3.2,variant)/scale+0.5):floor((14.0+variant*5.0)/scale+0.5);
 cycles=max(1.0,cycles);
 vec3 delta=seed.xyz*box+vec3(drift.x,-box*fract(cycle*cycles),drift.y);
 if(snow>0.5){
   float phase=flurry*(1.0+floor(variant*3.0))+seed.x*6.2831853;
   delta.xz+=vec2(sin(phase),cos(phase+seed.z*6.2831853))*(0.16+0.22*size);
 }
 // Centre the cube ahead of the lens. Around the eye itself nine drops in
 // ten would fall out of view.
 vec3 ahead=-0.33*box*vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 vec3 inside=mod(delta-cameraPosition-ahead+0.5*box,box)-0.5*box;
 vec3 relative=inside+ahead;
 vec3 eye=mat3(viewMatrix)*relative;
 float r2=dot(relative,relative);
 float nearFalloff=smoothstep(exclusion*exclusion,(exclusion+0.75)*(exclusion+0.75),r2);
 if(cabinBox.z>0.0){
   vec2 offsetFromVehicle=relative.xz+cameraPosition.xz-cabinBox.xy;
   vec2 localXZ=vec2(dot(offsetFromVehicle,forwardDir),dot(offsetFromVehicle,vec2(-forwardDir.y,forwardDir.x)));
   vec2 beyond=abs(localXZ)-cabinBox.zw;
   nearFalloff*=smoothstep(0.0,0.3,max(beyond.x,beyond.y));
 }
 float alpha=nearFalloff*(1.0-smoothstep(49.0,119.0,dot(inside,inside)/(scale*scale)));
 vec3 world=relative+cameraPosition;
 vec2 coverUV=(world.xz-coverOrigin)/32.0;
 float roof=texture2D(coverMap,coverUV).r;
 if(max(abs(coverUV.x-0.5),abs(coverUV.y-0.5))>0.5)roof=-1000.0;
 if(eye.z> -0.22 || alpha<=0.0 || world.y<roof+0.07) {
   gl_Position=vec4(2.0,2.0,2.0,1.0);
   particle=vec4(0.0);tint=vec4(0.0);return;
 }
 vec4 clip=projectionMatrix*vec4(eye,1.0);
 // Project velocity into the image plane, including foreshortening
 // along the viewing direction. Preserve off-centre camera projections.
 vec3 velocity=mat3(viewMatrix)*vec3(wind.x,-cycles*0.5*scale,wind.y);
 vec2 pixels=0.5*viewport*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/(-eye.z);
 vec2 flow=(velocity.xy-velocity.z*eye.xy/eye.z)*pixels;
 float speed=length(flow);
 vec2 axis=speed>0.001 ? flow/speed : vec2(0.0,-1.0);
 vec2 sideAxis=vec2(-axis.y,axis.x);
 float width=mix(0.0022+size*0.0018,0.0075+size*size*0.0165,snow)*pixels.y;
 float radius=clamp(width,mix(0.75,1.15,snow),mix(1.8,viewport.y*0.0125,snow));
 float halfLength=min(speed*mix(0.013,0.004,snow),mix(viewport.y*0.085,radius*0.25,snow));
 // A drop at arm's length is out of focus: wide, soft and faint.
 float close=(1.-snow)*(1.-smoothstep(1.2,4.5,-eye.z));
 radius*=1.+3.2*close*close+.35*(1.-snow);
 halfLength*=mix(.55+.95*variant,1.,snow);
 vec2 local=position.xy*vec2(radius,halfLength+radius);
 vec2 offset=sideAxis*local.x+axis*local.y;
 clip.xy+=2.0*offset*clip.w/viewport;
 gl_Position=clip;
 // Large flakes are close and out of focus.
 float blur=snow*smoothstep(3.0,9.0,radius);
 particle=vec4(local/radius,halfLength/radius,blur);
 vec3 ray=normalize(relative);
 // Against the sky a flake is a grey speck, against a wall it is white.
 vec3 color=mix(vec3(0.71,0.84,0.94),vec3(0.98,0.985,1.0)*(1.0-0.22*smoothstep(0.02,0.35,ray.y)*(1.0-lamps)),snow)*shade;
 if(lamps>0.0){
   vec2 uv=(world.xz-lampCorner)/384.0;
   vec4 s=max(abs(uv.x-0.5),abs(uv.y-0.5))<0.49?texture2D(lampField,uv):vec4(0.0);
   if(s.a>0.014){
     vec3 at=s.rgb/s.a;
     vec3 toLamp=vec3((at.x-0.5)*36.0,at.z*128.0-10.0-world.y,(at.y-0.5)*36.0);
     // The cone under each lamp head, strongest when it is behind.
     float cone=s.a*smoothstep(-0.3,0.9,toLamp.y/max(0.3,length(toLamp)))/(0.45+0.018*dot(toLamp,toLamp));
     float through=0.55+0.9*pow(max(0.0,dot(ray,normalize(toLamp))),3.0);
     color+=lamps*vec3(1.0,0.72,0.42)*min(1.6,cone*through);
   }
 }
 // Against the light of the street behind it a drop is hardly brighter. What
 // makes it visible is the sky or the lamp that it bends towards the eye.
 if(snow<.5&&seenReady>0.){
   vec3 behind=sqrt(textureLod(seenImage,clip.xy/clip.w*.5+.5,4.).rgb);
   color=mix(color,behind*1.45+.05,.35+.35*lamps);
 }
 float opacity=mix(0.46+.12*lamps,0.95,snow)*min(1.0,width/radius)*(1.0-0.62*blur);
 tint=vec4(color,opacity*alpha*brightness*densityAlpha);
}
`,qt=`
varying vec4 particle;
varying vec4 tint;
void main(){
 float blur=particle.w;
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float r2=dot(d,d);
 float edge=(1.0-smoothstep(mix(0.10,0.55,blur),1.0,r2))*(1.0+0.35*blur*smoothstep(0.35,0.8,r2));
 // A streak starts and ends softly.
 float along=min(1.,abs(particle.y)/max(1.,particle.z+1.));
 if(particle.z>2.)edge*=1.-.85*along*along;
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function Zt({compact:h=!1,noise:v=null}={}){const r=h?2304:6144,f=new ve;f.setIndex([0,1,2,2,1,3]),f.setAttribute("position",new B([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const c=new Float32Array(r*4);let l=1538088685;for(let u=0;u<c.length;u++)l=Math.imul(l,1664525)+1013904223>>>0,c[u]=(l>>>8)/16777216;f.setAttribute("seed",new me(c,4));const e=ut(),t={coverMap:{value:e.texture},coverOrigin:{value:e.origin},lamps:D.lampMix,...E,...he};for(const u of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion"])t[u]={value:0};for(const u of["wind","drift","viewport"])t[u]={value:new O};t.shade={value:new j},t.cabinBox={value:new qe(0,0,0,0)},t.forwardDir={value:new O};const n=new K({uniforms:t,vertexShader:Pt,fragmentShader:qt,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:se,forceSinglePass:!0}),a=new J(f,n);a.name="Local precipitation",a.frustumCulled=!1,a.visible=!1,a.renderOrder=899;const o=pt(h,e,t.viewport);a.add(o.mesh);const i=v&&mt(v);i&&a.add(i.mesh);let d,m=null,x=!1;function w(u,s,p,y,S,{indoor:F=!1,cabin:g=null,day:M=!0,eye:b=At}={}){const z=Lt(s==null?void 0:s.rate);if(a.visible=!1,x||F||!(z>0)||!(S>=0&&S<180)||!(p>0&&y>0)||!Number.isFinite(u))return d=void 0,!1;const T=d===void 0||u<d||m!==s.source,q=T?0:(u-d)*.001;m=s.source,d=u;const L=t.wind.value,I=t.drift.value,W=T?1:1-Math.exp(-q*.5);if(L.x+=(s.windX-L.x)*W,L.y+=(s.windZ-L.y)*W,I.x=(I.x+L.x*q)%Pe,I.y=(I.y+L.y*q)%Pe,t.viewport.value.set(p,y),t.cycle.value=u%44e3/44e3,t.flurry.value=pe*(u%8e3)/8e3,t.mixSnow.value+=(s.snow-t.mixSnow.value)*W,g){const N=Ve[g.mode];if(!N||!Number.isFinite(g.angle)||!Number.isFinite(g.x)||!Number.isFinite(g.z))return!1;const G=g.angle*pe/360;t.forwardDir.value.set(Math.sin(G),-Math.cos(G)),t.cabinBox.value.set(g.x,g.z,N.length*.5+.25,N.width*.5+.25)}else t.cabinBox.value.z=0;t.exclusion.value=g?1.15:.65,t.brightness.value=(M?1:.8)*$e((180-S)/75,0,1);const[A,C,V]=D.skyLight.value,$=D.dayMix.value;return t.shade.value.set(.52+(Math.min(1,A)-.52)*$,.58+(Math.min(1,C)-.58)*$,.72+(Math.min(1,V)-.72)*$),t.densityAlpha.value=Math.min(1,z/.09),f.instanceCount=Math.ceil(r*Math.min(1,Math.max(.09,z*(1+.4*s.snow)))),o.update(u,z*(1-s.snow),t.brightness.value,S,b),i==null||i.update(u,z*(1-s.snow),L,t.shade.value,S),a.visible=!0,!0}function k(){x||(x=!0,a.visible=!1,a.removeFromParent(),o.dispose(),i==null||i.dispose(),e.ground.dispose(),e.texture.dispose(),f.dispose(),n.dispose())}return{mesh:a,update:w,dispose:k,cover:e}}function Yt(h,{mesh:v},r,f){const c=[];return v.traverse(l=>c.push(l)),Re(h,c,r,1,f)}export{Ht as atEye,Ct as conditions,Lt as density,Yt as linkRain,Zt as precipitation,Vt as tyreSpray,Nt as umbrellas,Xt as wetMirror};
