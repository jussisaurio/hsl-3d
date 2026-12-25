import{M as oe,cY as he,cZ as Ue,cc as Be,cb as Ve,at as _,cO as je}from"./index-Cc2T-bp3.js";import{f as Re}from"./vehicle-datum-DwD3vuke.js";import{l as G,u as _e,a0 as ne,C as Ne,B as Xe}from"./kauppatori-siZVIEWd.js";import{az as ie,bc as Fe,aj as le,a9 as V,ct as ve,an as j,ck as me,a8 as K,D as se,V as De,ac as J,aa as xe,g as B,cl as ce,cj as He,cm as Ze,cF as Ye,C as Ee,M as Te,cf as Ae,cC as Ge,ax as Ke,a4 as Je,b as Qe,K as et,L as tt,H as at}from"./core-BPiLL4g0.js";import{c as T,O as ot,M as st}from"./three-Bms6CF6G.js";import{i as rt}from"./fmi-weather-DW8HpH1F.js";import{c as nt,a as it,w as lt}from"./road-car-BxvHQ4fO.js";import{c as ct}from"./coach-BDmE-_2G.js";import{v as ut}from"./fleet-buffers-CZXWsKwI.js";import"/hsl-3d/assets/data-87d542eb3efee8152e1dc436.js";import"./portrait-sheet-BSyoFvK7.js";import"./face-shape-hNAYFYEM.js";const dt=[],{roof:Y}=oe,qe=Y.halfLength*4+.25,Ie=Y.halfDepth*4+.25,R=Math.ceil(Math.hypot(qe,Ie)),P=128;function ft(){const d=new Float32Array(P*P),v=new ie(d,P,P,Fe,le),r=new V,p=[],c=new Float32Array(256),l=new ie(c,16,16,Fe,le);let t=-1/0,e;function i(n,f,m,x=dt,w){if(e===x&&n>=t&&n-t<500&&Math.abs(f.x-r.x-16)<4&&Math.abs(f.z-r.y-16)<4)return;e=x,t=n;const S=2*Math.round(f.x/2)-16,u=2*Math.round(f.z/2)-16;if(r.set(S,u),w){for(let s=0;s<256;s++)c[s]=w(S+2*(s&15)+1,u+2*(s>>4)+1);l.needsUpdate=!0}for(let s=0;s<P;s+=8){for(let h=0;h<P;h+=8){const y=m(S+h/4+1,u+s/4+1,!0),k=s*P+h;d.fill(Number.isFinite(y)?y:-1e3,k,k+8)}for(let h=1;h<8;h++)d.copyWithin((s+h)*P,s*P,(s+1)*P)}p.length=0;for(const s of x){const h=(s.x-S)*4-.5,y=(s.z-u)*4-.5;if(h<-R||y<-R||h>P+R||y>P+R)continue;const k=s.base+Y.top;m(s.x,s.z,!0)<=k&&p.push(s);for(let F=Math.max(0,Math.ceil(y-R));F<P&&F<=y+R;F++)for(let g=Math.max(0,Math.ceil(h-R));g<P&&g<=h+R;g++){const M=(g-h)*s.c+(F-y)*s.s,b=(F-y)*s.c-(g-h)*s.s;if(Math.abs(M)>qe||Math.abs(b)>Ie)continue;const z=F*P+g;d[z]=Math.max(d[z],k)}}v.needsUpdate=!0}function a(n,f,m){const x=n.position,w=n.matrixWorld.elements;let S=0,u=0;for(const s of p){const h=s.x-x.x,y=s.z-x.z,k=Math.max(0,Math.abs(h*s.c+y*s.s)-Y.halfLength),F=Math.max(0,Math.abs(y*s.c-h*s.s)-Y.halfDepth),g=Math.hypot(k,F,x.y-s.base-Y.top),M=Math.max(0,1-g/10)**2;M<=S||(S=M,u=(h*w[0]+y*w[2])/Math.sqrt(7+h*h+y*y))}m.rain[0]=.105*f*(1-.55*S),m.patter[0]=.16*f*S,m.patter[1]=u}function o(n){let f=900,m;for(const x of p){const w=(x.x-n.x)**2+(x.z-n.z)**2;w<f&&(f=w,m=x)}return m}return{texture:v,ground:l,origin:r,refresh:i,sound:a,nearest:o}}const{roof:ue}=oe,pt=`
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
}`;function vt(d,v,r){const p=d?420:1100,c=new ve;c.setIndex([0,1,2,2,1,3]),c.setAttribute("position",new j([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const l=new Float32Array(p*4);let t=49734321;for(let o=0;o<l.length;o++)t=Math.imul(t,1664525)+1013904223>>>0,l[o]=(t>>>8)/16777216;c.setAttribute("seed",new me(l,4));const e={coverMap:{value:v.texture},coverOrigin:{value:v.origin},groundMap:{value:v.ground},viewport:r,...G,lamps:T.lampMix,day:T.dayMix,seconds:{value:0},power:{value:0},eave:{value:new De(0,0,0,-1e3)},eaveTurn:{value:new V(1,0)}},i=new K({defines:{MOVES:1},uniforms:e,vertexShader:pt,fragmentShader:ht,transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0}),a=new J(c,i);return a.name="Rain on the ground",a.frustumCulled=!1,{mesh:a,update(o,n,f,m,x){if(a.visible=n>0&&m<22,!a.visible)return;e.seconds.value=o*.001%3600,e.power.value=f*Math.min(1,n*2.2),c.instanceCount=Math.ceil(p*Math.min(1,.25+n));const w=v.nearest(x);e.eave.value.w=-1e3,w&&(e.eave.value.set(w.x,w.z,w.base+ue.top-.06,w.base+.02),e.eaveTurn.value.set(w.c,w.s))},dispose(){i.dispose(),c.dispose()}}}const de=48,fe=26,Oe=64,mt=`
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
}`;function yt(d){const r=[],p=[],c=[];for(let a=0;a<=40;a++){const o=a/40*2*Math.PI;for(const n of[0,1])r.push(Math.cos(o),n,Math.sin(o)),p.push(a/40,n);a<40&&c.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3)}const l=new xe;l.setAttribute("position",new j(r,3)),l.setAttribute("uv",new j(p,2)),l.setIndex(c);const t={noiseMap:{value:d},...he,seconds:{value:0},power:{value:0},wind:{value:new V},shade:{value:new B}},e=new K({uniforms:t,vertexShader:mt,fragmentShader:xt,transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0}),i=new J(l,e);return i.name="Rain veil",i.frustumCulled=!1,i.renderOrder=898,{mesh:i,update(a,o,n,f,m){const x=Math.min(1,o*1.3)*Math.max(0,Math.min(1,(150-m)/60));i.visible=x>.01,t.seconds.value=a*.001%6e3,t.power.value=x*(.55-.13*T.dayMix.value),t.wind.value.copy(n),t.shade.value.copy(f).multiplyScalar(.95-.7*T.lampMix.value)},dispose(){l.dispose(),e.dispose()}}}const wt=`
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
}`,gt=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function Yt(d,v,r,p=ct){const c=d?24:48,l=d?24:36,t=d?42:66,e=new ve,i=[],a=[],o=[];let n=211;const f=()=>((n=Math.imul(n,1664525)+1013904223>>>0)>>>8)/16777216;for(let M=0;M<l;M++){const b=M*4;o.push(b,b+1,b+2,b+2,b+1,b+3),i.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const z=f(),q=f(),D=2.2+Math.floor(f()*96)/60;for(let L=0;L<4;L++)a.push(M/l,z,q,D)}e.setIndex(o),e.setAttribute("position",new j(i,3)),e.setAttribute("seed",new j(a,4));function m(M,b=4){const z=new me(new Float32Array(c*b),b);return z.setUsage(ce),e.setAttribute(M,z),z}const x=m("patchSpeed"),w=m("direction"),S=m("sprayPattern",2),u={seconds:{value:0},wind:{value:new V},tint:{value:new B}},s=new K({defines:{MOVES:1},vertexShader:wt,fragmentShader:gt,uniforms:u,transparent:!0,depthWrite:!1}),h=new J(e,s);h.name="Tyre spray",h.frustumCulled=h.visible=!1,e.instanceCount=0;let y=0;const k=new He(new B,7);function F(M,b,z,q,D,L,I){if(M)for(let O=0;O<M.length&&y<c;O++){const A=M[O],C=b?p[A.mode]:void 0;if(b&&(!(C!=null&&C.hasTyres)||!ut(A.mode,A.id,L,I))||!(A.speed>1.7)||!Number.isFinite(A.speed))continue;const{x:N,z:W}=A,$=(N-z.x)**2+(W-z.z)**2;if($>=t*t)continue;const E=C?A.angle*Math.PI/180:0,Q=C?Math.sin(E):A.dx,ee=C?-Math.cos(E):A.dz;if(!Number.isFinite(Q+ee))continue;const ye=C?null:nt[it(A.shape)],we=C?C.rearAxle:-ye.rear,te=N-we*Q,ae=W-we*ee,re=v(te,ae);if(k.center.set(te,re,ae),!q.intersectsSphere(k)||r(te,ae,!0)>re+1.5)continue;const ge=Math.sqrt($+(z.y-re)**2);if(ge>=t)continue;const be=Math.min(22,A.speed),Me=D*Math.min(1,(be-1.7)/8)*Math.min(1,(t-ge)/14)*(C?1:A.alpha);if(!(Me>.01))continue;const ze=C?C.wheelHalfTrack:lt(ye),$e=C?1.25:.1+.8*A.paint;for(let X=-1;X<=1;X+=2){const Se=te-ee*X*ze,ke=ae+Q*X*ze;x.setXYZW(y,Se,v(Se,ke)+.065,ke,be),w.setXYZW(y,Q,ee,X,Me),S.setXY(y++,$e+X*.08,C?1:0)}}}function g(M,b,z,q,D,{view:L,cars:I,actors:O,filter:A,pinned:C}){y=0,F(O,!0,D,L,z,A,C),F(I,!1,D,L,z),e.instanceCount=y,h.visible=y>0,y&&(x.needsUpdate=w.needsUpdate=S.needsUpdate=!0,u.seconds.value=M%6e4/1e3,u.wind.value.set(b.windX,b.windZ),u.tint.value.set(.79,.86,.92).multiplyScalar(q?1:.56))}return{mesh:h,update:g,dispose(){h.removeFromParent(),e.dispose(),s.dispose()}}}function bt(d){return d.defines={...d.defines,MOVES:1},d.onBeforeCompile=v=>ot(v,d),d}const H=[-1,-.18,1.24,.235],Mt=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function zt(){const d=[],v=[];function r(t,e,i,a){d.push(...t,...e,...i);for(let o=0;o<3;o++)v.push(a,a,a)}function p(t,e,i,a,o){r(t,e,i,o),r(t,i,a,o)}function c(t,e,i){const a=t*Math.PI/8;return[Math.sin(a)*e,i,Math.cos(a)*e]}for(let t=0;t<16;t++){const e=.77+.14*Math.cos(t*Math.PI/8)+.045*(t%2),i=n=>c(n,n%2?.477:.512,n%2?.665:.636),a=n=>c(n,.327,.812);r([0,.87,0],a(t),a(t+1),e+.15),p(a(t),i(t),i(t+1),a(t+1),e);const o=n=>c(n,n%2?.477:.512,n%2?.655:.626);p(i(t),o(t),o(t+1),i(t+1),.29),t%2===0&&p(c(t-.035,.51,.637),c(t+.035,.51,.637),c(t+.05,.326,.814),c(t-.05,.326,.814),.44)}for(let t=0;t<16;t+=4)for(const[e,i,a]of[[-.08,.069,.021],[.069,.909,.008]])p(c(t,a,e),c(t+4,a,e),c(t+4,a,i),c(t,a,i),.21);const l=new xe;return l.setAttribute("position",new j(d,3)),l.setAttribute("color",new j(v,3)),l.rotateX(-.168),l.rotateZ(-.125),l}function Et(d,v){const r=new Ze(zt(),bt(new Ye({vertexColors:!0,side:se})),d?48:96);r.name="Rain umbrellas",r.frustumCulled=r.visible=!1,r.instanceMatrix.setUsage(ce);const p=Mt.map(o=>new Ee(o)),c=new Te;r.setColorAt(0,p[0]),r.instanceColor.setUsage(ce);let l;function t(o,n){l=.76*o,r.material.color.setScalar(.23+.77*n),r.count=0,r.visible=!1}function e(o,n,{c:f,s:m,lift:x},w,S=Ue.near){const u=Math.sqrt((o.px-w.x)**2+(o.pz-w.z)**2+Math.max(n-w.y,w.y-n-1.9,0)**2);if(u>105||o.locked&&!o.watch||o.seated||o.riding||o.seller||o.grip||o.market||o.attendance*73.37%1>=l||r.count>=r.instanceMatrix.count||u<S+.6||v(o.px,o.pz,!0)>n+1.6)return;if(o.shelters&&o.raise<=.42)for(const g of o.shelters){const M=o.px-g.x,b=o.pz-g.z;if(Math.abs(M*g.c+b*g.s)<oe.umbrella.halfLength&&Math.abs(b*g.c-M*g.s)<oe.umbrella.halfDepth)return}const s=o.phase*2*Math.PI,h=-Ve*Math.cos(s)*o.walk,y=H[1]+Be*Math.sin(s)*o.walk+h*H[3],k=H[3]-h*H[1],F=Ae.smoothstep(u,S+.6,S+1.1)*(1-Ae.smoothstep(u,85,105));return c.set(f*F,0,m*F,o.px+f*y+m*k,0,o.size*F,0,n+(H[2]+x-.018)*o.size,-m*F,0,f*F,o.pz-m*y+f*k,0,0,0,1),r.setMatrixAt(r.count,c),r.setColorAt(r.count++,p[Math.floor(o.attendance*271)%p.length]),H}function i(){r.count&&(r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0,r.visible=!0)}function a(){r.removeFromParent(),r.dispose(),r.geometry.dispose(),r.material.dispose()}return{mesh:r,begin:t,carry:e,finish:i,dispose:a}}const U=96,Z=4;function St(d,v,r,p,c){d.fill(0);const l=24,t=new Float32Array(U*U).fill(l*l);for(let e=0;e<c*3;e+=3){const i=p[e]-v,a=p[e+2]-r;if(!(i>-l&&a>-l&&i<U*Z+l&&a<U*Z+l))continue;const o=f=>Math.max(0,Math.floor((f-l)/Z)),n=f=>Math.min(U-1,Math.floor((f+l)/Z));for(let f=o(a);f<=n(a);f++)for(let m=o(i);m<=n(i);m++){const x=(i-(m+.5)*Z)**2+(a-(f+.5)*Z)**2,w=f*U+m;x<t[w]&&(t[w]=x,d.set([i,p[e+1],a,1],4*w))}}return d}const kt=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Ft=`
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
}`,Ce=16,At=`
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
}`,Le=()=>new Qe(4,4,{type:at,depthBuffer:!1,generateMipmaps:!0,minFilter:tt,magFilter:et}),Ct=1080;async function Gt(d){const v=Le(),r=Le(),p=new Ge;r.texture.anisotropy=8;const c=new xe;c.setAttribute("position",new j([-1,-1,0,3,-1,0,-1,3,0],3));const l=new ie(new Float32Array(U*U*4),U,U,Ke,le);let t=-1;function e(){const{version:u}=G.lampField.value,{x:s,y:h}=G.lampCorner.value;t===u||!ne.points||(t=u,St(l.image.data,s,h,ne.points,ne.count),l.needsUpdate=!0)}const i={frame:{value:null},depths:{value:null},scene:{value:v.texture},sourceScale:{value:new V},size:{value:new V},rayScale:{value:new V},rayOrigin:{value:new B},depthScale:{value:new V},lens:{value:new Te},toWorld:{value:new Je},up:{value:new B},eyeAt:{value:new B},skyLow:{value:new B},skyHigh:{value:new B},lamps:T.lampMix,lampCorner:G.lampCorner,lampHead:{value:l}},a=u=>{const s=new J(c,new K({vertexShader:kt,fragmentShader:u,uniforms:i,depthTest:!1,depthWrite:!1}));return s.frustumCulled=!1,s},o=a(Ft),n=a(At);await _e(d,[o,n],p,v);const f=[.024,.022,.028],m=T.dayMix;let x=0,w=!1;function S(u,s,h,y,k){if(!(_.roadFilm.value>0)||!h.depthTexture||(w=!w&&performance.now()-x<40))return;const F=Math.min(st?.5:.75,Ct/y),g=Math.ceil(y*F),M=Math.ceil(k*F);v.setSize(g,M),r.setSize(g,M),T.lampMix.value>0&&e(),i.frame.value=h.texture,i.depths.value=h.depthTexture,i.sourceScale.value.set(y/h.width,k/h.height),i.size.value.set(g,M);const b=s.projectionMatrixInverse.elements;i.rayScale.value.set(b[0],b[5]),i.rayOrigin.value.set(b[12],b[13],b[14]),i.depthScale.value.set(b[11],b[15]),i.lens.value.copy(s.projectionMatrix),i.toWorld.value.setFromMatrix4(s.matrixWorld),i.eyeAt.value.setFromMatrixPosition(s.matrixWorld);const z=s.matrixWorldInverse.elements;i.up.value.set(z[4],z[5],z[6]);const q=T.skyAway.value,D=T.skyZenith.value,L=m.value,I=(A,C,N)=>A.set(...[0,1,2].map(W=>f[W]+((C[W]*N)**2-f[W])*L));I(i.skyLow.value,q,1),I(i.skyHigh.value,[0,1,2].map(A=>.5*(q[A]+D[A])),1);const O=u.getRenderTarget();u.setRenderTarget(v),u.render(o,p),u.setRenderTarget(r),u.render(n,p),u.setRenderTarget(O),_.wetImage.value=r.texture,he.seenImage.value=v.texture,_.wetClip.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),_.wetShow.value=1,x=performance.now()}return S.expire=u=>{u-x>400&&(_.wetShow.value=0)},S.dispose=()=>{_.wetShow.value=0,_.wetImage.value=null,v.dispose(),r.dispose()},S}const Pe=44,Lt=1800*1e3,We=(d,v,r)=>Math.min(r,Math.max(v,d)),pe=2*Math.PI,Pt={x:0,y:0,z:0};function Dt(d,v,r,p,c,l){const t=l?l.rate:rt(d,r,p,c);if(!Number.isFinite(t)||t<=0)return null;const e=v&&v.time<=c&&c-v.time<=Lt,i=l??(e?v:null),{t2m:a,ws_10min:o,wd_10min:n}=i||{},f=Number.isFinite(o)&&o>0&&Number.isFinite(n)&&n>=0&&n<=360?Math.min(o,25):0,m=f?n*pe/360:0,x=Number.isFinite(a)?We((2-a)/3,0,1):0;return{rate:t,snow:x,windX:-Math.sin(m)*f,windZ:Math.cos(m)*f,source:l?"Preview":"Radar",hasStation:!!e&&!l}}function Kt(d,v,r,p=Date.now(),c=null){const l=Ne(r.z),t=Xe(r.x);return Dt(d,v,l,t,p,c)}function Tt(d){return Number.isFinite(d)&&d>0?Math.min(1,Math.sqrt(d/10)):0}const qt=`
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
`,It=new B,Ot=`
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
`;function Jt({compact:d=!1,noise:v=null}={}){const r=d?2304:6144,p=new ve;p.setIndex([0,1,2,2,1,3]),p.setAttribute("position",new j([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const c=new Float32Array(r*4);let l=1538088685;for(let u=0;u<c.length;u++)l=Math.imul(l,1664525)+1013904223>>>0,c[u]=(l>>>8)/16777216;p.setAttribute("seed",new me(c,4));const t=ft(),e={coverMap:{value:t.texture},coverOrigin:{value:t.origin},lamps:T.lampMix,...G,...he};for(const u of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion"])e[u]={value:0};for(const u of["wind","drift","viewport"])e[u]={value:new V};e.shade={value:new B},e.cabinBox={value:new De(0,0,0,0)},e.forwardDir={value:new V};const i=new K({defines:{MOVES:1},uniforms:e,vertexShader:qt,fragmentShader:Ot,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:se,forceSinglePass:!0}),a=new J(p,i);a.name="Local precipitation",a.frustumCulled=!1,a.visible=!1,a.renderOrder=899;const o=vt(d,t,e.viewport);a.add(o.mesh);const n=v&&yt(v);n&&a.add(n.mesh);let f,m=null,x=!1;function w(u,s,h,y,k,{indoor:F=!1,cabin:g=null,day:M=!0,eye:b=Pt}={}){const z=Tt(s==null?void 0:s.rate);if(a.visible=!1,x||F||!(z>0)||!(k>=0&&k<180)||!(h>0&&y>0)||!Number.isFinite(u))return f=void 0,!1;const q=f===void 0||u<f||m!==s.source,D=q?0:(u-f)*.001;m=s.source,f=u;const L=e.wind.value,I=e.drift.value,O=q?1:1-Math.exp(-D*.5);if(L.x+=(s.windX-L.x)*O,L.y+=(s.windZ-L.y)*O,I.x=(I.x+L.x*D)%Pe,I.y=(I.y+L.y*D)%Pe,e.viewport.value.set(h,y),e.cycle.value=u%44e3/44e3,e.flurry.value=pe*(u%8e3)/8e3,e.mixSnow.value+=(s.snow-e.mixSnow.value)*O,g){const $=Re[g.mode];if(!$||!Number.isFinite(g.angle)||!Number.isFinite(g.x)||!Number.isFinite(g.z))return!1;const E=g.angle*pe/360;e.forwardDir.value.set(Math.sin(E),-Math.cos(E)),e.cabinBox.value.set(g.x,g.z,$.length*.5+.25,$.width*.5+.25)}else e.cabinBox.value.z=0;e.exclusion.value=g?1.15:.65,e.brightness.value=(M?1:.8)*We((180-k)/75,0,1);const[A,C,N]=T.skyLight.value,W=T.dayMix.value;if(e.shade.value.set(.52+(Math.min(1,A)-.52)*W,.58+(Math.min(1,C)-.58)*W,.72+(Math.min(1,N)-.72)*W),s.snow){const $=.3*e.shade.value.x+.55*e.shade.value.y+.15*e.shade.value.z;e.shade.value.lerp(It.set($,$,$*1.03),Math.min(1,1.5*s.snow))}return e.densityAlpha.value=Math.min(1,z/.09),p.instanceCount=Math.ceil(r*Math.min(1,Math.max(.09,z*(1+.4*s.snow)))),o.update(u,z*(1-s.snow),e.brightness.value,k,b),n==null||n.update(u,z*(1-s.snow),L,e.shade.value,k),a.visible=!0,!0}function S(){x||(x=!0,a.visible=!1,a.removeFromParent(),o.dispose(),n==null||n.dispose(),t.ground.dispose(),t.texture.dispose(),p.dispose(),i.dispose())}return{mesh:a,update:w,dispose:S,cover:t}}function Qt(d,{mesh:v},r,p){const c=[];return v.traverse(l=>c.push(l)),je(d,c,r,1,p)}export{Kt as atEye,Dt as conditions,Tt as density,Qt as linkRain,Jt as precipitation,Yt as tyreSpray,Et as umbrellas,Gt as wetMirror};
