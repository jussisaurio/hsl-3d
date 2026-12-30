import{_ as se,dd as Te,ad as De,de as me,df as _e,aH as H,cv as je,bf as Ve}from"./index-CK_sgxzH.js";import{f as Re}from"./vehicle-datum-Cws8wCYW.js";import{l as J,H as He,N as ne,M as Ne,L as Xe,al as Ze}from"./kauppatori-CjxHMb_m.js";import{aD as le,bg as Fe,ao as ce,a as U,cv as ve,F as j,cn as xe,af as Q,D as re,f as qe,ah as ee,B as ye,V as $,co as ue,cm as Ee,cp as Ge,cG as Ye,C as Ke,M as Ie,cj as Ae,cE as Je,aB as Qe,ab as et,j as tt,$ as at,m as ot,H as st}from"./core-ChOuTcgi.js";import{s as W,_ as rt,Y as it}from"./three-kWXabk0O.js";import{c as nt,a as lt,w as ct}from"./road-car-BxvHQ4fO.js";import{c as ut}from"./card-only-RD6dG7wJ.js";import{v as ft}from"./broad-list-uRrbIZsR.js";import{w as dt,e as pt}from"./pedestrian-rig-jLGnYWnM.js";import{i as ht}from"./fmi-weather-MPQZj6NR.js";import{prepareLampAir as mt,rest as vt,lightAir as xt}from"./lamp-air-Mx5bHJxt.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";import"./compute-CzCwkwqG.js";const yt=[],{roof:K}=se,We=K.halfLength*4+.25,Oe=K.halfDepth*4+.25,R=Math.ceil(Math.hypot(We,Oe)),P=128;function gt(){const u=new Float32Array(P*P),h=new le(u,P,P,Fe,ce),r=new U,d=[],c=new Float32Array(256),l=new le(c,16,16,Fe,ce);let t=-1/0,e;function n(i,p,v,x=yt,g){if(e===x&&i>=t&&i-t<500&&Math.abs(p.x-r.x-16)<4&&Math.abs(p.z-r.y-16)<4)return;e=x,t=i;const k=2*Math.round(p.x/2)-16,f=2*Math.round(p.z/2)-16;if(r.set(k,f),g){for(let s=0;s<256;s++)c[s]=g(k+2*(s&15)+1,f+2*(s>>4)+1);l.needsUpdate=!0}for(let s=0;s<P;s+=8){for(let m=0;m<P;m+=8){const y=v(k+m/4+1,f+s/4+1,!0),F=s*P+m;u.fill(Number.isFinite(y)?y:-1e3,F,F+8)}for(let m=1;m<8;m++)u.copyWithin((s+m)*P,s*P,(s+1)*P)}d.length=0;for(const s of x){const m=(s.x-k)*4-.5,y=(s.z-f)*4-.5;if(m<-R||y<-R||m>P+R||y>P+R)continue;const F=s.base+K.top;v(s.x,s.z,!0)<=F&&d.push(s);for(let A=Math.max(0,Math.ceil(y-R));A<P&&A<=y+R;A++)for(let w=Math.max(0,Math.ceil(m-R));w<P&&w<=m+R;w++){const M=(w-m)*s.c+(A-y)*s.s,b=(A-y)*s.c-(w-m)*s.s;if(Math.abs(M)>We||Math.abs(b)>Oe)continue;const z=A*P+w;u[z]=Math.max(u[z],F)}}h.needsUpdate=!0}function a(i,p,v){const x=i.position,g=i.matrixWorld.elements;let k=0,f=0;for(const s of d){const m=s.x-x.x,y=s.z-x.z,F=Math.max(0,Math.abs(m*s.c+y*s.s)-K.halfLength),A=Math.max(0,Math.abs(y*s.c-m*s.s)-K.halfDepth),w=Math.hypot(F,A,x.y-s.base-K.top),M=Math.max(0,1-w/10)**2;M<=k||(k=M,f=(m*g[0]+y*g[2])/Math.sqrt(7+m*m+y*y))}v.rain[0]=.105*p*(1-.55*k),v.patter[0]=.16*p*k,v.patter[1]=f}function o(i){let p=900,v;for(const x of d){const g=(x.x-i.x)**2+(x.z-i.z)**2;g<p&&(p=g,v=x)}return v}return{texture:h,ground:l,origin:r,refresh:n,sound:a,nearest:o}}const{roof:fe}=se,wt=`
attribute vec4 seed;
uniform sampler2D coverMap,lampField;
uniform highp sampler3D airLight;
uniform highp sampler2D groundMap;
uniform vec2 coverOrigin,lampCorner,viewport;
uniform float seconds,day,power,lamps;
uniform vec4 eave;   // x, z, underside of the roof, ground
uniform vec2 eaveTurn;
varying vec4 shape;  // card position, kind, softness
varying vec4 tint;
${Te}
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
   vec2 q=vec2(along*${fe.halfLength.toFixed(3)},side*${fe.halfDepth.toFixed(3)});
   p.xz=eave.xy+vec2(q.x*eaveTurn.x-q.y*eaveTurn.y,q.x*eaveTurn.y+q.y*eaveTurn.x);
   float hang=.35,fall=max(0.,life-hang)/(1.-hang)*.78;
   p.y=eave.z-4.9*fall*fall;
   if(p.y<eave.w)return;
   size=vec2(.0045,.0045+.030*fall);
   alpha=.85*smoothstep(0.,hang,life);
 }else{
   // A new spot for each drop, on a lattice that repeats every 24 m.
   vec2 jump=fract(seed.xy+turn*vec2(.7548777,.5698403));
   vec2 relative=mod(jump*24.-cameraPosition.xz+12.,24.)-12.;
   p.xz=cameraPosition.xz+relative;
   float y=ground(p.xz);
   if(texture2D(coverMap,(p.xz-coverOrigin)/32.).r>y+1.)return;
   float reach=length(vec3(relative.x,cameraPosition.y-y,relative.y));
   alpha=(1.-smoothstep(8.,12.,length(relative)))*(1.-smoothstep(9.,22.,reach));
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
 if(airSpan.z>0.)light+=textureLod(airLight,vec3(gl_Position.xy/gl_Position.w*.5+.5,airSlice(length(eye.xyz))),0.).rgb;
 else if(lamps>0.){
   vec2 uv=(p.xz-lampCorner)/384.;
   float a=max(abs(uv.x-.5),abs(uv.y-.5))<.49?texture2D(lampField,uv).a:0.;
   light+=lamps*a*vec3(1.,.70,.40);
 }
 tint=vec4(light,alpha*power);
}`,bt=`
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
}`;function Mt(u,h,r){const d=u?700:3200,c=new ve;c.setIndex([0,1,2,2,1,3]),c.setAttribute("position",new j([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const l=new Float32Array(d*4);let t=49734321;for(let o=0;o<l.length;o++)t=Math.imul(t,1664525)+1013904223>>>0,l[o]=(t>>>8)/16777216;c.setAttribute("seed",new xe(l,4));const e={coverMap:{value:h.texture},coverOrigin:{value:h.origin},groundMap:{value:h.ground},viewport:r,...De,...J,lamps:W.lampMix,day:W.dayMix,seconds:{value:0},power:{value:0},eave:{value:new qe(0,0,0,-1e3)},eaveTurn:{value:new U(1,0)}},n=new Q({defines:{MOVES:1},uniforms:e,vertexShader:wt,fragmentShader:bt,transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0}),a=new ee(c,n);return a.name="Rain on the ground",a.frustumCulled=!1,{mesh:a,update(o,i,p,v,x){if(a.visible=i>0&&v<22,!a.visible)return;e.seconds.value=o*.001%3600,e.power.value=p*Math.min(1,i*2.2),c.instanceCount=Math.ceil(d*Math.min(1,.25+i));const g=h.nearest(x);e.eave.value.w=-1e3,g&&(e.eave.value.set(g.x,g.z,g.base+fe.top-.06,g.base+.02),e.eaveTurn.value.set(g.c,g.s))},dispose(){n.dispose(),c.dispose()}}}const de=48,pe=26,$e=64,zt=`
uniform vec2 wind;
varying vec3 at;
varying vec4 place;
void main(){
 vec3 p=vec3(position.x*${de}.,mix(-${pe}.,${$e}.,position.y),position.z*${de}.);
 at=vec3(uv.x,p.y,position.y);
 gl_Position=place=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
 // Along the wind the sheets hang straight, across it they lean.
 at.z=dot(vec2(-position.z,position.x),wind)/8.;
}`,St=`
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
 float rise=(at.y+${pe}.)/${pe+$e}.;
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
}`;function kt(u){const r=[],d=[],c=[];for(let a=0;a<=40;a++){const o=a/40*2*Math.PI;for(const i of[0,1])r.push(Math.cos(o),i,Math.sin(o)),d.push(a/40,i);a<40&&c.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3)}const l=new ye;l.setAttribute("position",new j(r,3)),l.setAttribute("uv",new j(d,2)),l.setIndex(c);const t={noiseMap:{value:u},...me,seconds:{value:0},power:{value:0},wind:{value:new U},shade:{value:new $}},e=new Q({uniforms:t,vertexShader:zt,fragmentShader:St,transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0}),n=new ee(l,e);return n.name="Rain veil",n.frustumCulled=!1,n.renderOrder=898,{mesh:n,update(a,o,i,p,v){const x=Math.min(1,o*1.3)*Math.max(0,Math.min(1,(150-v)/60));n.visible=x>.01,t.seconds.value=a*.001%6e3,t.power.value=x*(.55-.13*W.dayMix.value),t.wind.value.copy(i),t.shade.value.copy(p).multiplyScalar(.95-.7*W.lampMix.value)},dispose(){l.dispose(),e.dispose()}}}const Ft=`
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
}`,At=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function Lt(u,h,r,d=ut){const c=u?24:48,l=u?24:36,t=u?42:66,e=new ve,n=[],a=[],o=[];let i=211;const p=()=>((i=Math.imul(i,1664525)+1013904223>>>0)>>>8)/16777216;for(let M=0;M<l;M++){const b=M*4;o.push(b,b+1,b+2,b+2,b+1,b+3),n.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const z=p(),C=p(),O=2.2+Math.floor(p()*96)/60;for(let q=0;q<4;q++)a.push(M/l,z,C,O)}e.setIndex(o),e.setAttribute("position",new j(n,3)),e.setAttribute("seed",new j(a,4));function v(M,b=4){const z=new xe(new Float32Array(c*b),b);return z.setUsage(ue),e.setAttribute(M,z),z}const x=v("patchSpeed"),g=v("direction"),k=v("sprayPattern",2),f={seconds:{value:0},wind:{value:new U},tint:{value:new $}},s=new Q({defines:{MOVES:1},vertexShader:Ft,fragmentShader:At,uniforms:f,transparent:!0,depthWrite:!1}),m=new ee(e,s);m.name="Tyre spray",m.frustumCulled=m.visible=!1,e.instanceCount=0;let y=0;const F=new Ee(new $,7);function A(M,b,z,C,O,q,T){if(M)for(let I=0;I<M.length&&y<c;I++){const S=M[I],L=b?d[S.mode]:void 0;if(b&&(!(L!=null&&L.hasTyres)||!ft(S.mode,S.id,q,T))||!(S.speed>1.7)||!Number.isFinite(S.speed))continue;const{x:N,z:V}=S,X=(N-z.x)**2+(V-z.z)**2;if(X>=t*t)continue;const Z=L?S.angle*Math.PI/180:0,D=L?Math.sin(Z):S.dx,_=L?-Math.cos(Z):S.dz;if(!Number.isFinite(D+_))continue;const te=L?null:nt[lt(S.shape)],ge=L?L.rearAxle:-te.rear,ae=N-ge*D,oe=V-ge*_,ie=h(ae,oe);if(F.center.set(ae,ie,oe),!C.intersectsSphere(F)||r(ae,oe,!0)>ie+1.5)continue;const we=Math.sqrt(X+(z.y-ie)**2);if(we>=t)continue;const be=Math.min(22,S.speed),Me=O*Math.min(1,(be-1.7)/8)*Math.min(1,(t-we)/14)*(L?1:S.alpha);if(!(Me>.01))continue;const ze=L?L.wheelHalfTrack:ct(te),Ue=L?1.25:.1+.8*S.paint;for(let E=-1;E<=1;E+=2){const Se=ae-_*E*ze,ke=oe+D*E*ze;x.setXYZW(y,Se,h(Se,ke)+.065,ke,be),g.setXYZW(y,D,_,E,Me),k.setXY(y++,Ue+E*.08,L?1:0)}}}function w(M,b,z,C,O,{view:q,cars:T,actors:I,filter:S,pinned:L}){y=0,A(I,!0,O,q,z,S,L),A(T,!1,O,q,z),e.instanceCount=y,m.visible=y>0,y&&(x.needsUpdate=g.needsUpdate=k.needsUpdate=!0,f.seconds.value=M%6e4/1e3,f.wind.value.set(b.windX,b.windZ),f.tint.value.set(.79,.86,.92).multiplyScalar(C?1:.56))}return{mesh:m,update:w,dispose(){m.removeFromParent(),e.dispose(),s.dispose()}}}function Ct(u){return u.defines={...u.defines,MOVES:1},u.onBeforeCompile=h=>rt(h,u),u}const G=[-1,-.18,1.24,.235],Pt=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function Tt(){const u=[],h=[];function r(t,e,n,a){u.push(...t,...e,...n);for(let o=0;o<3;o++)h.push(a,a,a)}function d(t,e,n,a,o){r(t,e,n,o),r(t,n,a,o)}function c(t,e,n){const a=t*Math.PI/8;return[Math.sin(a)*e,n,Math.cos(a)*e]}for(let t=0;t<16;t++){const e=.77+.14*Math.cos(t*Math.PI/8)+.045*(t%2),n=i=>c(i,i%2?.477:.512,i%2?.665:.636),a=i=>c(i,.327,.812);r([0,.87,0],a(t),a(t+1),e+.15),d(a(t),n(t),n(t+1),a(t+1),e);const o=i=>c(i,i%2?.477:.512,i%2?.655:.626);d(n(t),o(t),o(t+1),n(t+1),.29),t%2===0&&d(c(t-.035,.51,.637),c(t+.035,.51,.637),c(t+.05,.326,.814),c(t-.05,.326,.814),.44)}for(let t=0;t<16;t+=4)for(const[e,n,a]of[[-.08,.069,.021],[.069,.909,.008]])d(c(t,a,e),c(t+4,a,e),c(t+4,a,n),c(t,a,n),.21);const l=new ye;return l.setAttribute("position",new j(u,3)),l.setAttribute("color",new j(h,3)),l.rotateX(-.168),l.rotateZ(-.125),l}function Dt(u,h){const r=new Ge(Tt(),Ct(new Ye({vertexColors:!0,side:re})),u?48:96);r.name="Rain umbrellas",r.frustumCulled=r.visible=!1,r.instanceMatrix.setUsage(ue);const d=Pt.map(o=>new Ke(o)),c=new Ie;r.setColorAt(0,d[0]),r.instanceColor.setUsage(ue);let l;function t(o,i){l=.76*o,r.material.color.setScalar(.23+.77*i),r.count=0,r.visible=!1}function e(o,i,{c:p,s:v,lift:x},g,k=_e.near){const f=Math.sqrt((o.px-g.x)**2+(o.pz-g.z)**2+Math.max(i-g.y,g.y-i-1.9,0)**2);if(f>105||o.locked&&!o.watch||o.seated||o.riding||o.seller||o.grip||o.market||o.attendance*73.37%1>=l||r.count>=r.instanceMatrix.count||f<k+.6||h(o.px,o.pz,!0)>i+1.6)return;if(o.shelters&&o.raise<=.42)for(const w of o.shelters){const M=o.px-w.x,b=o.pz-w.z;if(Math.abs(M*w.c+b*w.s)<se.umbrella.halfLength&&Math.abs(b*w.c-M*w.s)<se.umbrella.halfDepth)return}const s=o.phase*2*Math.PI,m=-pt*Math.cos(s)*o.walk,y=G[1]+dt*Math.sin(s)*o.walk+m*G[3],F=G[3]-m*G[1],A=Ae.smoothstep(f,k+.6,k+1.1)*(1-Ae.smoothstep(f,85,105));return c.set(p*A,0,v*A,o.px+p*y+v*F,0,o.size*A,0,i+(G[2]+x-.018)*o.size,-v*A,0,p*A,o.pz-v*y+p*F,0,0,0,1),r.setMatrixAt(r.count,c),r.setColorAt(r.count++,d[Math.floor(o.attendance*271)%d.length]),G}function n(){r.count&&(r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0,r.visible=!0)}function a(){r.removeFromParent(),r.dispose(),r.geometry.dispose(),r.material.dispose()}return{mesh:r,begin:t,carry:e,finish:n,dispose:a}}const B=96,Y=4;function qt(u,h,r,d,c){u.fill(0);const l=24,t=new Float32Array(B*B).fill(l*l);for(let e=0;e<c*3;e+=3){const n=d[e]-h,a=d[e+2]-r;if(!(n>-l&&a>-l&&n<B*Y+l&&a<B*Y+l))continue;const o=p=>Math.max(0,Math.floor((p-l)/Y)),i=p=>Math.min(B-1,Math.floor((p+l)/Y));for(let p=o(a);p<=i(a);p++)for(let v=o(n);v<=i(n);v++){const x=(n-(v+.5)*Y)**2+(a-(p+.5)*Y)**2,g=p*B+v;x<t[g]&&(t[g]=x,u.set([n,d[e+1],a,1],4*g))}}return u}const It=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Wt=`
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
}`,Le=16,Ot=`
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
for(int i=1;i<=${Le};i++){
float f=float(i)/${Le}.;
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
}`,Ce=()=>new tt(4,4,{type:st,depthBuffer:!1,generateMipmaps:!0,minFilter:ot,magFilter:at}),$t=1080;async function na(u){const h=Ce(),r=Ce(),d=new Je;r.texture.anisotropy=8;const c=new ye;c.setAttribute("position",new j([-1,-1,0,3,-1,0,-1,3,0],3));const l=new le(new Float32Array(B*B*4),B,B,Qe,ce);let t=-1;function e(){const{version:f}=J.lampField.value,{x:s,y:m}=J.lampCorner.value;t===f||!ne.points||(t=f,qt(l.image.data,s,m,ne.points,ne.count),l.needsUpdate=!0)}const n={frame:{value:null},depths:{value:null},scene:{value:h.texture},sourceScale:{value:new U},size:{value:new U},rayScale:{value:new U},rayOrigin:{value:new $},depthScale:{value:new U},lens:{value:new Ie},toWorld:{value:new et},up:{value:new $},eyeAt:{value:new $},skyLow:{value:new $},skyHigh:{value:new $},lamps:W.lampMix,lampCorner:J.lampCorner,lampHead:{value:l}},a=f=>{const s=new ee(c,new Q({vertexShader:It,fragmentShader:f,uniforms:n,depthTest:!1,depthWrite:!1}));return s.frustumCulled=!1,s},o=a(Wt),i=a(Ot);await He(u,[o,i],d,h);const p=[.024,.022,.028],v=W.dayMix;let x=0,g=!1;function k(f,s,m,y,F){if(!(H.roadFilm.value>0)||!m.depthTexture||(g=!g&&performance.now()-x<40))return;const A=Math.min(it?.5:.75,$t/y),w=Math.ceil(y*A),M=Math.ceil(F*A);h.setSize(w,M),r.setSize(w,M),W.lampMix.value>0&&e(),n.frame.value=m.texture,n.depths.value=m.depthTexture,n.sourceScale.value.set(y/m.width,F/m.height),n.size.value.set(w,M);const b=s.projectionMatrixInverse.elements;n.rayScale.value.set(b[0],b[5]),n.rayOrigin.value.set(b[12],b[13],b[14]),n.depthScale.value.set(b[11],b[15]),n.lens.value.copy(s.projectionMatrix),n.toWorld.value.setFromMatrix4(s.matrixWorld),n.eyeAt.value.setFromMatrixPosition(s.matrixWorld);const z=s.matrixWorldInverse.elements;n.up.value.set(z[4],z[5],z[6]);const C=W.skyAway.value,O=W.skyZenith.value,q=v.value,T=(S,L,N)=>S.set(...[0,1,2].map(V=>p[V]+((L[V]*N)**2-p[V])*q));T(n.skyLow.value,C,1),T(n.skyHigh.value,[0,1,2].map(S=>.5*(C[S]+O[S])),1);const I=f.getRenderTarget();f.setRenderTarget(h),f.render(o,d),f.setRenderTarget(r),f.render(i,d),f.setRenderTarget(I),H.wetImage.value=r.texture,me.seenImage.value=h.texture,H.wetClip.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),H.wetShow.value=1,x=performance.now()}return k.expire=f=>{f-x>400&&(H.wetShow.value=0)},k.dispose=()=>{H.wetShow.value=0,H.wetImage.value=null,h.dispose(),r.dispose()},k}const Pe=44,Bt=1800*1e3,Be=(u,h,r)=>Math.min(r,Math.max(h,u)),he=2*Math.PI,Ut={x:0,y:0,z:0};function _t(u,h,r,d,c,l){const t=l?l.rate:ht(u,r,d,c);if(!Number.isFinite(t)||t<=0)return null;const e=h&&h.time<=c&&c-h.time<=Bt,n=l??(e?h:null),{t2m:a,ws_10min:o,wd_10min:i}=n||{},p=Number.isFinite(o)&&o>0&&Number.isFinite(i)&&i>=0&&i<=360?Math.min(o,25):0,v=p?i*he/360:0,x=Number.isFinite(a)?Be((2-a)/3,0,1):0;return{rate:t,snow:x,windX:-Math.sin(v)*p,windZ:Math.cos(v)*p,source:l?"Preview":"Radar",hasStation:!!e&&!l}}function la(u,h,r,d=Date.now(),c=null){const l=Ne(r.z),t=Xe(r.x);return _t(u,h,l,t,d,c)}function jt(u){return Number.isFinite(u)&&u>0?Math.min(1,Math.sqrt(u/10)):0}const Vt=`
attribute vec4 seed;
uniform sampler2D coverMap,seenImage,houseTops,lampField;
uniform highp sampler3D airLight;
uniform vec3 houseFrame;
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
${Te}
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
 // Eddies as wide as a street carry whole swarms of flakes along.
 vec2 eddy=(relative.xz+cameraPosition.xz)*.41+relative.y*.23+cameraPosition.y*.23;
 relative.xz+=snow*(.22+.035*length(wind))*vec2(sin(eddy.y+flurry),cos(eddy.x-flurry));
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
 // The map of the stops is small. Further out the houses of the city light count.
 if(houseFrame.z>0.0)roof=max(roof,textureLod(houseTops,(world.xz-houseFrame.xy)*houseFrame.z,0.0).r);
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
 float radius=clamp(width,mix(0.75,1.15,snow),mix(1.8,viewport.y*0.0055,snow));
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
 // Between the lamps a flake is as dark as the night.
 color*=1.0-.38*lamps*airSpan.z;
 // Against the light of the street behind it a drop is hardly brighter. What
 // makes it visible is the sky or the lamp that it bends towards the eye.
 if(snow<.5&&seenReady>0.){
   vec3 behind=sqrt(textureLod(seenImage,clip.xy/clip.w*.5+.5,4.).rgb);
   color=mix(color,behind*1.45+.05,.35+.35*lamps);
 }
 // In their light it shines. Without the volume of lamp-air.js only the nearest counts.
 if(airSpan.z>0.0)color+=mix(.55,.8,snow)*textureLod(airLight,vec3(clip.xy/clip.w*.5+.5,airSlice(length(relative))),0.0).rgb;
 else if(lamps>0.0){
   vec2 uv=(world.xz-lampCorner)/384.0;
   vec4 s=max(abs(uv.x-0.5),abs(uv.y-0.5))<0.49?texture2D(lampField,uv):vec4(0.0);
   if(s.a>0.014){
     vec3 at=s.rgb/s.a;
     vec3 toLamp=vec3((at.x-0.5)*36.0,at.z*128.0-10.0-world.y,(at.y-0.5)*36.0);
     float cone=s.a*smoothstep(-0.3,0.9,toLamp.y/max(0.3,length(toLamp)))/(0.45+0.018*dot(toLamp,toLamp));
     float through=0.55+0.9*pow(max(0.0,dot(ray,normalize(toLamp))),3.0);
     color+=lamps*vec3(1.0,0.72,0.42)*min(1.6,cone*through);
   }
 }
 float opacity=mix(0.46+.12*lamps,0.95,snow)*min(1.0,width/radius)*(1.0-0.62*blur);
 // One that catches no light covers nothing of the bright street behind it.
 opacity*=mix(1.0,smoothstep(.05,.55,max(color.r,max(color.g,color.b))),lamps*snow*airSpan.z);
 tint=vec4(color,opacity*alpha*brightness*densityAlpha);
}
`,Rt=new $,Ht=`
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
`;function Nt({compact:u=!1,noise:h=null}={}){const r=u?9e3:6e4,d=new ve;d.setIndex([0,1,2,2,1,3]),d.setAttribute("position",new j([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const c=new Float32Array(r*4);let l=1538088685;for(let f=0;f<c.length;f++)l=Math.imul(l,1664525)+1013904223>>>0,c[f]=(l>>>8)/16777216;d.setAttribute("seed",new xe(c,4));const t=gt(),e={coverMap:{value:t.texture},coverOrigin:{value:t.origin},lamps:W.lampMix,...J,houseTops:{value:null},houseFrame:{value:new $},...De,...me};for(const f of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion"])e[f]={value:0};for(const f of["wind","drift","viewport"])e[f]={value:new U};e.shade={value:new $},e.cabinBox={value:new qe(0,0,0,0)},e.forwardDir={value:new U};const n=new Q({defines:{MOVES:1},uniforms:e,vertexShader:Vt,fragmentShader:Ht,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:re,forceSinglePass:!0}),a=new ee(d,n);a.name="Local precipitation",a.frustumCulled=!1,a.visible=!1,a.renderOrder=899;const o=Mt(u,t,e.viewport);a.add(o.mesh);const i=h&&kt(h);i&&a.add(i.mesh);let p,v=null,x=!1;function g(f,s,m,y,F,{indoor:A=!1,cabin:w=null,day:M=!0,eye:b=Ut,air:z}={}){const C=jt(s==null?void 0:s.rate);if(a.visible=!1,x||A||!(C>0)||!(F>=0&&F<180)||!(m>0&&y>0)||!Number.isFinite(f))return p=void 0,vt();const O=p===void 0||f<p||v!==s.source,q=O?0:(f-p)*.001;v=s.source,p=f;const T=e.wind.value,I=e.drift.value,S=O?1:1-Math.exp(-q*.5);if(T.x+=(s.windX-T.x)*S,T.y+=(s.windZ-T.y)*S,I.x=(I.x+T.x*q)%Pe,I.y=(I.y+T.y*q)%Pe,e.viewport.value.set(m,y),e.cycle.value=f%44e3/44e3,e.flurry.value=he*(f%8e3)/8e3,e.mixSnow.value+=(s.snow-e.mixSnow.value)*S,w){const D=Re[w.mode];if(!D||!Number.isFinite(w.angle)||!Number.isFinite(w.x)||!Number.isFinite(w.z))return!1;const _=w.angle*he/360;e.forwardDir.value.set(Math.sin(_),-Math.cos(_)),e.cabinBox.value.set(w.x,w.z,D.length*.5+.25,D.width*.5+.25)}else e.cabinBox.value.z=0;e.exclusion.value=w?1.15:.65,e.brightness.value=(M?1:.8)*Be((180-F)/75,0,1);const[L,N,V]=W.skyLight.value,X=W.dayMix.value;if(e.shade.value.set(.52+(Math.min(1,L)-.52)*X,.58+(Math.min(1,N)-.58)*X,.72+(Math.min(1,V)-.72)*X),s.snow){const D=.3*e.shade.value.x+.55*e.shade.value.y+.15*e.shade.value.z;e.shade.value.lerp(Rt.set(D,D,D*1.03),Math.min(1,1.5*s.snow))}e.densityAlpha.value=Math.min(1,C/.09),d.instanceCount=Math.ceil(r*Math.min(1,Math.max(.09,C*(1+.4*s.snow)))),o.update(f,C*(1-s.snow),e.brightness.value,F,b),i==null||i.update(f,C*(1-s.snow),T,e.shade.value,F);const Z=Ze();if(Z){const{x:D,z:_,size:te}=Z.frame;e.houseTops.value=Z.city,e.houseFrame.value.set(D,_,1/te)}else e.houseFrame.value.z=0;return z&&xt(z.renderer,z.view,{...z,gather:!Ve(),thick:C*(.01+.034*s.snow)*e.brightness.value}),a.visible=!0,!0}function k(){x||(x=!0,a.visible=!1,a.removeFromParent(),o.dispose(),i==null||i.dispose(),t.ground.dispose(),t.texture.dispose(),d.dispose(),n.dispose())}return{mesh:a,update:g,dispose:k,cover:t}}function ca({compact:u,noise:h,heightAt:r,roofAt:d}){const c=[];for(const{mesh:l}of[Nt({compact:u,noise:h}),Lt(u,r,d),Dt(u,d)])l.traverse(t=>{t.material&&c.push(t)});return c}function ua(u,{mesh:h},r,d){mt(u);const c=[];return h.traverse(l=>c.push(l)),je(u,c,r,1,d)}export{la as atEye,_t as conditions,jt as density,ua as linkRain,Nt as precipitation,ca as rainSamples,vt as rest,Lt as tyreSpray,Dt as umbrellas,na as wetMirror};
