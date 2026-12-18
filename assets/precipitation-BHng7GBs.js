import{cp as J,an as _,a8 as K,g as R,a9 as j,ac as Q,cf as ee,cq as ne,cr as oe,D as ae,V as se}from"./core-BsPmtwUP.js";import{i as re}from"./fmi-weather-CGsTeMNQ.js";const ce=`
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
}`,le=`
uniform vec3 tint;
varying vec2 uvSpray;
varying float alpha;
void main(){
  float edge=max(0.,1.-dot(uvSpray,uvSpray));
  gl_FragColor=vec4(tint,alpha*edge*edge);
}`;function xe(s,l,r){const x=s?24:48,u=s?24:36,e=s?42:66,n=new J,c=[],y=[],z=[];let w=211;const g=()=>((w=Math.imul(w,1664525)+1013904223>>>0)>>>8)/16777216;for(let o=0;o<u;o++){const t=o*4;z.push(t,t+1,t+2,t+2,t+1,t+3),c.push(-1,-1,0,1,-1,0,-1,1,0,1,1,0);const p=g(),v=g(),h=2.2+Math.floor(g()*96)/60;for(let f=0;f<4;f++)y.push(o/u,p,v,h)}n.setIndex(z),n.setAttribute("position",new _(c,3)),n.setAttribute("seed",new _(y,4));function S(o){const t=new ee(new Float32Array(x*4),4);return t.setUsage(ne),n.setAttribute(o,t),t}const i=S("patchSpeed"),d=S("direction"),F={seconds:{value:0},wind:{value:new j},tint:{value:new R}},B=new K({vertexShader:ce,fragmentShader:le,uniforms:F,transparent:!0,depthWrite:!1}),b=new Q(n,B);b.name="Tyre spray",b.frustumCulled=b.visible=!1,n.instanceCount=0;let M=0;const m=new oe(new R,7);function A(o,t,p,v,h){if(o)for(let f=0;f<o.length&&M<x;f++){const a=o[f];if(t&&a.mode!=="bus"||!(a.speed>1.7)||!Number.isFinite(a.speed))continue;const{x:N,z:L}=a,T=(N-p.x)**2+(L-p.z)**2;if(T>=e*e)continue;const U=t?a.angle*Math.PI/180:0,I=t?Math.sin(U):a.dx,C=t?-Math.cos(U):a.dz;if(!Number.isFinite(I+C))continue;const W=t?3.86:1.4*(.91+.17*a.shape),V=N-W*I,X=L-W*C,Z=l(V,X);if(m.center.set(V,Z,X),!v.intersectsSphere(m)||r(V,X,!0)>Z+1.5)continue;const q=Math.sqrt(T+(p.y-Z)**2);if(q>=e)continue;const Y=Math.min(22,a.speed),$=h*Math.min(1,(Y-1.7)/8)*Math.min(1,(e-q)/14)*(t?1:a.alpha);if(!($>.01))continue;const E=t?1.13:.77,ie=t?1.25:.1+.8*a.paint;for(let P=-1;P<=1;P+=2){const G=V-C*P*E,O=X+I*P*E;i.setXYZW(M,G,l(G,O)+.065,O,Y),d.setXYZW(M++,I,C,P*(ie+P*.08),$)}}}function D(o,t,p,v,h,f,a,N){M=0,A(N,!0,h,f,p),A(a,!1,h,f,p),n.instanceCount=M,b.visible=M>0,M&&(i.needsUpdate=d.needsUpdate=!0,F.seconds.value=o%6e4/1e3,F.wind.value.set(t.windX,t.windZ),F.tint.value.set(.79,.86,.92).multiplyScalar(v?1:.56))}return{mesh:b,update:D,dispose(){b.removeFromParent(),n.dispose(),B.dispose()}}}const H=22,de=1800*1e3,te=(s,l,r)=>Math.min(r,Math.max(l,s)),k=2*Math.PI;function fe(s,l,r,x,u,e){const n=e?e.rate:re(s,r,x,u);if(!Number.isFinite(n)||n<=0)return null;const c=l&&l.time<=u&&u-l.time<=de,y=e??(c?l:null),{t2m:z,ws_10min:w,wd_10min:g}=y||{},S=Number.isFinite(w)&&w>0&&Number.isFinite(g)&&g>=0&&g<=360?Math.min(w,25):0,i=S?g*k/360:0,d=Number.isFinite(z)?te((2-z)/3,0,1):0;return{rate:n,snow:d,windX:-Math.sin(i)*S,windZ:Math.cos(i)*S,source:e?"Preview":"Radar",hasStation:!!c&&!e}}function ye(s,l,r,x=Date.now(),u=null){const e=Math.atan(Math.sinh(Math.PI*(1-(4742+r.z/1216)/8192)))*180/Math.PI,n=(r.x/1216+9327-8192)*360/16384;return fe(s,l,e,n,x,u)}function ue(s){return Number.isFinite(s)&&s>0?Math.min(1,Math.sqrt(s/10)):0}const pe=`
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
`,ve=`
varying vec3 particle;
varying vec4 tint;
void main(){
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float edge=1.0-smoothstep(0.04,1.0,dot(d,d));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function we({compact:s=!1}={}){const l=s?2304:6144,r=new J;r.setIndex([0,1,2,2,1,3]),r.setAttribute("position",new _([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const x=new Float32Array(l*4);let u=1538088685;for(let i=0;i<x.length;i++)u=Math.imul(u,1664525)+1013904223>>>0,x[i]=(u>>>8)/16777216;r.setAttribute("seed",new ee(x,4));const e={};for(const i of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion","shade"])e[i]={value:0};for(const i of["wind","drift","viewport"])e[i]={value:new j};e.cabinBox={value:new se(0,0,0,0)},e.forwardDir={value:new j};const n=new K({uniforms:e,vertexShader:pe,fragmentShader:ve,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:ae,forceSinglePass:!0}),c=new Q(r,n);c.name="Local precipitation",c.frustumCulled=!1,c.visible=!1,c.renderOrder=899;let y,z=null,w=!1;function g(i,d,F,B,b,{indoor:M=!1,cabin:m=null,dimensions:A=null,day:D=!0}={}){const o=ue(d==null?void 0:d.rate);if(c.visible=!1,w||M||!(o>0)||!(b>=0&&b<180)||!(F>0&&B>0)||!Number.isFinite(i))return y=void 0,!1;const t=y===void 0||i<y||z!==d.source,p=t?0:(i-y)*.001;z=d.source,y=i;const v=e.wind.value,h=e.drift.value,f=t?1:1-Math.exp(-p*.5);if(v.x+=(d.windX-v.x)*f,v.y+=(d.windZ-v.y)*f,h.x=(h.x+v.x*p)%H,h.y=(h.y+v.y*p)%H,e.viewport.value.set(F,B),e.cycle.value=i%44e3/44e3,e.flurry.value=k*(i%8e3)/8e3,e.mixSnow.value+=(d.snow-e.mixSnow.value)*f,m){if(!A||!Number.isFinite(m.angle)||!Number.isFinite(m.x)||!Number.isFinite(m.z))return!1;const a=m.angle*k/360;e.forwardDir.value.set(Math.sin(a),-Math.cos(a)),e.cabinBox.value.set(m.x,m.z,A[0]*.5+.25,A[1]*.5+.25)}else e.cabinBox.value.z=0;return e.exclusion.value=m?1.15:.65,e.brightness.value=(D?1:.62)*te((180-b)/75,0,1),e.shade.value=D?1:.69,e.densityAlpha.value=Math.min(1,o/.09),r.instanceCount=Math.ceil(l*Math.max(.09,o)),c.visible=!0,!0}function S(){w||(w=!0,c.visible=!1,c.removeFromParent(),r.dispose(),n.dispose())}return{mesh:c,update:g,dispose:S}}export{ye as atEye,fe as conditions,ue as density,we as precipitation,xe as tyreSpray};
