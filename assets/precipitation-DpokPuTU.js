import{az as ce,bc as le,aj as ue,a9 as V,cq as te,an as U,a8 as oe,g as Q,ac as ne,cf as se,cr as W,cs as fe,cg as de,cp as he,D as ae,C as pe,M as me,aa as ve,ct as T,V as xe}from"./core-p8pmgOef.js";import{E as ye}from"./index-DelMalMk.js";import{i as we}from"./fmi-weather-CGsTeMNQ.js";import"./three-DsUvJ50G.js";import"/hsl-3d/assets/data-1b7561eebd8802d15f487db5.js";import"./vehicle-model-DWGnDLwQ.js";const z=128;function Me(){const p=new Float32Array(z*z),x=new ce(p,z,z,le,ue),o=new V,m=[];let c=-1/0;function h(u,s,a){if(u>=c&&u-c<500&&Math.abs(s.x-o.x-16)<4&&Math.abs(s.z-o.y-16)<4)return;c=u;const t=2*Math.round(s.x/2)-16,r=2*Math.round(s.z/2)-16;o.set(t,r);for(let i=0;i<z;i+=8){for(let l=0;l<z;l+=8){const n=a(t+l/4+1,r+i/4+1,!0),f=i*z+l;p.fill(Number.isFinite(n)?n:-1e3,f,f+8)}for(let l=1;l<8;l++)p.copyWithin((i+l)*z,i*z,(i+1)*z)}m.length=0;for(const i of ye){const l=(i.x-t)*4-.5,n=(i.z-r)*4-.5;if(l<-10||n<-10||l>z+10||n>z+10)continue;const f=i.base+2.58;a(i.x,i.z,!0)<=f&&m.push(i);for(let y=Math.max(0,Math.ceil(n-10));y<z&&y<=n+10;y++)for(let w=Math.max(0,Math.ceil(l-10));w<z&&w<=l+10;w++){const M=(w-l)*i.c+(y-n)*i.s,P=(y-n)*i.c-(w-l)*i.s;if(Math.abs(M)>8.6||Math.abs(P)>3.1)continue;const v=y*z+w;p[v]=Math.max(p[v],f)}}x.needsUpdate=!0}function e(u,s,a){const t=u.position,r=u.matrixWorld.elements;let i=0,l=0;for(const n of m){const f=n.x-t.x,y=n.z-t.z,w=Math.max(0,Math.abs(f*n.c+y*n.s)-2.09),M=Math.max(0,Math.abs(y*n.c-f*n.s)-.71),P=Math.hypot(w,M,t.y-n.base-2.58),v=Math.max(0,1-P/10)**2;v<=i||(i=v,l=(f*r[0]+y*r[2])/Math.sqrt(7+f*f+y*y))}a.rain[0]=.105*s*(1-.55*i),a.patter[0]=.16*s*i,a.patter[1]=l}return{texture:x,origin:o,refresh:h,sound:e}}const ge=`
attribute vec4 patchSpeed;
attribute vec4 direction;
attribute vec4 seed;
uniform float seconds;
uniform vec2 wind;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float speed=patchSpeed.w;
  vec2 forward=direction.xy;
  vec2 outwards=vec2(-forward.y,forward.x)*sign(direction.z);
  float bus=step(1.,abs(direction.z));
  float power=smoothstep(1.7,13.,speed);
  // Buses have a long rear overhang. Turbulent mist hangs in the wake
  // longer than coarse drops thrown directly from the tread.
  float mist=step(.33,seed.y);
  float cycles=seed.w-bus*(.65+.35*mist);
  float t=fract(seconds*cycles+seed.x+abs(direction.z));
  float age=t/cycles;
  float behind=age*speed*(.62+.36*seed.z);
  float spread=age*(.36+power*1.65)*seed.y;
  vec3 p=patchSpeed.xyz;
  p.xz+=outwards*spread-forward*behind+wind*age*age*.17;
  p.y+=4.*t*(1.-t)*(.06+(.18+.21*seed.z)*power)*(1.+.31*bus);
  float radius=mix(.015+.018*t,.12+t*(.28+.18*seed.y),mist)*(1.+.22*bus);
  vec4 view=viewMatrix*vec4(p,1.);
  view.xy+=position.xy*radius;
  gl_Position=projectionMatrix*view;
  uvSpray=position.xy;
  alpha=direction.w*mix(.68,.24,mist)*smoothstep(.0,.13,t)*(1.-smoothstep(.5,1.,t))*smoothstep(.45,1.6,-view.z);
}`,be=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function Xe(p,x,o){const m=p?24:48,c=p?24:36,h=p?42:66,e=new te,u=[],s=[],a=[];let t=211;const r=()=>((t=Math.imul(t,1664525)+1013904223>>>0)>>>8)/16777216;for(let g=0;g<c;g++){const d=g*4;a.push(d,d+1,d+2,d+2,d+1,d+3),u.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const C=r(),D=r(),S=2.2+Math.floor(r()*96)/60;for(let F=0;F<4;F++)s.push(g/c,C,D,S)}e.setIndex(a),e.setAttribute("position",new U(u,3)),e.setAttribute("seed",new U(s,4));function i(g){const d=new se(new Float32Array(m*4),4);return d.setUsage(W),e.setAttribute(g,d),d}const l=i("patchSpeed"),n=i("direction"),f={seconds:{value:0},wind:{value:new V},tint:{value:new Q}},y=new oe({vertexShader:ge,fragmentShader:be,uniforms:f,transparent:!0,depthWrite:!1}),w=new ne(e,y);w.name="Tyre spray",w.frustumCulled=w.visible=!1,e.instanceCount=0;let M=0;const P=new fe(new Q,7);function v(g,d,C,D,S){if(g)for(let F=0;F<g.length&&M<m;F++){const b=g[F];if(d&&b.mode!=="bus"||!(b.speed>1.7)||!Number.isFinite(b.speed))continue;const{x:I,z:L}=b,O=(I-C.x)**2+(L-C.z)**2;if(O>=h*h)continue;const R=d?b.angle*Math.PI/180:0,k=d?Math.sin(R):b.dx,q=d?-Math.cos(R):b.dz;if(!Number.isFinite(k+q))continue;const $=d?3.86:1.4*(.91+.17*b.shape),X=I-$*k,Z=L-$*q,_=x(X,Z);if(P.center.set(X,_,Z),!D.intersectsSphere(P)||o(X,Z,!0)>_+1.5)continue;const E=Math.sqrt(O+(C.y-_)**2);if(E>=h)continue;const G=Math.min(22,b.speed),Y=S*Math.min(1,(G-1.7)/8)*Math.min(1,(h-E)/14)*(d?1:b.alpha);if(!(Y>.01))continue;const H=d?1.13:.77,re=d?1.25:.1+.8*b.paint;for(let N=-1;N<=1;N+=2){const J=X-q*N*H,K=Z+k*N*H;l.setXYZW(M,J,x(J,K)+.065,K,G),n.setXYZW(M++,k,q,N*(re+N*.08),Y)}}}function A(g,d,C,D,S,F,b,I){M=0,v(I,!0,S,F,C),v(b,!1,S,F,C),e.instanceCount=M,w.visible=M>0,M&&(l.needsUpdate=n.needsUpdate=!0,f.seconds.value=g%6e4/1e3,f.wind.value.set(d.windX,d.windZ),f.tint.value.set(.79,.86,.92).multiplyScalar(D?1:.56))}return{mesh:w,update:A,dispose(){w.removeFromParent(),e.dispose(),y.dispose()}}}const B=[-1,-.18,1.24,.235],ze=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function Fe(){const p=[],x=[];function o(e,u,s,a){p.push(...e,...u,...s);for(let t=0;t<3;t++)x.push(a,a,a)}function m(e,u,s,a,t){o(e,u,s,t),o(e,s,a,t)}function c(e,u,s){const a=e*Math.PI/8;return[Math.sin(a)*u,s,Math.cos(a)*u]}for(let e=0;e<16;e++){const u=.77+.14*Math.cos(e*Math.PI/8)+.045*(e%2),s=r=>c(r,r%2?.477:.512,r%2?.665:.636),a=r=>c(r,.327,.812);o([0,.87,0],a(e),a(e+1),u+.15),m(a(e),s(e),s(e+1),a(e+1),u);const t=r=>c(r,r%2?.477:.512,r%2?.655:.626);m(s(e),t(e),t(e+1),s(e+1),.29),e%2===0&&m(c(e-.035,.51,.637),c(e+.035,.51,.637),c(e+.05,.326,.814),c(e-.05,.326,.814),.44)}for(let e=0;e<16;e+=4)for(const[u,s,a]of[[-.08,.069,.021],[.069,.909,.008]])m(c(e,a,u),c(e+4,a,u),c(e+4,a,s),c(e,a,s),.21);const h=new ve;return h.setAttribute("position",new U(p,3)),h.setAttribute("color",new U(x,3)),h.rotateX(-.168),h.rotateZ(-.125),h}function Ze(p,x){const o=new de(Fe(),new he({vertexColors:!0,side:ae}),p?48:96);o.name="Rain umbrellas",o.frustumCulled=o.visible=!1,o.instanceMatrix.setUsage(W);const m=ze.map(t=>new pe(t)),c=new me;o.setColorAt(0,m[0]),o.instanceColor.setUsage(W);let h;function e(t,r){h=.76*t,o.material.color.setScalar(.23+.77*r),o.count=0,o.visible=!1}function u(t,r,i,l,n){const f=Math.sqrt((t.px-n.x)**2+(t.pz-n.z)**2+Math.max(r-n.y,n.y-r-1.9,0)**2);if(f>105||t.locked||t.seated||t.riding||t.seller||t.grip||t.market||t.attendance*73.37%1>=h||o.count>=o.instanceMatrix.count||f<1.42||x(t.px,t.pz,!0)>r+1.6)return;if(t.shelters&&t.raise<=.42)for(const A of t.shelters){const g=t.px-A.x,d=t.pz-A.z;if(Math.abs(g*A.c+d*A.s)<2.68&&Math.abs(d*A.c-g*A.s)<1.29)return}const y=t.phase*2*Math.PI,w=-.078*Math.cos(y)*t.walk*T.smoothstep(B[2],.97,1.44),M=B[1]+.018*Math.sin(y)*t.walk+w*B[3],P=B[3]-w*B[1],v=T.smoothstep(f,1.42,2.24)*(1-T.smoothstep(f,85,105));return c.set(i*v,0,l*v,t.px+i*M+l*P,0,t.size*v,0,r+(B[2]+t.lift-.018)*t.size,-l*v,0,i*v,t.pz-l*M+i*P,0,0,0,1),o.setMatrixAt(o.count,c),o.setColorAt(o.count++,m[Math.floor(t.attendance*271)%m.length]),B}function s(){o.count&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0,o.visible=!0)}function a(){o.removeFromParent(),o.dispose(),o.geometry.dispose(),o.material.dispose()}return{mesh:o,begin:e,carry:u,finish:s,dispose:a}}const ee=22,Se=1800*1e3,ie=(p,x,o)=>Math.min(o,Math.max(x,p)),j=2*Math.PI;function Ae(p,x,o,m,c,h){const e=h?h.rate:we(p,o,m,c);if(!Number.isFinite(e)||e<=0)return null;const u=x&&x.time<=c&&c-x.time<=Se,s=h??(u?x:null),{t2m:a,ws_10min:t,wd_10min:r}=s||{},i=Number.isFinite(t)&&t>0&&Number.isFinite(r)&&r>=0&&r<=360?Math.min(t,25):0,l=i?r*j/360:0,n=Number.isFinite(a)?ie((2-a)/3,0,1):0;return{rate:e,snow:n,windX:-Math.sin(l)*i,windZ:Math.cos(l)*i,source:h?"Preview":"Radar",hasStation:!!u&&!h}}function Ve(p,x,o,m=Date.now(),c=null){const h=Math.atan(Math.sinh(Math.PI*(1-(4742+o.z/1216)/8192)))*180/Math.PI,e=(o.x/1216+9327-8192)*360/16384;return Ae(p,x,h,e,m,c)}function Pe(p){return Number.isFinite(p)&&p>0?Math.min(1,Math.sqrt(p/10)):0}const Ce=`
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
`,De=`
varying vec3 particle;
varying vec4 tint;
void main(){
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float edge=1.0-smoothstep(0.04,1.0,dot(d,d));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function _e({compact:p=!1}={}){const x=p?2304:6144,o=new te;o.setIndex([0,1,2,2,1,3]),o.setAttribute("position",new U([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const m=new Float32Array(x*4);let c=1538088685;for(let n=0;n<m.length;n++)c=Math.imul(c,1664525)+1013904223>>>0,m[n]=(c>>>8)/16777216;o.setAttribute("seed",new se(m,4));const h=Me(),e={coverMap:{value:h.texture},coverOrigin:{value:h.origin}};for(const n of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion","shade"])e[n]={value:0};for(const n of["wind","drift","viewport"])e[n]={value:new V};e.cabinBox={value:new xe(0,0,0,0)},e.forwardDir={value:new V};const u=new oe({uniforms:e,vertexShader:Ce,fragmentShader:De,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ae,forceSinglePass:!0}),s=new ne(o,u);s.name="Local precipitation",s.frustumCulled=!1,s.visible=!1,s.renderOrder=899;let a,t=null,r=!1;function i(n,f,y,w,M,{indoor:P=!1,cabin:v=null,dimensions:A=null,day:g=!0}={}){const d=Pe(f==null?void 0:f.rate);if(s.visible=!1,r||P||!(d>0)||!(M>=0&&M<180)||!(y>0&&w>0)||!Number.isFinite(n))return a=void 0,!1;const C=a===void 0||n<a||t!==f.source,D=C?0:(n-a)*.001;t=f.source,a=n;const S=e.wind.value,F=e.drift.value,b=C?1:1-Math.exp(-D*.5);if(S.x+=(f.windX-S.x)*b,S.y+=(f.windZ-S.y)*b,F.x=(F.x+S.x*D)%ee,F.y=(F.y+S.y*D)%ee,e.viewport.value.set(y,w),e.cycle.value=n%44e3/44e3,e.flurry.value=j*(n%8e3)/8e3,e.mixSnow.value+=(f.snow-e.mixSnow.value)*b,v){if(!A||!Number.isFinite(v.angle)||!Number.isFinite(v.x)||!Number.isFinite(v.z))return!1;const I=v.angle*j/360;e.forwardDir.value.set(Math.sin(I),-Math.cos(I)),e.cabinBox.value.set(v.x,v.z,A[0]*.5+.25,A[1]*.5+.25)}else e.cabinBox.value.z=0;return e.exclusion.value=v?1.15:.65,e.brightness.value=(g?1:.62)*ie((180-M)/75,0,1),e.shade.value=g?1:.69,e.densityAlpha.value=Math.min(1,d/.09),o.instanceCount=Math.ceil(x*Math.max(.09,d)),s.visible=!0,!0}function l(){r||(r=!0,s.visible=!1,s.removeFromParent(),h.texture.dispose(),o.dispose(),u.dispose())}return{mesh:s,update:i,dispose:l,cover:h}}export{Ve as atEye,Ae as conditions,Pe as density,_e as precipitation,Xe as tyreSpray,Ze as umbrellas};
