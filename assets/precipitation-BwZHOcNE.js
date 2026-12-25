import{T as oe,d9 as he,da as Ue,cv as Be,cu as Ve,ar as j,cP as Re}from"./index-D1hIROYf.js";import{f as _e}from"./vehicle-datum-BI5ijPIe.js";import{l as G,r as je,a2 as ne,v as Ne,u as Xe}from"./kauppatori-C8aQz7XX.js";import{az as ie,bc as Fe,aj as le,a9 as V,cu as ve,an as R,cl as me,a8 as K,D as se,V as De,ac as Q,aa as xe,g as B,cm as ce,ck as He,cn as Ze,cE as Ee,C as Ye,M as Te,cg as Ae,cD as Ge,ax as Ke,a4 as Qe,b as Je,K as et,L as tt,H as at}from"./core-BkOVT5Ga.js";import{s as T,Q as ot,O as st}from"./three-B0yUZc18.js";import{c as rt,a as nt,w as it}from"./road-car-BxvHQ4fO.js";import{c as lt}from"./coach-_CHf2vE4.js";import{v as ct}from"./fleet-buffers-D9Jdkqx0.js";import{i as ut}from"./fmi-weather-Bd6eSR-D.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";const dt=[],{roof:E}=oe,qe=E.halfLength*4+.25,Ie=E.halfDepth*4+.25,_=Math.ceil(Math.hypot(qe,Ie)),P=128;function ft(){const u=new Float32Array(P*P),h=new ie(u,P,P,Fe,le),r=new V,f=[],c=new Float32Array(256),l=new ie(c,16,16,Fe,le);let e=-1/0,t;function i(n,p,m,x=dt,g){if(t===x&&n>=e&&n-e<500&&Math.abs(p.x-r.x-16)<4&&Math.abs(p.z-r.y-16)<4)return;t=x,e=n;const S=2*Math.round(p.x/2)-16,d=2*Math.round(p.z/2)-16;if(r.set(S,d),g){for(let s=0;s<256;s++)c[s]=g(S+2*(s&15)+1,d+2*(s>>4)+1);l.needsUpdate=!0}for(let s=0;s<P;s+=8){for(let v=0;v<P;v+=8){const y=m(S+v/4+1,d+s/4+1,!0),k=s*P+v;u.fill(Number.isFinite(y)?y:-1e3,k,k+8)}for(let v=1;v<8;v++)u.copyWithin((s+v)*P,s*P,(s+1)*P)}f.length=0;for(const s of x){const v=(s.x-S)*4-.5,y=(s.z-d)*4-.5;if(v<-_||y<-_||v>P+_||y>P+_)continue;const k=s.base+E.top;m(s.x,s.z,!0)<=k&&f.push(s);for(let F=Math.max(0,Math.ceil(y-_));F<P&&F<=y+_;F++)for(let w=Math.max(0,Math.ceil(v-_));w<P&&w<=v+_;w++){const M=(w-v)*s.c+(F-y)*s.s,b=(F-y)*s.c-(w-v)*s.s;if(Math.abs(M)>qe||Math.abs(b)>Ie)continue;const z=F*P+w;u[z]=Math.max(u[z],k)}}h.needsUpdate=!0}function a(n,p,m){const x=n.position,g=n.matrixWorld.elements;let S=0,d=0;for(const s of f){const v=s.x-x.x,y=s.z-x.z,k=Math.max(0,Math.abs(v*s.c+y*s.s)-E.halfLength),F=Math.max(0,Math.abs(y*s.c-v*s.s)-E.halfDepth),w=Math.hypot(k,F,x.y-s.base-E.top),M=Math.max(0,1-w/10)**2;M<=S||(S=M,d=(v*g[0]+y*g[2])/Math.sqrt(7+v*v+y*y))}m.rain[0]=.105*p*(1-.55*S),m.patter[0]=.16*p*S,m.patter[1]=d}function o(n){let p=900,m;for(const x of f){const g=(x.x-n.x)**2+(x.z-n.z)**2;g<p&&(p=g,m=x)}return m}return{texture:h,ground:l,origin:r,refresh:i,sound:a,nearest:o}}const{roof:ue}=oe,pt=`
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
}`,ht=`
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
}`;function vt(u,h,r){const f=u?420:1100,c=new ve;c.setIndex([0,1,2,2,1,3]),c.setAttribute("position",new R([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const l=new Float32Array(f*4);let e=49734321;for(let o=0;o<l.length;o++)e=Math.imul(e,1664525)+1013904223>>>0,l[o]=(e>>>8)/16777216;c.setAttribute("seed",new me(l,4));const t={coverMap:{value:h.texture},coverOrigin:{value:h.origin},groundMap:{value:h.ground},viewport:r,...G,lamps:T.lampMix,day:T.dayMix,seconds:{value:0},power:{value:0},eave:{value:new De(0,0,0,-1e3)},eaveTurn:{value:new V(1,0)}},i=new K({defines:{MOVES:1},uniforms:t,vertexShader:pt,fragmentShader:ht,transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0}),a=new Q(c,i);return a.name="Rain on the ground",a.frustumCulled=!1,{mesh:a,update(o,n,p,m,x){if(a.visible=n>0&&m<22,!a.visible)return;t.seconds.value=o*.001%3600,t.power.value=p*Math.min(1,n*2.2),c.instanceCount=Math.ceil(f*Math.min(1,.25+n));const g=h.nearest(x);t.eave.value.w=-1e3,g&&(t.eave.value.set(g.x,g.z,g.base+ue.top-.06,g.base+.02),t.eaveTurn.value.set(g.c,g.s))},dispose(){i.dispose(),c.dispose()}}}const de=48,fe=26,Oe=64,mt=`
uniform vec2 wind;
varying vec3 at;
varying vec4 place;
void main(){
 vec3 p=vec3(position.x*${de}.,mix(-${fe}.,${Oe}.,position.y),position.z*${de}.);
 at=vec3(uv.x,p.y,position.y);
 gl_Position=place=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
 // Along the wind the sheets hang straight, across it they lean.
 at.z=dot(vec2(-position.z,position.x),wind)/8.;
}`,xt=`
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
 float rise=(at.y+${fe}.)/${fe+Oe}.;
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
}`;function yt(u){const r=[],f=[],c=[];for(let a=0;a<=40;a++){const o=a/40*2*Math.PI;for(const n of[0,1])r.push(Math.cos(o),n,Math.sin(o)),f.push(a/40,n);a<40&&c.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3)}const l=new xe;l.setAttribute("position",new R(r,3)),l.setAttribute("uv",new R(f,2)),l.setIndex(c);const e={noiseMap:{value:u},...he,seconds:{value:0},power:{value:0},wind:{value:new V},shade:{value:new B}},t=new K({uniforms:e,vertexShader:mt,fragmentShader:xt,transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0}),i=new Q(l,t);return i.name="Rain veil",i.frustumCulled=!1,i.renderOrder=898,{mesh:i,update(a,o,n,p,m){const x=Math.min(1,o*1.3)*Math.max(0,Math.min(1,(150-m)/60));i.visible=x>.01,e.seconds.value=a*.001%6e3,e.power.value=x*(.55-.13*T.dayMix.value),e.wind.value.copy(n),e.shade.value.copy(p).multiplyScalar(.95-.7*T.lampMix.value)},dispose(){l.dispose(),t.dispose()}}}const gt=`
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
}`,wt=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function bt(u,h,r,f=lt){const c=u?24:48,l=u?24:36,e=u?42:66,t=new ve,i=[],a=[],o=[];let n=211;const p=()=>((n=Math.imul(n,1664525)+1013904223>>>0)>>>8)/16777216;for(let M=0;M<l;M++){const b=M*4;o.push(b,b+1,b+2,b+2,b+1,b+3),i.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const z=p(),q=p(),D=2.2+Math.floor(p()*96)/60;for(let L=0;L<4;L++)a.push(M/l,z,q,D)}t.setIndex(o),t.setAttribute("position",new R(i,3)),t.setAttribute("seed",new R(a,4));function m(M,b=4){const z=new me(new Float32Array(c*b),b);return z.setUsage(ce),t.setAttribute(M,z),z}const x=m("patchSpeed"),g=m("direction"),S=m("sprayPattern",2),d={seconds:{value:0},wind:{value:new V},tint:{value:new B}},s=new K({defines:{MOVES:1},vertexShader:gt,fragmentShader:wt,uniforms:d,transparent:!0,depthWrite:!1}),v=new Q(t,s);v.name="Tyre spray",v.frustumCulled=v.visible=!1,t.instanceCount=0;let y=0;const k=new He(new B,7);function F(M,b,z,q,D,L,I){if(M)for(let O=0;O<M.length&&y<c;O++){const A=M[O],C=b?f[A.mode]:void 0;if(b&&(!(C!=null&&C.hasTyres)||!ct(A.mode,A.id,L,I))||!(A.speed>1.7)||!Number.isFinite(A.speed))continue;const{x:N,z:W}=A,$=(N-z.x)**2+(W-z.z)**2;if($>=e*e)continue;const Y=C?A.angle*Math.PI/180:0,J=C?Math.sin(Y):A.dx,ee=C?-Math.cos(Y):A.dz;if(!Number.isFinite(J+ee))continue;const ye=C?null:rt[nt(A.shape)],ge=C?C.rearAxle:-ye.rear,te=N-ge*J,ae=W-ge*ee,re=h(te,ae);if(k.center.set(te,re,ae),!q.intersectsSphere(k)||r(te,ae,!0)>re+1.5)continue;const we=Math.sqrt($+(z.y-re)**2);if(we>=e)continue;const be=Math.min(22,A.speed),Me=D*Math.min(1,(be-1.7)/8)*Math.min(1,(e-we)/14)*(C?1:A.alpha);if(!(Me>.01))continue;const ze=C?C.wheelHalfTrack:it(ye),$e=C?1.25:.1+.8*A.paint;for(let X=-1;X<=1;X+=2){const Se=te-ee*X*ze,ke=ae+J*X*ze;x.setXYZW(y,Se,h(Se,ke)+.065,ke,be),g.setXYZW(y,J,ee,X,Me),S.setXY(y++,$e+X*.08,C?1:0)}}}function w(M,b,z,q,D,{view:L,cars:I,actors:O,filter:A,pinned:C}){y=0,F(O,!0,D,L,z,A,C),F(I,!1,D,L,z),t.instanceCount=y,v.visible=y>0,y&&(x.needsUpdate=g.needsUpdate=S.needsUpdate=!0,d.seconds.value=M%6e4/1e3,d.wind.value.set(b.windX,b.windZ),d.tint.value.set(.79,.86,.92).multiplyScalar(q?1:.56))}return{mesh:v,update:w,dispose(){v.removeFromParent(),t.dispose(),s.dispose()}}}function Mt(u){return u.defines={...u.defines,MOVES:1},u.onBeforeCompile=h=>ot(h,u),u}const H=[-1,-.18,1.24,.235],zt=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function St(){const u=[],h=[];function r(e,t,i,a){u.push(...e,...t,...i);for(let o=0;o<3;o++)h.push(a,a,a)}function f(e,t,i,a,o){r(e,t,i,o),r(e,i,a,o)}function c(e,t,i){const a=e*Math.PI/8;return[Math.sin(a)*t,i,Math.cos(a)*t]}for(let e=0;e<16;e++){const t=.77+.14*Math.cos(e*Math.PI/8)+.045*(e%2),i=n=>c(n,n%2?.477:.512,n%2?.665:.636),a=n=>c(n,.327,.812);r([0,.87,0],a(e),a(e+1),t+.15),f(a(e),i(e),i(e+1),a(e+1),t);const o=n=>c(n,n%2?.477:.512,n%2?.655:.626);f(i(e),o(e),o(e+1),i(e+1),.29),e%2===0&&f(c(e-.035,.51,.637),c(e+.035,.51,.637),c(e+.05,.326,.814),c(e-.05,.326,.814),.44)}for(let e=0;e<16;e+=4)for(const[t,i,a]of[[-.08,.069,.021],[.069,.909,.008]])f(c(e,a,t),c(e+4,a,t),c(e+4,a,i),c(e,a,i),.21);const l=new xe;return l.setAttribute("position",new R(u,3)),l.setAttribute("color",new R(h,3)),l.rotateX(-.168),l.rotateZ(-.125),l}function kt(u,h){const r=new Ze(St(),Mt(new Ee({vertexColors:!0,side:se})),u?48:96);r.name="Rain umbrellas",r.frustumCulled=r.visible=!1,r.instanceMatrix.setUsage(ce);const f=zt.map(o=>new Ye(o)),c=new Te;r.setColorAt(0,f[0]),r.instanceColor.setUsage(ce);let l;function e(o,n){l=.76*o,r.material.color.setScalar(.23+.77*n),r.count=0,r.visible=!1}function t(o,n,{c:p,s:m,lift:x},g,S=Ue.near){const d=Math.sqrt((o.px-g.x)**2+(o.pz-g.z)**2+Math.max(n-g.y,g.y-n-1.9,0)**2);if(d>105||o.locked&&!o.watch||o.seated||o.riding||o.seller||o.grip||o.market||o.attendance*73.37%1>=l||r.count>=r.instanceMatrix.count||d<S+.6||h(o.px,o.pz,!0)>n+1.6)return;if(o.shelters&&o.raise<=.42)for(const w of o.shelters){const M=o.px-w.x,b=o.pz-w.z;if(Math.abs(M*w.c+b*w.s)<oe.umbrella.halfLength&&Math.abs(b*w.c-M*w.s)<oe.umbrella.halfDepth)return}const s=o.phase*2*Math.PI,v=-Ve*Math.cos(s)*o.walk,y=H[1]+Be*Math.sin(s)*o.walk+v*H[3],k=H[3]-v*H[1],F=Ae.smoothstep(d,S+.6,S+1.1)*(1-Ae.smoothstep(d,85,105));return c.set(p*F,0,m*F,o.px+p*y+m*k,0,o.size*F,0,n+(H[2]+x-.018)*o.size,-m*F,0,p*F,o.pz-m*y+p*k,0,0,0,1),r.setMatrixAt(r.count,c),r.setColorAt(r.count++,f[Math.floor(o.attendance*271)%f.length]),H}function i(){r.count&&(r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0,r.visible=!0)}function a(){r.removeFromParent(),r.dispose(),r.geometry.dispose(),r.material.dispose()}return{mesh:r,begin:e,carry:t,finish:i,dispose:a}}const U=96,Z=4;function Ft(u,h,r,f,c){u.fill(0);const l=24,e=new Float32Array(U*U).fill(l*l);for(let t=0;t<c*3;t+=3){const i=f[t]-h,a=f[t+2]-r;if(!(i>-l&&a>-l&&i<U*Z+l&&a<U*Z+l))continue;const o=p=>Math.max(0,Math.floor((p-l)/Z)),n=p=>Math.min(U-1,Math.floor((p+l)/Z));for(let p=o(a);p<=n(a);p++)for(let m=o(i);m<=n(i);m++){const x=(i-(m+.5)*Z)**2+(a-(p+.5)*Z)**2,g=p*U+m;x<e[g]&&(e[g]=x,u.set([i,f[t+1],a,1],4*g))}}return u}const At=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Ct=`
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
}`,Ce=16,Lt=`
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
}`,Le=()=>new Je(4,4,{type:at,depthBuffer:!1,generateMipmaps:!0,minFilter:tt,magFilter:et}),Pt=1080;async function Kt(u){const h=Le(),r=Le(),f=new Ge;r.texture.anisotropy=8;const c=new xe;c.setAttribute("position",new R([-1,-1,0,3,-1,0,-1,3,0],3));const l=new ie(new Float32Array(U*U*4),U,U,Ke,le);let e=-1;function t(){const{version:d}=G.lampField.value,{x:s,y:v}=G.lampCorner.value;e===d||!ne.points||(e=d,Ft(l.image.data,s,v,ne.points,ne.count),l.needsUpdate=!0)}const i={frame:{value:null},depths:{value:null},scene:{value:h.texture},sourceScale:{value:new V},size:{value:new V},rayScale:{value:new V},rayOrigin:{value:new B},depthScale:{value:new V},lens:{value:new Te},toWorld:{value:new Qe},up:{value:new B},eyeAt:{value:new B},skyLow:{value:new B},skyHigh:{value:new B},lamps:T.lampMix,lampCorner:G.lampCorner,lampHead:{value:l}},a=d=>{const s=new Q(c,new K({vertexShader:At,fragmentShader:d,uniforms:i,depthTest:!1,depthWrite:!1}));return s.frustumCulled=!1,s},o=a(Ct),n=a(Lt);await je(u,[o,n],f,h);const p=[.024,.022,.028],m=T.dayMix;let x=0,g=!1;function S(d,s,v,y,k){if(!(j.roadFilm.value>0)||!v.depthTexture||(g=!g&&performance.now()-x<40))return;const F=Math.min(st?.5:.75,Pt/y),w=Math.ceil(y*F),M=Math.ceil(k*F);h.setSize(w,M),r.setSize(w,M),T.lampMix.value>0&&t(),i.frame.value=v.texture,i.depths.value=v.depthTexture,i.sourceScale.value.set(y/v.width,k/v.height),i.size.value.set(w,M);const b=s.projectionMatrixInverse.elements;i.rayScale.value.set(b[0],b[5]),i.rayOrigin.value.set(b[12],b[13],b[14]),i.depthScale.value.set(b[11],b[15]),i.lens.value.copy(s.projectionMatrix),i.toWorld.value.setFromMatrix4(s.matrixWorld),i.eyeAt.value.setFromMatrixPosition(s.matrixWorld);const z=s.matrixWorldInverse.elements;i.up.value.set(z[4],z[5],z[6]);const q=T.skyAway.value,D=T.skyZenith.value,L=m.value,I=(A,C,N)=>A.set(...[0,1,2].map(W=>p[W]+((C[W]*N)**2-p[W])*L));I(i.skyLow.value,q,1),I(i.skyHigh.value,[0,1,2].map(A=>.5*(q[A]+D[A])),1);const O=d.getRenderTarget();d.setRenderTarget(h),d.render(o,f),d.setRenderTarget(r),d.render(n,f),d.setRenderTarget(O),j.wetImage.value=r.texture,he.seenImage.value=h.texture,j.wetClip.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),j.wetShow.value=1,x=performance.now()}return S.expire=d=>{d-x>400&&(j.wetShow.value=0)},S.dispose=()=>{j.wetShow.value=0,j.wetImage.value=null,h.dispose(),r.dispose()},S}const Pe=44,Dt=1800*1e3,We=(u,h,r)=>Math.min(r,Math.max(h,u)),pe=2*Math.PI,Tt={x:0,y:0,z:0};function qt(u,h,r,f,c,l){const e=l?l.rate:ut(u,r,f,c);if(!Number.isFinite(e)||e<=0)return null;const t=h&&h.time<=c&&c-h.time<=Dt,i=l??(t?h:null),{t2m:a,ws_10min:o,wd_10min:n}=i||{},p=Number.isFinite(o)&&o>0&&Number.isFinite(n)&&n>=0&&n<=360?Math.min(o,25):0,m=p?n*pe/360:0,x=Number.isFinite(a)?We((2-a)/3,0,1):0;return{rate:e,snow:x,windX:-Math.sin(m)*p,windZ:Math.cos(m)*p,source:l?"Preview":"Radar",hasStation:!!t&&!l}}function Qt(u,h,r,f=Date.now(),c=null){const l=Ne(r.z),e=Xe(r.x);return qt(u,h,l,e,f,c)}function It(u){return Number.isFinite(u)&&u>0?Math.min(1,Math.sqrt(u/10)):0}const Ot=`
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
`,Wt=new B,$t=`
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
`;function Ut({compact:u=!1,noise:h=null}={}){const r=u?2304:6144,f=new ve;f.setIndex([0,1,2,2,1,3]),f.setAttribute("position",new R([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const c=new Float32Array(r*4);let l=1538088685;for(let d=0;d<c.length;d++)l=Math.imul(l,1664525)+1013904223>>>0,c[d]=(l>>>8)/16777216;f.setAttribute("seed",new me(c,4));const e=ft(),t={coverMap:{value:e.texture},coverOrigin:{value:e.origin},lamps:T.lampMix,...G,...he};for(const d of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion"])t[d]={value:0};for(const d of["wind","drift","viewport"])t[d]={value:new V};t.shade={value:new B},t.cabinBox={value:new De(0,0,0,0)},t.forwardDir={value:new V};const i=new K({defines:{MOVES:1},uniforms:t,vertexShader:Ot,fragmentShader:$t,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:se,forceSinglePass:!0}),a=new Q(f,i);a.name="Local precipitation",a.frustumCulled=!1,a.visible=!1,a.renderOrder=899;const o=vt(u,e,t.viewport);a.add(o.mesh);const n=h&&yt(h);n&&a.add(n.mesh);let p,m=null,x=!1;function g(d,s,v,y,k,{indoor:F=!1,cabin:w=null,day:M=!0,eye:b=Tt}={}){const z=It(s==null?void 0:s.rate);if(a.visible=!1,x||F||!(z>0)||!(k>=0&&k<180)||!(v>0&&y>0)||!Number.isFinite(d))return p=void 0,!1;const q=p===void 0||d<p||m!==s.source,D=q?0:(d-p)*.001;m=s.source,p=d;const L=t.wind.value,I=t.drift.value,O=q?1:1-Math.exp(-D*.5);if(L.x+=(s.windX-L.x)*O,L.y+=(s.windZ-L.y)*O,I.x=(I.x+L.x*D)%Pe,I.y=(I.y+L.y*D)%Pe,t.viewport.value.set(v,y),t.cycle.value=d%44e3/44e3,t.flurry.value=pe*(d%8e3)/8e3,t.mixSnow.value+=(s.snow-t.mixSnow.value)*O,w){const $=_e[w.mode];if(!$||!Number.isFinite(w.angle)||!Number.isFinite(w.x)||!Number.isFinite(w.z))return!1;const Y=w.angle*pe/360;t.forwardDir.value.set(Math.sin(Y),-Math.cos(Y)),t.cabinBox.value.set(w.x,w.z,$.length*.5+.25,$.width*.5+.25)}else t.cabinBox.value.z=0;t.exclusion.value=w?1.15:.65,t.brightness.value=(M?1:.8)*We((180-k)/75,0,1);const[A,C,N]=T.skyLight.value,W=T.dayMix.value;if(t.shade.value.set(.52+(Math.min(1,A)-.52)*W,.58+(Math.min(1,C)-.58)*W,.72+(Math.min(1,N)-.72)*W),s.snow){const $=.3*t.shade.value.x+.55*t.shade.value.y+.15*t.shade.value.z;t.shade.value.lerp(Wt.set($,$,$*1.03),Math.min(1,1.5*s.snow))}return t.densityAlpha.value=Math.min(1,z/.09),f.instanceCount=Math.ceil(r*Math.min(1,Math.max(.09,z*(1+.4*s.snow)))),o.update(d,z*(1-s.snow),t.brightness.value,k,b),n==null||n.update(d,z*(1-s.snow),L,t.shade.value,k),a.visible=!0,!0}function S(){x||(x=!0,a.visible=!1,a.removeFromParent(),o.dispose(),n==null||n.dispose(),e.ground.dispose(),e.texture.dispose(),f.dispose(),i.dispose())}return{mesh:a,update:g,dispose:S,cover:e}}function Jt({compact:u,noise:h,heightAt:r,roofAt:f}){const c=[];for(const{mesh:l}of[Ut({compact:u,noise:h}),bt(u,r,f),kt(u,f)])l.traverse(e=>{e.material&&c.push(e)});return c}function ea(u,{mesh:h},r,f){const c=[];return h.traverse(l=>c.push(l)),Re(u,c,r,1,f)}export{Qt as atEye,qt as conditions,It as density,ea as linkRain,Ut as precipitation,Jt as rainSamples,bt as tyreSpray,kt as umbrellas,Kt as wetMirror};
