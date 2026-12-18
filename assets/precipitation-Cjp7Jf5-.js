import{cp as ee,an as D,a8 as te,g as K,a9 as q,ac as ne,cf as oe,cq as L,cr as re,cg as ce,cs as le,D as se,C as de,M as ue,aa as fe,ct as _,V as pe}from"./core-CL2RstfI.js";import{i as ve}from"./fmi-weather-CGsTeMNQ.js";const me=`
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
}`,he=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function Ae(u,f,n){const p=u?24:48,r=u?24:36,o=u?42:66,e=new ee,s=[],c=[],i=[];let t=211;const l=()=>((t=Math.imul(t,1664525)+1013904223>>>0)>>>8)/16777216;for(let v=0;v<r;v++){const a=v*4;i.push(a,a+1,a+2,a+2,a+1,a+3),s.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const S=l(),F=l(),P=2.2+Math.floor(l()*96)/60;for(let g=0;g<4;g++)c.push(v/r,S,F,P)}e.setIndex(i),e.setAttribute("position",new D(s,3)),e.setAttribute("seed",new D(c,4));function y(v){const a=new oe(new Float32Array(p*4),4);return a.setUsage(L),e.setAttribute(v,a),a}const d=y("patchSpeed"),m=y("direction"),M={seconds:{value:0},wind:{value:new q},tint:{value:new K}},C=new te({vertexShader:me,fragmentShader:he,uniforms:M,transparent:!0,depthWrite:!1}),w=new ne(e,C);w.name="Tyre spray",w.frustumCulled=w.visible=!1,e.instanceCount=0;let b=0;const x=new re(new K,7);function z(v,a,S,F,P){if(v)for(let g=0;g<v.length&&b<p;g++){const h=v[g];if(a&&h.mode!=="bus"||!(h.speed>1.7)||!Number.isFinite(h.speed))continue;const{x:N,z:W}=h,j=(N-S.x)**2+(W-S.z)**2;if(j>=o*o)continue;const G=a?h.angle*Math.PI/180:0,U=a?Math.sin(G):h.dx,X=a?-Math.cos(G):h.dz;if(!Number.isFinite(U+X))continue;const R=a?3.86:1.4*(.91+.17*h.shape),Z=N-R*U,k=W-R*X,V=f(Z,k);if(x.center.set(Z,V,k),!F.intersectsSphere(x)||n(Z,k,!0)>V+1.5)continue;const Y=Math.sqrt(j+(S.y-V)**2);if(Y>=o)continue;const $=Math.min(22,h.speed),E=P*Math.min(1,($-1.7)/8)*Math.min(1,(o-Y)/14)*(a?1:h.alpha);if(!(E>.01))continue;const O=a?1.13:.77,ae=a?1.25:.1+.8*h.paint;for(let I=-1;I<=1;I+=2){const H=Z-X*I*O,J=k+U*I*O;d.setXYZW(b,H,f(H,J)+.065,J,$),m.setXYZW(b++,U,X,I*(ae+I*.08),E)}}}function A(v,a,S,F,P,g,h,N){b=0,z(N,!0,P,g,S),z(h,!1,P,g,S),e.instanceCount=b,w.visible=b>0,b&&(d.needsUpdate=m.needsUpdate=!0,M.seconds.value=v%6e4/1e3,M.wind.value.set(a.windX,a.windZ),M.tint.value.set(.79,.86,.92).multiplyScalar(F?1:.56))}return{mesh:w,update:A,dispose(){w.removeFromParent(),e.dispose(),C.dispose()}}}const B=[-1,-.18,1.24,.235],xe=[3360096,2260609,13449287,4285856,15970863,7817843,3420984];function ye(){const u=[],f=[];function n(e,s,c,i){u.push(...e,...s,...c);for(let t=0;t<3;t++)f.push(i,i,i)}function p(e,s,c,i,t){n(e,s,c,t),n(e,c,i,t)}function r(e,s,c){const i=e*Math.PI/8;return[Math.sin(i)*s,c,Math.cos(i)*s]}for(let e=0;e<16;e++){const s=.77+.14*Math.cos(e*Math.PI/8)+.045*(e%2),c=l=>r(l,l%2?.477:.512,l%2?.665:.636),i=l=>r(l,.327,.812);n([0,.87,0],i(e),i(e+1),s+.15),p(i(e),c(e),c(e+1),i(e+1),s);const t=l=>r(l,l%2?.477:.512,l%2?.655:.626);p(c(e),t(e),t(e+1),c(e+1),.29),e%2===0&&p(r(e-.035,.51,.637),r(e+.035,.51,.637),r(e+.05,.326,.814),r(e-.05,.326,.814),.44)}for(let e=0;e<16;e+=4)for(const[s,c,i]of[[-.08,.069,.021],[.069,.909,.008]])p(r(e,i,s),r(e+4,i,s),r(e+4,i,c),r(e,i,c),.21);const o=new fe;return o.setAttribute("position",new D(u,3)),o.setAttribute("color",new D(f,3)),o.rotateX(-.168),o.rotateZ(-.125),o}function Pe(u,f){const n=new ce(ye(),new le({vertexColors:!0,side:se}),u?48:96);n.name="Rain umbrellas",n.frustumCulled=n.visible=!1,n.instanceMatrix.setUsage(L);const p=xe.map(t=>new de(t)),r=new ue;n.setColorAt(0,p[0]),n.instanceColor.setUsage(L);let o;function e(t,l){o=.76*t,n.material.color.setScalar(.23+.77*l),n.count=0,n.visible=!1}function s(t,l,y,d,m){const M=Math.sqrt((t.px-m.x)**2+(t.pz-m.z)**2+Math.max(l-m.y,m.y-l-1.9,0)**2);if(M>105||t.locked||t.seated||t.riding||t.seller||t.grip||t.market||t.attendance*73.37%1>=o||n.count>=n.instanceMatrix.count||M<1.42||f(t.px,t.pz,!0)>l+1.6)return;if(t.shelters&&t.raise<=.42)for(const A of t.shelters){const v=t.px-A.x,a=t.pz-A.z;if(Math.abs(v*A.c+a*A.s)<2.68&&Math.abs(a*A.c-v*A.s)<1.29)return}const C=t.phase*2*Math.PI,w=-.078*Math.cos(C)*t.walk*_.smoothstep(B[2],.97,1.44),b=B[1]+.018*Math.sin(C)*t.walk+w*B[3],x=B[3]-w*B[1],z=_.smoothstep(M,1.42,2.24)*(1-_.smoothstep(M,85,105));return r.set(y*z,0,d*z,t.px+y*b+d*x,0,t.size*z,0,l+(B[2]+t.lift-.018)*t.size,-d*z,0,y*z,t.pz-d*b+y*x,0,0,0,1),n.setMatrixAt(n.count,r),n.setColorAt(n.count++,p[Math.floor(t.attendance*271)%p.length]),B}function c(){n.count&&(n.instanceMatrix.needsUpdate=n.instanceColor.needsUpdate=!0,n.visible=!0)}function i(){n.removeFromParent(),n.dispose(),n.geometry.dispose(),n.material.dispose()}return{mesh:n,begin:e,carry:s,finish:c,dispose:i}}const Q=22,we=1800*1e3,ie=(u,f,n)=>Math.min(n,Math.max(f,u)),T=2*Math.PI;function ge(u,f,n,p,r,o){const e=o?o.rate:ve(u,n,p,r);if(!Number.isFinite(e)||e<=0)return null;const s=f&&f.time<=r&&r-f.time<=we,c=o??(s?f:null),{t2m:i,ws_10min:t,wd_10min:l}=c||{},y=Number.isFinite(t)&&t>0&&Number.isFinite(l)&&l>=0&&l<=360?Math.min(t,25):0,d=y?l*T/360:0,m=Number.isFinite(i)?ie((2-i)/3,0,1):0;return{rate:e,snow:m,windX:-Math.sin(d)*y,windZ:Math.cos(d)*y,source:o?"Preview":"Radar",hasStation:!!s&&!o}}function Ce(u,f,n,p=Date.now(),r=null){const o=Math.atan(Math.sinh(Math.PI*(1-(4742+n.z/1216)/8192)))*180/Math.PI,e=(n.x/1216+9327-8192)*360/16384;return ge(u,f,o,e,p,r)}function Me(u){return Number.isFinite(u)&&u>0?Math.min(1,Math.sqrt(u/10)):0}const be=`
attribute vec4 seed;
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
 if(eye.z> -0.22 || alpha<=0.0) {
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
`,ze=`
varying vec3 particle;
varying vec4 tint;
void main(){
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float edge=1.0-smoothstep(0.04,1.0,dot(d,d));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function Be({compact:u=!1}={}){const f=u?2304:6144,n=new ee;n.setIndex([0,1,2,2,1,3]),n.setAttribute("position",new D([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const p=new Float32Array(f*4);let r=1538088685;for(let d=0;d<p.length;d++)r=Math.imul(r,1664525)+1013904223>>>0,p[d]=(r>>>8)/16777216;n.setAttribute("seed",new oe(p,4));const o={};for(const d of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion","shade"])o[d]={value:0};for(const d of["wind","drift","viewport"])o[d]={value:new q};o.cabinBox={value:new pe(0,0,0,0)},o.forwardDir={value:new q};const e=new te({uniforms:o,vertexShader:be,fragmentShader:ze,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:se,forceSinglePass:!0}),s=new ne(n,e);s.name="Local precipitation",s.frustumCulled=!1,s.visible=!1,s.renderOrder=899;let c,i=null,t=!1;function l(d,m,M,C,w,{indoor:b=!1,cabin:x=null,dimensions:z=null,day:A=!0}={}){const v=Me(m==null?void 0:m.rate);if(s.visible=!1,t||b||!(v>0)||!(w>=0&&w<180)||!(M>0&&C>0)||!Number.isFinite(d))return c=void 0,!1;const a=c===void 0||d<c||i!==m.source,S=a?0:(d-c)*.001;i=m.source,c=d;const F=o.wind.value,P=o.drift.value,g=a?1:1-Math.exp(-S*.5);if(F.x+=(m.windX-F.x)*g,F.y+=(m.windZ-F.y)*g,P.x=(P.x+F.x*S)%Q,P.y=(P.y+F.y*S)%Q,o.viewport.value.set(M,C),o.cycle.value=d%44e3/44e3,o.flurry.value=T*(d%8e3)/8e3,o.mixSnow.value+=(m.snow-o.mixSnow.value)*g,x){if(!z||!Number.isFinite(x.angle)||!Number.isFinite(x.x)||!Number.isFinite(x.z))return!1;const h=x.angle*T/360;o.forwardDir.value.set(Math.sin(h),-Math.cos(h)),o.cabinBox.value.set(x.x,x.z,z[0]*.5+.25,z[1]*.5+.25)}else o.cabinBox.value.z=0;return o.exclusion.value=x?1.15:.65,o.brightness.value=(A?1:.62)*ie((180-w)/75,0,1),o.shade.value=A?1:.69,o.densityAlpha.value=Math.min(1,v/.09),n.instanceCount=Math.ceil(f*Math.max(.09,v)),s.visible=!0,!0}function y(){t||(t=!0,s.visible=!1,s.removeFromParent(),n.dispose(),e.dispose())}return{mesh:s,update:l,dispose:y}}export{Ce as atEye,ge as conditions,Me as density,Be as precipitation,Ae as tyreSpray,Pe as umbrellas};
