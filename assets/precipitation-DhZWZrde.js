import{c as we,n as ge,p as Me}from"./fleet-buffers-BlZl0uUR.js";import{r as G,g as be,e as ze,d as Se}from"./surface-6ZDxenCH.js";import{az as Fe,bc as Ae,aj as Pe,a9 as j,cw as ue,an as L,a8 as fe,g as ce,ac as de,ch as he,cx as H,cy as Ce,cg as De,cz as ke,D as pe,C as Be,M as Ie,aa as Ne,cA as Y,V as Ue}from"./core-BUJlJlbb.js";import{q as R}from"./index-B1F3-yNQ.js";import{i as Te}from"./fmi-weather-BDdzkaLG.js";import"/hsl-3d/assets/data-d52cd71bd946897896d005d0.js";import"./three-2Fxn8Uml.js";import"./carriage-materials-89tyif0Y.js";const qe=[],{roof:q}=R,me=q.halfLength*4+.25,ve=q.halfDepth*4+.25,I=Math.ceil(Math.hypot(me,ve)),P=128;function Xe(){const d=new Float32Array(P*P),p=new Fe(d,P,P,Ae,Pe),o=new j,m=[];let c=-1/0,f;function e(i,n,t,r=qe){if(f===r&&i>=c&&i-c<500&&Math.abs(n.x-o.x-16)<4&&Math.abs(n.z-o.y-16)<4)return;f=r,c=i;const w=2*Math.round(n.x/2)-16,v=2*Math.round(n.z/2)-16;o.set(w,v);for(let a=0;a<P;a+=8){for(let s=0;s<P;s+=8){const h=t(w+s/4+1,v+a/4+1,!0),x=a*P+s;d.fill(Number.isFinite(h)?h:-1e3,x,x+8)}for(let s=1;s<8;s++)d.copyWithin((a+s)*P,a*P,(a+1)*P)}m.length=0;for(const a of r){const s=(a.x-w)*4-.5,h=(a.z-v)*4-.5;if(s<-I||h<-I||s>P+I||h>P+I)continue;const x=a.base+q.top;t(a.x,a.z,!0)<=x&&m.push(a);for(let M=Math.max(0,Math.ceil(h-I));M<P&&M<=h+I;M++)for(let g=Math.max(0,Math.ceil(s-I));g<P&&g<=s+I;g++){const u=(g-s)*a.c+(M-h)*a.s,b=(M-h)*a.c-(g-s)*a.s;if(Math.abs(u)>me||Math.abs(b)>ve)continue;const C=M*P+g;d[C]=Math.max(d[C],x)}}p.needsUpdate=!0}function l(i,n,t){const r=i.position,w=i.matrixWorld.elements;let v=0,a=0;for(const s of m){const h=s.x-r.x,x=s.z-r.z,M=Math.max(0,Math.abs(h*s.c+x*s.s)-q.halfLength),g=Math.max(0,Math.abs(x*s.c-h*s.s)-q.halfDepth),u=Math.hypot(M,g,r.y-s.base-q.top),b=Math.max(0,1-u/10)**2;b<=v||(v=b,a=(h*w[0]+x*w[2])/Math.sqrt(7+h*h+x*x))}t.rain[0]=.105*n*(1-.55*v),t.patter[0]=.16*n*v,t.patter[1]=a}return{texture:p,origin:o,refresh:e,sound:l}}const Le=G.halfTrack*G.widthScale,Ve=`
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
}`,Ze=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function ot(d,p,o,m=we){const c=d?24:48,f=d?24:36,e=d?42:66,l=new ue,i=[],n=[],t=[];let r=211;const w=()=>((r=Math.imul(r,1664525)+1013904223>>>0)>>>8)/16777216;for(let S=0;S<f;S++){const y=S*4;t.push(y,y+1,y+2,y+2,y+1,y+3),i.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const z=w(),B=w(),D=2.2+Math.floor(w()*96)/60;for(let k=0;k<4;k++)n.push(S/f,z,B,D)}l.setIndex(t),l.setAttribute("position",new L(i,3)),l.setAttribute("seed",new L(n,4));function v(S,y=4){const z=new he(new Float32Array(c*y),y);return z.setUsage(H),l.setAttribute(S,z),z}const a=v("patchSpeed"),s=v("direction"),h=v("sprayPattern",2),x={seconds:{value:0},wind:{value:new j},tint:{value:new ce}},M=new fe({vertexShader:Ve,fragmentShader:Ze,uniforms:x,transparent:!0,depthWrite:!1}),g=new de(l,M);g.name="Tyre spray",g.frustumCulled=g.visible=!1,l.instanceCount=0;let u=0;const b=new Ce(new ce,7);function C(S,y,z,B,D,k,O){if(S)for(let X=0;X<S.length&&u<c;X++){const F=S[X],A=y?m[F.mode]:void 0;if(y&&(!(A!=null&&A.hasTyres)||!ge(F.mode,F.id,k,O))||!(F.speed>1.7)||!Number.isFinite(F.speed))continue;const{x:J,z:K}=F,Q=(J-z.x)**2+(K-z.z)**2;if(Q>=e*e)continue;const ee=A?F.angle*Math.PI/180:0,V=A?Math.sin(ee):F.dx,Z=A?-Math.cos(ee):F.dz;if(!Number.isFinite(V+Z))continue;const te=A?A.rearAxle:-G.rear*be(F.shape),_=J-te*V,W=K-te*Z,$=p(_,W);if(b.center.set(_,$,W),!B.intersectsSphere(b)||o(_,W,!0)>$+1.5)continue;const oe=Math.sqrt(Q+(z.y-$)**2);if(oe>=e)continue;const ae=Math.min(22,F.speed),ne=D*Math.min(1,(ae-1.7)/8)*Math.min(1,(e-oe)/14)*(A?1:F.alpha);if(!(ne>.01))continue;const se=A?A.wheelHalfTrack:Le,ye=A?1.25:.1+.8*F.paint;for(let T=-1;T<=1;T+=2){const ie=_-Z*T*se,re=W+V*T*se;a.setXYZW(u,ie,p(ie,re)+.065,re,ae),s.setXYZW(u,V,Z,T,ne),h.setXY(u++,ye+T*.08,A?1:0)}}}function N(S,y,z,B,D,{view:k,cars:O,actors:X,filter:F,pinned:A}){u=0,C(X,!0,D,k,z,F,A),C(O,!1,D,k,z),l.instanceCount=u,g.visible=u>0,u&&(a.needsUpdate=s.needsUpdate=h.needsUpdate=!0,x.seconds.value=S%6e4/1e3,x.wind.value.set(y.windX,y.windZ),x.tint.value.set(.79,.86,.92).multiplyScalar(B?1:.56))}return{mesh:g,update:N,dispose(){g.removeFromParent(),l.dispose(),M.dispose()}}}const U=[-1,-.18,1.24,.235],_e=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function We(){const d=[],p=[];function o(e,l,i,n){d.push(...e,...l,...i);for(let t=0;t<3;t++)p.push(n,n,n)}function m(e,l,i,n,t){o(e,l,i,t),o(e,i,n,t)}function c(e,l,i){const n=e*Math.PI/8;return[Math.sin(n)*l,i,Math.cos(n)*l]}for(let e=0;e<16;e++){const l=.77+.14*Math.cos(e*Math.PI/8)+.045*(e%2),i=r=>c(r,r%2?.477:.512,r%2?.665:.636),n=r=>c(r,.327,.812);o([0,.87,0],n(e),n(e+1),l+.15),m(n(e),i(e),i(e+1),n(e+1),l);const t=r=>c(r,r%2?.477:.512,r%2?.655:.626);m(i(e),t(e),t(e+1),i(e+1),.29),e%2===0&&m(c(e-.035,.51,.637),c(e+.035,.51,.637),c(e+.05,.326,.814),c(e-.05,.326,.814),.44)}for(let e=0;e<16;e+=4)for(const[l,i,n]of[[-.08,.069,.021],[.069,.909,.008]])m(c(e,n,l),c(e+4,n,l),c(e+4,n,i),c(e,n,i),.21);const f=new Ne;return f.setAttribute("position",new L(d,3)),f.setAttribute("color",new L(p,3)),f.rotateX(-.168),f.rotateZ(-.125),f}function at(d,p){const o=new De(We(),new ke({vertexColors:!0,side:pe}),d?48:96);o.name="Rain umbrellas",o.frustumCulled=o.visible=!1,o.instanceMatrix.setUsage(H);const m=_e.map(t=>new Be(t)),c=new Ie;o.setColorAt(0,m[0]),o.instanceColor.setUsage(H);let f;function e(t,r){f=.76*t,o.material.color.setScalar(.23+.77*r),o.count=0,o.visible=!1}function l(t,r,w,v,a){const s=Math.sqrt((t.px-a.x)**2+(t.pz-a.z)**2+Math.max(r-a.y,a.y-r-1.9,0)**2);if(s>105||t.locked||t.seated||t.riding||t.seller||t.grip||t.market||t.attendance*73.37%1>=f||o.count>=o.instanceMatrix.count||s<1.42||p(t.px,t.pz,!0)>r+1.6)return;if(t.shelters&&t.raise<=.42)for(const b of t.shelters){const C=t.px-b.x,N=t.pz-b.z;if(Math.abs(C*b.c+N*b.s)<R.umbrella.halfLength&&Math.abs(N*b.c-C*b.s)<R.umbrella.halfDepth)return}const h=t.phase*2*Math.PI,x=-.078*Math.cos(h)*t.walk*Y.smoothstep(U[2],.97,1.44),M=U[1]+.018*Math.sin(h)*t.walk+x*U[3],g=U[3]-x*U[1],u=Y.smoothstep(s,1.42,2.24)*(1-Y.smoothstep(s,85,105));return c.set(w*u,0,v*u,t.px+w*M+v*g,0,t.size*u,0,r+(U[2]+t.lift-.018)*t.size,-v*u,0,w*u,t.pz-v*M+w*g,0,0,0,1),o.setMatrixAt(o.count,c),o.setColorAt(o.count++,m[Math.floor(t.attendance*271)%m.length]),U}function i(){o.count&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0,o.visible=!0)}function n(){o.removeFromParent(),o.dispose(),o.geometry.dispose(),o.material.dispose()}return{mesh:o,begin:e,carry:l,finish:i,dispose:n}}const le=22,je=1800*1e3,xe=(d,p,o)=>Math.min(o,Math.max(p,d)),E=2*Math.PI;function Oe(d,p,o,m,c,f){const e=f?f.rate:Te(d,o,m,c);if(!Number.isFinite(e)||e<=0)return null;const l=p&&p.time<=c&&c-p.time<=je,i=f??(l?p:null),{t2m:n,ws_10min:t,wd_10min:r}=i||{},w=Number.isFinite(t)&&t>0&&Number.isFinite(r)&&r>=0&&r<=360?Math.min(t,25):0,v=w?r*E/360:0,a=Number.isFinite(n)?xe((2-n)/3,0,1):0;return{rate:e,snow:a,windX:-Math.sin(v)*w,windZ:Math.cos(v)*w,source:f?"Preview":"Radar",hasStation:!!l&&!f}}function nt(d,p,o,m=Date.now(),c=null){const f=ze(o.z),e=Se(o.x);return Oe(d,p,f,e,m,c)}function $e(d){return Number.isFinite(d)&&d>0?Math.min(1,Math.sqrt(d/10)):0}const Ye=`
attribute vec4 seed;
uniform sampler2D coverMap;
uniform vec2 coverOrigin;
uniform vec2 wind;
uniform vec2 drift;
uniform vec2 viewport;
uniform float cycle;
uniform float flurry;
uniform float mixSnow;
uniform float brightness;
uniform float densityAlpha;
uniform float exclusion;
uniform float shade;
uniform vec4 cabinBox;
uniform vec2 forwardDir;
varying vec3 particle;
varying vec4 tint;

void main(){
 float snow=1.0-step(mixSnow,seed.w);
 float variant=fract(seed.w*93.71);
 float size=fract(seed.w*19.07);
 // Integer cycle counts make a 44 second phase reset continuous. The
 // resulting speeds are 5–9 m/s for drops and 0.5–1.5 m/s for flakes.
 float cycles=mix(10.0+floor(variant*9.0),1.0+floor(variant*3.0),snow);
 vec3 delta=seed.xyz*22.0+vec3(drift.x,-22.0*fract(cycle*cycles),drift.y);
 if(snow>0.5){
   float phase=flurry*(1.0+floor(variant*3.0))+seed.x*6.2831853;
   delta.xz+=vec2(sin(phase),cos(phase+seed.z*6.2831853))*0.22;
 }
 vec3 relative=mod(delta-cameraPosition+11.0,22.0)-11.0;
 vec3 eye=mat3(viewMatrix)*relative;
 float r2=dot(relative,relative);
 float nearFalloff=smoothstep(exclusion*exclusion,(exclusion+0.75)*(exclusion+0.75),r2);
 if(cabinBox.z>0.0){
   vec2 offsetFromVehicle=relative.xz+cameraPosition.xz-cabinBox.xy;
   vec2 localXZ=vec2(dot(offsetFromVehicle,forwardDir),dot(offsetFromVehicle,vec2(-forwardDir.y,forwardDir.x)));
   vec2 beyond=abs(localXZ)-cabinBox.zw;
   nearFalloff*=smoothstep(0.0,0.3,max(beyond.x,beyond.y));
 }
 float alpha=nearFalloff*(1.0-smoothstep(49.0,119.0,r2));
 vec3 world=relative+cameraPosition;
 float roof=texture2D(coverMap,(world.xz-coverOrigin)/32.0).r;
 if(eye.z> -0.22 || alpha<=0.0 || world.y<roof+0.07) {
   gl_Position=vec4(2.0,2.0,2.0,1.0);
   particle=vec3(0.0);tint=vec4(0.0);return;
 }
 vec4 clip=projectionMatrix*vec4(eye,1.0);
 // Project velocity into the image plane, including foreshortening
 // along the viewing direction. Preserve off-centre camera projections.
 vec3 velocity=mat3(viewMatrix)*vec3(wind.x,-cycles*0.5,wind.y);
 vec2 pixels=0.5*viewport*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/(-eye.z);
 vec2 flow=(velocity.xy-velocity.z*eye.xy/eye.z)*pixels;
 float speed=length(flow);
 vec2 axis=speed>0.001 ? flow/speed : vec2(0.0,-1.0);
 vec2 sideAxis=vec2(-axis.y,axis.x);
 float width=mix(0.0015+size*0.0015,0.004+size*0.007,snow)*pixels.y;
 float radius=clamp(width,0.75,mix(1.7,4.0,snow));
 float halfLength=min(speed*mix(0.008,0.002,snow),mix(36.0,3.0,snow));
 vec2 local=position.xy*vec2(radius,halfLength+radius);
 vec2 offset=sideAxis*local.x+axis*local.y;
 clip.xy+=2.0*offset*clip.w/viewport;
 gl_Position=clip;
 particle=vec3(local/radius,halfLength/radius);
 vec3 color=mix(vec3(0.71,0.84,0.94),vec3(0.98,0.985,1.0),snow);
 float opacity=mix(0.48,0.88,snow)*min(1.0,width/radius);
 tint=vec4(color*shade,opacity*alpha*brightness*densityAlpha);
}
`,Ge=`
varying vec3 particle;
varying vec4 tint;
void main(){
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float edge=1.0-smoothstep(0.04,1.0,dot(d,d));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function st({compact:d=!1}={}){const p=d?2304:6144,o=new ue;o.setIndex([0,1,2,2,1,3]),o.setAttribute("position",new L([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const m=new Float32Array(p*4);let c=1538088685;for(let a=0;a<m.length;a++)c=Math.imul(c,1664525)+1013904223>>>0,m[a]=(c>>>8)/16777216;o.setAttribute("seed",new he(m,4));const f=Xe(),e={coverMap:{value:f.texture},coverOrigin:{value:f.origin}};for(const a of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion","shade"])e[a]={value:0};for(const a of["wind","drift","viewport"])e[a]={value:new j};e.cabinBox={value:new Ue(0,0,0,0)},e.forwardDir={value:new j};const l=new fe({uniforms:e,vertexShader:Ye,fragmentShader:Ge,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:pe,forceSinglePass:!0}),i=new de(o,l);i.name="Local precipitation",i.frustumCulled=!1,i.visible=!1,i.renderOrder=899;let n,t=null,r=!1;function w(a,s,h,x,M,{indoor:g=!1,cabin:u=null,day:b=!0}={}){const C=$e(s==null?void 0:s.rate);if(i.visible=!1,r||g||!(C>0)||!(M>=0&&M<180)||!(h>0&&x>0)||!Number.isFinite(a))return n=void 0,!1;const N=n===void 0||a<n||t!==s.source,S=N?0:(a-n)*.001;t=s.source,n=a;const y=e.wind.value,z=e.drift.value,B=N?1:1-Math.exp(-S*.5);if(y.x+=(s.windX-y.x)*B,y.y+=(s.windZ-y.y)*B,z.x=(z.x+y.x*S)%le,z.y=(z.y+y.y*S)%le,e.viewport.value.set(h,x),e.cycle.value=a%44e3/44e3,e.flurry.value=E*(a%8e3)/8e3,e.mixSnow.value+=(s.snow-e.mixSnow.value)*B,u){const D=Me[u.mode];if(!D||!Number.isFinite(u.angle)||!Number.isFinite(u.x)||!Number.isFinite(u.z))return!1;const k=u.angle*E/360;e.forwardDir.value.set(Math.sin(k),-Math.cos(k)),e.cabinBox.value.set(u.x,u.z,D.length*.5+.25,D.width*.5+.25)}else e.cabinBox.value.z=0;return e.exclusion.value=u?1.15:.65,e.brightness.value=(b?1:.62)*xe((180-M)/75,0,1),e.shade.value=b?1:.69,e.densityAlpha.value=Math.min(1,C/.09),o.instanceCount=Math.ceil(p*Math.max(.09,C)),i.visible=!0,!0}function v(){r||(r=!0,i.visible=!1,i.removeFromParent(),f.texture.dispose(),o.dispose(),l.dispose())}return{mesh:i,update:w,dispose:v,cover:f}}export{nt as atEye,Oe as conditions,$e as density,st as precipitation,ot as tyreSpray,at as umbrellas};
