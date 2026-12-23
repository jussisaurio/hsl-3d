import{c as Se,q as Pe,x as Ae}from"./fleet-buffers-BHxLg-nM.js";import{g as Ce,f as De}from"./street-strips-DtaqybPs.js";import{az as he,bc as me,aj as xe,a9 as O,ct as ee,an as _,ci as te,a8 as ae,D as oe,V as we,ac as se,g as H,cj as J,cg as Te,ck as qe,cF as Le,C as Ue,M as Be,aa as Ie,ch as ye}from"./core-bq6CZGIr.js";import{r as G,bJ as Ne,aZ as Ve,aY as _e}from"./index-sGnWjIk5.js";import{s as Z}from"./three-IEhsUcIu.js";import{l as be}from"./kauppatori-B4Rn5kxy.js";import{i as je}from"./fmi-weather-CQg0vwld.js";import{c as Xe,a as Ze,w as Oe}from"./surface-BG9W0aKo.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import"./carriage-materials-KurRai1H.js";const We=[],{roof:V}=G,Me=V.halfLength*4+.25,ze=V.halfDepth*4+.25,L=Math.ceil(Math.hypot(Me,ze)),C=128;function $e(){const d=new Float32Array(C*C),m=new he(d,C,C,me,xe),a=new O,x=[],c=new Float32Array(256),u=new he(c,16,16,me,xe);let e=-1/0,n;function l(o,p,g,w=We,i){if(n===w&&o>=e&&o-e<500&&Math.abs(p.x-a.x-16)<4&&Math.abs(p.z-a.y-16)<4)return;n=w,e=o;const h=2*Math.round(p.x/2)-16,S=2*Math.round(p.z/2)-16;if(a.set(h,S),i){for(let s=0;s<256;s++)c[s]=i(h+2*(s&15)+1,S+2*(s>>4)+1);u.needsUpdate=!0}for(let s=0;s<C;s+=8){for(let f=0;f<C;f+=8){const v=g(h+f/4+1,S+s/4+1,!0),y=s*C+f;d.fill(Number.isFinite(v)?v:-1e3,y,y+8)}for(let f=1;f<8;f++)d.copyWithin((s+f)*C,s*C,(s+1)*C)}x.length=0;for(const s of w){const f=(s.x-h)*4-.5,v=(s.z-S)*4-.5;if(f<-L||v<-L||f>C+L||v>C+L)continue;const y=s.base+V.top;g(s.x,s.z,!0)<=y&&x.push(s);for(let M=Math.max(0,Math.ceil(v-L));M<C&&M<=v+L;M++)for(let A=Math.max(0,Math.ceil(f-L));A<C&&A<=f+L;A++){const b=(A-f)*s.c+(M-v)*s.s,z=(M-v)*s.c-(A-f)*s.s;if(Math.abs(b)>Me||Math.abs(z)>ze)continue;const k=M*C+A;d[k]=Math.max(d[k],y)}}m.needsUpdate=!0}function r(o,p,g){const w=o.position,i=o.matrixWorld.elements;let h=0,S=0;for(const s of x){const f=s.x-w.x,v=s.z-w.z,y=Math.max(0,Math.abs(f*s.c+v*s.s)-V.halfLength),M=Math.max(0,Math.abs(v*s.c-f*s.s)-V.halfDepth),A=Math.hypot(y,M,w.y-s.base-V.top),b=Math.max(0,1-A/10)**2;b<=h||(h=b,S=(f*i[0]+v*i[2])/Math.sqrt(7+f*f+v*v))}g.rain[0]=.105*p*(1-.55*h),g.patter[0]=.16*p*h,g.patter[1]=S}function t(o){let p=900,g;for(const w of x){const i=(w.x-o.x)**2+(w.z-o.z)**2;i<p&&(p=i,g=w)}return g}return{texture:m,ground:u,origin:a,refresh:l,sound:r,nearest:t}}const{roof:K}=G,Ye=`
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
   vec2 q=vec2(along*${K.halfLength.toFixed(3)},side*${K.halfDepth.toFixed(3)});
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
     alpha*=(1.-life)*(1.-life)*.75;
     p.xz+=card*size;
   }else{
     float hop=min(1.,life*2.6);
     if(hop>=1.)return;
     size=vec2(.022+.030*hop,.012+.050*hop*(1.-.5*hop));
     p.y+=size.y;
     alpha*=(1.-hop)*.62;
   }
 }
 vec4 eye=viewMatrix*vec4(p,1.);
 if(kind>.5)eye.xy+=card*size;
 gl_Position=projectionMatrix*eye;
 shape=vec4(card,kind,life);
 vec3 light=mix(vec3(.30,.36,.48),vec3(.80,.87,.93),day);
 if(lamps>0.){
   vec2 uv=(p.xz-lampCorner)/384.;
   float a=max(abs(uv.x-.5),abs(uv.y-.5))<.49?texture2D(lampField,uv).a:0.;
   light+=lamps*a*vec3(1.,.70,.40);
 }
 tint=vec4(light,alpha*power);
}`,Re=`
varying vec4 shape;
varying vec4 tint;
void main(){
 vec2 p=shape.xy;
 float r=length(p),a;
 if(shape.z<.5){
   float w=max(.10,fwidth(r)*1.2);
   a=(1.-smoothstep(0.,w,abs(r-.86)))+.5*(1.-smoothstep(0.,w,abs(r-.50)))*step(shape.w,.6);
 }else if(shape.z<1.5){
   // Three droplets thrown off a widening crown.
   p.x=abs(p.x);
   a=1.-smoothstep(.10,.26,min(length(p-vec2(.66,.05)),length(p-vec2(.0,.62))));
 }else a=1.-smoothstep(.35,1.,r);
 gl_FragColor=vec4(tint.rgb,tint.a*a);
}`;function Ge(d,m,a){const x=d?420:1100,c=new ee;c.setIndex([0,1,2,2,1,3]),c.setAttribute("position",new _([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const u=new Float32Array(x*4);let e=49734321;for(let t=0;t<u.length;t++)e=Math.imul(e,1664525)+1013904223>>>0,u[t]=(e>>>8)/16777216;c.setAttribute("seed",new te(u,4));const n={coverMap:{value:m.texture},coverOrigin:{value:m.origin},groundMap:{value:m.ground},viewport:a,...be,lamps:Z.lampMix,day:Z.dayMix,seconds:{value:0},power:{value:0},eave:{value:new we(0,0,0,-1e3)},eaveTurn:{value:new O(1,0)}},l=new ae({uniforms:n,vertexShader:Ye,fragmentShader:Re,transparent:!0,depthWrite:!1,side:oe,forceSinglePass:!0}),r=new se(c,l);return r.name="Rain on the ground",r.frustumCulled=!1,{mesh:r,update(t,o,p,g,w){if(r.visible=o>0&&g<22,!r.visible)return;n.seconds.value=t*.001%3600,n.power.value=p*Math.min(1,o*2.2),c.instanceCount=Math.ceil(x*Math.min(1,.25+o));const i=m.nearest(w);n.eave.value.w=-1e3,i&&(n.eave.value.set(i.x,i.z,i.base+K.top-.06,i.base+.02),n.eaveTurn.value.set(i.c,i.s))},dispose(){l.dispose(),c.dispose()}}}const Ee=`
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
}`,He=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function ht(d,m,a,x=Se){const c=d?24:48,u=d?24:36,e=d?42:66,n=new ee,l=[],r=[],t=[];let o=211;const p=()=>((o=Math.imul(o,1664525)+1013904223>>>0)>>>8)/16777216;for(let b=0;b<u;b++){const z=b*4;t.push(z,z+1,z+2,z+2,z+1,z+3),l.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const k=p(),D=p(),T=2.2+Math.floor(p()*96)/60;for(let q=0;q<4;q++)r.push(b/u,k,D,T)}n.setIndex(t),n.setAttribute("position",new _(l,3)),n.setAttribute("seed",new _(r,4));function g(b,z=4){const k=new te(new Float32Array(c*z),z);return k.setUsage(J),n.setAttribute(b,k),k}const w=g("patchSpeed"),i=g("direction"),h=g("sprayPattern",2),S={seconds:{value:0},wind:{value:new O},tint:{value:new H}},s=new ae({vertexShader:Ee,fragmentShader:He,uniforms:S,transparent:!0,depthWrite:!1}),f=new se(n,s);f.name="Tyre spray",f.frustumCulled=f.visible=!1,n.instanceCount=0;let v=0;const y=new Te(new H,7);function M(b,z,k,D,T,q,j){if(b)for(let U=0;U<b.length&&v<c;U++){const P=b[U],F=z?x[P.mode]:void 0;if(z&&(!(F!=null&&F.hasTyres)||!Pe(P.mode,P.id,q,j))||!(P.speed>1.7)||!Number.isFinite(P.speed))continue;const{x:B,z:X}=P,ne=(B-k.x)**2+(X-k.z)**2;if(ne>=e*e)continue;const ie=F?P.angle*Math.PI/180:0,W=F?Math.sin(ie):P.dx,$=F?-Math.cos(ie):P.dz;if(!Number.isFinite(W+$))continue;const re=F?null:Xe[Ze(P.shape)],ce=F?F.rearAxle:-re.rear,Y=B-ce*W,R=X-ce*$,E=m(Y,R);if(y.center.set(Y,E,R),!D.intersectsSphere(y)||a(Y,R,!0)>E+1.5)continue;const le=Math.sqrt(ne+(k.y-E)**2);if(le>=e)continue;const fe=Math.min(22,P.speed),ue=T*Math.min(1,(fe-1.7)/8)*Math.min(1,(e-le)/14)*(F?1:P.alpha);if(!(ue>.01))continue;const de=F?F.wheelHalfTrack:Oe(re),ke=F?1.25:.1+.8*P.paint;for(let I=-1;I<=1;I+=2){const pe=Y-$*I*de,ve=R+W*I*de;w.setXYZW(v,pe,m(pe,ve)+.065,ve,fe),i.setXYZW(v,W,$,I,ue),h.setXY(v++,ke+I*.08,F?1:0)}}}function A(b,z,k,D,T,{view:q,cars:j,actors:U,filter:P,pinned:F}){v=0,M(U,!0,T,q,k,P,F),M(j,!1,T,q,k),n.instanceCount=v,f.visible=v>0,v&&(w.needsUpdate=i.needsUpdate=h.needsUpdate=!0,S.seconds.value=b%6e4/1e3,S.wind.value.set(z.windX,z.windZ),S.tint.value.set(.79,.86,.92).multiplyScalar(D?1:.56))}return{mesh:f,update:A,dispose(){f.removeFromParent(),n.dispose(),s.dispose()}}}const N=[-1,-.18,1.24,.235],Je=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function Ke(){const d=[],m=[];function a(e,n,l,r){d.push(...e,...n,...l);for(let t=0;t<3;t++)m.push(r,r,r)}function x(e,n,l,r,t){a(e,n,l,t),a(e,l,r,t)}function c(e,n,l){const r=e*Math.PI/8;return[Math.sin(r)*n,l,Math.cos(r)*n]}for(let e=0;e<16;e++){const n=.77+.14*Math.cos(e*Math.PI/8)+.045*(e%2),l=o=>c(o,o%2?.477:.512,o%2?.665:.636),r=o=>c(o,.327,.812);a([0,.87,0],r(e),r(e+1),n+.15),x(r(e),l(e),l(e+1),r(e+1),n);const t=o=>c(o,o%2?.477:.512,o%2?.655:.626);x(l(e),t(e),t(e+1),l(e+1),.29),e%2===0&&x(c(e-.035,.51,.637),c(e+.035,.51,.637),c(e+.05,.326,.814),c(e-.05,.326,.814),.44)}for(let e=0;e<16;e+=4)for(const[n,l,r]of[[-.08,.069,.021],[.069,.909,.008]])x(c(e,r,n),c(e+4,r,n),c(e+4,r,l),c(e,r,l),.21);const u=new Ie;return u.setAttribute("position",new _(d,3)),u.setAttribute("color",new _(m,3)),u.rotateX(-.168),u.rotateZ(-.125),u}function mt(d,m){const a=new qe(Ke(),new Le({vertexColors:!0,side:oe}),d?48:96);a.name="Rain umbrellas",a.frustumCulled=a.visible=!1,a.instanceMatrix.setUsage(J);const x=Je.map(t=>new Ue(t)),c=new Be;a.setColorAt(0,x[0]),a.instanceColor.setUsage(J);let u;function e(t,o){u=.76*t,a.material.color.setScalar(.23+.77*o),a.count=0,a.visible=!1}function n(t,o,p,g,w,i=Ne.near){const h=Math.sqrt((t.px-w.x)**2+(t.pz-w.z)**2+Math.max(o-w.y,w.y-o-1.9,0)**2);if(h>105||t.locked||t.seated||t.riding||t.seller||t.grip||t.market||t.attendance*73.37%1>=u||a.count>=a.instanceMatrix.count||h<i+.6||m(t.px,t.pz,!0)>o+1.6)return;if(t.shelters&&t.raise<=.42)for(const M of t.shelters){const A=t.px-M.x,b=t.pz-M.z;if(Math.abs(A*M.c+b*M.s)<G.umbrella.halfLength&&Math.abs(b*M.c-A*M.s)<G.umbrella.halfDepth)return}const S=t.phase*2*Math.PI,s=-_e*Math.cos(S)*t.walk,f=N[1]+Ve*Math.sin(S)*t.walk+s*N[3],v=N[3]-s*N[1],y=ye.smoothstep(h,i+.6,i+1.1)*(1-ye.smoothstep(h,85,105));return c.set(p*y,0,g*y,t.px+p*f+g*v,0,t.size*y,0,o+(N[2]+t.lift-.018)*t.size,-g*y,0,p*y,t.pz-g*f+p*v,0,0,0,1),a.setMatrixAt(a.count,c),a.setColorAt(a.count++,x[Math.floor(t.attendance*271)%x.length]),N}function l(){a.count&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0,a.visible=!0)}function r(){a.removeFromParent(),a.dispose(),a.geometry.dispose(),a.material.dispose()}return{mesh:a,begin:e,carry:n,finish:l,dispose:r}}const ge=44,Qe=1800*1e3,Fe=(d,m,a)=>Math.min(a,Math.max(m,d)),Q=2*Math.PI,et={x:0,y:0,z:0};function tt(d,m,a,x,c,u){const e=u?u.rate:je(d,a,x,c);if(!Number.isFinite(e)||e<=0)return null;const n=m&&m.time<=c&&c-m.time<=Qe,l=u??(n?m:null),{t2m:r,ws_10min:t,wd_10min:o}=l||{},p=Number.isFinite(t)&&t>0&&Number.isFinite(o)&&o>=0&&o<=360?Math.min(t,25):0,g=p?o*Q/360:0,w=Number.isFinite(r)?Fe((2-r)/3,0,1):0;return{rate:e,snow:w,windX:-Math.sin(g)*p,windZ:Math.cos(g)*p,source:u?"Preview":"Radar",hasStation:!!n&&!u}}function xt(d,m,a,x=Date.now(),c=null){const u=Ce(a.z),e=De(a.x);return tt(d,m,u,e,x,c)}function at(d){return Number.isFinite(d)&&d>0?Math.min(1,Math.sqrt(d/10)):0}const ot=`
attribute vec4 seed;
uniform sampler2D coverMap,lampField;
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
 float opacity=mix(0.62,0.95,snow)*min(1.0,width/radius)*(1.0-0.62*blur);
 tint=vec4(color,opacity*alpha*brightness*densityAlpha);
}
`,st=`
varying vec4 particle;
varying vec4 tint;
void main(){
 float blur=particle.w;
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float r2=dot(d,d);
 float edge=(1.0-smoothstep(mix(0.10,0.55,blur),1.0,r2))*(1.0+0.35*blur*smoothstep(0.35,0.8,r2));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function yt({compact:d=!1}={}){const m=d?2304:6144,a=new ee;a.setIndex([0,1,2,2,1,3]),a.setAttribute("position",new _([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const x=new Float32Array(m*4);let c=1538088685;for(let i=0;i<x.length;i++)c=Math.imul(c,1664525)+1013904223>>>0,x[i]=(c>>>8)/16777216;a.setAttribute("seed",new te(x,4));const u=$e(),e={coverMap:{value:u.texture},coverOrigin:{value:u.origin},lamps:Z.lampMix,...be};for(const i of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion"])e[i]={value:0};for(const i of["wind","drift","viewport"])e[i]={value:new O};e.shade={value:new H},e.cabinBox={value:new we(0,0,0,0)},e.forwardDir={value:new O};const n=new ae({uniforms:e,vertexShader:ot,fragmentShader:st,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:oe,forceSinglePass:!0}),l=new se(a,n);l.name="Local precipitation",l.frustumCulled=!1,l.visible=!1,l.renderOrder=899;const r=Ge(d,u,e.viewport);l.add(r.mesh);let t,o=null,p=!1;function g(i,h,S,s,f,{indoor:v=!1,cabin:y=null,day:M=!0,eye:A=et}={}){const b=at(h==null?void 0:h.rate);if(l.visible=!1,p||v||!(b>0)||!(f>=0&&f<180)||!(S>0&&s>0)||!Number.isFinite(i))return t=void 0,!1;const z=t===void 0||i<t||o!==h.source,k=z?0:(i-t)*.001;o=h.source,t=i;const D=e.wind.value,T=e.drift.value,q=z?1:1-Math.exp(-k*.5);if(D.x+=(h.windX-D.x)*q,D.y+=(h.windZ-D.y)*q,T.x=(T.x+D.x*k)%ge,T.y=(T.y+D.y*k)%ge,e.viewport.value.set(S,s),e.cycle.value=i%44e3/44e3,e.flurry.value=Q*(i%8e3)/8e3,e.mixSnow.value+=(h.snow-e.mixSnow.value)*q,y){const B=Ae[y.mode];if(!B||!Number.isFinite(y.angle)||!Number.isFinite(y.x)||!Number.isFinite(y.z))return!1;const X=y.angle*Q/360;e.forwardDir.value.set(Math.sin(X),-Math.cos(X)),e.cabinBox.value.set(y.x,y.z,B.length*.5+.25,B.width*.5+.25)}else e.cabinBox.value.z=0;e.exclusion.value=y?1.15:.65,e.brightness.value=(M?1:.8)*Fe((180-f)/75,0,1);const[j,U,P]=Z.skyLight.value,F=Z.dayMix.value;return e.shade.value.set(.52+(Math.min(1,j)-.52)*F,.58+(Math.min(1,U)-.58)*F,.72+(Math.min(1,P)-.72)*F),e.densityAlpha.value=Math.min(1,b/.09),a.instanceCount=Math.ceil(m*Math.min(1,Math.max(.09,b*(1+.4*h.snow)))),r.update(i,b*(1-h.snow),e.brightness.value,f,A),l.visible=!0,!0}function w(){p||(p=!0,l.visible=!1,l.removeFromParent(),r.dispose(),u.ground.dispose(),u.texture.dispose(),a.dispose(),n.dispose())}return{mesh:l,update:g,dispose:w,cover:u}}export{xt as atEye,tt as conditions,at as density,yt as precipitation,ht as tyreSpray,mt as umbrellas};
